import type { Question, SRSCard, SubTopic, Topic } from "@/lib/content";

const CREATED_AT = "2026-05-18T00:00:00.000Z";

export const STAGE2_TOPIC_IDS = {
  vectors: "01000000-0000-4000-8000-000000000001",
  vectorGeometry: "01000000-0000-4000-8000-000000000002",
  complex: "01000000-0000-4000-8000-000000000003",
  systems: "01000000-0000-4000-8000-000000000004",
  limits: "01000000-0000-4000-8000-000000000005",
  derivatives: "01000000-0000-4000-8000-000000000006",
  integration: "01000000-0000-4000-8000-000000000007"
} as const;

export const STAGE2_SUBTOPIC_IDS = {
  dotProduct: "02000000-0000-4000-8000-000000000001",
  complexPolar: "02000000-0000-4000-8000-000000000002",
  limitsAtPoint: "02000000-0000-4000-8000-000000000003",
  derivativeRules: "02000000-0000-4000-8000-000000000004"
} as const;

export const stage2Topics: Topic[] = [
  {
    id: STAGE2_TOPIC_IDS.vectors,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    code: "A1",
    strand: "algebra",
    course: "shared",
    title: "Vectors",
    summary: "Coordinate vectors, span, lines, and planes.",
    order: 1,
    prerequisiteTopicIds: [],
    subTopicIds: [STAGE2_SUBTOPIC_IDS.dotProduct],
    sourceRefs: [
      {
        sourceId: "algebra-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A1"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: STAGE2_TOPIC_IDS.vectorGeometry,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    code: "A2",
    strand: "algebra",
    course: "shared",
    title: "Vector Geometry",
    summary: "Dot products, projections, cross products, areas, and planes.",
    order: 2,
    prerequisiteTopicIds: [STAGE2_TOPIC_IDS.vectors],
    subTopicIds: [STAGE2_SUBTOPIC_IDS.dotProduct],
    sourceRefs: [
      {
        sourceId: "algebra-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A2"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: STAGE2_TOPIC_IDS.complex,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    code: "A3",
    strand: "algebra",
    course: "shared",
    title: "Complex Numbers",
    summary: "Cartesian, polar, exponential forms, and roots.",
    order: 3,
    prerequisiteTopicIds: [STAGE2_TOPIC_IDS.vectorGeometry],
    subTopicIds: [STAGE2_SUBTOPIC_IDS.complexPolar],
    sourceRefs: [
      {
        sourceId: "algebra-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A3"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: STAGE2_TOPIC_IDS.systems,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    code: "A4",
    strand: "algebra",
    course: "shared",
    title: "Linear Systems",
    summary: "Row operations, echelon form, and matrix equations.",
    order: 4,
    prerequisiteTopicIds: [STAGE2_TOPIC_IDS.complex],
    subTopicIds: [],
    sourceRefs: [
      {
        sourceId: "algebra-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A4"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: STAGE2_TOPIC_IDS.limits,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    code: "C2",
    strand: "calculus",
    course: "shared",
    title: "Limits",
    summary: "Limits at infinity, limits at a point, and definition proofs.",
    order: 5,
    prerequisiteTopicIds: [],
    subTopicIds: [STAGE2_SUBTOPIC_IDS.limitsAtPoint],
    sourceRefs: [
      {
        sourceId: "calculus-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: STAGE2_TOPIC_IDS.derivatives,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    code: "C4",
    strand: "calculus",
    course: "shared",
    title: "Differentiation",
    summary: "Tangents, derivative rules, implicit differentiation, and rates.",
    order: 6,
    prerequisiteTopicIds: [STAGE2_TOPIC_IDS.limits],
    subTopicIds: [STAGE2_SUBTOPIC_IDS.derivativeRules],
    sourceRefs: [
      {
        sourceId: "calculus-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C4"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  {
    id: STAGE2_TOPIC_IDS.integration,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    code: "C8",
    strand: "calculus",
    course: "shared",
    title: "Integration",
    summary: "Riemann sums, fundamental theorem, substitution, and parts.",
    order: 7,
    prerequisiteTopicIds: [STAGE2_TOPIC_IDS.derivatives],
    subTopicIds: [],
    sourceRefs: [
      {
        sourceId: "calculus-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C8"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  }
];

export const stage2SubTopics: SubTopic[] = [
  {
    id: STAGE2_SUBTOPIC_IDS.dotProduct,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: STAGE2_TOPIC_IDS.vectorGeometry,
    code: "A2.2",
    title: "Dot Product",
    order: 1,
    contentType: "computation",
    interactivityCandidate: "compute",
    priority: 1,
    sourceRefs: [
      {
        sourceId: "algebra-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A2.2"
      }
    ],
    questionIds: []
  },
  {
    id: STAGE2_SUBTOPIC_IDS.complexPolar,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: STAGE2_TOPIC_IDS.complex,
    code: "A3.6",
    title: "Polar Form",
    order: 2,
    contentType: "computation",
    interactivityCandidate: "drag",
    priority: 1,
    sourceRefs: [
      {
        sourceId: "algebra-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A3.6"
      }
    ],
    questionIds: []
  },
  {
    id: STAGE2_SUBTOPIC_IDS.limitsAtPoint,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: STAGE2_TOPIC_IDS.limits,
    code: "C2.5",
    title: "Limits at a Point",
    order: 3,
    contentType: "theorem",
    interactivityCandidate: "plot",
    priority: 1,
    sourceRefs: [
      {
        sourceId: "calculus-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2.5"
      }
    ],
    questionIds: []
  },
  {
    id: STAGE2_SUBTOPIC_IDS.derivativeRules,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: STAGE2_TOPIC_IDS.derivatives,
    code: "C4.2",
    title: "Rules for Differentiation",
    order: 4,
    contentType: "computation",
    interactivityCandidate: "step-fill",
    priority: 1,
    sourceRefs: [
      {
        sourceId: "calculus-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C4.2"
      }
    ],
    questionIds: []
  }
];

export const stage2Questions: Question[] = [
  {
    id: "03000000-0000-4000-8000-000000000001",
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: STAGE2_TOPIC_IDS.derivatives,
    subTopicId: STAGE2_SUBTOPIC_IDS.derivativeRules,
    kind: "free-form-latex",
    difficulty: 1,
    promptMarkdown:
      "Differentiate the function below and enter the derivative in LaTeX form.",
    promptLatex: "f(x)=x^2",
    validation: {
      kind: "latex",
      acceptedLatex: ["2x", "2\\cdot x", "2*x"],
      normalizedAnswer: "2x",
      requireEquivalentExpression: true
    },
    hints: ["Use the power rule.", "For x^n, the derivative is n x^{n-1}."],
    syntaxHint:
      "Type exact answers in calculator syntax with explicit multiplication, e.g. (sqrt(6) + sqrt(2)) / 4.",
    solutionMarkdown: "Apply the power rule with n = 2.",
    solutionLatex: "f'(x)=2x",
    sourceRefs: [
      {
        sourceId: "calculus-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C4.2"
      }
    ],
    tags: ["Power rule"],
    isExtension: false
  },
  {
    id: "03000000-0000-4000-8000-000000000002",
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: STAGE2_TOPIC_IDS.complex,
    subTopicId: STAGE2_SUBTOPIC_IDS.complexPolar,
    kind: "numeric",
    difficulty: 1,
    promptMarkdown: "Find the modulus of the complex number z = 3 + 4i.",
    promptLatex: "|3+4i|",
    validation: { kind: "numeric", expected: 5, tolerance: 0.001 },
    hints: ["Use |a+bi| = sqrt(a^2+b^2)."],
    syntaxHint: "Enter a plain number. Decimals are allowed; do not type units.",
    solutionMarkdown: "The modulus is the hypotenuse of the 3-4-5 triangle.",
    solutionLatex: "|3+4i|=\\sqrt{3^2+4^2}=5",
    sourceRefs: [
      {
        sourceId: "algebra-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A3.6"
      }
    ],
    tags: ["Complex modulus"],
    isExtension: false
  },
  {
    id: "03000000-0000-4000-8000-000000000003",
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: STAGE2_TOPIC_IDS.vectorGeometry,
    subTopicId: STAGE2_SUBTOPIC_IDS.dotProduct,
    kind: "vector",
    difficulty: 2,
    promptMarkdown: "Compute a + 2b for a = (1, -1, 3) and b = (2, 0, -4).",
    promptLatex: "a+2b",
    validation: { kind: "vector", expected: [5, -1, -5], tolerance: 0.001 },
    hints: ["Double each component of b before adding a."],
    syntaxHint: "Use Maple angle brackets for vectors, e.g. <1, -2, 3>.",
    solutionMarkdown: "Compute componentwise.",
    solutionLatex: "(1,-1,3)+2(2,0,-4)=(5,-1,-5)",
    sourceRefs: [
      {
        sourceId: "algebra-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A1.2"
      }
    ],
    tags: ["Vector arithmetic"],
    isExtension: false
  },
  {
    id: "03000000-0000-4000-8000-000000000004",
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: STAGE2_TOPIC_IDS.limits,
    subTopicId: STAGE2_SUBTOPIC_IDS.limitsAtPoint,
    kind: "mcq",
    difficulty: 1,
    promptMarkdown:
      "Which statement best matches the informal meaning of lim f(x) = L as x approaches a?",
    promptLatex: "\\lim_{x\\to a} f(x)=L",
    options: [
      {
        id: "04000000-0000-4000-8000-000000000001",
        label: "A",
        bodyMarkdown: "f(a) must equal L."
      },
      {
        id: "04000000-0000-4000-8000-000000000002",
        label: "B",
        bodyMarkdown: "f(x) can be made close to L by taking x close to a."
      },
      {
        id: "04000000-0000-4000-8000-000000000003",
        label: "C",
        bodyMarkdown: "f is automatically continuous at a."
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: ["04000000-0000-4000-8000-000000000002"]
    },
    hints: ["A limit describes nearby values, not necessarily the value at the point."],
    syntaxHint: "",
    solutionMarkdown:
      "The limit concerns f(x) for x close to a, with x not necessarily equal to a.",
    sourceRefs: [
      {
        sourceId: "calculus-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C2.5"
      }
    ],
    tags: ["Limit definition"],
    isExtension: false
  }
];

export const stage2WarmupCards: SRSCard[] = [
  {
    id: "05000000-0000-4000-8000-000000000001",
    createdAt: CREATED_AT,
    updatedAt: "2026-05-18T00:04:00.000Z",
    questionId: stage2Questions[1]?.id ?? "",
    topicId: STAGE2_TOPIC_IDS.complex,
    subTopicId: STAGE2_SUBTOPIC_IDS.complexPolar,
    state: "review",
    dueAt: "2026-05-18T00:04:00.000Z",
    easinessFactor: 2.5,
    intervalDays: 1,
    repetitions: 1,
    lapses: 0
  },
  {
    id: "05000000-0000-4000-8000-000000000002",
    createdAt: CREATED_AT,
    updatedAt: "2026-05-18T00:05:00.000Z",
    questionId: stage2Questions[2]?.id ?? "",
    topicId: STAGE2_TOPIC_IDS.vectorGeometry,
    subTopicId: STAGE2_SUBTOPIC_IDS.dotProduct,
    state: "learning",
    dueAt: "2026-05-18T00:05:00.000Z",
    easinessFactor: 2.5,
    intervalDays: 1,
    repetitions: 0,
    lapses: 0
  }
];

export const derivativeDerivationSteps = [
  {
    id: "power-rule-step-1",
    prompt: "Write the derivative limit for f(x)=x^2.",
    beforeLatex: "f'(x)=",
    acceptedLatex: ["\\lim_{h\\to0}\\frac{(x+h)^2-x^2}{h}"],
    afterLatex: "",
    hintMarkdown: "Start from the definition with f(x+h)-f(x) over h."
  },
  {
    id: "power-rule-step-2",
    prompt: "Expand and simplify the numerator.",
    beforeLatex: "f'(x)=\\lim_{h\\to0}",
    acceptedLatex: ["\\frac{2xh+h^2}{h}", "\\frac{h(2x+h)}{h}"],
    afterLatex: "",
    hintMarkdown: "Expand (x+h)^2, then cancel x^2."
  },
  {
    id: "power-rule-step-3",
    prompt: "Cancel the common h and take the limit.",
    beforeLatex: "f'(x)=",
    acceptedLatex: ["2x", "2\\cdot x"],
    afterLatex: "",
    hintMarkdown: "After cancellation the expression is 2x+h."
  }
];
