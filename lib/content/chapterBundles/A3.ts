import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000004",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A3",
    strand: "algebra",
    title: "Complex Numbers",
    order: 4,
    topicIds: ["00000002-0000-4000-8000-000000000004"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A3",
        note: "A3"
      }
    ],
    summary: "Full-course study track for Complex Numbers."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000004",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A3",
    strand: "algebra",
    course: "shared",
    title: "Complex Numbers",
    summary:
      "review of number systems N, Z, Q, R, C and the motivation for extending number systems. nested number systems; closure motivation for complex numbers. imaginary unit and standard complex form.",
    order: 4,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000003"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000068",
      "00000003-0000-4000-8000-000000000069",
      "00000003-0000-4000-8000-000000000070",
      "00000003-0000-4000-8000-000000000071",
      "00000003-0000-4000-8000-000000000072",
      "00000003-0000-4000-8000-000000000073",
      "00000003-0000-4000-8000-000000000074",
      "00000003-0000-4000-8000-000000000075",
      "00000003-0000-4000-8000-000000000076",
      "00000003-0000-4000-8000-000000000077",
      "00000003-0000-4000-8000-000000000078",
      "00000003-0000-4000-8000-000000000079",
      "00000003-0000-4000-8000-000000000080",
      "00000003-0000-4000-8000-000000000081",
      "00000003-0000-4000-8000-000000000082",
      "00000003-0000-4000-8000-000000000083",
      "00000003-0000-4000-8000-000000000084",
      "00000003-0000-4000-8000-000000000085",
      "00000003-0000-4000-8000-000000000086",
      "00000003-0000-4000-8000-000000000087",
      "00000003-0000-4000-8000-000000000088",
      "00000003-0000-4000-8000-000000000089",
      "00000003-0000-4000-8000-000000000090",
      "00000003-0000-4000-8000-000000000091",
      "00000003-0000-4000-8000-000000000092",
      "00000003-0000-4000-8000-000000000093",
      "00000003-0000-4000-8000-000000000094",
      "00000003-0000-4000-8000-000000000095",
      "00000003-0000-4000-8000-000000000096",
      "00000003-0000-4000-8000-000000000097",
      "00000003-0000-4000-8000-000000000098",
      "00000003-0000-4000-8000-000000000099",
      "00000003-0000-4000-8000-000000000100"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A3",
        note: "A3"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.1-T",
      title:
        "Topic: review of number systems N, Z, Q, R, C and the motivation for extending number sy...",
      order: 68,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ],
      lessonMarkdown:
        "What this means:\nThe number systems grow when old systems cannot solve natural equations. The nesting is\n\n$$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}.$$\n\nComplex numbers extend real numbers so equations such as $x^2+1=0$ have solutions. In this chapter, the extension is not optional background: it lets algebra, geometry, trigonometry, and polynomials use one consistent number system.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.1-D",
      title: "Definitions: nested number systems",
      order: 69,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ],
      lessonMarkdown:
        "What this means:\nA number system is useful when it is closed under the operations being used. Real numbers are not closed under solving every polynomial equation, because $x^2=-1$ has no real solution. Complex numbers repair this by introducing $i$ with\n\n$$i^2=-1.$$\n\nEvery real number is also complex, since $a=a+0i$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.2-T",
      title: "Topic: imaginary unit and standard complex form",
      order: 70,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000694",
        "00000007-0000-4000-8000-000000000695"
      ],
      lessonMarkdown:
        "What this means:\nA complex number is written in standard form\n\n$$z=a+bi,$$\n\nwhere $a,b\\in\\mathbb{R}$ and $i^2=-1$. The real part is $a$ and the imaginary part is $b$. The imaginary part is the real coefficient of $i$, not the term $bi$ itself.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.2-D",
      title: "Definitions: i with i^2 = -1",
      order: 71,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702",
        "00000007-0000-4000-8000-000000000703",
        "00000007-0000-4000-8000-000000000704",
        "00000007-0000-4000-8000-000000000705"
      ],
      lessonMarkdown:
        "What this means:\nThe imaginary unit is defined by $i^2=-1$. Powers of $i$ repeat every four powers:\n\n$$i^0=1,\\quad i^1=i,\\quad i^2=-1,\\quad i^3=-i,\\quad i^4=1.$$\n\nThis cycle is the quickest way to simplify powers of $i$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.2-C",
      title: "Worked examples: identify real and imaginary parts",
      order: 72,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000714",
        "00000007-0000-4000-8000-000000000715"
      ],
      lessonMarkdown:
        "What this means:\nIntroductory complex-number computations ask you to identify real and imaginary parts, rewrite powers of $i$, and express answers in $a+bi$ form. Always finish with real part first and imaginary coefficient second.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.3-T",
      title: "Topic: rules of arithmetic for complex numbers",
      order: 73,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000724",
        "00000007-0000-4000-8000-000000000725"
      ],
      lessonMarkdown:
        "What this means:\nAdd and subtract complex numbers by combining real parts and imaginary parts. Multiply by expanding and using $i^2=-1$:\n\n$$(a+bi)(c+di)=(ac-bd)+(ad+bc)i.$$\n\nDivision is handled by multiplying top and bottom by the conjugate of the denominator.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.3-H",
      title:
        "Theorem/proposition family: [X] addition and multiplication laws for complex numbers",
      order: 74,
      contentType: "theorem",
      interactivityCandidate: "match",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732"
      ],
      lessonMarkdown:
        "What this means:\nComplex addition and multiplication follow the familiar field laws: commutativity, associativity, distributivity, additive inverses, and multiplicative inverses for non-zero numbers. These laws justify ordinary algebraic manipulation, provided $i^2=-1$ is used whenever powers of $i$ appear.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.3-C",
      title: "Worked examples: simplify complex arithmetic",
      order: 75,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000744",
        "00000007-0000-4000-8000-000000000745"
      ],
      lessonMarkdown:
        "What this means:\nTo divide by a complex number, multiply by the conjugate of the denominator:\n\n$$\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}.$$\n\nThis makes the denominator real because $(a+bi)(a-bi)=a^2+b^2$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.4-D",
      title: "Definitions: real parts, imaginary parts and complex conjugates",
      order: 76,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
        "00000007-0000-4000-8000-000000000755"
      ],
      lessonMarkdown:
        "What this means:\nFor $z=a+bi$, $\\operatorname{Re}(z)=a$, $\\operatorname{Im}(z)=b$, and the conjugate is\n\n$$\\overline{z}=a-bi.$$\n\nConjugation reflects a complex number across the real axis and satisfies $z\\overline{z}=|z|^2$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.4-H",
      title:
        "Theorem/proposition family: equality of complex numbers by equality of real and imaginary parts",
      order: 77,
      contentType: "theorem",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
        "00000007-0000-4000-8000-000000000765"
      ],
      lessonMarkdown:
        "What this means:\nTwo complex numbers are equal exactly when their real parts and imaginary parts match:\n\n$$a+bi=c+di\\iff a=c\\text{ and }b=d.$$\n\nThis turns complex equations into simultaneous real equations.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000078",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.4-C",
      title: "Worked examples: manipulate conjugates",
      order: 78,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
        "00000007-0000-4000-8000-000000000775"
      ],
      lessonMarkdown:
        "What this means:\nConjugate examples often use the identities\n\n$$\\overline{z+w}=\\overline{z}+\\overline{w},\\quad \\overline{zw}=\\overline{z}\\,\\overline{w},\\quad z\\overline{z}=|z|^2.$$\n\nThese identities simplify division, real-imaginary equations, and polynomial root arguments.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000079",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.5-T",
      title: "Topic: the Argand diagram and complex numbers as plane points/vectors",
      order: 79,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ],
      lessonMarkdown:
        "What this means:\nThe Argand diagram represents $z=a+bi$ as the point $(a,b)$ in the plane. The horizontal axis is the real axis and the vertical axis is the imaginary axis. This lets complex arithmetic be interpreted geometrically as movement, reflection, scaling, and rotation.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000080",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.5-D",
      title: "Definitions: Argand diagram",
      order: 80,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ],
      lessonMarkdown:
        "What this means:\nThe real axis consists of complex numbers with imaginary part 0. The imaginary axis consists of complex numbers with real part 0. On the Argand diagram, conjugation reflects a point across the real axis.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.5-C",
      title:
        "Worked examples: plot complex numbers and geometric operations in the complex plane",
      order: 81,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000804",
        "00000007-0000-4000-8000-000000000805"
      ],
      lessonMarkdown:
        "What this means:\nOn the Argand diagram, addition acts like vector addition of points from the origin. If $z=a+bi$ and $w=c+di$, then\n\n$$z+w=(a+c)+(b+d)i.$$\n\nConjugation is reflection in the real axis, and multiplication by $i$ rotates by $90^\\circ$ anticlockwise.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.6-D",
      title: "Definitions: modulus |z|",
      order: 82,
      contentType: "definition",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000814",
        "00000007-0000-4000-8000-000000000815"
      ],
      lessonMarkdown:
        "What this means:\nFor $z=a+bi$, the modulus is $|z|=\\sqrt{a^2+b^2}$ and an argument $\\theta$ is an angle from the positive real axis to the point. Polar form is\n\n$$z=r(\\cos\\theta+i\\sin\\theta),\\quad r=|z|.$$\n\nThe principal argument is the chosen representative in the principal interval used by the course notes.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.6-C",
      title: "Worked examples: convert Cartesian to polar form",
      order: 83,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823",
        "00000007-0000-4000-8000-000000000824",
        "00000007-0000-4000-8000-000000000825"
      ],
      lessonMarkdown:
        "What this means:\nPolar conversion requires both a length and a quadrant. The equation $\\tan\\theta=\\frac{b}{a}$ gives a reference angle, but the signs of $a$ and $b$ determine the correct quadrant.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.7-H",
      title: "Theorem/formula family: properties and applications of polar form",
      order: 84,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000834",
        "00000007-0000-4000-8000-000000000835"
      ],
      lessonMarkdown:
        "What this means:\nPolar form turns multiplication into multiplying moduli and adding arguments. De Moivre's theorem says\n\n$$\\left(r(\\cos\\theta+i\\sin\\theta)\\right)^n=r^n(\\cos n\\theta+i\\sin n\\theta).$$\n\nFor $n$th roots, take the $n$th root of the modulus and divide all possible arguments by $n$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.7-C",
      title: "Worked examples: multiply/divide polar complex numbers",
      order: 85,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
        "00000007-0000-4000-8000-000000000845"
      ],
      lessonMarkdown:
        "What this means:\nThe $n$th roots of $r(\\cos\\theta+i\\sin\\theta)$ are\n\n$$z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right),\\quad k=0,\\ldots,n-1.$$\n\nThis formula gives roots equally spaced around a circle.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000086",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.8-A",
      title:
        "Application: derive and use trigonometric identities from complex exponentials/polar form",
      order: 86,
      contentType: "application",
      interactivityCandidate: "plot",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853"
      ],
      lessonMarkdown:
        "What this means:\nComplex polar form and Euler notation connect algebra to trigonometry:\n\n$$e^{i\\theta}=\\cos\\theta+i\\sin\\theta.$$\n\nExpanding powers such as $(\\cos\\theta+i\\sin\\theta)^n$ and comparing real and imaginary parts produces multiple-angle identities.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000087",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.8-C",
      title: "Worked examples: express powers of sine/cosine",
      order: 87,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000864",
        "00000007-0000-4000-8000-000000000865"
      ],
      lessonMarkdown:
        "What this means:\nTrigonometric applications usually ask you to expand a complex power and compare real or imaginary parts. The real part gives cosine identities; the imaginary part gives sine identities.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000088",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.9-A",
      title: "Application: complex loci as circles, lines, rays, sectors, and regions",
      order: 88,
      contentType: "application",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000874",
        "00000007-0000-4000-8000-000000000875"
      ],
      lessonMarkdown:
        "What this means:\nComplex loci translate algebraic conditions into regions on the Argand diagram. The condition\n\n$$|z-a|=r$$\n\nis the circle with centre $a$ and radius $r$. Argument conditions describe rays or sectors, and multiplication by a complex number scales and rotates.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000089",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.9-C",
      title: "Worked examples: sketch sets defined by modulus/argument inequalities",
      order: 89,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883",
        "00000007-0000-4000-8000-000000000884",
        "00000007-0000-4000-8000-000000000885"
      ],
      lessonMarkdown:
        "What this means:\nA condition on $\\arg(z-a)$ describes the direction of the ray from the point $a$ to $z$. Inequalities in modulus describe inside or outside circles; inequalities in argument describe sectors. Multiplication by $re^{i\\theta}$ scales by $r$ and rotates by $\\theta$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000090",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.10-T",
      title:
        "Topic: roots, factors, polynomial division/factorisation, and real-coefficient constraints",
      order: 90,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000894",
        "00000007-0000-4000-8000-000000000895"
      ],
      lessonMarkdown:
        "What this means:\nA complex number $\\alpha$ is a root of polynomial $p$ when $p(\\alpha)=0$. The factor theorem links roots and factors:\n\n$$p(\\alpha)=0\\iff (z-\\alpha)\\text{ is a factor of }p(z).$$\n\nOver $\\mathbb{C}$, a degree $n$ polynomial has exactly $n$ roots counting multiplicity.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.10-T",
      title: "Subtopic: roots and factors of polynomials",
      order: 91,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000904",
        "00000007-0000-4000-8000-000000000905"
      ],
      lessonMarkdown:
        "What this means:\nWhen $\\alpha$ is a root, polynomial division gives $p(z)=(z-\\alpha)q(z)$. This reduces factorisation one root at a time. The remainder theorem says the remainder on division by $z-\\alpha$ is $p(\\alpha)$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.10-T",
      title: "Subtopic: factorisation of polynomials with real coefficients",
      order: 92,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000911",
        "00000007-0000-4000-8000-000000000912",
        "00000007-0000-4000-8000-000000000913"
      ],
      lessonMarkdown:
        "What this means:\nFor polynomials with real coefficients, non-real roots occur in conjugate pairs:\n\n$$p(a+bi)=0\\Rightarrow p(a-bi)=0.$$\n\nThis is why real polynomials factor over $\\mathbb{R}$ into real linear factors and irreducible real quadratic factors.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.10-H",
      title: "Theorem/proposition family: remainder theorem",
      order: 93,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922",
        "00000007-0000-4000-8000-000000000923",
        "00000007-0000-4000-8000-000000000924",
        "00000007-0000-4000-8000-000000000925"
      ],
      lessonMarkdown:
        "What this means:\nThe chapter's polynomial results include the remainder theorem, factor theorem, fundamental theorem of algebra, complex factorisation, conjugate-root theorem, and real factorisation into linear and quadratic factors. Over $\\mathbb{C}$,\n\n$$p(z)=a\\prod_{k=1}^n(z-\\alpha_k)$$\n\nwhen roots are counted with multiplicity.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.10-C",
      title: "Worked examples: factor complex polynomials",
      order: 94,
      contentType: "computation",
      interactivityCandidate: "drag",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932",
        "00000007-0000-4000-8000-000000000933",
        "00000007-0000-4000-8000-000000000934",
        "00000007-0000-4000-8000-000000000935"
      ],
      lessonMarkdown:
        "What this means:\nFor a real polynomial with non-real root $\\alpha$, the conjugate root $\\overline{\\alpha}$ gives the real quadratic factor\n\n$$z^2-2\\operatorname{Re}(\\alpha)z+|\\alpha|^2.$$\n\nThis is a fast way to build real factors from complex roots.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.11-P",
      title: "Proof topic: appendix note on proof by induction",
      order: 95,
      contentType: "proof",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ],
      lessonMarkdown:
        "What this means:\nProof by induction has three parts: prove a base case, assume the statement for $n=k$, and prove it for $n=k+1$. The logical structure is\n\n$$P(1)\\text{ and }P(k)\\Rightarrow P(k+1).$$\n\nIn complex-number contexts, induction is often used for powers, De Moivre-type statements, or binomial expansions.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000096",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.11-C",
      title: "Worked examples: prove formulae by induction",
      order: 96,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952"
      ],
      lessonMarkdown:
        "What this means:\nInduction examples reward a clear structure more than a clever shortcut. Write the statement $P(n)$, verify the base case, assume $P(k)$, and transform the $k+1$ case until the induction hypothesis can be inserted.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000097",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.12-H",
      title:
        "Theorem: appendix binomial theorem for non-negative integer powers, including coefficient ...",
      order: 97,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962"
      ],
      lessonMarkdown:
        "What this means:\nFor a non-negative integer $n$, the binomial theorem is\n\n$$(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r.$$\n\nIt is used in this chapter to expand complex powers and compare real and imaginary parts.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000098",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.12-C",
      title: "Worked examples: expand binomials",
      order: 98,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 3,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972"
      ],
      lessonMarkdown:
        "What this means:\nBinomial examples ask for expansions, coefficients, or complex-number simplifications. The coefficient of $a^{n-r}b^r$ in $(a+b)^n$ is $\\binom{n}{r}$. Keep track of powers of $i$ after expanding.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000099",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.13-A",
      title:
        "Application: Maple syntax for complex arithmetic, polar form, roots, and plotting",
      order: 99,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983"
      ],
      lessonMarkdown:
        "What this means:\nMaple-style complex-number work supports arithmetic, polar conversion, roots, and plotting. In this app the sandbox is local and math.js-backed, so the study skill is still to state the mathematical form first, then use software as an arithmetic check.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000100",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      code: "A3.P-Q",
      title:
        "Practice categories: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identitie...",
      order: 100,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993"
      ],
      lessonMarkdown:
        "What this means:\nChapter 3 practice mixes arithmetic, conjugates, Argand diagrams, polar form, powers and roots, trigonometric identities, loci, complex polynomials, induction, binomial theorem, and Maple checks. The main exam decision is the form: use standard form for arithmetic and conjugates, polar/exponential form for powers and roots, Argand form for geometry, and factor form for polynomials.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      inventoryCode: "A3.1-T",
      kind: "definition",
      title: "A3.1 Number Systems and Why Complex Numbers Are Needed",
      bodyMarkdown:
        "What this means:\nThe number systems grow when old systems cannot solve natural equations. The nesting is\n\n$$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}.$$\n\nComplex numbers extend real numbers so equations such as $x^2+1=0$ have solutions. In this chapter, the extension is not optional background: it lets algebra, geometry, trigonometry, and polynomials use one consistent number system.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      inventoryCode: "A3.1-D",
      kind: "definition",
      title: "A3.1 Nested Number Systems and Closure",
      bodyMarkdown:
        "What this means:\nA number system is useful when it is closed under the operations being used. Real numbers are not closed under solving every polynomial equation, because $x^2=-1$ has no real solution. Complex numbers repair this by introducing $i$ with\n\n$$i^2=-1.$$\n\nEvery real number is also complex, since $a=a+0i$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "i^2=-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      inventoryCode: "A3.2-T",
      kind: "definition",
      title: "A3.2 The Imaginary Unit and Standard Form",
      bodyMarkdown:
        "What this means:\nA complex number is written in standard form\n\n$$z=a+bi,$$\n\nwhere $a,b\\in\\mathbb{R}$ and $i^2=-1$. The real part is $a$ and the imaginary part is $b$. The imaginary part is the real coefficient of $i$, not the term $bi$ itself.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "z=a+bi",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000694",
        "00000007-0000-4000-8000-000000000695"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      inventoryCode: "A3.2-D",
      kind: "definition",
      title: "A3.2 Definitions of $i$ and $a+bi$",
      bodyMarkdown:
        "What this means:\nThe imaginary unit is defined by $i^2=-1$. Powers of $i$ repeat every four powers:\n\n$$i^0=1,\\quad i^1=i,\\quad i^2=-1,\\quad i^3=-i,\\quad i^4=1.$$\n\nThis cycle is the quickest way to simplify powers of $i$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "i^2=-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702",
        "00000007-0000-4000-8000-000000000703",
        "00000007-0000-4000-8000-000000000704",
        "00000007-0000-4000-8000-000000000705"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      inventoryCode: "A3.2-C",
      kind: "computation",
      title: "A3.2 Standard Form Computations",
      bodyMarkdown:
        "What this means:\nIntroductory complex-number computations ask you to identify real and imaginary parts, rewrite powers of $i$, and express answers in $a+bi$ form. Always finish with real part first and imaginary coefficient second.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "i^4=1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000714",
        "00000007-0000-4000-8000-000000000715"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      inventoryCode: "A3.3-T",
      kind: "definition",
      title: "A3.3 Complex Arithmetic Rules",
      bodyMarkdown:
        "What this means:\nAdd and subtract complex numbers by combining real parts and imaginary parts. Multiply by expanding and using $i^2=-1$:\n\n$$(a+bi)(c+di)=(ac-bd)+(ad+bc)i.$$\n\nDivision is handled by multiplying top and bottom by the conjugate of the denominator.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000724",
        "00000007-0000-4000-8000-000000000725"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      inventoryCode: "A3.3-H",
      kind: "theorem",
      title: "A3.3 Arithmetic Laws for Complex Numbers",
      bodyMarkdown:
        "What this means:\nComplex addition and multiplication follow the familiar field laws: commutativity, associativity, distributivity, additive inverses, and multiplicative inverses for non-zero numbers. These laws justify ordinary algebraic manipulation, provided $i^2=-1$ is used whenever powers of $i$ appear.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "z+w=w+z",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      inventoryCode: "A3.3-C",
      kind: "computation",
      title: "A3.3 Arithmetic and Division Examples",
      bodyMarkdown:
        "What this means:\nTo divide by a complex number, multiply by the conjugate of the denominator:\n\n$$\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}.$$\n\nThis makes the denominator real because $(a+bi)(a-bi)=a^2+b^2$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000744",
        "00000007-0000-4000-8000-000000000745"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      inventoryCode: "A3.4-D",
      kind: "definition",
      title: "A3.4 Real Part, Imaginary Part, and Conjugate",
      bodyMarkdown:
        "What this means:\nFor $z=a+bi$, $\\operatorname{Re}(z)=a$, $\\operatorname{Im}(z)=b$, and the conjugate is\n\n$$\\overline{z}=a-bi.$$\n\nConjugation reflects a complex number across the real axis and satisfies $z\\overline{z}=|z|^2$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\overline{a+bi}=a-bi",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
        "00000007-0000-4000-8000-000000000755"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      inventoryCode: "A3.4-H",
      kind: "theorem",
      title: "A3.4 Equality by Real and Imaginary Parts",
      bodyMarkdown:
        "What this means:\nTwo complex numbers are equal exactly when their real parts and imaginary parts match:\n\n$$a+bi=c+di\\iff a=c\\text{ and }b=d.$$\n\nThis turns complex equations into simultaneous real equations.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "a+bi=c+di\\iff a=c\\text{ and }b=d",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
        "00000007-0000-4000-8000-000000000765"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000078",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      inventoryCode: "A3.4-C",
      kind: "computation",
      title: "A3.4 Conjugate Manipulation Examples",
      bodyMarkdown:
        "What this means:\nConjugate examples often use the identities\n\n$$\\overline{z+w}=\\overline{z}+\\overline{w},\\quad \\overline{zw}=\\overline{z}\\,\\overline{w},\\quad z\\overline{z}=|z|^2.$$\n\nThese identities simplify division, real-imaginary equations, and polynomial root arguments.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\overline{zw}=\\overline{z}\\,\\overline{w}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
        "00000007-0000-4000-8000-000000000775"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000079",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      inventoryCode: "A3.5-T",
      kind: "definition",
      title: "A3.5 Argand Diagram",
      bodyMarkdown:
        "What this means:\nThe Argand diagram represents $z=a+bi$ as the point $(a,b)$ in the plane. The horizontal axis is the real axis and the vertical axis is the imaginary axis. This lets complex arithmetic be interpreted geometrically as movement, reflection, scaling, and rotation.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "z=a+bi\\leftrightarrow(a,b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000080",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      inventoryCode: "A3.5-D",
      kind: "definition",
      title: "A3.5 Real and Imaginary Axes",
      bodyMarkdown:
        "What this means:\nThe real axis consists of complex numbers with imaginary part 0. The imaginary axis consists of complex numbers with real part 0. On the Argand diagram, conjugation reflects a point across the real axis.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\operatorname{Im}(z)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      inventoryCode: "A3.5-C",
      kind: "computation",
      title: "A3.5 Argand Diagram Computations",
      bodyMarkdown:
        "What this means:\nOn the Argand diagram, addition acts like vector addition of points from the origin. If $z=a+bi$ and $w=c+di$, then\n\n$$z+w=(a+c)+(b+d)i.$$\n\nConjugation is reflection in the real axis, and multiplication by $i$ rotates by $90^\\circ$ anticlockwise.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "z+w\\leftrightarrow(a+c,b+d)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000804",
        "00000007-0000-4000-8000-000000000805"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      inventoryCode: "A3.6-D",
      kind: "definition",
      title: "A3.6 Modulus, Argument, and Polar Form",
      bodyMarkdown:
        "What this means:\nFor $z=a+bi$, the modulus is $|z|=\\sqrt{a^2+b^2}$ and an argument $\\theta$ is an angle from the positive real axis to the point. Polar form is\n\n$$z=r(\\cos\\theta+i\\sin\\theta),\\quad r=|z|.$$\n\nThe principal argument is the chosen representative in the principal interval used by the course notes.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000814",
        "00000007-0000-4000-8000-000000000815"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      inventoryCode: "A3.6-C",
      kind: "computation",
      title: "A3.6 Polar Conversion Examples",
      bodyMarkdown:
        "What this means:\nPolar conversion requires both a length and a quadrant. The equation $\\tan\\theta=\\frac{b}{a}$ gives a reference angle, but the signs of $a$ and $b$ determine the correct quadrant.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\tan\\theta=\\frac{b}{a}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "curve-sketching",
      questionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823",
        "00000007-0000-4000-8000-000000000824",
        "00000007-0000-4000-8000-000000000825"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      inventoryCode: "A3.7-H",
      kind: "theorem",
      title: "A3.7 Polar Arithmetic, De Moivre, and Roots",
      bodyMarkdown:
        "What this means:\nPolar form turns multiplication into multiplying moduli and adding arguments. De Moivre's theorem says\n\n$$\\left(r(\\cos\\theta+i\\sin\\theta)\\right)^n=r^n(\\cos n\\theta+i\\sin n\\theta).$$\n\nFor $n$th roots, take the $n$th root of the modulus and divide all possible arguments by $n$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "\\left(r(\\cos\\theta+i\\sin\\theta)\\right)^n=r^n(\\cos n\\theta+i\\sin n\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000834",
        "00000007-0000-4000-8000-000000000835"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      inventoryCode: "A3.7-C",
      kind: "computation",
      title: "A3.7 Powers and Roots Examples",
      bodyMarkdown:
        "What this means:\nThe $n$th roots of $r(\\cos\\theta+i\\sin\\theta)$ are\n\n$$z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right),\\quad k=0,\\ldots,n-1.$$\n\nThis formula gives roots equally spaced around a circle.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
        "00000007-0000-4000-8000-000000000845"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000086",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      inventoryCode: "A3.8-A",
      kind: "application",
      title: "A3.8 Trigonometric Identities from Complex Numbers",
      bodyMarkdown:
        "What this means:\nComplex polar form and Euler notation connect algebra to trigonometry:\n\n$$e^{i\\theta}=\\cos\\theta+i\\sin\\theta.$$\n\nExpanding powers such as $(\\cos\\theta+i\\sin\\theta)^n$ and comparing real and imaginary parts produces multiple-angle identities.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000087",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      inventoryCode: "A3.8-C",
      kind: "computation",
      title: "A3.8 Trigonometric Computation Examples",
      bodyMarkdown:
        "What this means:\nTrigonometric applications usually ask you to expand a complex power and compare real or imaginary parts. The real part gives cosine identities; the imaginary part gives sine identities.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000864",
        "00000007-0000-4000-8000-000000000865"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000088",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      inventoryCode: "A3.9-A",
      kind: "application",
      title: "A3.9 Complex Loci and Geometric Operations",
      bodyMarkdown:
        "What this means:\nComplex loci translate algebraic conditions into regions on the Argand diagram. The condition\n\n$$|z-a|=r$$\n\nis the circle with centre $a$ and radius $r$. Argument conditions describe rays or sectors, and multiplication by a complex number scales and rotates.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "|z-a|=r",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000874",
        "00000007-0000-4000-8000-000000000875"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000089",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      inventoryCode: "A3.9-C",
      kind: "computation",
      title: "A3.9 Loci and Rotation Examples",
      bodyMarkdown:
        "What this means:\nA condition on $\\arg(z-a)$ describes the direction of the ray from the point $a$ to $z$. Inequalities in modulus describe inside or outside circles; inequalities in argument describe sectors. Multiplication by $re^{i\\theta}$ scales by $r$ and rotates by $\\theta$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\arg(z-a)=\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "function-inequality-refresher",
      questionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883",
        "00000007-0000-4000-8000-000000000884",
        "00000007-0000-4000-8000-000000000885"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000090",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      inventoryCode: "A3.10-T",
      kind: "definition",
      title: "A3.10 Complex Polynomial Roots and Factors",
      bodyMarkdown:
        "What this means:\nA complex number $\\alpha$ is a root of polynomial $p$ when $p(\\alpha)=0$. The factor theorem links roots and factors:\n\n$$p(\\alpha)=0\\iff (z-\\alpha)\\text{ is a factor of }p(z).$$\n\nOver $\\mathbb{C}$, a degree $n$ polynomial has exactly $n$ roots counting multiplicity.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\text{ is a factor of }p(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000894",
        "00000007-0000-4000-8000-000000000895"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      inventoryCode: "A3.10-T",
      kind: "definition",
      title: "A3.10 Roots and Factors",
      bodyMarkdown:
        "What this means:\nWhen $\\alpha$ is a root, polynomial division gives $p(z)=(z-\\alpha)q(z)$. This reduces factorisation one root at a time. The remainder theorem says the remainder on division by $z-\\alpha$ is $p(\\alpha)$.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "p(z)=(z-\\alpha)q(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000904",
        "00000007-0000-4000-8000-000000000905"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      inventoryCode: "A3.10-T",
      kind: "theorem",
      title: "A3.10 Real-Coefficient Factorisation",
      bodyMarkdown:
        "What this means:\nFor polynomials with real coefficients, non-real roots occur in conjugate pairs:\n\n$$p(a+bi)=0\\Rightarrow p(a-bi)=0.$$\n\nThis is why real polynomials factor over $\\mathbb{R}$ into real linear factors and irreducible real quadratic factors.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000911",
        "00000007-0000-4000-8000-000000000912",
        "00000007-0000-4000-8000-000000000913"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      inventoryCode: "A3.10-H",
      kind: "theorem",
      title: "A3.10 Polynomial Theorem Family",
      bodyMarkdown:
        "What this means:\nThe chapter's polynomial results include the remainder theorem, factor theorem, fundamental theorem of algebra, complex factorisation, conjugate-root theorem, and real factorisation into linear and quadratic factors. Over $\\mathbb{C}$,\n\n$$p(z)=a\\prod_{k=1}^n(z-\\alpha_k)$$\n\nwhen roots are counted with multiplicity.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "p(z)=a\\prod_{k=1}^n(z-\\alpha_k)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "line-plane-explorer",
      questionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922",
        "00000007-0000-4000-8000-000000000923",
        "00000007-0000-4000-8000-000000000924",
        "00000007-0000-4000-8000-000000000925"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      inventoryCode: "A3.10-C",
      kind: "computation",
      title: "A3.10 Polynomial Computation Examples",
      bodyMarkdown:
        "What this means:\nFor a real polynomial with non-real root $\\alpha$, the conjugate root $\\overline{\\alpha}$ gives the real quadratic factor\n\n$$z^2-2\\operatorname{Re}(\\alpha)z+|\\alpha|^2.$$\n\nThis is a fast way to build real factors from complex roots.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "z^2-2\\operatorname{Re}(\\alpha)z+|\\alpha|^2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932",
        "00000007-0000-4000-8000-000000000933",
        "00000007-0000-4000-8000-000000000934",
        "00000007-0000-4000-8000-000000000935"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      inventoryCode: "A3.11-P",
      kind: "proof",
      title: "A3.11 Proof by Induction",
      bodyMarkdown:
        "What this means:\nProof by induction has three parts: prove a base case, assume the statement for $n=k$, and prove it for $n=k+1$. The logical structure is\n\n$$P(1)\\text{ and }P(k)\\Rightarrow P(k+1).$$\n\nIn complex-number contexts, induction is often used for powers, De Moivre-type statements, or binomial expansions.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the starting assumption, the reason for each transformation, and the final conclusion as a connected chain. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "P(1)\\text{ and }P(k)\\Rightarrow P(k+1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000096",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      inventoryCode: "A3.11-C",
      kind: "computation",
      title: "A3.11 Induction Examples",
      bodyMarkdown:
        "What this means:\nInduction examples reward a clear structure more than a clever shortcut. Write the statement $P(n)$, verify the base case, assume $P(k)$, and transform the $k+1$ case until the induction hypothesis can be inserted.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\sum_{r=1}^n r=\\frac{n(n+1)}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000097",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      inventoryCode: "A3.12-H",
      kind: "theorem",
      title: "A3.12 Binomial Theorem",
      bodyMarkdown:
        "What this means:\nFor a non-negative integer $n$, the binomial theorem is\n\n$$(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r.$$\n\nIt is used in this chapter to expand complex powers and compare real and imaginary parts.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000098",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      inventoryCode: "A3.12-C",
      kind: "computation",
      title: "A3.12 Binomial Computation Examples",
      bodyMarkdown:
        "What this means:\nBinomial examples ask for expansions, coefficients, or complex-number simplifications. The coefficient of $a^{n-r}b^r$ in $(a+b)^n$ is $\\binom{n}{r}$. Keep track of powers of $i$ after expanding.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "\\binom{n}{r}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "complex-roots-loci",
      questionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000099",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      inventoryCode: "A3.13-A",
      kind: "application",
      title: "A3.13 Maple-Style Complex Number Workflow",
      bodyMarkdown:
        "What this means:\nMaple-style complex-number work supports arithmetic, polar conversion, roots, and plotting. In this app the sandbox is local and math.js-backed, so the study skill is still to state the mathematical form first, then use software as an arithmetic check.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000100",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      inventoryCode: "A3.P-Q",
      kind: "computation",
      title: "A3 Practice Strategy",
      bodyMarkdown:
        "What this means:\nChapter 3 practice mixes arithmetic, conjugates, Argand diagrams, polar form, powers and roots, trigonometric identities, loci, complex polynomials, induction, binomial theorem, and Maple checks. The main exam decision is the form: use standard form for arithmetic and conjugates, polar/exponential form for powers and roots, Argand form for geometry, and factor form for polynomials.\n\nWhy this matters:\nComplex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.\n\nSmall example to anchor it:\nFor $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.\n\nCommon trap:\nForgetting that arguments are multi-valued modulo 2\\pi.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, then try the worked example without looking at the solution steps.",
      bodyLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      inventoryCode: "A3.1-T",
      title: "Classify numbers by system",
      promptMarkdown:
        "Goal: Classify $-3$, $\\frac{2}{5}$, $\\sqrt{2}$, and $2+3i$ by the smallest usual number system containing each. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: review of number systems N, Z, Q, R, C and the motivation for extending number systems.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$-3$ is an integer, so it is in $\\mathbb{Z}$.",
        "$\\frac{2}{5}$ is rational, so it is in $\\mathbb{Q}$.",
        "$\\sqrt2$ is real but not rational, so it is in $\\mathbb{R}$.",
        "$2+3i$ is complex and non-real, so it is in $\\mathbb{C}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "The exam move is to identify the smallest useful system, then use the larger nesting only when needed.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      inventoryCode: "A3.1-D",
      title: "Explain the closure motivation",
      promptMarkdown:
        "Goal: Why does $x^2+1=0$ motivate the complex numbers? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: nested number systems; closure motivation for complex numbers.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Rewrite the equation as $x^2=-1$.",
        "No real number has square $-1$.",
        "Introduce $i$ with $i^2=-1$.",
        "Then $x=i$ and $x=-i$ solve the equation in $\\mathbb{C}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Complex numbers are introduced so algebraic equations that fail over $\\mathbb{R}$ can be solved.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      inventoryCode: "A3.2-T",
      title: "Read real and imaginary parts",
      promptMarkdown:
        "Goal: For $z=-4+7i$, identify $\\operatorname{Re}(z)$ and $\\operatorname{Im}(z)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: imaginary unit and standard complex form.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compare $z=-4+7i$ with $a+bi$.",
        "The real part is $a=-4$.",
        "The imaginary part is $b=7$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "$\\operatorname{Im}(z)=7$, not $7i$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      inventoryCode: "A3.2-D",
      title: "Simplify a power of $i$",
      promptMarkdown:
        "Goal: Simplify $i^{37}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: i with i^2 = -1; complex number a + bi.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Powers of $i$ repeat modulo 4.",
        "Since $37=4\\cdot9+1$, $i^{37}=i^1$.",
        "Therefore $i^{37}=i$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "Reduce the exponent modulo 4 before simplifying.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      inventoryCode: "A3.2-C",
      title: "Rewrite in standard form",
      promptMarkdown:
        "Goal: Simplify $3i^2-2i^3+5$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: identify real and imaginary parts; rewrite powers of i.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use $i^2=-1$ and $i^3=-i$.",
        "$3i^2-2i^3+5=3(-1)-2(-i)+5$.",
        "This becomes $2+2i$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "The final standard form is $2+2i$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      inventoryCode: "A3.3-T",
      title: "Multiply complex numbers",
      promptMarkdown:
        "Goal: Compute $(2+3i)(1-4i)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Expand: $2-8i+3i-12i^2$.",
        "Use $i^2=-1$, so $-12i^2=12$.",
        "Combine real and imaginary parts to get $14-5i$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "The standard-form answer is $14-5i$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      inventoryCode: "A3.3-H",
      title: "Use distributivity",
      promptMarkdown:
        "Goal: Explain why $z(w+u)=zw+zu$ can be used for complex numbers. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: [X] addition and multiplication laws for complex numbers.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write $z$, $w$, and $u$ in standard form.",
        "Complex multiplication is defined by real arithmetic plus $i^2=-1$.",
        "Real-number distributivity applies to the expanded components.",
        "Therefore the complex distributive law holds.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "The extension to complex numbers preserves the algebraic laws used in polynomial work.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      inventoryCode: "A3.3-C",
      title: "Divide complex numbers",
      promptMarkdown:
        "Goal: Write $\\frac{3+2i}{1-i}$ in standard form. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: simplify complex arithmetic; divide by complex numbers using conjugates.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Multiply numerator and denominator by $1+i$.",
        "$\\frac{3+2i}{1-i}=\\frac{(3+2i)(1+i)}{(1-i)(1+i)}$.",
        "The numerator is $1+5i$ and the denominator is $2$.",
        "So the answer is $\\frac12+\\frac52 i$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "Use the conjugate to force a real denominator.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      inventoryCode: "A3.4-D",
      title: "Compute a conjugate product",
      promptMarkdown:
        "Goal: For $z=3-4i$, find $\\overline{z}$ and $z\\overline{z}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$\\overline{z}=3+4i$.",
        "$z\\overline{z}=(3-4i)(3+4i)$.",
        "This equals $3^2+4^2=25$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "Conjugate products are real and non-negative.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      inventoryCode: "A3.4-H",
      title: "Solve using real and imaginary parts",
      promptMarkdown:
        "Goal: If $x+2i=3+yi$, find $x$ and $y$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: equality of complex numbers by equality of real and imaginary parts.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Match real parts: $x=3$.",
        "Match imaginary parts: $2=y$.",
        "Therefore $x=3$ and $y=2$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Matching components is the complex-number version of vector equality.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000078",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      inventoryCode: "A3.4-C",
      title: "Use conjugates in an equation",
      promptMarkdown:
        "Goal: Solve $z+overline{z}=6$ for the real part of $z$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: manipulate conjugates; solve equations using real/imaginary parts.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Let $z=a+bi$.",
        "Then $z+overline{z}=(a+bi)+(a-bi)=2a$.",
        "Set $2a=6$.",
        "Thus $a=3$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "The equation determines $\\operatorname{Re}(z)=3$ but leaves the imaginary part free.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000079",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      inventoryCode: "A3.5-T",
      title: "Plot a complex number",
      promptMarkdown:
        "Goal: Describe where $-2+3i$ lies on the Argand diagram. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: the Argand diagram and complex numbers as plane points/vectors.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The real part is $-2$, so move 2 units left.",
        "The imaginary part is $3$, so move 3 units up.",
        "The point is $(-2,3)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Argand coordinates are $(\\operatorname{Re}z,\\operatorname{Im}z)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000080",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      inventoryCode: "A3.5-D",
      title: "Recognise an axis",
      promptMarkdown:
        "Goal: Which axis contains $-5i$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Argand diagram; real axis; imaginary axis.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$-5i=0-5i$.",
        "Its real part is 0.",
        "Therefore it lies on the imaginary axis.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "Pure imaginary numbers lie on the imaginary axis.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      inventoryCode: "A3.5-C",
      title: "Interpret multiplication by $i$",
      promptMarkdown:
        "Goal: Find $i(2+i)$ and describe the Argand movement. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: plot complex numbers and geometric operations in the complex plane.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Compute $i(2+i)=2i+i^2$.",
        "Use $i^2=-1$ to get $-1+2i$.",
        "The point $(2,1)$ rotates to $(-1,2)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Multiplication by $i$ is a $90^\\circ$ anticlockwise rotation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      inventoryCode: "A3.6-D",
      title: "Convert to polar form",
      promptMarkdown:
        "Goal: Write $1+i$ in polar form. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The modulus is $r=\\sqrt{1^2+1^2}=\\sqrt2$.",
        "The argument is $\\theta=\\frac{\\pi}{4}$.",
        "Thus $1+i=\\sqrt2\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "Check the quadrant before choosing the argument.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      inventoryCode: "A3.6-C",
      title: "Handle a quadrant choice",
      promptMarkdown:
        "Goal: Find a polar form for $-1+i$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The modulus is $\\sqrt2$.",
        "The point $(-1,1)$ is in quadrant II.",
        "The argument is $\\frac{3\\pi}{4}$.",
        "So $-1+i=\\sqrt2\\left(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4}\\right)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "The reference angle is $\\frac{\\pi}{4}$, but the quadrant changes the argument.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      inventoryCode: "A3.7-H",
      title: "Use De Moivre's theorem",
      promptMarkdown:
        "Goal: Compute $(\\cos\\theta+i\\sin\\theta)^3$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Use De Moivre with $r=1$ and $n=3$.",
        "$(\\cos\\theta+i\\sin\\theta)^3=\\cos3\\theta+i\\sin3\\theta$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Powers multiply arguments; roots split arguments into several possibilities.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      inventoryCode: "A3.7-C",
      title: "Find cube roots of 1",
      promptMarkdown:
        "Goal: Find the cube roots of $1$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Write $1=\\cos0+i\\sin0$.",
        "The roots have arguments $\\frac{0+2\\pi k}{3}$ for $k=0,1,2$.",
        "The roots are $1$, $\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}$, and $\\cos\\frac{4\\pi}{3}+i\\sin\\frac{4\\pi}{3}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "Roots of unity are evenly spaced on the unit circle.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000086",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      inventoryCode: "A3.8-A",
      title: "Recover a double-angle identity",
      promptMarkdown:
        "Goal: Use $(\\cos\\theta+i\\sin\\theta)^2$ to identify $\\cos2\\theta$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: derive and use trigonometric identities from complex exponentials/polar form.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "By De Moivre, $(\\cos\\theta+i\\sin\\theta)^2=\\cos2\\theta+i\\sin2\\theta$.",
        "Expanding gives $\\cos^2\\theta-\\sin^2\\theta+2i\\sin\\theta\\cos\\theta$.",
        "Compare real parts.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000087",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      inventoryCode: "A3.8-C",
      title: "Find a triple-angle sine identity",
      promptMarkdown:
        "Goal: Use De Moivre to state $\\sin3\\theta$ in terms of $\\sin\\theta$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: express powers of sine/cosine; derive multiple-angle identities.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Expand $(\\cos\\theta+i\\sin\\theta)^3$.",
        "Compare the imaginary part with $\\sin3\\theta$.",
        "The identity is $\\sin3\\theta=3\\sin\\theta\\cos^2\\theta-\\sin^3\\theta$.",
        "Using $\\cos^2\\theta=1-\\sin^2\\theta$ gives $\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Complex-number expansions can generate standard trigonometric identities systematically.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000088",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      inventoryCode: "A3.9-A",
      title: "Interpret a circular locus",
      promptMarkdown:
        "Goal: Describe the locus $|z-(1+i)|=2$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: complex loci as circles, lines, rays, sectors, and regions.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The expression $z-(1+i)$ measures distance from $1+i$.",
        "The modulus is fixed at 2.",
        "The locus is a circle centred at $(1,1)$ with radius 2.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "Modulus-from-a-point equations are distance equations.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000089",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      inventoryCode: "A3.9-C",
      title: "Interpret a ray",
      promptMarkdown:
        "Goal: Describe $\\arg(z-1)=\\frac{\\pi}{4}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Subtracting 1 shifts the reference point to $1+0i$.",
        "Argument $\\frac{\\pi}{4}$ means direction $45^\\circ$ above the positive real axis.",
        "The locus is a ray starting at $1$ with angle $\\frac{\\pi}{4}$, excluding the starting point if argument is undefined there.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Always identify the reference point before sketching an argument locus.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000090",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      inventoryCode: "A3.10-T",
      title: "Use the factor theorem",
      promptMarkdown:
        "Goal: Show that $z=i$ is a root of $z^2+1$ and state a factor. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: roots, factors, polynomial division/factorisation, and real-coefficient constraints.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Evaluate $p(i)=i^2+1=-1+1=0$.",
        "Therefore $i$ is a root.",
        "By the factor theorem, $z-i$ is a factor.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "A root gives a linear factor over $\\mathbb{C}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      inventoryCode: "A3.10-T",
      title: "Use a known root",
      promptMarkdown:
        "Goal: If $2$ is a root of $p(z)=z^3-3z^2+4$, what factor must divide $p(z)$? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: roots and factors of polynomials.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "A root $\\alpha$ gives factor $z-\\alpha$.",
        "Here $\\alpha=2$.",
        "Therefore $z-2$ divides $p(z)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "Known roots are usually used to begin factorisation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      inventoryCode: "A3.10-T",
      title: "Build a real quadratic from conjugate roots",
      promptMarkdown:
        "Goal: Find the real quadratic factor with roots $2+3i$ and $2-3i$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: factorisation of polynomials with real coefficients.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Multiply $(z-(2+3i))(z-(2-3i))$.",
        "This is $((z-2)-3i)((z-2)+3i)$.",
        "Use difference of squares: $(z-2)^2+9$.",
        "Expand to $z^2-4z+13$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "Conjugate pairs combine to real quadratic factors.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      inventoryCode: "A3.10-H",
      title: "Factor over $\\mathbb{C}$",
      promptMarkdown:
        "Goal: Factor $z^2+1$ over $\\mathbb{C}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The roots are $i$ and $-i$.",
        "Use the factor theorem.",
        "$z^2+1=(z-i)(z+i)$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Over $\\mathbb{C}$, quadratic irreducibility over $\\mathbb{R}$ no longer blocks factorisation.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      inventoryCode: "A3.10-C",
      title: "Use a conjugate-root pair",
      promptMarkdown:
        "Goal: A real polynomial has root $1-2i$. Give the corresponding real quadratic factor. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "The conjugate root is $1+2i$.",
        "The factor is $(z-(1-2i))(z-(1+2i))$.",
        "This is $(z-1)^2+4$.",
        "Expanded, the factor is $z^2-2z+5$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "A non-real root of a real polynomial always brings its conjugate.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      inventoryCode: "A3.11-P",
      title: "Set up an induction proof",
      promptMarkdown:
        "Goal: State the induction structure for proving a formula for all positive integers $n$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Prove the base case, usually $n=1$.",
        "Assume the formula is true for $n=k$.",
        "Use that assumption to prove the formula for $n=k+1$.",
        "Conclude the formula holds for all positive integers.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "The induction hypothesis must be used in the induction step.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000096",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      inventoryCode: "A3.11-C",
      title: "Prove a sum formula by induction",
      promptMarkdown:
        "Goal: Outline the induction step for $1+2+\\cdots+n=\\frac{n(n+1)}{2}$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: prove formulae by induction.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Assume $1+2+\\cdots+k=\\frac{k(k+1)}{2}$.",
        "Then $1+2+\\cdots+k+(k+1)=\\frac{k(k+1)}{2}+(k+1)$.",
        "Factor to get $(k+1)\\left(\\frac{k}{2}+1\\right)$.",
        "This equals $\\frac{(k+1)(k+2)}{2}$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown: "That is the required formula with $n=k+1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000097",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      inventoryCode: "A3.12-H",
      title: "Expand a binomial",
      promptMarkdown:
        "Goal: Expand $(1+i)^3$ using the binomial theorem. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "$(1+i)^3=1+3i+3i^2+i^3$.",
        "Use $i^2=-1$ and $i^3=-i$.",
        "The result is $1+3i-3-i=-2+2i$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "The binomial theorem works with complex terms, then powers of $i$ simplify the result.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000098",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      inventoryCode: "A3.12-C",
      title: "Find a coefficient",
      promptMarkdown:
        "Goal: Find the coefficient of $x^2y^3$ in $(x+y)^5$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: expand binomials; identify coefficients; use binomial theorem in complex-number calculations.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Here $n=5$ and the power of $y$ is $r=3$.",
        "The coefficient is $\\binom{5}{3}$.",
        "$\\binom{5}{3}=10$.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Match the power of the second term to the binomial index $r$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000099",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      inventoryCode: "A3.13-A",
      title: "Check a complex product with software",
      promptMarkdown:
        "Goal: Use a Maple-style workflow to check $(2+3i)(1-4i)$. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: Maple syntax for complex arithmetic, polar form, roots, and plotting.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Set up the product mathematically.",
        "Expand and simplify by hand to get $14-5i$.",
        "Use software to confirm the arithmetic, then interpret the result in standard form.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Software checks computation; it does not replace the choice of standard, polar, or geometric form.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000100",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      inventoryCode: "A3.P-Q",
      title: "Choose the right A3 form",
      promptMarkdown:
        "Goal: A problem asks for all fourth roots of a complex number. Which form should you use? Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple.",
        "Write the formal anchor before calculating: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Convert the number to polar form.",
        "Take the fourth root of the modulus.",
        "Divide the arguments $\\theta+2\\pi k$ by 4 for $k=0,1,2,3$.",
        "Write the four roots in polar or standard form as requested.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Forgetting that arguments are multi-valued modulo 2\\pi."
      ],
      conclusionMarkdown:
        "Root problems are polar-form problems unless the number is already a simple root of unity.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000068",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      inventoryCode: "A3.1-T",
      title: "Practice set: A3.1-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000069",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      inventoryCode: "A3.1-D",
      title: "Practice set: A3.1-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000070",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      inventoryCode: "A3.2-T",
      title: "Practice set: A3.2-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000694",
        "00000007-0000-4000-8000-000000000695"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000071",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      inventoryCode: "A3.2-D",
      title: "Practice set: A3.2-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702",
        "00000007-0000-4000-8000-000000000703",
        "00000007-0000-4000-8000-000000000704",
        "00000007-0000-4000-8000-000000000705"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000072",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      inventoryCode: "A3.2-C",
      title: "Practice set: A3.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000714",
        "00000007-0000-4000-8000-000000000715"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000073",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      inventoryCode: "A3.3-T",
      title: "Practice set: A3.3-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000724",
        "00000007-0000-4000-8000-000000000725"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000074",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      inventoryCode: "A3.3-H",
      title: "Practice set: A3.3-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000075",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      inventoryCode: "A3.3-C",
      title: "Practice set: A3.3-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000744",
        "00000007-0000-4000-8000-000000000745"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000076",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      inventoryCode: "A3.4-D",
      title: "Practice set: A3.4-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
        "00000007-0000-4000-8000-000000000755"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000077",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      inventoryCode: "A3.4-H",
      title: "Practice set: A3.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
        "00000007-0000-4000-8000-000000000765"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000078",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      inventoryCode: "A3.4-C",
      title: "Practice set: A3.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
        "00000007-0000-4000-8000-000000000775"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000079",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      inventoryCode: "A3.5-T",
      title: "Practice set: A3.5-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000080",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      inventoryCode: "A3.5-D",
      title: "Practice set: A3.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000081",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      inventoryCode: "A3.5-C",
      title: "Practice set: A3.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000804",
        "00000007-0000-4000-8000-000000000805"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000082",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      inventoryCode: "A3.6-D",
      title: "Practice set: A3.6-D",
      questionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000814",
        "00000007-0000-4000-8000-000000000815"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000083",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      inventoryCode: "A3.6-C",
      title: "Practice set: A3.6-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823",
        "00000007-0000-4000-8000-000000000824",
        "00000007-0000-4000-8000-000000000825"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000084",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      inventoryCode: "A3.7-H",
      title: "Practice set: A3.7-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000834",
        "00000007-0000-4000-8000-000000000835"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000085",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      inventoryCode: "A3.7-C",
      title: "Practice set: A3.7-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
        "00000007-0000-4000-8000-000000000845"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000086",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      inventoryCode: "A3.8-A",
      title: "Practice set: A3.8-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000087",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      inventoryCode: "A3.8-C",
      title: "Practice set: A3.8-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000864",
        "00000007-0000-4000-8000-000000000865"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000088",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      inventoryCode: "A3.9-A",
      title: "Practice set: A3.9-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000874",
        "00000007-0000-4000-8000-000000000875"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000089",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      inventoryCode: "A3.9-C",
      title: "Practice set: A3.9-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883",
        "00000007-0000-4000-8000-000000000884",
        "00000007-0000-4000-8000-000000000885"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000090",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      inventoryCode: "A3.10-T",
      title: "Practice set: A3.10-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000894",
        "00000007-0000-4000-8000-000000000895"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000091",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      inventoryCode: "A3.10-T",
      title: "Practice set: A3.10-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000904",
        "00000007-0000-4000-8000-000000000905"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000092",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      inventoryCode: "A3.10-T",
      title: "Practice set: A3.10-T",
      questionIds: [
        "00000007-0000-4000-8000-000000000911",
        "00000007-0000-4000-8000-000000000912",
        "00000007-0000-4000-8000-000000000913"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000093",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      inventoryCode: "A3.10-H",
      title: "Practice set: A3.10-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922",
        "00000007-0000-4000-8000-000000000923",
        "00000007-0000-4000-8000-000000000924",
        "00000007-0000-4000-8000-000000000925"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000094",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      inventoryCode: "A3.10-C",
      title: "Practice set: A3.10-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932",
        "00000007-0000-4000-8000-000000000933",
        "00000007-0000-4000-8000-000000000934",
        "00000007-0000-4000-8000-000000000935"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000095",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      inventoryCode: "A3.11-P",
      title: "Practice set: A3.11-P",
      questionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000096",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      inventoryCode: "A3.11-C",
      title: "Practice set: A3.11-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000097",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      inventoryCode: "A3.12-H",
      title: "Practice set: A3.12-H",
      questionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000098",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      inventoryCode: "A3.12-C",
      title: "Practice set: A3.12-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000099",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      inventoryCode: "A3.13-A",
      title: "Practice set: A3.13-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000100",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000004",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      inventoryCode: "A3.P-Q",
      title: "Practice set: A3.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000000671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: Type the smallest usual number system that must contain $2+3i$.",
      promptLatex:
        "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{C}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "$2+3i$ has non-zero imaginary part, so it is a complex non-real number.",
      solutionLatex: "\\mathbb{C}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: How many complex roots does $x^2+1=0$ have? Enter the count.",
      promptLatex: "x^2+1=0",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The roots are $i$ and $-i$, so there are 2 complex roots.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: Choose the correct reason for introducing complex numbers.",
      promptLatex: "i^2=-1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000673-a",
          label: "A",
          bodyMarkdown:
            "Complex numbers extend the real numbers so equations such as $x^2+1=0$ have solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000000673-b",
          label: "B",
          bodyMarkdown: "Complex numbers remove real numbers from the number system."
        },
        {
          id: "00000007-0000-4000-8000-000000000673-c",
          label: "C",
          bodyMarkdown:
            "Complex numbers are used only for plotting and not for algebra."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000673-a"]
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The imaginary unit gives solutions to equations that have no real solution.",
      solutionLatex: "i^2=-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: Type the two complex solutions of $x^2=-1$, separated by a comma.",
      promptLatex: "x^2=-1",
      validation: {
        kind: "latex",
        acceptedLatex: ["i,-i", "-i,i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "By definition $i^2=-1$, and $(-i)^2=-1$ as well.",
      solutionLatex: "i,-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000068",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-T: Type a real number $a$ as a complex number in $a+bi$ form.",
      promptLatex: "a\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["a+0i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Every real number is complex with imaginary coefficient 0.",
      solutionLatex: "a+0i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: Type the smallest usual number system that must contain $2+3i$.",
      promptLatex:
        "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\mathbb{C}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "$2+3i$ has non-zero imaginary part, so it is a complex non-real number.",
      solutionLatex: "\\mathbb{C}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: How many complex roots does $x^2+1=0$ have? Enter the count.",
      promptLatex: "x^2+1=0",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The roots are $i$ and $-i$, so there are 2 complex roots.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: Choose the correct reason for introducing complex numbers.",
      promptLatex: "i^2=-1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000683-a",
          label: "A",
          bodyMarkdown:
            "Complex numbers extend the real numbers so equations such as $x^2+1=0$ have solutions."
        },
        {
          id: "00000007-0000-4000-8000-000000000683-b",
          label: "B",
          bodyMarkdown: "Complex numbers remove real numbers from the number system."
        },
        {
          id: "00000007-0000-4000-8000-000000000683-c",
          label: "C",
          bodyMarkdown:
            "Complex numbers are used only for plotting and not for algebra."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000683-a"]
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The imaginary unit gives solutions to equations that have no real solution.",
      solutionLatex: "i^2=-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: Type the two complex solutions of $x^2=-1$, separated by a comma.",
      promptLatex: "x^2=-1",
      validation: {
        kind: "latex",
        acceptedLatex: ["i,-i", "-i,i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "By definition $i^2=-1$, and $(-i)^2=-1$ as well.",
      solutionLatex: "i,-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000069",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.1-D: Type a real number $a$ as a complex number in $a+bi$ form.",
      promptLatex: "a\\in\\mathbb{R}",
      validation: {
        kind: "latex",
        acceptedLatex: ["a+0i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.1 Number systems: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Every real number is complex with imaginary coefficient 0.",
      solutionLatex: "a+0i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: [
        "A3",
        "A3.1",
        "definition",
        "A3.1-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-T: Simplify $3i^2-2i^3+5$ in standard form.",
      promptLatex: "3i^2-2i^3+5",
      validation: {
        kind: "latex",
        acceptedLatex: ["2+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Use $i^2=-1$ and $i^3=-i$: $3(-1)-2(-i)+5=2+2i$.",
      solutionLatex: "2+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.2-T: Enter $\\operatorname{Im}(-4+7i)$.",
      promptLatex: "\\operatorname{Im}(-4+7i)",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The imaginary part is the coefficient of $i$, so it is 7.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.2-T: Choose the correct definition of imaginary part.",
      promptLatex: "z=a+bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000693-a",
          label: "A",
          bodyMarkdown: "The imaginary part of $a+bi$ is $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000000693-b",
          label: "B",
          bodyMarkdown: "The imaginary part of $a+bi$ is $bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000693-c",
          label: "C",
          bodyMarkdown: "The imaginary part of $a+bi$ is $a$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000693-a"]
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The imaginary part is a real coefficient, not the whole imaginary term.",
      solutionLatex: "\\operatorname{Im}(a+bi)=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.2-T: Reduce the exponent of $i^{37}$ modulo 4. Enter the remainder.",
      promptLatex: "i^{37}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Since $37=4\\cdot9+1$, $i^{37}=i^1=i$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-T: Simplify $i^{27}$.",
      promptLatex: "i^{27}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Since $27\\equiv3\\pmod4$, $i^{27}=i^3=-i$.",
      solutionLatex: "-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-D: Simplify $3i^2-2i^3+5$ in standard form.",
      promptLatex: "3i^2-2i^3+5",
      validation: {
        kind: "latex",
        acceptedLatex: ["2+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Use $i^2=-1$ and $i^3=-i$: $3(-1)-2(-i)+5=2+2i$.",
      solutionLatex: "2+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.2-D: Enter $\\operatorname{Im}(-4+7i)$.",
      promptLatex: "\\operatorname{Im}(-4+7i)",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The imaginary part is the coefficient of $i$, so it is 7.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.2-D: Choose the correct definition of imaginary part.",
      promptLatex: "z=a+bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000703-a",
          label: "A",
          bodyMarkdown: "The imaginary part of $a+bi$ is $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000000703-b",
          label: "B",
          bodyMarkdown: "The imaginary part of $a+bi$ is $bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000703-c",
          label: "C",
          bodyMarkdown: "The imaginary part of $a+bi$ is $a$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000703-a"]
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The imaginary part is a real coefficient, not the whole imaginary term.",
      solutionLatex: "\\operatorname{Im}(a+bi)=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000704",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.2-D: Reduce the exponent of $i^{37}$ modulo 4. Enter the remainder.",
      promptLatex: "i^{37}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Since $37=4\\cdot9+1$, $i^{37}=i^1=i$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000705",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-D: Simplify $i^{27}$.",
      promptLatex: "i^{27}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Since $27\\equiv3\\pmod4$, $i^{27}=i^3=-i$.",
      solutionLatex: "-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "definition",
        "A3.2-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-C: Simplify $3i^2-2i^3+5$ in standard form.",
      promptLatex: "3i^2-2i^3+5",
      validation: {
        kind: "latex",
        acceptedLatex: ["2+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Use $i^2=-1$ and $i^3=-i$: $3(-1)-2(-i)+5=2+2i$.",
      solutionLatex: "2+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.2-C: Enter $\\operatorname{Im}(-4+7i)$.",
      promptLatex: "\\operatorname{Im}(-4+7i)",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The imaginary part is the coefficient of $i$, so it is 7.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.2-C: Choose the correct definition of imaginary part.",
      promptLatex: "z=a+bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000713-a",
          label: "A",
          bodyMarkdown: "The imaginary part of $a+bi$ is $b$."
        },
        {
          id: "00000007-0000-4000-8000-000000000713-b",
          label: "B",
          bodyMarkdown: "The imaginary part of $a+bi$ is $bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000713-c",
          label: "C",
          bodyMarkdown: "The imaginary part of $a+bi$ is $a$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000713-a"]
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The imaginary part is a real coefficient, not the whole imaginary term.",
      solutionLatex: "\\operatorname{Im}(a+bi)=b",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.2-C: Reduce the exponent of $i^{37}$ modulo 4. Enter the remainder.",
      promptLatex: "i^{37}",
      validation: {
        kind: "numeric",
        expected: 1,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Since $37=4\\cdot9+1$, $i^{37}=i^1=i$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.2-C: Simplify $i^{27}$.",
      promptLatex: "i^{27}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.2 Introduction to complex numbers: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Since $27\\equiv3\\pmod4$, $i^{27}=i^3=-i$.",
      solutionLatex: "-i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: [
        "A3",
        "A3.2",
        "computation",
        "A3.2-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Compute $(2+3i)(1-4i)$ in standard form.",
      promptLatex: "(2+3i)(1-4i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["14-5i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Expand and use $i^2=-1$: $2-8i+3i-12i^2=14-5i$.",
      solutionLatex: "14-5i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Write $\\frac{3+2i}{1-i}$ in standard form.",
      promptLatex: "\\frac{3+2i}{1-i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{2}+\\frac{5}{2}i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Multiply by $1+i$ over $1+i$ to get $\\frac{1+5i}{2}=\\frac12+\\frac52 i$.",
      solutionLatex: "\\frac{1}{2}+\\frac{5}{2}i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Choose the correct complex-division move.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000723-a",
          label: "A",
          bodyMarkdown:
            "To divide by $a+bi$, multiply numerator and denominator by $a-bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000723-b",
          label: "B",
          bodyMarkdown:
            "To divide by $a+bi$, multiply numerator and denominator by $a+bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000723-c",
          label: "C",
          bodyMarkdown:
            "To divide complex numbers, divide real parts and imaginary parts separately."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000723-a"]
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The conjugate makes the denominator real.",
      solutionLatex: "\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Fill the multiplication formula for complex numbers.",
      promptLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007331",
            promptMarkdown: "Real part of $(a+bi)(c+di)$.",
            acceptedLatex: ["ac-bd"],
            hintMarkdown: "Use $i^2=-1$ for the real part."
          },
          {
            id: "00000012-0000-4000-8000-000000007332",
            promptMarkdown: "Imaginary coefficient of $(a+bi)(c+di)$.",
            acceptedLatex: ["ad+bc"],
            hintMarkdown: "Collect the coefficient of $i$."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Expand, replace $i^2$ by $-1$, then collect real and imaginary terms.",
      solutionLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-T: Compute $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["4+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Add real parts and imaginary coefficients separately.",
      solutionLatex: "4+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "definition",
        "A3.3-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown: "A3.3-H: Compute $(2+3i)(1-4i)$ in standard form.",
      promptLatex: "(2+3i)(1-4i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["14-5i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Expand and use $i^2=-1$: $2-8i+3i-12i^2=14-5i$.",
      solutionLatex: "14-5i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      tags: ["A3", "A3.3", "theorem", "A3.3-H", "exam-style", "authored-a3-practice"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown: "A3.3-H: Write $\\frac{3+2i}{1-i}$ in standard form.",
      promptLatex: "\\frac{3+2i}{1-i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{2}+\\frac{5}{2}i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Multiply by $1+i$ over $1+i$ to get $\\frac{1+5i}{2}=\\frac12+\\frac52 i$.",
      solutionLatex: "\\frac{1}{2}+\\frac{5}{2}i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      tags: ["A3", "A3.3", "theorem", "A3.3-H", "exam-style", "authored-a3-practice"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Compute $(2+3i)(1-4i)$ in standard form.",
      promptLatex: "(2+3i)(1-4i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["14-5i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Expand and use $i^2=-1$: $2-8i+3i-12i^2=14-5i$.",
      solutionLatex: "14-5i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Write $\\frac{3+2i}{1-i}$ in standard form.",
      promptLatex: "\\frac{3+2i}{1-i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{2}+\\frac{5}{2}i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Multiply by $1+i$ over $1+i$ to get $\\frac{1+5i}{2}=\\frac12+\\frac52 i$.",
      solutionLatex: "\\frac{1}{2}+\\frac{5}{2}i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Choose the correct complex-division move.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000743-a",
          label: "A",
          bodyMarkdown:
            "To divide by $a+bi$, multiply numerator and denominator by $a-bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000743-b",
          label: "B",
          bodyMarkdown:
            "To divide by $a+bi$, multiply numerator and denominator by $a+bi$."
        },
        {
          id: "00000007-0000-4000-8000-000000000743-c",
          label: "C",
          bodyMarkdown:
            "To divide complex numbers, divide real parts and imaginary parts separately."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000743-a"]
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The conjugate makes the denominator real.",
      solutionLatex: "\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Fill the multiplication formula for complex numbers.",
      promptLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007531",
            promptMarkdown: "Real part of $(a+bi)(c+di)$.",
            acceptedLatex: ["ac-bd"],
            hintMarkdown: "Use $i^2=-1$ for the real part."
          },
          {
            id: "00000012-0000-4000-8000-000000007532",
            promptMarkdown: "Imaginary coefficient of $(a+bi)(c+di)$.",
            acceptedLatex: ["ad+bc"],
            hintMarkdown: "Collect the coefficient of $i$."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Expand, replace $i^2$ by $-1$, then collect real and imaginary terms.",
      solutionLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.3-C: Compute $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["4+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.3 Arithmetic rules: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Add real parts and imaginary coefficients separately.",
      solutionLatex: "4+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: [
        "A3",
        "A3.3",
        "computation",
        "A3.3-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.4-D: Find $\\overline{3-4i}$.",
      promptLatex: "\\overline{3-4i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["3+4i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Conjugation changes the sign of the imaginary part.",
      solutionLatex: "3+4i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-D: Compute $(3-4i)(3+4i)$.",
      promptLatex: "(3-4i)(3+4i)",
      validation: {
        kind: "numeric",
        expected: 25,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "This is $3^2+4^2=25$.",
      solutionLatex: "25",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.4-D: Choose the correct complex equality test.",
      promptLatex: "a+bi=c+di",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000753-a",
          label: "A",
          bodyMarkdown:
            "Two complex numbers are equal exactly when their real parts and imaginary parts match."
        },
        {
          id: "00000007-0000-4000-8000-000000000753-b",
          label: "B",
          bodyMarkdown: "Two complex numbers are equal when their moduli match."
        },
        {
          id: "00000007-0000-4000-8000-000000000753-c",
          label: "C",
          bodyMarkdown:
            "Two complex numbers are equal when their imaginary parts match only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000753-a"]
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Equality in standard form is component equality.",
      solutionLatex: "a=c\\text{ and }b=d",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.4-D: Fill the real-part identity for $z=a+bi$.",
      promptLatex: "z+\\overline{z}=2\\operatorname{Re}(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007641",
            promptMarkdown: "Conjugate of $a+bi$.",
            acceptedLatex: ["a-bi"],
            hintMarkdown: "Conjugation changes the sign on $bi$."
          },
          {
            id: "00000012-0000-4000-8000-000000007642",
            promptMarkdown: "Value of $z+\\overline{z}$.",
            acceptedLatex: ["2a"],
            hintMarkdown: "Add $a+bi$ and $a-bi$."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The imaginary parts cancel, leaving twice the real part.",
      solutionLatex: "z+\\overline{z}=2a=2\\operatorname{Re}(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-D: If $z+\\overline{z}=6$, enter $\\operatorname{Re}(z)$.",
      promptLatex: "z+\\overline{z}=6",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Since $z+\\overline{z}=2\\operatorname{Re}(z)$, the real part is 3.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "definition",
        "A3.4-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.4-H: Find $\\overline{3-4i}$.",
      promptLatex: "\\overline{3-4i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["3+4i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Conjugation changes the sign of the imaginary part.",
      solutionLatex: "3+4i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-H: Compute $(3-4i)(3+4i)$.",
      promptLatex: "(3-4i)(3+4i)",
      validation: {
        kind: "numeric",
        expected: 25,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "This is $3^2+4^2=25$.",
      solutionLatex: "25",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.4-H: Choose the correct complex equality test.",
      promptLatex: "a+bi=c+di",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000763-a",
          label: "A",
          bodyMarkdown:
            "Two complex numbers are equal exactly when their real parts and imaginary parts match."
        },
        {
          id: "00000007-0000-4000-8000-000000000763-b",
          label: "B",
          bodyMarkdown: "Two complex numbers are equal when their moduli match."
        },
        {
          id: "00000007-0000-4000-8000-000000000763-c",
          label: "C",
          bodyMarkdown:
            "Two complex numbers are equal when their imaginary parts match only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000763-a"]
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Equality in standard form is component equality.",
      solutionLatex: "a=c\\text{ and }b=d",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.4-H: Fill the real-part identity for $z=a+bi$.",
      promptLatex: "z+\\overline{z}=2\\operatorname{Re}(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007741",
            promptMarkdown: "Conjugate of $a+bi$.",
            acceptedLatex: ["a-bi"],
            hintMarkdown: "Conjugation changes the sign on $bi$."
          },
          {
            id: "00000012-0000-4000-8000-000000007742",
            promptMarkdown: "Value of $z+\\overline{z}$.",
            acceptedLatex: ["2a"],
            hintMarkdown: "Add $a+bi$ and $a-bi$."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The imaginary parts cancel, leaving twice the real part.",
      solutionLatex: "z+\\overline{z}=2a=2\\operatorname{Re}(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-H: If $z+\\overline{z}=6$, enter $\\operatorname{Re}(z)$.",
      promptLatex: "z+\\overline{z}=6",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Since $z+\\overline{z}=2\\operatorname{Re}(z)$, the real part is 3.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.4-C: Find $\\overline{3-4i}$.",
      promptLatex: "\\overline{3-4i}",
      validation: {
        kind: "latex",
        acceptedLatex: ["3+4i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Conjugation changes the sign of the imaginary part.",
      solutionLatex: "3+4i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-C: Compute $(3-4i)(3+4i)$.",
      promptLatex: "(3-4i)(3+4i)",
      validation: {
        kind: "numeric",
        expected: 25,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "This is $3^2+4^2=25$.",
      solutionLatex: "25",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.4-C: Choose the correct complex equality test.",
      promptLatex: "a+bi=c+di",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000773-a",
          label: "A",
          bodyMarkdown:
            "Two complex numbers are equal exactly when their real parts and imaginary parts match."
        },
        {
          id: "00000007-0000-4000-8000-000000000773-b",
          label: "B",
          bodyMarkdown: "Two complex numbers are equal when their moduli match."
        },
        {
          id: "00000007-0000-4000-8000-000000000773-c",
          label: "C",
          bodyMarkdown:
            "Two complex numbers are equal when their imaginary parts match only."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000773-a"]
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Equality in standard form is component equality.",
      solutionLatex: "a=c\\text{ and }b=d",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.4-C: Fill the real-part identity for $z=a+bi$.",
      promptLatex: "z+\\overline{z}=2\\operatorname{Re}(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000007841",
            promptMarkdown: "Conjugate of $a+bi$.",
            acceptedLatex: ["a-bi"],
            hintMarkdown: "Conjugation changes the sign on $bi$."
          },
          {
            id: "00000012-0000-4000-8000-000000007842",
            promptMarkdown: "Value of $z+\\overline{z}$.",
            acceptedLatex: ["2a"],
            hintMarkdown: "Add $a+bi$ and $a-bi$."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The imaginary parts cancel, leaving twice the real part.",
      solutionLatex: "z+\\overline{z}=2a=2\\operatorname{Re}(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.4-C: If $z+\\overline{z}=6$, enter $\\operatorname{Re}(z)$.",
      promptLatex: "z+\\overline{z}=6",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.4 Real parts, imaginary parts, conjugates: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Since $z+\\overline{z}=2\\operatorname{Re}(z)$, the real part is 3.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: [
        "A3",
        "A3.4",
        "computation",
        "A3.4-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Type the Argand point for $-2+3i$ as an ordered pair.",
      promptLatex: "-2+3i",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-2,3)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The Argand point is $(\\operatorname{Re}z,\\operatorname{Im}z)=(-2,3)$.",
      solutionLatex: "(-2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Compute $i(2+i)$.",
      promptLatex: "i(2+i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$i(2+i)=2i+i^2=-1+2i$, a $90^\\circ$ rotation of $(2,1)$.",
      solutionLatex: "-1+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Choose the Argand-diagram meaning of conjugation.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000783-a",
          label: "A",
          bodyMarkdown:
            "Conjugation reflects a point in the real axis on the Argand diagram."
        },
        {
          id: "00000007-0000-4000-8000-000000000783-b",
          label: "B",
          bodyMarkdown: "Conjugation reflects a point in the imaginary axis."
        },
        {
          id: "00000007-0000-4000-8000-000000000783-c",
          label: "C",
          bodyMarkdown: "Conjugation rotates every point by $90^\\circ$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000783-a"]
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The real coordinate stays fixed and the imaginary coordinate changes sign.",
      solutionLatex: "(a,b)\\mapsto(a,-b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Enter the distance of $3+4i$ from the origin.",
      promptLatex: "|3+4i|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The Argand distance from the origin is $\\sqrt{3^2+4^2}=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-T: Type the Argand point for $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(4,2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The sum is $4+2i$, which corresponds to $(4,2)$.",
      solutionLatex: "(4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Type the Argand point for $-2+3i$ as an ordered pair.",
      promptLatex: "-2+3i",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-2,3)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The Argand point is $(\\operatorname{Re}z,\\operatorname{Im}z)=(-2,3)$.",
      solutionLatex: "(-2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Compute $i(2+i)$.",
      promptLatex: "i(2+i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$i(2+i)=2i+i^2=-1+2i$, a $90^\\circ$ rotation of $(2,1)$.",
      solutionLatex: "-1+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Choose the Argand-diagram meaning of conjugation.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000793-a",
          label: "A",
          bodyMarkdown:
            "Conjugation reflects a point in the real axis on the Argand diagram."
        },
        {
          id: "00000007-0000-4000-8000-000000000793-b",
          label: "B",
          bodyMarkdown: "Conjugation reflects a point in the imaginary axis."
        },
        {
          id: "00000007-0000-4000-8000-000000000793-c",
          label: "C",
          bodyMarkdown: "Conjugation rotates every point by $90^\\circ$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000793-a"]
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The real coordinate stays fixed and the imaginary coordinate changes sign.",
      solutionLatex: "(a,b)\\mapsto(a,-b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Enter the distance of $3+4i$ from the origin.",
      promptLatex: "|3+4i|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The Argand distance from the origin is $\\sqrt{3^2+4^2}=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-D: Type the Argand point for $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(4,2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The sum is $4+2i$, which corresponds to $(4,2)$.",
      solutionLatex: "(4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "definition",
        "A3.5-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Type the Argand point for $-2+3i$ as an ordered pair.",
      promptLatex: "-2+3i",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-2,3)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The Argand point is $(\\operatorname{Re}z,\\operatorname{Im}z)=(-2,3)$.",
      solutionLatex: "(-2,3)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Compute $i(2+i)$.",
      promptLatex: "i(2+i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1+2i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$i(2+i)=2i+i^2=-1+2i$, a $90^\\circ$ rotation of $(2,1)$.",
      solutionLatex: "-1+2i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Choose the Argand-diagram meaning of conjugation.",
      promptLatex: "\\overline{a+bi}=a-bi",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000803-a",
          label: "A",
          bodyMarkdown:
            "Conjugation reflects a point in the real axis on the Argand diagram."
        },
        {
          id: "00000007-0000-4000-8000-000000000803-b",
          label: "B",
          bodyMarkdown: "Conjugation reflects a point in the imaginary axis."
        },
        {
          id: "00000007-0000-4000-8000-000000000803-c",
          label: "C",
          bodyMarkdown: "Conjugation rotates every point by $90^\\circ$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000803-a"]
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The real coordinate stays fixed and the imaginary coordinate changes sign.",
      solutionLatex: "(a,b)\\mapsto(a,-b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Enter the distance of $3+4i$ from the origin.",
      promptLatex: "|3+4i|",
      validation: {
        kind: "numeric",
        expected: 5,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The Argand distance from the origin is $\\sqrt{3^2+4^2}=5$.",
      solutionLatex: "5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.5-C: Type the Argand point for $(1+5i)+(3-3i)$.",
      promptLatex: "(1+5i)+(3-3i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["(4,2)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.5 Argand diagram: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The sum is $4+2i$, which corresponds to $(4,2)$.",
      solutionLatex: "(4,2)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: [
        "A3",
        "A3.5",
        "computation",
        "A3.5-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.6-D: Type a polar form for $1+i$.",
      promptLatex: "1+i",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The modulus is $\\sqrt2$ and the argument is $\\frac{\\pi}{4}$.",
      solutionLatex: "\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.6-D: Enter $|1+i|$ as a decimal.",
      promptLatex: "|1+i|",
      validation: {
        kind: "numeric",
        expected: 1.414213562,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$|1+i|=\\sqrt{1^2+1^2}=\\sqrt2$.",
      solutionLatex: "\\sqrt{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.6-D: Choose the correct warning when converting to polar form.",
      promptLatex: "\\tan\\theta=\\frac{b}{a}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000813-a",
          label: "A",
          bodyMarkdown:
            "The signs of real and imaginary parts determine the correct argument quadrant."
        },
        {
          id: "00000007-0000-4000-8000-000000000813-b",
          label: "B",
          bodyMarkdown:
            "The equation $\\tan\\theta=b/a$ always gives the final principal argument without quadrant checks."
        },
        {
          id: "00000007-0000-4000-8000-000000000813-c",
          label: "C",
          bodyMarkdown: "The modulus determines the argument."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000813-a"]
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The tangent ratio gives a reference angle; the point decides the quadrant.",
      solutionLatex: "\\theta\\text{ must be in the correct quadrant}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.6-D: Type a polar form for $-1+i$.",
      promptLatex: "-1+i",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The point is in quadrant II, so the argument is $\\frac{3\\pi}{4}$.",
      solutionLatex: "\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.6-D: Enter $|-2i|$.",
      promptLatex: "|-2i|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The modulus of $0-2i$ is $\\sqrt{0^2+(-2)^2}=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "definition",
        "A3.6-D",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.6-C: Type a polar form for $1+i$.",
      promptLatex: "1+i",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The modulus is $\\sqrt2$ and the argument is $\\frac{\\pi}{4}$.",
      solutionLatex: "\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.6-C: Enter $|1+i|$ as a decimal.",
      promptLatex: "|1+i|",
      validation: {
        kind: "numeric",
        expected: 1.414213562,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$|1+i|=\\sqrt{1^2+1^2}=\\sqrt2$.",
      solutionLatex: "\\sqrt{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.6-C: Choose the correct warning when converting to polar form.",
      promptLatex: "\\tan\\theta=\\frac{b}{a}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000823-a",
          label: "A",
          bodyMarkdown:
            "The signs of real and imaginary parts determine the correct argument quadrant."
        },
        {
          id: "00000007-0000-4000-8000-000000000823-b",
          label: "B",
          bodyMarkdown:
            "The equation $\\tan\\theta=b/a$ always gives the final principal argument without quadrant checks."
        },
        {
          id: "00000007-0000-4000-8000-000000000823-c",
          label: "C",
          bodyMarkdown: "The modulus determines the argument."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000823-a"]
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The tangent ratio gives a reference angle; the point decides the quadrant.",
      solutionLatex: "\\theta\\text{ must be in the correct quadrant}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.6-C: Type a polar form for $-1+i$.",
      promptLatex: "-1+i",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The point is in quadrant II, so the argument is $\\frac{3\\pi}{4}$.",
      solutionLatex: "\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.6-C: Enter $|-2i|$.",
      promptLatex: "|-2i|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.6 Polar form, modulus and argument: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The modulus of $0-2i$ is $\\sqrt{0^2+(-2)^2}=2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: [
        "A3",
        "A3.6",
        "computation",
        "A3.6-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.7-H: Use De Moivre's theorem to simplify $(\\cos\\theta+i\\sin\\theta)^3$.",
      promptLatex: "(\\cos\\theta+i\\sin\\theta)^3",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos3\\theta+i\\sin3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "De Moivre multiplies the argument by 3.",
      solutionLatex: "\\cos3\\theta+i\\sin3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.7-H: How many cube roots of unity are there?",
      promptLatex: "z^3=1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "A non-zero complex number has 3 distinct cube roots.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.7-H: Choose the correct polar multiplication rule.",
      promptLatex: "r_1e^{i\\theta_1}r_2e^{i\\theta_2}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000833-a",
          label: "A",
          bodyMarkdown: "In polar multiplication, moduli multiply and arguments add."
        },
        {
          id: "00000007-0000-4000-8000-000000000833-b",
          label: "B",
          bodyMarkdown: "In polar multiplication, moduli add and arguments multiply."
        },
        {
          id: "00000007-0000-4000-8000-000000000833-c",
          label: "C",
          bodyMarkdown:
            "In polar multiplication, both moduli and arguments are squared."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000833-a"]
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "This is why polar form is preferred for powers and roots.",
      solutionLatex: "r_1r_2e^{i(\\theta_1+\\theta_2)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.7-H: Fill the root formula for $n$th roots in polar form.",
      promptLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000008471",
            promptMarkdown: "Root modulus.",
            acceptedLatex: ["r^{1/n}"],
            hintMarkdown: "Take the $n$th root of the modulus."
          },
          {
            id: "00000012-0000-4000-8000-000000008472",
            promptMarkdown: "Root argument.",
            acceptedLatex: ["\\frac{\\theta+2\\pi k}{n}"],
            hintMarkdown: "Add full turns before dividing the argument."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Use $k=0,\\ldots,n-1$ to get all distinct roots.",
      solutionLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.7-H: Simplify $(\\cos0+i\\sin0)^5$.",
      promptLatex: "(\\cos0+i\\sin0)^5",
      validation: {
        kind: "latex",
        acceptedLatex: ["1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The base is 1, so the fifth power is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.7-C: Use De Moivre's theorem to simplify $(\\cos\\theta+i\\sin\\theta)^3$.",
      promptLatex: "(\\cos\\theta+i\\sin\\theta)^3",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos3\\theta+i\\sin3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "De Moivre multiplies the argument by 3.",
      solutionLatex: "\\cos3\\theta+i\\sin3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.7-C: How many cube roots of unity are there?",
      promptLatex: "z^3=1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "A non-zero complex number has 3 distinct cube roots.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.7-C: Choose the correct polar multiplication rule.",
      promptLatex: "r_1e^{i\\theta_1}r_2e^{i\\theta_2}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000843-a",
          label: "A",
          bodyMarkdown: "In polar multiplication, moduli multiply and arguments add."
        },
        {
          id: "00000007-0000-4000-8000-000000000843-b",
          label: "B",
          bodyMarkdown: "In polar multiplication, moduli add and arguments multiply."
        },
        {
          id: "00000007-0000-4000-8000-000000000843-c",
          label: "C",
          bodyMarkdown:
            "In polar multiplication, both moduli and arguments are squared."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000843-a"]
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "This is why polar form is preferred for powers and roots.",
      solutionLatex: "r_1r_2e^{i(\\theta_1+\\theta_2)}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.7-C: Fill the root formula for $n$th roots in polar form.",
      promptLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000008571",
            promptMarkdown: "Root modulus.",
            acceptedLatex: ["r^{1/n}"],
            hintMarkdown: "Take the $n$th root of the modulus."
          },
          {
            id: "00000012-0000-4000-8000-000000008572",
            promptMarkdown: "Root argument.",
            acceptedLatex: ["\\frac{\\theta+2\\pi k}{n}"],
            hintMarkdown: "Add full turns before dividing the argument."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Use $k=0,\\ldots,n-1$ to get all distinct roots.",
      solutionLatex:
        "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.7-C: Simplify $(\\cos0+i\\sin0)^5$.",
      promptLatex: "(\\cos0+i\\sin0)^5",
      validation: {
        kind: "latex",
        acceptedLatex: ["1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.7 Properties and applications of polar form: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The base is 1, so the fifth power is 1.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: [
        "A3",
        "A3.7",
        "computation",
        "A3.7-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.8-A: Type the real-part identity for $\\cos2\\theta$ obtained from complex numbers.",
      promptLatex: "\\cos2\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos^2\\theta-\\sin^2\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.8 Trigonometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Compare real parts in $(\\cos\\theta+i\\sin\\theta)^2$.",
      solutionLatex: "\\cos^2\\theta-\\sin^2\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "application",
        "A3.8-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.8-A: Type the identity for $\\sin3\\theta$ in terms of $\\sin\\theta$.",
      promptLatex: "\\sin3\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["3\\sin\\theta-4\\sin^3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.8 Trigonometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Compare imaginary parts in the cube and replace $\\cos^2\\theta$ by $1-\\sin^2\\theta$.",
      solutionLatex: "3\\sin\\theta-4\\sin^3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "application",
        "A3.8-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A3.8-A: Choose the correct comparison principle.",
      promptLatex: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000853-a",
          label: "A",
          bodyMarkdown:
            "Comparing real parts gives cosine identities; comparing imaginary parts gives sine identities."
        },
        {
          id: "00000007-0000-4000-8000-000000000853-b",
          label: "B",
          bodyMarkdown: "Comparing real parts gives sine identities."
        },
        {
          id: "00000007-0000-4000-8000-000000000853-c",
          label: "C",
          bodyMarkdown: "Complex expansions cannot produce trigonometric identities."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000853-a"]
      },
      hints: [
        "Use the A3 method from A3.8 Trigonometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Euler/polar form stores cosine in the real part and sine in the imaginary part.",
      solutionLatex:
        "\\operatorname{Re}\\leftrightarrow\\cos,\\quad \\operatorname{Im}\\leftrightarrow\\sin",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "application",
        "A3.8-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.8-C: Type the real-part identity for $\\cos2\\theta$ obtained from complex numbers.",
      promptLatex: "\\cos2\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos^2\\theta-\\sin^2\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.8 Trigonometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Compare real parts in $(\\cos\\theta+i\\sin\\theta)^2$.",
      solutionLatex: "\\cos^2\\theta-\\sin^2\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.8-C: Type the identity for $\\sin3\\theta$ in terms of $\\sin\\theta$.",
      promptLatex: "\\sin3\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["3\\sin\\theta-4\\sin^3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.8 Trigonometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Compare imaginary parts in the cube and replace $\\cos^2\\theta$ by $1-\\sin^2\\theta$.",
      solutionLatex: "3\\sin\\theta-4\\sin^3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.8-C: Choose the correct comparison principle.",
      promptLatex: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000863-a",
          label: "A",
          bodyMarkdown:
            "Comparing real parts gives cosine identities; comparing imaginary parts gives sine identities."
        },
        {
          id: "00000007-0000-4000-8000-000000000863-b",
          label: "B",
          bodyMarkdown: "Comparing real parts gives sine identities."
        },
        {
          id: "00000007-0000-4000-8000-000000000863-c",
          label: "C",
          bodyMarkdown: "Complex expansions cannot produce trigonometric identities."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000863-a"]
      },
      hints: [
        "Use the A3 method from A3.8 Trigonometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Euler/polar form stores cosine in the real part and sine in the imaginary part.",
      solutionLatex:
        "\\operatorname{Re}\\leftrightarrow\\cos,\\quad \\operatorname{Im}\\leftrightarrow\\sin",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.8-C: Type the real-part identity for $\\cos2\\theta$ obtained from complex numbers.",
      promptLatex: "\\cos2\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\cos^2\\theta-\\sin^2\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.8 Trigonometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Compare real parts in $(\\cos\\theta+i\\sin\\theta)^2$.",
      solutionLatex: "\\cos^2\\theta-\\sin^2\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.8-C: Type the identity for $\\sin3\\theta$ in terms of $\\sin\\theta$.",
      promptLatex: "\\sin3\\theta",
      validation: {
        kind: "latex",
        acceptedLatex: ["3\\sin\\theta-4\\sin^3\\theta"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.8 Trigonometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Compare imaginary parts in the cube and replace $\\cos^2\\theta$ by $1-\\sin^2\\theta$.",
      solutionLatex: "3\\sin\\theta-4\\sin^3\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: [
        "A3",
        "A3.8",
        "computation",
        "A3.8-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.9-A: Type the locus equation for the circle centred at $1+i$ with radius 2.",
      promptLatex: "|z-(1+i)|=2",
      validation: {
        kind: "latex",
        acceptedLatex: ["|z-(1+i)|=2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "A fixed modulus from a centre is a circle.",
      solutionLatex: "|z-(1+i)|=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.9-A: For $|z-(1+i)|=2$, enter the radius.",
      promptLatex: "|z-(1+i)|=2",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The number on the right side of the distance equation is the radius.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.9-A: Choose the correct geometric meaning of an argument locus.",
      promptLatex: "\\arg(z-a)=\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000873-a",
          label: "A",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is a ray from $a$ in direction $\\theta$."
        },
        {
          id: "00000007-0000-4000-8000-000000000873-b",
          label: "B",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is a circle centred at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000000873-c",
          label: "C",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is the whole complex plane."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000873-a"]
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Argument fixes direction from the reference point.",
      solutionLatex: "\\arg(z-a)=\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.9-A: For $\\arg(z-1)=\\frac{\\pi}{4}$, type the ray angle.",
      promptLatex: "\\arg(z-1)=\\frac{\\pi}{4}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\pi}{4}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The argument condition fixes a ray at angle $\\frac{\\pi}{4}$ from the point 1.",
      solutionLatex: "\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.9-A: Multiplication by $2e^{i\\pi/3}$ scales moduli by what factor?",
      promptLatex: "|2e^{i\\pi/3}|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The modulus of the multiplier is 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "application",
        "A3.9-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.9-C: Type the locus equation for the circle centred at $1+i$ with radius 2.",
      promptLatex: "|z-(1+i)|=2",
      validation: {
        kind: "latex",
        acceptedLatex: ["|z-(1+i)|=2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "A fixed modulus from a centre is a circle.",
      solutionLatex: "|z-(1+i)|=2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "A3.9-C: For $|z-(1+i)|=2$, enter the radius.",
      promptLatex: "|z-(1+i)|=2",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The number on the right side of the distance equation is the radius.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A3.9-C: Choose the correct geometric meaning of an argument locus.",
      promptLatex: "\\arg(z-a)=\\theta",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000883-a",
          label: "A",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is a ray from $a$ in direction $\\theta$."
        },
        {
          id: "00000007-0000-4000-8000-000000000883-b",
          label: "B",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is a circle centred at $a$."
        },
        {
          id: "00000007-0000-4000-8000-000000000883-c",
          label: "C",
          bodyMarkdown: "$\\arg(z-a)=\\theta$ is the whole complex plane."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000883-a"]
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Argument fixes direction from the reference point.",
      solutionLatex: "\\arg(z-a)=\\theta",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.9-C: For $\\arg(z-1)=\\frac{\\pi}{4}$, type the ray angle.",
      promptLatex: "\\arg(z-1)=\\frac{\\pi}{4}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\pi}{4}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The argument condition fixes a ray at angle $\\frac{\\pi}{4}$ from the point 1.",
      solutionLatex: "\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.9-C: Multiplication by $2e^{i\\pi/3}$ scales moduli by what factor?",
      promptLatex: "|2e^{i\\pi/3}|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.9 Geometric applications: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The modulus of the multiplier is 2.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: [
        "A3",
        "A3.9",
        "computation",
        "A3.9-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.10-T: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000893-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000893-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000893-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000893-a"]
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Fill the factor theorem statement.",
      promptLatex: "p(\\alpha)=0\\iff z-\\alpha\\mid p(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009101",
            promptMarkdown: "Root condition.",
            acceptedLatex: ["p(\\alpha)=0"],
            hintMarkdown: "A root makes the polynomial value zero."
          },
          {
            id: "00000012-0000-4000-8000-000000009102",
            promptMarkdown: "Corresponding factor.",
            acceptedLatex: ["z-\\alpha"],
            hintMarkdown: "The corresponding linear factor subtracts the root."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The factor theorem turns roots into linear factors and back again.",
      solutionLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\mid p(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.10-T: The real quadratic factor from roots $2\\pm3i$ has middle coefficient $-4$. Enter $2\\operatorname{Re}(2+3i)$.",
      promptLatex: "z^2-4z+13",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$2\\operatorname{Re}(2+3i)=4$, and the factor is $z^2-4z+13$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.10-T: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000903-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000903-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000903-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000903-a"]
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.10-T: Fill the factor theorem statement.",
      promptLatex: "p(\\alpha)=0\\iff z-\\alpha\\mid p(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009201",
            promptMarkdown: "Root condition.",
            acceptedLatex: ["p(\\alpha)=0"],
            hintMarkdown: "A root makes the polynomial value zero."
          },
          {
            id: "00000012-0000-4000-8000-000000009202",
            promptMarkdown: "Corresponding factor.",
            acceptedLatex: ["z-\\alpha"],
            hintMarkdown: "The corresponding linear factor subtracts the root."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The factor theorem turns roots into linear factors and back again.",
      solutionLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\mid p(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.10-T: The real quadratic factor from roots $2\\pm3i$ has middle coefficient $-4$. Enter $2\\operatorname{Re}(2+3i)$.",
      promptLatex: "z^2-4z+13",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$2\\operatorname{Re}(2+3i)=4$, and the factor is $z^2-4z+13$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "definition",
        "A3.10-T",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "A3.10-T: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-T", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.10-T: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-T", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A3.10-T: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000913-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000913-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000913-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000913-a"]
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-T", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.10-H: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.10-H: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.10-H: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000923-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000923-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000923-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000923-a"]
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000924",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.10-H: Fill the factor theorem statement.",
      promptLatex: "p(\\alpha)=0\\iff z-\\alpha\\mid p(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009401",
            promptMarkdown: "Root condition.",
            acceptedLatex: ["p(\\alpha)=0"],
            hintMarkdown: "A root makes the polynomial value zero."
          },
          {
            id: "00000012-0000-4000-8000-000000009402",
            promptMarkdown: "Corresponding factor.",
            acceptedLatex: ["z-\\alpha"],
            hintMarkdown: "The corresponding linear factor subtracts the root."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The factor theorem turns roots into linear factors and back again.",
      solutionLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\mid p(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000925",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.10-H: The real quadratic factor from roots $2\\pm3i$ has middle coefficient $-4$. Enter $2\\operatorname{Re}(2+3i)$.",
      promptLatex: "z^2-4z+13",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$2\\operatorname{Re}(2+3i)=4$, and the factor is $z^2-4z+13$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style", "authored-a3-practice"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "A3.10-C: Factor $z^2+1$ over $\\mathbb{C}$.",
      promptLatex: "z^2+1",
      validation: {
        kind: "latex",
        acceptedLatex: ["(z-i)(z+i)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$.",
      solutionLatex: "(z-i)(z+i)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "A3.10-C: Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
      promptLatex: "(z-(2+3i))(z-(2-3i))",
      validation: {
        kind: "latex",
        acceptedLatex: ["z^2-4z+13"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$.",
      solutionLatex: "z^2-4z+13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "A3.10-C: Choose the correct conjugate-root theorem statement.",
      promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000933-a",
          label: "A",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur in conjugate pairs."
        },
        {
          id: "00000007-0000-4000-8000-000000000933-b",
          label: "B",
          bodyMarkdown:
            "For real-coefficient polynomials, non-real roots occur without restrictions."
        },
        {
          id: "00000007-0000-4000-8000-000000000933-c",
          label: "C",
          bodyMarkdown: "The conjugate-root theorem applies only to real roots."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000933-a"]
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Real coefficients make conjugation preserve the equation $p(z)=0$.",
      solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "A3.10-C: Fill the factor theorem statement.",
      promptLatex: "p(\\alpha)=0\\iff z-\\alpha\\mid p(z)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009501",
            promptMarkdown: "Root condition.",
            acceptedLatex: ["p(\\alpha)=0"],
            hintMarkdown: "A root makes the polynomial value zero."
          },
          {
            id: "00000012-0000-4000-8000-000000009502",
            promptMarkdown: "Corresponding factor.",
            acceptedLatex: ["z-\\alpha"],
            hintMarkdown: "The corresponding linear factor subtracts the root."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The factor theorem turns roots into linear factors and back again.",
      solutionLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\mid p(z)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "A3.10-C: The real quadratic factor from roots $2\\pm3i$ has middle coefficient $-4$. Enter $2\\operatorname{Re}(2+3i)$.",
      promptLatex: "z^2-4z+13",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.10 Complex polynomials: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "$2\\operatorname{Re}(2+3i)=4$, and the factor is $z^2-4z+13$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: [
        "A3",
        "A3.10",
        "computation",
        "A3.10-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      kind: "step-derivation",
      difficulty: 3,
      promptMarkdown:
        "A3.11-P: Fill the two logical parts after the base case in induction.",
      promptLatex: "P(1),\\ P(k)\\Rightarrow P(k+1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009611",
            promptMarkdown: "Induction hypothesis.",
            acceptedLatex: ["P(k)"],
            hintMarkdown: "Assume the statement at a general integer $k$."
          },
          {
            id: "00000012-0000-4000-8000-000000009612",
            promptMarkdown: "Induction step target.",
            acceptedLatex: ["P(k+1)"],
            hintMarkdown: "Prove the next case using the hypothesis."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.11 Proof by induction: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Base case, hypothesis, and induction step form the proof.",
      solutionLatex: "P(1)\\text{ and }P(k)\\Rightarrow P(k+1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      tags: ["A3", "A3.11", "proof", "A3.11-P", "exam-style", "authored-a3-practice"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "A3.11-P: Simplify $\\frac{k(k+1)}{2}+(k+1)$ for the induction step of the sum formula.",
      promptLatex: "\\frac{k(k+1)}{2}+(k+1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{(k+1)(k+2)}{2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.11 Proof by induction: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Factor $k+1$ to get $(k+1)(k+2)/2$.",
      solutionLatex: "\\frac{(k+1)(k+2)}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      tags: ["A3", "A3.11", "proof", "A3.11-P", "exam-style", "authored-a3-practice"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      kind: "step-derivation",
      difficulty: 3,
      promptMarkdown:
        "A3.11-C: Fill the two logical parts after the base case in induction.",
      promptLatex: "P(1),\\ P(k)\\Rightarrow P(k+1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000009711",
            promptMarkdown: "Induction hypothesis.",
            acceptedLatex: ["P(k)"],
            hintMarkdown: "Assume the statement at a general integer $k$."
          },
          {
            id: "00000012-0000-4000-8000-000000009712",
            promptMarkdown: "Induction step target.",
            acceptedLatex: ["P(k+1)"],
            hintMarkdown: "Prove the next case using the hypothesis."
          }
        ]
      },
      hints: [
        "Use the A3 method from A3.11 Proof by induction: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Base case, hypothesis, and induction step form the proof.",
      solutionLatex: "P(1)\\text{ and }P(k)\\Rightarrow P(k+1)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      tags: [
        "A3",
        "A3.11",
        "computation",
        "A3.11-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "A3.11-C: Simplify $\\frac{k(k+1)}{2}+(k+1)$ for the induction step of the sum formula.",
      promptLatex: "\\frac{k(k+1)}{2}+(k+1)",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{(k+1)(k+2)}{2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.11 Proof by induction: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "Factor $k+1$ to get $(k+1)(k+2)/2$.",
      solutionLatex: "\\frac{(k+1)(k+2)}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      tags: [
        "A3",
        "A3.11",
        "computation",
        "A3.11-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "A3.12-H: Type the summation side of the binomial theorem for $(a+b)^n$.",
      promptLatex: "(a+b)^n",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.12 Binomial theorem: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The binomial theorem expands by choosing $r$ copies of the second term.",
      solutionLatex: "\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      tags: ["A3", "A3.12", "theorem", "A3.12-H", "exam-style", "authored-a3-practice"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000097",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown: "A3.12-H: Enter the coefficient of $x^2y^3$ in $(x+y)^5$.",
      promptLatex: "\\binom{5}{3}",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.12 Binomial theorem: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The coefficient is $\\binom{5}{3}=10$.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      tags: ["A3", "A3.12", "theorem", "A3.12-H", "exam-style", "authored-a3-practice"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "A3.12-C: Type the summation side of the binomial theorem for $(a+b)^n$.",
      promptLatex: "(a+b)^n",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.12 Binomial theorem: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The binomial theorem expands by choosing $r$ copies of the second term.",
      solutionLatex: "\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      tags: [
        "A3",
        "A3.12",
        "computation",
        "A3.12-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000098",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown: "A3.12-C: Enter the coefficient of $x^2y^3$ in $(x+y)^5$.",
      promptLatex: "\\binom{5}{3}",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.12 Binomial theorem: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The coefficient is $\\binom{5}{3}=10$.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      tags: [
        "A3",
        "A3.12",
        "computation",
        "A3.12-C",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.13-A: A Maple-style complex arithmetic check for $(2+3i)(1-4i)$ should return what standard form?",
      promptLatex: "(2+3i)(1-4i)",
      validation: {
        kind: "latex",
        acceptedLatex: ["14-5i"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.13 Complex numbers and Maple: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The mathematical product is $14-5i$; software should confirm this value.",
      solutionLatex: "14-5i",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      tags: [
        "A3",
        "A3.13",
        "application",
        "A3.13-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "A3.13-A: A polar-form software check shows modulus $2$. Enter the modulus.",
      promptLatex: "|2e^{i\\theta}|",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.13 Complex numbers and Maple: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "The modulus is the radial scale in polar form.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      tags: [
        "A3",
        "A3.13",
        "application",
        "A3.13-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000099",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A3.13-A: Choose the correct role of Maple-style support in A3.",
      promptLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000983-a",
          label: "A",
          bodyMarkdown:
            "Use software to check arithmetic after choosing standard, polar, root, or locus form."
        },
        {
          id: "00000007-0000-4000-8000-000000000983-b",
          label: "B",
          bodyMarkdown:
            "Use software before deciding whether a problem is standard, polar, or geometric."
        },
        {
          id: "00000007-0000-4000-8000-000000000983-c",
          label: "C",
          bodyMarkdown:
            "Use software output without converting it to the requested form."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000983-a"]
      },
      hints: [
        "Use the A3 method from A3.13 Complex numbers and Maple: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "The exam skill is choosing and explaining the form; software checks arithmetic.",
      solutionLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      tags: [
        "A3",
        "A3.13",
        "application",
        "A3.13-A",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "A3.P-Q: Type the form you should usually use before finding powers or roots of a complex number.",
      promptLatex: "z^n",
      validation: {
        kind: "latex",
        acceptedLatex: ["z=r(\\cos\\theta+i\\sin\\theta)"],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the A3 method from A3.P Problems for Chapter 3: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown:
        "Polar form turns powers and roots into modulus and argument operations.",
      solutionLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      tags: [
        "A3",
        "A3.P",
        "computation",
        "A3.P-Q",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "A3.P-Q: How many fourth roots does a non-zero complex number have?",
      promptLatex: "z^4=w",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the A3 method from A3.P Problems for Chapter 3: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "A non-zero complex number has exactly 4 fourth roots.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      tags: [
        "A3",
        "A3.P",
        "computation",
        "A3.P-Q",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000100",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "A3.P-Q: Choose the best A3 form-selection summary.",
      promptLatex: "a+bi,\\quad r(\\cos\\theta+i\\sin\\theta)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000993-a",
          label: "A",
          bodyMarkdown:
            "Use standard form for arithmetic, polar form for powers/roots, Argand form for loci, and factor form for polynomials."
        },
        {
          id: "00000007-0000-4000-8000-000000000993-b",
          label: "B",
          bodyMarkdown: "Use standard form for every complex-number problem."
        },
        {
          id: "00000007-0000-4000-8000-000000000993-c",
          label: "C",
          bodyMarkdown: "Use polar form for polynomial factor theorem questions first."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000993-a"]
      },
      hints: [
        "Use the A3 method from A3.P Problems for Chapter 3: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.",
        "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
      ],
      solutionMarkdown: "A3 exam performance depends on switching forms deliberately.",
      solutionLatex: "\\text{choose the form to match the task}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      tags: [
        "A3",
        "A3.P",
        "computation",
        "A3.P-Q",
        "exam-style",
        "authored-a3-practice"
      ],
      isExtension: false
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000004",
      title: "A3 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675",
        "00000007-0000-4000-8000-000000000681"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ],
      tags: ["A3", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "complex-roots-loci",
      title: "A3: Complex Roots and Loci Lab",
      promptMarkdown:
        "Use the complex roots and loci lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "line-plane-explorer",
      title: "A3: Line and Plane Explorer",
      promptMarkdown:
        "Use the line and plane explorer to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000014",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "curve-sketching",
      title: "A3: Curve Sketching Lab",
      promptMarkdown:
        "Use the curve sketching lab to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000015",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "function-inequality-refresher",
      title: "A3: Functions and Inequality Refresher",
      promptMarkdown:
        "Use the functions and inequality refresher to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "A3",
      topicId: "00000002-0000-4000-8000-000000000004",
      widgetKey: "maple-sandbox",
      title: "A3: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3",
          note: "A3"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000000671",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000671",
      title: "A3.1-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000672",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000672",
      title: "A3.1-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000673",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000673",
      title: "A3.1-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000674",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000674",
      title: "A3.1-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000675",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000675",
      title: "A3.1-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000681",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000681",
      title: "A3.1-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000682",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000682",
      title: "A3.1-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000683",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000683",
      title: "A3.1-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000684",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000684",
      title: "A3.1-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000685",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000685",
      title: "A3.1-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000691",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000691",
      title: "A3.2-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000692",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000692",
      title: "A3.2-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000693",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000693",
      title: "A3.2-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000694",
      title: "A3.2-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000695",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000695",
      title: "A3.2-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000701",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000701",
      title: "A3.2-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000702",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000702",
      title: "A3.2-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000703",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000703",
      title: "A3.2-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000704",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000704",
      title: "A3.2-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000705",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000705",
      title: "A3.2-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000711",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000711",
      title: "A3.2-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000712",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000712",
      title: "A3.2-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000713",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000713",
      title: "A3.2-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000714",
      title: "A3.2-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000715",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000715",
      title: "A3.2-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000721",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000721",
      title: "A3.3-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000722",
      title: "A3.3-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000723",
      title: "A3.3-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000724",
      title: "A3.3-T A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000725",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000725",
      title: "A3.3-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000731",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000731",
      title: "A3.3-H A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000732",
      title: "A3.3-H A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000741",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000741",
      title: "A3.3-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000742",
      title: "A3.3-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000743",
      title: "A3.3-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000744",
      title: "A3.3-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000745",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000745",
      title: "A3.3-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000751",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000751",
      title: "A3.4-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000752",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000752",
      title: "A3.4-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000753",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000753",
      title: "A3.4-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000754",
      title: "A3.4-D A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000755",
      title: "A3.4-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000761",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000761",
      title: "A3.4-H A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000762",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000762",
      title: "A3.4-H A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000763",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000763",
      title: "A3.4-H A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000764",
      title: "A3.4-H A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000765",
      title: "A3.4-H A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000771",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000771",
      title: "A3.4-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000772",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000772",
      title: "A3.4-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000773",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000773",
      title: "A3.4-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000774",
      title: "A3.4-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000775",
      title: "A3.4-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000781",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000781",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000782",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000783",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000784",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000785",
      title: "A3.5-T A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000791",
      title: "A3.5-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000792",
      title: "A3.5-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000793",
      title: "A3.5-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000794",
      title: "A3.5-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000795",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000795",
      title: "A3.5-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000801",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000801",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000802",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000803",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000804",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000805",
      title: "A3.5-C A3 answer help",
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
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000811",
      title: "A3.6-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000812",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000812",
      title: "A3.6-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000813",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000813",
      title: "A3.6-D A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000814",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000814",
      title: "A3.6-D A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000815",
      title: "A3.6-D A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000821",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000821",
      title: "A3.6-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000822",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000822",
      title: "A3.6-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000823",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000823",
      title: "A3.6-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000824",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000824",
      title: "A3.6-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000825",
      title: "A3.6-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000831",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000831",
      title: "A3.7-H A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000832",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000832",
      title: "A3.7-H A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000833",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000833",
      title: "A3.7-H A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000834",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000834",
      title: "A3.7-H A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000835",
      title: "A3.7-H A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000841",
      title: "A3.7-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000842",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000842",
      title: "A3.7-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000843",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000843",
      title: "A3.7-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000844",
      title: "A3.7-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000845",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000845",
      title: "A3.7-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000851",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000851",
      title: "A3.8-A A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000852",
      title: "A3.8-A A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000853",
      title: "A3.8-A A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000861",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000861",
      title: "A3.8-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000862",
      title: "A3.8-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000863",
      title: "A3.8-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000864",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000864",
      title: "A3.8-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000865",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000865",
      title: "A3.8-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000871",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000871",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000872",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000873",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000873",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000874",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000875",
      title: "A3.9-A A3 answer help",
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
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000881",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000881",
      title: "A3.9-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000882",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000882",
      title: "A3.9-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000883",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000883",
      title: "A3.9-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000884",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000884",
      title: "A3.9-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000885",
      title: "A3.9-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000891",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000891",
      title: "A3.10-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000892",
      title: "A3.10-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000893",
      title: "A3.10-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000894",
      title: "A3.10-T A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000895",
      title: "A3.10-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000901",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000901",
      title: "A3.10-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000902",
      title: "A3.10-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000903",
      title: "A3.10-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000904",
      title: "A3.10-T A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000905",
      title: "A3.10-T A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000911",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000911",
      title: "A3.10-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000912",
      title: "A3.10-T A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000913",
      title: "A3.10-T A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000921",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000921",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000922",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000923",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000924",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000924",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000925",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000925",
      title: "A3.10-H A3 answer help",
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
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000931",
      title: "A3.10-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000932",
      title: "A3.10-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000933",
      title: "A3.10-C A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000934",
      title: "A3.10-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000935",
      title: "A3.10-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000941",
      title: "A3.11-P A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000942",
      title: "A3.11-P A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000951",
      title: "A3.11-C A3 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000952",
      title: "A3.11-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000961",
      title: "A3.12-H A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000962",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000962",
      title: "A3.12-H A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000971",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000971",
      title: "A3.12-C A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000972",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000972",
      title: "A3.12-C A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000981",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000981",
      title: "A3.13-A A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000982",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000982",
      title: "A3.13-A A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000983",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000983",
      title: "A3.13-A A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000991",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000991",
      title: "A3.P-Q A3 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000992",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000992",
      title: "A3.P-Q A3 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000993",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000993",
      title: "A3.P-Q A3 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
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
    id: "00000008-0000-4000-8000-000000000004",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "a3-boss",
    title: "A3 Boss Fight: Complex Numbers",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000004",
    questionIds: [
      "00000007-0000-4000-8000-000000000671",
      "00000007-0000-4000-8000-000000000672",
      "00000007-0000-4000-8000-000000000673",
      "00000007-0000-4000-8000-000000000674",
      "00000007-0000-4000-8000-000000000675",
      "00000007-0000-4000-8000-000000000681",
      "00000007-0000-4000-8000-000000000682",
      "00000007-0000-4000-8000-000000000683",
      "00000007-0000-4000-8000-000000000684",
      "00000007-0000-4000-8000-000000000685"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000005"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A3",
        note: "A3"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "A3.1-T#068",
      code: "A3.1-T",
      chapterCode: "A3",
      sectionCode: "A3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000671",
        "00000007-0000-4000-8000-000000000672",
        "00000007-0000-4000-8000-000000000673",
        "00000007-0000-4000-8000-000000000674",
        "00000007-0000-4000-8000-000000000675"
      ]
    },
    {
      leafKey: "A3.1-D#069",
      code: "A3.1-D",
      chapterCode: "A3",
      sectionCode: "A3.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000681",
        "00000007-0000-4000-8000-000000000682",
        "00000007-0000-4000-8000-000000000683",
        "00000007-0000-4000-8000-000000000684",
        "00000007-0000-4000-8000-000000000685"
      ]
    },
    {
      leafKey: "A3.2-T#070",
      code: "A3.2-T",
      chapterCode: "A3",
      sectionCode: "A3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000694",
        "00000007-0000-4000-8000-000000000695"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000691",
        "00000007-0000-4000-8000-000000000692",
        "00000007-0000-4000-8000-000000000693",
        "00000007-0000-4000-8000-000000000694",
        "00000007-0000-4000-8000-000000000695"
      ]
    },
    {
      leafKey: "A3.2-D#071",
      code: "A3.2-D",
      chapterCode: "A3",
      sectionCode: "A3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702",
        "00000007-0000-4000-8000-000000000703",
        "00000007-0000-4000-8000-000000000704",
        "00000007-0000-4000-8000-000000000705"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000701",
        "00000007-0000-4000-8000-000000000702",
        "00000007-0000-4000-8000-000000000703",
        "00000007-0000-4000-8000-000000000704",
        "00000007-0000-4000-8000-000000000705"
      ]
    },
    {
      leafKey: "A3.2-C#072",
      code: "A3.2-C",
      chapterCode: "A3",
      sectionCode: "A3.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000714",
        "00000007-0000-4000-8000-000000000715"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000711",
        "00000007-0000-4000-8000-000000000712",
        "00000007-0000-4000-8000-000000000713",
        "00000007-0000-4000-8000-000000000714",
        "00000007-0000-4000-8000-000000000715"
      ]
    },
    {
      leafKey: "A3.3-T#073",
      code: "A3.3-T",
      chapterCode: "A3",
      sectionCode: "A3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000724",
        "00000007-0000-4000-8000-000000000725"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000725"
      ]
    },
    {
      leafKey: "A3.3-H#074",
      code: "A3.3-H",
      chapterCode: "A3",
      sectionCode: "A3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732"
      ],
      questionKinds: ["free-form-latex", "free-form-latex"],
      questionCount: 2,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000731",
        "00000007-0000-4000-8000-000000000732"
      ]
    },
    {
      leafKey: "A3.3-C#075",
      code: "A3.3-C",
      chapterCode: "A3",
      sectionCode: "A3.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000744",
        "00000007-0000-4000-8000-000000000745"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000745"
      ]
    },
    {
      leafKey: "A3.4-D#076",
      code: "A3.4-D",
      chapterCode: "A3",
      sectionCode: "A3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
        "00000007-0000-4000-8000-000000000755"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000755"
      ]
    },
    {
      leafKey: "A3.4-H#077",
      code: "A3.4-H",
      chapterCode: "A3",
      sectionCode: "A3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
        "00000007-0000-4000-8000-000000000765"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000765"
      ]
    },
    {
      leafKey: "A3.4-C#078",
      code: "A3.4-C",
      chapterCode: "A3",
      sectionCode: "A3.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
        "00000007-0000-4000-8000-000000000775"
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
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000775"
      ]
    },
    {
      leafKey: "A3.5-T#079",
      code: "A3.5-T",
      chapterCode: "A3",
      sectionCode: "A3.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000781",
        "00000007-0000-4000-8000-000000000782",
        "00000007-0000-4000-8000-000000000783",
        "00000007-0000-4000-8000-000000000784",
        "00000007-0000-4000-8000-000000000785"
      ]
    },
    {
      leafKey: "A3.5-D#080",
      code: "A3.5-D",
      chapterCode: "A3",
      sectionCode: "A3.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000791",
        "00000007-0000-4000-8000-000000000792",
        "00000007-0000-4000-8000-000000000793",
        "00000007-0000-4000-8000-000000000794",
        "00000007-0000-4000-8000-000000000795"
      ]
    },
    {
      leafKey: "A3.5-C#081",
      code: "A3.5-C",
      chapterCode: "A3",
      sectionCode: "A3.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000804",
        "00000007-0000-4000-8000-000000000805"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "numeric",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000801",
        "00000007-0000-4000-8000-000000000802",
        "00000007-0000-4000-8000-000000000803",
        "00000007-0000-4000-8000-000000000804",
        "00000007-0000-4000-8000-000000000805"
      ]
    },
    {
      leafKey: "A3.6-D#082",
      code: "A3.6-D",
      chapterCode: "A3",
      sectionCode: "A3.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000814",
        "00000007-0000-4000-8000-000000000815"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "curve-sketching",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000811",
        "00000007-0000-4000-8000-000000000812",
        "00000007-0000-4000-8000-000000000813",
        "00000007-0000-4000-8000-000000000814",
        "00000007-0000-4000-8000-000000000815"
      ]
    },
    {
      leafKey: "A3.6-C#083",
      code: "A3.6-C",
      chapterCode: "A3",
      sectionCode: "A3.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823",
        "00000007-0000-4000-8000-000000000824",
        "00000007-0000-4000-8000-000000000825"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "curve-sketching",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000821",
        "00000007-0000-4000-8000-000000000822",
        "00000007-0000-4000-8000-000000000823",
        "00000007-0000-4000-8000-000000000824",
        "00000007-0000-4000-8000-000000000825"
      ]
    },
    {
      leafKey: "A3.7-H#084",
      code: "A3.7-H",
      chapterCode: "A3",
      sectionCode: "A3.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000834",
        "00000007-0000-4000-8000-000000000835"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833",
        "00000007-0000-4000-8000-000000000835"
      ]
    },
    {
      leafKey: "A3.7-C#085",
      code: "A3.7-C",
      chapterCode: "A3",
      sectionCode: "A3.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
        "00000007-0000-4000-8000-000000000845"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000845"
      ]
    },
    {
      leafKey: "A3.8-A#086",
      code: "A3.8-A",
      chapterCode: "A3",
      sectionCode: "A3.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853"
      ],
      questionKinds: ["free-form-latex", "free-form-latex", "mcq"],
      questionCount: 3,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000851",
        "00000007-0000-4000-8000-000000000852",
        "00000007-0000-4000-8000-000000000853"
      ]
    },
    {
      leafKey: "A3.8-C#087",
      code: "A3.8-C",
      chapterCode: "A3",
      sectionCode: "A3.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000864",
        "00000007-0000-4000-8000-000000000865"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000861",
        "00000007-0000-4000-8000-000000000862",
        "00000007-0000-4000-8000-000000000863",
        "00000007-0000-4000-8000-000000000864",
        "00000007-0000-4000-8000-000000000865"
      ]
    },
    {
      leafKey: "A3.9-A#088",
      code: "A3.9-A",
      chapterCode: "A3",
      sectionCode: "A3.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000874",
        "00000007-0000-4000-8000-000000000875"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000871",
        "00000007-0000-4000-8000-000000000872",
        "00000007-0000-4000-8000-000000000873",
        "00000007-0000-4000-8000-000000000874",
        "00000007-0000-4000-8000-000000000875"
      ]
    },
    {
      leafKey: "A3.9-C#089",
      code: "A3.9-C",
      chapterCode: "A3",
      sectionCode: "A3.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883",
        "00000007-0000-4000-8000-000000000884",
        "00000007-0000-4000-8000-000000000885"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "free-form-latex",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000881",
        "00000007-0000-4000-8000-000000000882",
        "00000007-0000-4000-8000-000000000883",
        "00000007-0000-4000-8000-000000000884",
        "00000007-0000-4000-8000-000000000885"
      ]
    },
    {
      leafKey: "A3.10-T#090",
      code: "A3.10-T",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000894",
        "00000007-0000-4000-8000-000000000895"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000895"
      ]
    },
    {
      leafKey: "A3.10-T#091",
      code: "A3.10-T",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000904",
        "00000007-0000-4000-8000-000000000905"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000905"
      ]
    },
    {
      leafKey: "A3.10-T#092",
      code: "A3.10-T",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000911",
        "00000007-0000-4000-8000-000000000912",
        "00000007-0000-4000-8000-000000000913"
      ],
      questionKinds: ["free-form-latex", "free-form-latex", "mcq"],
      questionCount: 3,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000911",
        "00000007-0000-4000-8000-000000000912",
        "00000007-0000-4000-8000-000000000913"
      ]
    },
    {
      leafKey: "A3.10-H#093",
      code: "A3.10-H",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922",
        "00000007-0000-4000-8000-000000000923",
        "00000007-0000-4000-8000-000000000924",
        "00000007-0000-4000-8000-000000000925"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922",
        "00000007-0000-4000-8000-000000000923",
        "00000007-0000-4000-8000-000000000925"
      ]
    },
    {
      leafKey: "A3.10-C#094",
      code: "A3.10-C",
      chapterCode: "A3",
      sectionCode: "A3.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932",
        "00000007-0000-4000-8000-000000000933",
        "00000007-0000-4000-8000-000000000934",
        "00000007-0000-4000-8000-000000000935"
      ],
      questionKinds: [
        "free-form-latex",
        "free-form-latex",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932",
        "00000007-0000-4000-8000-000000000933",
        "00000007-0000-4000-8000-000000000935"
      ]
    },
    {
      leafKey: "A3.11-P#095",
      code: "A3.11-P",
      chapterCode: "A3",
      sectionCode: "A3.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ],
      questionKinds: ["step-derivation", "free-form-latex"],
      questionCount: 2,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: ["00000007-0000-4000-8000-000000000942"]
    },
    {
      leafKey: "A3.11-C#096",
      code: "A3.11-C",
      chapterCode: "A3",
      sectionCode: "A3.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952"
      ],
      questionKinds: ["step-derivation", "free-form-latex"],
      questionCount: 2,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: ["00000007-0000-4000-8000-000000000952"]
    },
    {
      leafKey: "A3.12-H#097",
      code: "A3.12-H",
      chapterCode: "A3",
      sectionCode: "A3.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000961",
        "00000007-0000-4000-8000-000000000962"
      ]
    },
    {
      leafKey: "A3.12-C#098",
      code: "A3.12-C",
      chapterCode: "A3",
      sectionCode: "A3.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972"
      ],
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "complex-roots-loci",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 2,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000971",
        "00000007-0000-4000-8000-000000000972"
      ]
    },
    {
      leafKey: "A3.13-A#099",
      code: "A3.13-A",
      chapterCode: "A3",
      sectionCode: "A3.13",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000981",
        "00000007-0000-4000-8000-000000000982",
        "00000007-0000-4000-8000-000000000983"
      ]
    },
    {
      leafKey: "A3.P-Q#100",
      code: "A3.P-Q",
      chapterCode: "A3",
      sectionCode: "A3.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "A3 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000991",
        "00000007-0000-4000-8000-000000000992",
        "00000007-0000-4000-8000-000000000993"
      ]
    }
  ]
};
