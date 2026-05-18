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
        "Know the precise meaning and the conditions under which it applies. review of number systems N, Z, Q, R, C and the motivation for extending number systems. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.1 Number systems and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. nested number systems; closure motivation for complex numbers. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.1 Number systems and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. imaginary unit and standard complex form. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.2 Introduction to complex numbers and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. i with i^2 = -1; complex number a + bi. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.2 Introduction to complex numbers and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. identify real and imaginary parts; rewrite powers of i. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.2 Introduction to complex numbers and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.3 Arithmetic rules and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. [X] addition and multiplication laws for complex numbers. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.3 Arithmetic rules and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify complex arithmetic; divide by complex numbers using conjugates. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.3 Arithmetic rules and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.4 Real parts, imaginary parts, conjugates and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. equality of complex numbers by equality of real and imaginary parts. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.4 Real parts, imaginary parts, conjugates and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. manipulate conjugates; solve equations using real/imaginary parts. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.4 Real parts, imaginary parts, conjugates and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. the Argand diagram and complex numbers as plane points/vectors. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.5 Argand diagram and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. Argand diagram; real axis; imaginary axis. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.5 Argand diagram and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. plot complex numbers and geometric operations in the complex plane. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.5 Argand diagram and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.6 Polar form, modulus and argument and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.6 Polar form, modulus and argument and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.7 Properties and applications of polar form and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.7 Properties and applications of polar form and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Translate the situation into mathematical objects before applying the rule. derive and use trigonometric identities from complex exponentials/polar form. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.8 Trigonometric applications and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. express powers of sine/cosine; derive multiple-angle identities. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.8 Trigonometric applications and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Translate the situation into mathematical objects before applying the rule. complex loci as circles, lines, rays, sectors, and regions. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.9 Geometric applications and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.9 Geometric applications and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. roots, factors, polynomial division/factorisation, and real-coefficient constraints. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the precise meaning and the conditions under which it applies. roots and factors of polynomials. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. factorisation of polynomials with real coefficients. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Track the logical structure: assumption, transformation, and conclusion. appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.11 Proof by induction and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove formulae by induction. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.11 Proof by induction and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.12 Binomial theorem and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. expand binomials; identify coefficients; use binomial theorem in complex-number calculations. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.12 Binomial theorem and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Translate the situation into mathematical objects before applying the rule. Maple syntax for complex arithmetic, polar form, roots, and plotting. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.13 Complex numbers and Maple and is included as an exam-ready study unit for A3. Complex Numbers."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.P Problems for Chapter 3 and is included as an exam-ready study unit for A3. Complex Numbers."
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
      title: "A3.1-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. review of number systems N, Z, Q, R, C and the motivation for extending number systems. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.1 Number systems and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.1-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. nested number systems; closure motivation for complex numbers. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.1 Number systems and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.2-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. imaginary unit and standard complex form. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.2 Introduction to complex numbers and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.2-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. i with i^2 = -1; complex number a + bi. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.2 Introduction to complex numbers and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.2-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. identify real and imaginary parts; rewrite powers of i. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.2 Introduction to complex numbers and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.3-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.3 Arithmetic rules and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.3-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. [X] addition and multiplication laws for complex numbers. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.3 Arithmetic rules and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "A3.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. simplify complex arithmetic; divide by complex numbers using conjugates. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.3 Arithmetic rules and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.4-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.4 Real parts, imaginary parts, conjugates and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.4-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. equality of complex numbers by equality of real and imaginary parts. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.4 Real parts, imaginary parts, conjugates and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "A3.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. manipulate conjugates; solve equations using real/imaginary parts. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.4 Real parts, imaginary parts, conjugates and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.5-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. the Argand diagram and complex numbers as plane points/vectors. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.5 Argand diagram and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.5-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. Argand diagram; real axis; imaginary axis. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.5 Argand diagram and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. plot complex numbers and geometric operations in the complex plane. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.5 Argand diagram and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.6-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.6 Polar form, modulus and argument and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.6 Polar form, modulus and argument and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.7-H Theorem/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.7 Properties and applications of polar form and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "A3.7-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.7 Properties and applications of polar form and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.8-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. derive and use trigonometric identities from complex exponentials/polar form. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.8 Trigonometric applications and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "model\\to result",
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
      title: "A3.8-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. express powers of sine/cosine; derive multiple-angle identities. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.8 Trigonometric applications and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.9-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. complex loci as circles, lines, rays, sectors, and regions. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.9 Geometric applications and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "model\\to result",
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
      title: "A3.9-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.9 Geometric applications and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.10-T Topic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. roots, factors, polynomial division/factorisation, and real-coefficient constraints. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.10-T Subtopic",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. roots and factors of polynomials. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "A3.10-T Subtopic",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. factorisation of polynomials with real coefficients. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "A3.10-H Theorem/proposition family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "A3.10-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.10 Complex polynomials and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.11-P Proof topic",
      bodyMarkdown:
        "Track the logical structure: assumption, transformation, and conclusion. appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.11 Proof by induction and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "\\therefore Q",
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
      title: "A3.11-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove formulae by induction. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.11 Proof by induction and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.12-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.12 Binomial theorem and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "A3.12-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. expand binomials; identify coefficients; use binomial theorem in complex-number calculations. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.12 Binomial theorem and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "A3.13-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. Maple syntax for complex arithmetic, polar form, roots, and plotting. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.13 Complex numbers and Maple and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "model\\to result",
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
      title: "A3.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. Core method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding. Formal anchor: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$. Common trap: Forgetting that arguments are multi-valued modulo 2\\pi. Exam move: Convert to polar/exponential form for powers, roots, and loci. This lesson is tied to A3.P Problems for Chapter 3 and is included as an exam-ready study unit for A3. Complex Numbers.",
      bodyLatex: "answer",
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
      title: "Worked example for A3.1-T",
      promptMarkdown:
        "Use the notes' topic material to handle: review of number systems N, Z, Q, R, C and the motivation for extending number systems.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.1 Number systems.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.1-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: nested number systems; closure motivation for complex numbers.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.1 Number systems.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.2-T",
      promptMarkdown:
        "Use the notes' topic material to handle: imaginary unit and standard complex form.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.2 Introduction to complex numbers.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.2-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: i with i^2 = -1; complex number a + bi.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.2 Introduction to complex numbers.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.2-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: identify real and imaginary parts; rewrite powers of i.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.2 Introduction to complex numbers.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.3-T",
      promptMarkdown:
        "Use the notes' topic material to handle: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.3 Arithmetic rules.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.3-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: [X] addition and multiplication laws for complex numbers.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A3.3 Arithmetic rules.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: simplify complex arithmetic; divide by complex numbers using conjugates.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.3 Arithmetic rules.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.4-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.4-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: equality of complex numbers by equality of real and imaginary parts.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: manipulate conjugates; solve equations using real/imaginary parts.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.5-T",
      promptMarkdown:
        "Use the notes' topic material to handle: the Argand diagram and complex numbers as plane points/vectors.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.5 Argand diagram.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.5-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: Argand diagram; real axis; imaginary axis.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.5 Argand diagram.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: plot complex numbers and geometric operations in the complex plane.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.5 Argand diagram.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.6-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.6 Polar form, modulus and argument.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.6 Polar form, modulus and argument.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.7-H",
      promptMarkdown:
        "Use the notes' theorem/formula family material to handle: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A3.7 Properties and applications of polar form.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.7-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.7 Properties and applications of polar form.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.8-A",
      promptMarkdown:
        "Use the notes' application material to handle: derive and use trigonometric identities from complex exponentials/polar form.",
      stepsMarkdown: [
        "Identify the item as a application task from A3.8 Trigonometric applications.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.8-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: express powers of sine/cosine; derive multiple-angle identities.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.8 Trigonometric applications.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.9-A",
      promptMarkdown:
        "Use the notes' application material to handle: complex loci as circles, lines, rays, sectors, and regions.",
      stepsMarkdown: [
        "Identify the item as a application task from A3.9 Geometric applications.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.9-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.9 Geometric applications.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.10-T",
      promptMarkdown:
        "Use the notes' topic material to handle: roots, factors, polynomial division/factorisation, and real-coefficient constraints.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.10 Complex polynomials.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.10-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: roots and factors of polynomials.",
      stepsMarkdown: [
        "Identify the item as a definition task from A3.10 Complex polynomials.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.10-T",
      promptMarkdown:
        "Use the notes' subtopic material to handle: factorisation of polynomials with real coefficients.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A3.10 Complex polynomials.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.10-H",
      promptMarkdown:
        "Use the notes' theorem/proposition family material to handle: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A3.10 Complex polynomials.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.10-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.10 Complex polynomials.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.11-P",
      promptMarkdown:
        "Use the notes' proof topic material to handle: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns.",
      stepsMarkdown: [
        "Identify the item as a proof task from A3.11 Proof by induction.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant proof, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.11-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: prove formulae by induction.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.11 Proof by induction.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.12-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use.",
      stepsMarkdown: [
        "Identify the item as a theorem task from A3.12 Binomial theorem.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.12-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: expand binomials; identify coefficients; use binomial theorem in complex-number calculations.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.12 Binomial theorem.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.13-A",
      promptMarkdown:
        "Use the notes' application material to handle: Maple syntax for complex arithmetic, polar form, roots, and plotting.",
      stepsMarkdown: [
        "Identify the item as a application task from A3.13 Complex numbers and Maple.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for A3.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple.",
      stepsMarkdown: [
        "Identify the item as a computation task from A3.P Problems for Chapter 3.",
        "Write the formal anchor first: $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$.",
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Convert to polar/exponential form for powers, roots, and loci."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
        "Typed LaTeX answer. A3.1-T: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.1-T as a definition study unit: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-T", "exam-style"],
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
        "Exam-style computation. A3.1-T: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.1-T as a definition study unit: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-T", "exam-style"],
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
        "Concept discrimination. A3.1-T: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000673-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000673-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000673-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000673-3"]
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.1-T as a definition study unit: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-T", "exam-style"],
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
        "Typed LaTeX answer. A3.1-T: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.1-T as a definition study unit: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-T", "exam-style"],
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
        "Typed LaTeX answer. A3.1-T: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.1-T as a definition study unit: review of number systems N, Z, Q, R, C and the motivation for extending number systems. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-T"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-T", "exam-style"],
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
        "Typed LaTeX answer. A3.1-D: nested number systems; closure motivation for complex numbers. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.1-D as a definition study unit: nested number systems; closure motivation for complex numbers. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-D", "exam-style"],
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
        "Exam-style computation. A3.1-D: nested number systems; closure motivation for complex numbers. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.1-D as a definition study unit: nested number systems; closure motivation for complex numbers. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-D", "exam-style"],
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
        "Concept discrimination. A3.1-D: nested number systems; closure motivation for complex numbers. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000683-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000683-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000683-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000683-3"]
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.1-D as a definition study unit: nested number systems; closure motivation for complex numbers. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-D", "exam-style"],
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
        "Typed LaTeX answer. A3.1-D: nested number systems; closure motivation for complex numbers. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.1-D as a definition study unit: nested number systems; closure motivation for complex numbers. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-D", "exam-style"],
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
        "Typed LaTeX answer. A3.1-D: nested number systems; closure motivation for complex numbers. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.1 Number systems.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.1-D as a definition study unit: nested number systems; closure motivation for complex numbers. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.1",
          note: "A3.1-D"
        }
      ],
      tags: ["A3", "A3.1", "definition", "A3.1-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.2-T: imaginary unit and standard complex form. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-T as a definition study unit: imaginary unit and standard complex form. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-T", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.2-T: imaginary unit and standard complex form. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-T as a definition study unit: imaginary unit and standard complex form. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-T", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.2-T: imaginary unit and standard complex form. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000693-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000693-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000693-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000693-3"]
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.2-T as a definition study unit: imaginary unit and standard complex form. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000694",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000070",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.2-T: imaginary unit and standard complex form. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-T as a definition study unit: imaginary unit and standard complex form. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-T", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.2-T: imaginary unit and standard complex form. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-T as a definition study unit: imaginary unit and standard complex form. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-T"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-T", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.2-D: i with i^2 = -1; complex number a + bi. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-D as a definition study unit: i with i^2 = -1; complex number a + bi. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-D", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.2-D: i with i^2 = -1; complex number a + bi. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-D as a definition study unit: i with i^2 = -1; complex number a + bi. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-D", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.2-D: i with i^2 = -1; complex number a + bi. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000703-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000703-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000703-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000703-3"]
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.2-D as a definition study unit: i with i^2 = -1; complex number a + bi. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000704",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000071",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.2-D: i with i^2 = -1; complex number a + bi. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-D as a definition study unit: i with i^2 = -1; complex number a + bi. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.2-D: i with i^2 = -1; complex number a + bi. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-D as a definition study unit: i with i^2 = -1; complex number a + bi. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-D"
        }
      ],
      tags: ["A3", "A3.2", "definition", "A3.2-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.2-C: identify real and imaginary parts; rewrite powers of i. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-C as a computation study unit: identify real and imaginary parts; rewrite powers of i. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: ["A3", "A3.2", "computation", "A3.2-C", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.2-C: identify real and imaginary parts; rewrite powers of i. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-C as a computation study unit: identify real and imaginary parts; rewrite powers of i. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: ["A3", "A3.2", "computation", "A3.2-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.2-C: identify real and imaginary parts; rewrite powers of i. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000713-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000713-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000713-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000713-3"]
      },
      hints: [
        "Use the computation role and the section A3.2 Introduction to complex numbers.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.2-C as a computation study unit: identify real and imaginary parts; rewrite powers of i. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: ["A3", "A3.2", "computation", "A3.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000714",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000072",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.2-C: identify real and imaginary parts; rewrite powers of i. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-C as a computation study unit: identify real and imaginary parts; rewrite powers of i. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: ["A3", "A3.2", "computation", "A3.2-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.2-C: identify real and imaginary parts; rewrite powers of i. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.2 Introduction to complex numbers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.2-C as a computation study unit: identify real and imaginary parts; rewrite powers of i. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.2",
          note: "A3.2-C"
        }
      ],
      tags: ["A3", "A3.2", "computation", "A3.2-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.3-T: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-T as a definition study unit: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: ["A3", "A3.3", "definition", "A3.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000722",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. A3.3-T: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-T as a definition study unit: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: ["A3", "A3.3", "definition", "A3.3-T", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.3-T: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000723-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000723-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000723-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000723-3"]
      },
      hints: [
        "Use the definition role and the section A3.3 Arithmetic rules.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.3-T as a definition study unit: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: ["A3", "A3.3", "definition", "A3.3-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000724",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000073",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.3-T: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-T as a definition study unit: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: ["A3", "A3.3", "definition", "A3.3-T", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.3-T: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-T as a definition study unit: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-T"
        }
      ],
      tags: ["A3", "A3.3", "definition", "A3.3-T", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.3-H: [X] addition and multiplication laws for complex numbers. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-H as a theorem study unit: [X] addition and multiplication laws for complex numbers. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      tags: ["A3", "A3.3", "theorem", "A3.3-H", "exam-style"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000732",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000074",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown:
        "Exam-style computation. A3.3-H: [X] addition and multiplication laws for complex numbers. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "8",
      validation: {
        kind: "numeric",
        expected: 8,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-H as a theorem study unit: [X] addition and multiplication laws for complex numbers. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-H"
        }
      ],
      tags: ["A3", "A3.3", "theorem", "A3.3-H", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.3-C: simplify complex arithmetic; divide by complex numbers using conjugates. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-C as a computation study unit: simplify complex arithmetic; divide by complex numbers using conjugates. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: ["A3", "A3.3", "computation", "A3.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000742",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. A3.3-C: simplify complex arithmetic; divide by complex numbers using conjugates. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-C as a computation study unit: simplify complex arithmetic; divide by complex numbers using conjugates. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: ["A3", "A3.3", "computation", "A3.3-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.3-C: simplify complex arithmetic; divide by complex numbers using conjugates. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000743-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000743-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000743-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000743-3"]
      },
      hints: [
        "Use the computation role and the section A3.3 Arithmetic rules.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.3-C as a computation study unit: simplify complex arithmetic; divide by complex numbers using conjugates. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: ["A3", "A3.3", "computation", "A3.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000744",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000075",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.3-C: simplify complex arithmetic; divide by complex numbers using conjugates. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-C as a computation study unit: simplify complex arithmetic; divide by complex numbers using conjugates. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: ["A3", "A3.3", "computation", "A3.3-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.3-C: simplify complex arithmetic; divide by complex numbers using conjugates. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.3 Arithmetic rules.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.3-C as a computation study unit: simplify complex arithmetic; divide by complex numbers using conjugates. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.3",
          note: "A3.3-C"
        }
      ],
      tags: ["A3", "A3.3", "computation", "A3.3-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.4-D: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-D as a definition study unit: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: ["A3", "A3.4", "definition", "A3.4-D", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.4-D: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-D as a definition study unit: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: ["A3", "A3.4", "definition", "A3.4-D", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.4-D: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000753-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000753-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000753-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000753-3"]
      },
      hints: [
        "Use the definition role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.4-D as a definition study unit: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: ["A3", "A3.4", "definition", "A3.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000754",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.4-D: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-D as a definition study unit: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: ["A3", "A3.4", "definition", "A3.4-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000755",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000076",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.4-D: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-D as a definition study unit: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-D"
        }
      ],
      tags: ["A3", "A3.4", "definition", "A3.4-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.4-H: equality of complex numbers by equality of real and imaginary parts. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-H as a theorem study unit: equality of complex numbers by equality of real and imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.4-H: equality of complex numbers by equality of real and imaginary parts. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-H as a theorem study unit: equality of complex numbers by equality of real and imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.4-H: equality of complex numbers by equality of real and imaginary parts. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000763-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000763-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000763-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000763-3"]
      },
      hints: [
        "Use the theorem role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.4-H as a theorem study unit: equality of complex numbers by equality of real and imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000764",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.4-H: equality of complex numbers by equality of real and imaginary parts. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-H as a theorem study unit: equality of complex numbers by equality of real and imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000765",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000077",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.4-H: equality of complex numbers by equality of real and imaginary parts. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-H as a theorem study unit: equality of complex numbers by equality of real and imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-H"
        }
      ],
      tags: ["A3", "A3.4", "theorem", "A3.4-H", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.4-C: manipulate conjugates; solve equations using real/imaginary parts. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-C as a computation study unit: manipulate conjugates; solve equations using real/imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: ["A3", "A3.4", "computation", "A3.4-C", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.4-C: manipulate conjugates; solve equations using real/imaginary parts. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-C as a computation study unit: manipulate conjugates; solve equations using real/imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: ["A3", "A3.4", "computation", "A3.4-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.4-C: manipulate conjugates; solve equations using real/imaginary parts. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000773-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000773-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000773-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000773-3"]
      },
      hints: [
        "Use the computation role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.4-C as a computation study unit: manipulate conjugates; solve equations using real/imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: ["A3", "A3.4", "computation", "A3.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000774",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.4-C: manipulate conjugates; solve equations using real/imaginary parts. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-C as a computation study unit: manipulate conjugates; solve equations using real/imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: ["A3", "A3.4", "computation", "A3.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000775",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000078",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.4-C: manipulate conjugates; solve equations using real/imaginary parts. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.4 Real parts, imaginary parts, conjugates.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.4-C as a computation study unit: manipulate conjugates; solve equations using real/imaginary parts. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.4",
          note: "A3.4-C"
        }
      ],
      tags: ["A3", "A3.4", "computation", "A3.4-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.5-T: the Argand diagram and complex numbers as plane points/vectors. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-T as a definition study unit: the Argand diagram and complex numbers as plane points/vectors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000782",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.5-T: the Argand diagram and complex numbers as plane points/vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-T as a definition study unit: the Argand diagram and complex numbers as plane points/vectors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-T", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.5-T: the Argand diagram and complex numbers as plane points/vectors. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000783-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000783-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000783-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000783-3"]
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.5-T as a definition study unit: the Argand diagram and complex numbers as plane points/vectors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000784",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.5-T: the Argand diagram and complex numbers as plane points/vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-T as a definition study unit: the Argand diagram and complex numbers as plane points/vectors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000785",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000079",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.5-T: the Argand diagram and complex numbers as plane points/vectors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-T as a definition study unit: the Argand diagram and complex numbers as plane points/vectors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-T"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-T", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.5-D: Argand diagram; real axis; imaginary axis. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-D as a definition study unit: Argand diagram; real axis; imaginary axis. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000792",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. A3.5-D: Argand diagram; real axis; imaginary axis. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-D as a definition study unit: Argand diagram; real axis; imaginary axis. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-D", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.5-D: Argand diagram; real axis; imaginary axis. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000793-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000793-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000793-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000793-3"]
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.5-D as a definition study unit: Argand diagram; real axis; imaginary axis. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000794",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000080",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.5-D: Argand diagram; real axis; imaginary axis. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-D as a definition study unit: Argand diagram; real axis; imaginary axis. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.5-D: Argand diagram; real axis; imaginary axis. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-D as a definition study unit: Argand diagram; real axis; imaginary axis. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-D"
        }
      ],
      tags: ["A3", "A3.5", "definition", "A3.5-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.5-C: plot complex numbers and geometric operations in the complex plane. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-C as a computation study unit: plot complex numbers and geometric operations in the complex plane. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: ["A3", "A3.5", "computation", "A3.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000802",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.5-C: plot complex numbers and geometric operations in the complex plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-C as a computation study unit: plot complex numbers and geometric operations in the complex plane. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: ["A3", "A3.5", "computation", "A3.5-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.5-C: plot complex numbers and geometric operations in the complex plane. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000803-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000803-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000803-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000803-3"]
      },
      hints: [
        "Use the computation role and the section A3.5 Argand diagram.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.5-C as a computation study unit: plot complex numbers and geometric operations in the complex plane. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: ["A3", "A3.5", "computation", "A3.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000804",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.5-C: plot complex numbers and geometric operations in the complex plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-C as a computation study unit: plot complex numbers and geometric operations in the complex plane. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: ["A3", "A3.5", "computation", "A3.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000805",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000081",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.5-C: plot complex numbers and geometric operations in the complex plane. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.5 Argand diagram.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.5-C as a computation study unit: plot complex numbers and geometric operations in the complex plane. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.5",
          note: "A3.5-C"
        }
      ],
      tags: ["A3", "A3.5", "computation", "A3.5-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.6-D: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.6 Polar form, modulus and argument.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.6-D as a definition study unit: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: ["A3", "A3.6", "definition", "A3.6-D", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.6-D: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.6 Polar form, modulus and argument.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.6-D as a definition study unit: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: ["A3", "A3.6", "definition", "A3.6-D", "exam-style"],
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
        "Concept discrimination. A3.6-D: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000813-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000813-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000813-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000813-3"]
      },
      hints: [
        "Use the definition role and the section A3.6 Polar form, modulus and argument.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.6-D as a definition study unit: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: ["A3", "A3.6", "definition", "A3.6-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.6-D: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.6 Polar form, modulus and argument.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.6-D as a definition study unit: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: ["A3", "A3.6", "definition", "A3.6-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000815",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000082",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.6-D: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.6 Polar form, modulus and argument.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.6-D as a definition study unit: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-D"
        }
      ],
      tags: ["A3", "A3.6", "definition", "A3.6-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.6-C: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.6 Polar form, modulus and argument.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.6-C as a computation study unit: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: ["A3", "A3.6", "computation", "A3.6-C", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.6-C: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.6 Polar form, modulus and argument.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.6-C as a computation study unit: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: ["A3", "A3.6", "computation", "A3.6-C", "exam-style"],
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
        "Concept discrimination. A3.6-C: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000823-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000823-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000823-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000823-3"]
      },
      hints: [
        "Use the computation role and the section A3.6 Polar form, modulus and argument.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.6-C as a computation study unit: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: ["A3", "A3.6", "computation", "A3.6-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.6-C: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.6 Polar form, modulus and argument.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.6-C as a computation study unit: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: ["A3", "A3.6", "computation", "A3.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000825",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000083",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.6-C: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.6 Polar form, modulus and argument.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.6-C as a computation study unit: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.6",
          note: "A3.6-C"
        }
      ],
      tags: ["A3", "A3.6", "computation", "A3.6-C", "exam-style"],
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
        "Typed LaTeX answer. A3.7-H: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A3.7 Properties and applications of polar form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.7-H as a theorem study unit: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.7-H: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A3.7 Properties and applications of polar form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.7-H as a theorem study unit: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.7-H: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000833-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000833-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000833-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000833-3"]
      },
      hints: [
        "Use the theorem role and the section A3.7 Properties and applications of polar form.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.7-H as a theorem study unit: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. A3.7-H: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000004032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A3.7 Properties and applications of polar form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.7-H as a theorem study unit: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000835",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000084",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A3.7-H: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000004042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A3.7 Properties and applications of polar form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.7-H as a theorem study unit: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-H"
        }
      ],
      tags: ["A3", "A3.7", "theorem", "A3.7-H", "exam-style"],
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
        "Typed LaTeX answer. A3.7-C: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.7 Properties and applications of polar form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.7-C as a computation study unit: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: ["A3", "A3.7", "computation", "A3.7-C", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.7-C: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.7 Properties and applications of polar form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.7-C as a computation study unit: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: ["A3", "A3.7", "computation", "A3.7-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.7-C: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000843-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000843-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000843-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000843-3"]
      },
      hints: [
        "Use the computation role and the section A3.7 Properties and applications of polar form.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.7-C as a computation study unit: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: ["A3", "A3.7", "computation", "A3.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000844",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000085",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.7-C: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.7 Properties and applications of polar form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.7-C as a computation study unit: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: ["A3", "A3.7", "computation", "A3.7-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.7-C: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.7 Properties and applications of polar form.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.7-C as a computation study unit: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.7",
          note: "A3.7-C"
        }
      ],
      tags: ["A3", "A3.7", "computation", "A3.7-C", "exam-style"],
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
        "Typed LaTeX answer. A3.8-A: derive and use trigonometric identities from complex exponentials/polar form. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A3.8 Trigonometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.8-A as a application study unit: derive and use trigonometric identities from complex exponentials/polar form. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      tags: ["A3", "A3.8", "application", "A3.8-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000852",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000086",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. A3.8-A: derive and use trigonometric identities from complex exponentials/polar form. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "7",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A3.8 Trigonometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.8-A as a application study unit: derive and use trigonometric identities from complex exponentials/polar form. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      tags: ["A3", "A3.8", "application", "A3.8-A", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.8-A: derive and use trigonometric identities from complex exponentials/polar form. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000853-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000853-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000853-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000853-3"]
      },
      hints: [
        "Use the application role and the section A3.8 Trigonometric applications.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.8-A as a application study unit: derive and use trigonometric identities from complex exponentials/polar form. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-A"
        }
      ],
      tags: ["A3", "A3.8", "application", "A3.8-A", "exam-style"],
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
        "Typed LaTeX answer. A3.8-C: express powers of sine/cosine; derive multiple-angle identities. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.8 Trigonometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.8-C as a computation study unit: express powers of sine/cosine; derive multiple-angle identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: ["A3", "A3.8", "computation", "A3.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000862",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000087",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. A3.8-C: express powers of sine/cosine; derive multiple-angle identities. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.8 Trigonometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.8-C as a computation study unit: express powers of sine/cosine; derive multiple-angle identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: ["A3", "A3.8", "computation", "A3.8-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.8-C: express powers of sine/cosine; derive multiple-angle identities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000863-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000863-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000863-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000863-3"]
      },
      hints: [
        "Use the computation role and the section A3.8 Trigonometric applications.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.8-C as a computation study unit: express powers of sine/cosine; derive multiple-angle identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: ["A3", "A3.8", "computation", "A3.8-C", "exam-style"],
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
        "Typed LaTeX answer. A3.8-C: express powers of sine/cosine; derive multiple-angle identities. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.8 Trigonometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.8-C as a computation study unit: express powers of sine/cosine; derive multiple-angle identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: ["A3", "A3.8", "computation", "A3.8-C", "exam-style"],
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
        "Typed LaTeX answer. A3.8-C: express powers of sine/cosine; derive multiple-angle identities. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.8 Trigonometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.8-C as a computation study unit: express powers of sine/cosine; derive multiple-angle identities. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.8",
          note: "A3.8-C"
        }
      ],
      tags: ["A3", "A3.8", "computation", "A3.8-C", "exam-style"],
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
        "Typed LaTeX answer. A3.9-A: complex loci as circles, lines, rays, sectors, and regions. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A3.9 Geometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.9-A as a application study unit: complex loci as circles, lines, rays, sectors, and regions. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: ["A3", "A3.9", "application", "A3.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000872",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.9-A: complex loci as circles, lines, rays, sectors, and regions. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A3.9 Geometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.9-A as a application study unit: complex loci as circles, lines, rays, sectors, and regions. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: ["A3", "A3.9", "application", "A3.9-A", "exam-style"],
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
        "Concept discrimination. A3.9-A: complex loci as circles, lines, rays, sectors, and regions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000873-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000873-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000873-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000873-3"]
      },
      hints: [
        "Use the application role and the section A3.9 Geometric applications.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.9-A as a application study unit: complex loci as circles, lines, rays, sectors, and regions. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: ["A3", "A3.9", "application", "A3.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000874",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.9-A: complex loci as circles, lines, rays, sectors, and regions. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 4, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A3.9 Geometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.9-A as a application study unit: complex loci as circles, lines, rays, sectors, and regions. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,4,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: ["A3", "A3.9", "application", "A3.9-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000088",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.9-A: complex loci as circles, lines, rays, sectors, and regions. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 5, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A3.9 Geometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.9-A as a application study unit: complex loci as circles, lines, rays, sectors, and regions. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,5,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-A"
        }
      ],
      tags: ["A3", "A3.9", "application", "A3.9-A", "exam-style"],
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
        "Typed LaTeX answer. A3.9-C: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.9 Geometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.9-C as a computation study unit: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: ["A3", "A3.9", "computation", "A3.9-C", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.9-C: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.9 Geometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.9-C as a computation study unit: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: ["A3", "A3.9", "computation", "A3.9-C", "exam-style"],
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
        "Concept discrimination. A3.9-C: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000883-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000883-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000883-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000883-3"]
      },
      hints: [
        "Use the computation role and the section A3.9 Geometric applications.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.9-C as a computation study unit: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: ["A3", "A3.9", "computation", "A3.9-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.9-C: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.9 Geometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.9-C as a computation study unit: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: ["A3", "A3.9", "computation", "A3.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000885",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000089",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.9-C: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.9 Geometric applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.9-C as a computation study unit: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.9",
          note: "A3.9-C"
        }
      ],
      tags: ["A3", "A3.9", "computation", "A3.9-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.10-T: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000892",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. A3.10-T: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.10-T: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000893-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000893-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000893-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000893-3"]
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000894",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.10-T: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000895",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000090",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.10-T: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots, factors, polynomial division/factorisation, and real-coefficient constraints. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.10-T: roots and factors of polynomials. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots and factors of polynomials. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000902",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. A3.10-T: roots and factors of polynomials. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots and factors of polynomials. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.10-T: roots and factors of polynomials. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000903-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000903-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000903-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000903-3"]
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots and factors of polynomials. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000904",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.10-T: roots and factors of polynomials. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots and factors of polynomials. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000905",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000091",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.10-T: roots and factors of polynomials. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a definition study unit: roots and factors of polynomials. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "definition", "A3.10-T", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.10-T: factorisation of polynomials with real coefficients. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a theorem study unit: factorisation of polynomials with real coefficients. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-T", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000912",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000092",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. A3.10-T: factorisation of polynomials with real coefficients. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "7",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-T as a theorem study unit: factorisation of polynomials with real coefficients. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-T", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.10-T: factorisation of polynomials with real coefficients. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000913-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000913-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000913-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000913-3"]
      },
      hints: [
        "Use the theorem role and the section A3.10 Complex polynomials.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.10-T as a theorem study unit: factorisation of polynomials with real coefficients. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-T"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-T", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.10-H: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-H as a theorem study unit: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000922",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      kind: "vector",
      difficulty: 1,
      promptMarkdown:
        "Vector answer. A3.10-H: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [1, 2, 4],
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-H as a theorem study unit: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(1,2,4)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.10-H: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000923-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000923-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000923-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000923-3"]
      },
      hints: [
        "Use the theorem role and the section A3.10 Complex polynomials.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.10-H as a theorem study unit: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. A3.10-H: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000004032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-H as a theorem study unit: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000925",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000093",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. A3.10-H: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000004041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000004042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-H as a theorem study unit: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-H"
        }
      ],
      tags: ["A3", "A3.10", "theorem", "A3.10-H", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. A3.10-C: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-C as a computation study unit: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: ["A3", "A3.10", "computation", "A3.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000932",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Exam-style computation. A3.10-C: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "6",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-C as a computation study unit: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: ["A3", "A3.10", "computation", "A3.10-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.10-C: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000933-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000933-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000933-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000933-3"]
      },
      hints: [
        "Use the computation role and the section A3.10 Complex polynomials.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.10-C as a computation study unit: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: ["A3", "A3.10", "computation", "A3.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000934",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.10-C: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-C as a computation study unit: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: ["A3", "A3.10", "computation", "A3.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000935",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000094",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. A3.10-C: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.10 Complex polynomials.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.10-C as a computation study unit: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.10",
          note: "A3.10-C"
        }
      ],
      tags: ["A3", "A3.10", "computation", "A3.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000941",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "Typed LaTeX answer. A3.11-P: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the proof role and the section A3.11 Proof by induction.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.11-P as a proof study unit: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      tags: ["A3", "A3.11", "proof", "A3.11-P", "exam-style"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000942",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000095",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown:
        "Exam-style computation. A3.11-P: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "8",
      validation: {
        kind: "numeric",
        expected: 8,
        tolerance: 0.001
      },
      hints: [
        "Use the proof role and the section A3.11 Proof by induction.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.11-P as a proof study unit: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-P"
        }
      ],
      tags: ["A3", "A3.11", "proof", "A3.11-P", "exam-style"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      kind: "free-form-latex",
      difficulty: 3,
      promptMarkdown:
        "Typed LaTeX answer. A3.11-C: prove formulae by induction. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.11 Proof by induction.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.11-C as a computation study unit: prove formulae by induction. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      tags: ["A3", "A3.11", "computation", "A3.11-C", "exam-style"],
      isExtension: true
    },
    {
      id: "00000007-0000-4000-8000-000000000952",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000004",
      subTopicId: "00000003-0000-4000-8000-000000000096",
      kind: "numeric",
      difficulty: 3,
      promptMarkdown:
        "Exam-style computation. A3.11-C: prove formulae by induction. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "8",
      validation: {
        kind: "numeric",
        expected: 8,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.11 Proof by induction.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.11-C as a computation study unit: prove formulae by induction. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.11",
          note: "A3.11-C"
        }
      ],
      tags: ["A3", "A3.11", "computation", "A3.11-C", "exam-style"],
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
        "Typed LaTeX answer. A3.12-H: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section A3.12 Binomial theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.12-H as a theorem study unit: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      tags: ["A3", "A3.12", "theorem", "A3.12-H", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.12-H: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "8",
      validation: {
        kind: "numeric",
        expected: 8,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section A3.12 Binomial theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.12-H as a theorem study unit: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-H"
        }
      ],
      tags: ["A3", "A3.12", "theorem", "A3.12-H", "exam-style"],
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
        "Typed LaTeX answer. A3.12-C: expand binomials; identify coefficients; use binomial theorem in complex-number calculations. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.12 Binomial theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.12-C as a computation study unit: expand binomials; identify coefficients; use binomial theorem in complex-number calculations. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      tags: ["A3", "A3.12", "computation", "A3.12-C", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. A3.12-C: expand binomials; identify coefficients; use binomial theorem in complex-number calculations. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "8",
      validation: {
        kind: "numeric",
        expected: 8,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.12 Binomial theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.12-C as a computation study unit: expand binomials; identify coefficients; use binomial theorem in complex-number calculations. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "8",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.12",
          note: "A3.12-C"
        }
      ],
      tags: ["A3", "A3.12", "computation", "A3.12-C", "exam-style"],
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
        "Typed LaTeX answer. A3.13-A: Maple syntax for complex arithmetic, polar form, roots, and plotting. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A3.13 Complex numbers and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.13-A as a application study unit: Maple syntax for complex arithmetic, polar form, roots, and plotting. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      tags: ["A3", "A3.13", "application", "A3.13-A", "exam-style"],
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
        "Exam-style computation. A3.13-A: Maple syntax for complex arithmetic, polar form, roots, and plotting. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "7",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A3.13 Complex numbers and Maple.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.13-A as a application study unit: Maple syntax for complex arithmetic, polar form, roots, and plotting. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      tags: ["A3", "A3.13", "application", "A3.13-A", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.13-A: Maple syntax for complex arithmetic, polar form, roots, and plotting. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000983-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000983-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000983-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000983-3"]
      },
      hints: [
        "Use the application role and the section A3.13 Complex numbers and Maple.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.13-A as a application study unit: Maple syntax for complex arithmetic, polar form, roots, and plotting. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.13",
          note: "A3.13-A"
        }
      ],
      tags: ["A3", "A3.13", "application", "A3.13-A", "exam-style"],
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
        "Typed LaTeX answer. A3.P-Q: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. Convert to polar/exponential form for powers, roots, and loci.",
      promptLatex: "z=re^{i\\theta}",
      validation: {
        kind: "latex",
        acceptedLatex: ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A3.P Problems for Chapter 3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.P-Q as a computation study unit: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      tags: ["A3", "A3.P", "computation", "A3.P-Q", "exam-style"],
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
        "Exam-style computation. A3.P-Q: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "7",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A3.P Problems for Chapter 3.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A3.P-Q as a computation study unit: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      tags: ["A3", "A3.P", "computation", "A3.P-Q", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. A3.P-Q: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000993-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding."
        },
        {
          id: "00000007-0000-4000-8000-000000000993-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000993-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000993-3"]
      },
      hints: [
        "Use the computation role and the section A3.P Problems for Chapter 3.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A3.P-Q as a computation study unit: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. Start from $z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}$, apply the chapter method (Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.), and avoid the common trap: Forgetting that arguments are multi-valued modulo 2\\pi.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "r(\\cos\\theta+i\\sin\\theta)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A3.P",
          note: "A3.P-Q"
        }
      ],
      tags: ["A3", "A3.P", "computation", "A3.P-Q", "exam-style"],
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
        "Use the complex roots and loci lab to connect the visual model to the formal chapter method.",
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
        "Use the line and plane explorer to connect the visual model to the formal chapter method.",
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
        "Use the curve sketching lab to connect the visual model to the formal chapter method.",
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
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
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
        "Use the maple-style command sandbox to connect the visual model to the formal chapter method.",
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
      title: "A3.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.1-T answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.1-T answer help",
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
      title: "A3.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.1-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.1-D answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.1-D answer help",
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
      title: "A3.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.1-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.2-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.2-T answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.2-T answer help",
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
      title: "A3.2-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.2-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.2-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.2-D answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.2-D answer help",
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
      title: "A3.2-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.2-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.2-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.2-C answer help",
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
      title: "A3.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.2-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.3-T answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000723",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000723",
      title: "A3.3-T answer help",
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
      title: "A3.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.3-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.3-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.3-H answer help",
      examples: ["3", "-1.25", "0.001"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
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
      title: "A3.3-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000743",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000743",
      title: "A3.3-C answer help",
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
      title: "A3.3-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.3-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.4-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.4-D answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.4-D answer help",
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
      title: "A3.4-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.4-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.4-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.4-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.4-H answer help",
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
      title: "A3.4-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.4-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.4-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.4-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.4-C answer help",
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
      title: "A3.4-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.4-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.5-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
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
      title: "A3.5-T answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      id: "00000010-0000-4000-8000-000000000783",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000783",
      title: "A3.5-T answer help",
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
      title: "A3.5-T answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      title: "A3.5-T answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      id: "00000010-0000-4000-8000-000000000791",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000791",
      title: "A3.5-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.5-D answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000793",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000793",
      title: "A3.5-D answer help",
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
      title: "A3.5-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.5-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.5-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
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
      title: "A3.5-C answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      id: "00000010-0000-4000-8000-000000000803",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000803",
      title: "A3.5-C answer help",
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
      title: "A3.5-C answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      title: "A3.5-C answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      id: "00000010-0000-4000-8000-000000000811",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000811",
      title: "A3.6-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.6-D answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.6-D answer help",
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
      title: "A3.6-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.6-D answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.6-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.6-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.6-C answer help",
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
      title: "A3.6-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.6-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.7-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.7-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.7-H answer help",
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
      title: "A3.7-H answer help",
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
      title: "A3.7-H answer help",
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
      id: "00000010-0000-4000-8000-000000000841",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000841",
      title: "A3.7-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.7-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.7-C answer help",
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
      title: "A3.7-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.7-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.8-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.8-A answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000853",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000853",
      title: "A3.8-A answer help",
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
      title: "A3.8-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.8-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000863",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000863",
      title: "A3.8-C answer help",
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
      title: "A3.8-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.8-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.9-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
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
      title: "A3.9-A answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      title: "A3.9-A answer help",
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
      title: "A3.9-A answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      id: "00000010-0000-4000-8000-000000000875",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000875",
      title: "A3.9-A answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      title: "A3.9-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.9-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.9-C answer help",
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
      title: "A3.9-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.9-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-T answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000893",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000893",
      title: "A3.10-T answer help",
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
      title: "A3.10-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-T answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000903",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000903",
      title: "A3.10-T answer help",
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
      title: "A3.10-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-T answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-T answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000913",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000913",
      title: "A3.10-T answer help",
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
      title: "A3.10-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required.",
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
      title: "A3.10-H answer help",
      examples: ["1, -2, 3", "(1,0,4)"],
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
      id: "00000010-0000-4000-8000-000000000923",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000923",
      title: "A3.10-H answer help",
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
      title: "A3.10-H answer help",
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
      title: "A3.10-H answer help",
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
      id: "00000010-0000-4000-8000-000000000931",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000931",
      title: "A3.10-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000933",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000933",
      title: "A3.10-C answer help",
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
      title: "A3.10-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.10-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.11-P answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.11-P answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000951",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000951",
      title: "A3.11-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.11-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      id: "00000010-0000-4000-8000-000000000961",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000961",
      title: "A3.12-H answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.12-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.12-C answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.12-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.13-A answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.13-A answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.13-A answer help",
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
      title: "A3.P-Q answer help",
      examples: ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using plain text where LaTeX grouping is required."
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
      title: "A3.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "A3.P-Q answer help",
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
      latex: "\\frac{a}{b}",
      renderedHint: "Use braces around numerator and denominator."
    },
    {
      id: "00000015-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "root",
      label: "Square root",
      latex: "\\sqrt{x}",
      renderedHint: "Use \\sqrt{...} for radicals."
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
      latex: "(1,-2,3)",
      renderedHint: "Separate vector components with commas."
    },
    {
      id: "00000015-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "matrix",
      label: "Matrix",
      latex: "1,0;0,1",
      renderedHint: "Separate rows with semicolons in answer fields."
    },
    {
      id: "00000015-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "trig",
      label: "Trigonometry",
      latex: "\\sin x",
      renderedHint: "Use backslash commands for trig functions."
    },
    {
      id: "00000015-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "limit",
      label: "Limit",
      latex: "\\lim_{x\\to a}f(x)",
      renderedHint: "Use subscript braces for the approach statement."
    },
    {
      id: "00000015-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "derivative",
      label: "Derivative",
      latex: "\\frac{d}{dx}x^2",
      renderedHint: "Use a fraction for Leibniz notation."
    },
    {
      id: "00000015-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "integral",
      label: "Integral",
      latex: "\\int x\\,dx",
      renderedHint: "Include dx and constants where required."
    },
    {
      id: "00000015-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "complex",
      label: "Complex",
      latex: "r(\\cos\\theta+i\\sin\\theta)",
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000721",
        "00000007-0000-4000-8000-000000000722",
        "00000007-0000-4000-8000-000000000723",
        "00000007-0000-4000-8000-000000000724",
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
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000741",
        "00000007-0000-4000-8000-000000000742",
        "00000007-0000-4000-8000-000000000743",
        "00000007-0000-4000-8000-000000000744",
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000751",
        "00000007-0000-4000-8000-000000000752",
        "00000007-0000-4000-8000-000000000753",
        "00000007-0000-4000-8000-000000000754",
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000761",
        "00000007-0000-4000-8000-000000000762",
        "00000007-0000-4000-8000-000000000763",
        "00000007-0000-4000-8000-000000000764",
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000771",
        "00000007-0000-4000-8000-000000000772",
        "00000007-0000-4000-8000-000000000773",
        "00000007-0000-4000-8000-000000000774",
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
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "curve-sketching",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "curve-sketching",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000831",
        "00000007-0000-4000-8000-000000000832",
        "00000007-0000-4000-8000-000000000833"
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000841",
        "00000007-0000-4000-8000-000000000842",
        "00000007-0000-4000-8000-000000000843",
        "00000007-0000-4000-8000-000000000844",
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
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
      questionKinds: ["free-form-latex", "vector", "mcq", "vector", "vector"],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000891",
        "00000007-0000-4000-8000-000000000892",
        "00000007-0000-4000-8000-000000000893",
        "00000007-0000-4000-8000-000000000894",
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
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000901",
        "00000007-0000-4000-8000-000000000902",
        "00000007-0000-4000-8000-000000000903",
        "00000007-0000-4000-8000-000000000904",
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
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "vector",
        "mcq",
        "step-derivation",
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "line-plane-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000921",
        "00000007-0000-4000-8000-000000000922",
        "00000007-0000-4000-8000-000000000923"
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
        "numeric",
        "mcq",
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000931",
        "00000007-0000-4000-8000-000000000932",
        "00000007-0000-4000-8000-000000000933",
        "00000007-0000-4000-8000-000000000934",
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
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000941",
        "00000007-0000-4000-8000-000000000942"
      ]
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
      questionKinds: ["free-form-latex", "numeric"],
      questionCount: 2,
      widgetKey: "complex-roots-loci",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 1,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000951",
        "00000007-0000-4000-8000-000000000952"
      ]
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
