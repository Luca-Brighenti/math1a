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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. mean value theorem with continuity/differentiability hypotheses. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.1 Mean value theorem and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. verify hypotheses and find/interpret MVT points. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.1 Mean value theorem and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Track the logical structure: assumption, transformation, and conclusion. Rolle-style auxiliary function proof. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.2 Proof of the mean value theorem and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. Rolle's theorem as the proof engine where used. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.2 Proof of the mean value theorem and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Translate the situation into mathematical objects before applying the rule. proving inequalities by bounding derivatives. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.3 Inequalities using MVT and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. choose functions and intervals to prove inequalities. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.3 Inequalities using MVT and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Translate the situation into mathematical objects before applying the rule. derivative-based approximation error bounds. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.4 Error bounds and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. bound approximation errors. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.4 Error bounds and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.5 Sign of a derivative and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine monotonicity from f'. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.5 Sign of a derivative and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Know the precise meaning and the conditions under which it applies. concavity and inflection behaviour where introduced. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.6 Second derivative and applications and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.6 Second derivative and applications and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. classify stationary points; use concavity. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.6 Second derivative and applications and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Know the precise meaning and the conditions under which it applies. global maximum/minimum; local extrema; critical point. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.7 Critical points, maxima and minima and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.7 Critical points, maxima and minima and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. optimization on closed intervals and open domains. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.7 Critical points, maxima and minima and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Translate the situation into mathematical objects before applying the rule. use derivative/MVT reasoning to bound the number of roots. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.8 Counting zeros and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove functions have at most/exactly a number of zeros. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.8 Counting zeros and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Know the precise meaning and the conditions under which it applies. antiderivative and family of primitives. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.9 Antiderivatives and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. any two antiderivatives of a continuous function on an interval differ by a constant. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.9 Antiderivatives and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find basic antiderivatives before formal integration. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.9 Antiderivatives and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.10 L'Hopital's rule and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate limits using L'Hopital and identify invalid uses. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.10 L'Hopital's rule and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
        "Set up the calculation cleanly, execute each algebraic step, and check the result. MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.P Problems for Chapter 5 and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications."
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
      title: "C5.1-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. mean value theorem with continuity/differentiability hypotheses. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.1 Mean value theorem and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "C5.1-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. verify hypotheses and find/interpret MVT points. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.1 Mean value theorem and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "C5.2-P Proof topic",
      bodyMarkdown:
        "Track the logical structure: assumption, transformation, and conclusion. Rolle-style auxiliary function proof. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.2 Proof of the mean value theorem and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "\\therefore Q",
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
      title: "C5.2-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. Rolle's theorem as the proof engine where used. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.2 Proof of the mean value theorem and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "C5.3-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. proving inequalities by bounding derivatives. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.3 Inequalities using MVT and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "model\\to result",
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
      title: "C5.3-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. choose functions and intervals to prove inequalities. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.3 Inequalities using MVT and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "C5.4-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. derivative-based approximation error bounds. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.4 Error bounds and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "model\\to result",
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
      title: "C5.4-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. bound approximation errors. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.4 Error bounds and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "C5.5-H Theorem/formula family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.5 Sign of a derivative and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "C5.5-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. determine monotonicity from f'. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.5 Sign of a derivative and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "C5.6-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. concavity and inflection behaviour where introduced. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.6 Second derivative and applications and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "C5.6-H Theorem/lemma family",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.6 Second derivative and applications and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "C5.6-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. classify stationary points; use concavity. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.6 Second derivative and applications and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "C5.7-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. global maximum/minimum; local extrema; critical point. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.7 Critical points, maxima and minima and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "C5.7-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.7 Critical points, maxima and minima and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "C5.7-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. optimization on closed intervals and open domains. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.7 Critical points, maxima and minima and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "C5.8-A Application",
      bodyMarkdown:
        "Translate the situation into mathematical objects before applying the rule. use derivative/MVT reasoning to bound the number of roots. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.8 Counting zeros and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "model\\to result",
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
      title: "C5.8-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. prove functions have at most/exactly a number of zeros. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.8 Counting zeros and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "C5.9-D Definitions",
      bodyMarkdown:
        "Know the precise meaning and the conditions under which it applies. antiderivative and family of primitives. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.9 Antiderivatives and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "x\\in\\mathbb{R}",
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
      title: "C5.9-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. any two antiderivatives of a continuous function on an interval differ by a constant. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.9 Antiderivatives and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "C5.9-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. find basic antiderivatives before formal integration. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.9 Antiderivatives and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "C5.10-H Theorem",
      bodyMarkdown:
        "Know the hypotheses, conclusion, and how it is used in computations or proofs. L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.10 L'Hopital's rule and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "P\\Rightarrow Q",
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
      title: "C5.10-C Worked examples",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. evaluate limits using L'Hopital and identify invalid uses. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.10 L'Hopital's rule and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "C5.P-Q Practice categories",
      bodyMarkdown:
        "Set up the calculation cleanly, execute each algebraic step, and check the result. MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Core method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions. Formal anchor: $f'(c)=\\frac{f(b)-f(a)}{b-a}$. Common trap: Using Rolle or MVT when differentiability fails. Exam move: Check endpoints, critical points, and theorem conditions explicitly. This lesson is tied to C5.P Problems for Chapter 5 and is included as an exam-ready study unit for C5. Mean Value Theorem and Applications.",
      bodyLatex: "answer",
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
      title: "Worked example for C5.1-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: mean value theorem with continuity/differentiability hypotheses.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C5.1 Mean value theorem.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.1-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: verify hypotheses and find/interpret MVT points.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.1 Mean value theorem.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.2-P",
      promptMarkdown:
        "Use the notes' proof topic material to handle: Rolle-style auxiliary function proof.",
      stepsMarkdown: [
        "Identify the item as a proof task from C5.2 Proof of the mean value theorem.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant proof, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.2-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: Rolle's theorem as the proof engine where used.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C5.2 Proof of the mean value theorem.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.3-A",
      promptMarkdown:
        "Use the notes' application material to handle: proving inequalities by bounding derivatives.",
      stepsMarkdown: [
        "Identify the item as a application task from C5.3 Inequalities using MVT.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.3-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: choose functions and intervals to prove inequalities.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.3 Inequalities using MVT.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.4-A",
      promptMarkdown:
        "Use the notes' application material to handle: derivative-based approximation error bounds.",
      stepsMarkdown: [
        "Identify the item as a application task from C5.4 Error bounds.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.4-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: bound approximation errors.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.4 Error bounds.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.5-H",
      promptMarkdown:
        "Use the notes' theorem/formula family material to handle: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C5.5 Sign of a derivative.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.5-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: determine monotonicity from f'.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.5 Sign of a derivative.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.6-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: concavity and inflection behaviour where introduced.",
      stepsMarkdown: [
        "Identify the item as a definition task from C5.6 Second derivative and applications.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.6-H",
      promptMarkdown:
        "Use the notes' theorem/lemma family material to handle: second derivative and applications; second derivative test; derivative-sign lemma used in the proof.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C5.6 Second derivative and applications.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.6-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: classify stationary points; use concavity.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.6 Second derivative and applications.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.7-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: global maximum/minimum; local extrema; critical point.",
      stepsMarkdown: [
        "Identify the item as a definition task from C5.7 Critical points, maxima and minima.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.7-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C5.7 Critical points, maxima and minima.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.7-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: optimization on closed intervals and open domains.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.7 Critical points, maxima and minima.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.8-A",
      promptMarkdown:
        "Use the notes' application material to handle: use derivative/MVT reasoning to bound the number of roots.",
      stepsMarkdown: [
        "Identify the item as a application task from C5.8 Counting zeros.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant application, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.8-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: prove functions have at most/exactly a number of zeros.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.8 Counting zeros.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.9-D",
      promptMarkdown:
        "Use the notes' definitions material to handle: antiderivative and family of primitives.",
      stepsMarkdown: [
        "Identify the item as a definition task from C5.9 Antiderivatives.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant definition, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.9-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: any two antiderivatives of a continuous function on an interval differ by a constant.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C5.9 Antiderivatives.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.9-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: find basic antiderivatives before formal integration.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.9 Antiderivatives.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.10-H",
      promptMarkdown:
        "Use the notes' theorem material to handle: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions.",
      stepsMarkdown: [
        "Identify the item as a theorem task from C5.10 L'Hopital's rule.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant theorem, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.10-C",
      promptMarkdown:
        "Use the notes' worked examples material to handle: evaluate limits using L'Hopital and identify invalid uses.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.10 L'Hopital's rule.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
      title: "Worked example for C5.P-Q",
      promptMarkdown:
        "Use the notes' practice categories material to handle: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital.",
      stepsMarkdown: [
        "Identify the item as a computation task from C5.P Problems for Chapter 5.",
        "Write the formal anchor first: $f'(c)=\\frac{f(b)-f(a)}{b-a}$.",
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the notes.",
        "Exam check: Check endpoints, critical points, and theorem conditions explicitly."
      ],
      conclusionMarkdown:
        "The reliable exam move is to name the relevant computation, state the condition, then carry out the computation or argument without skipping the justification.",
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
        "Typed LaTeX answer. C5.1-H: mean value theorem with continuity/differentiability hypotheses. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C5.1 Mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.1-H as a theorem study unit: mean value theorem with continuity/differentiability hypotheses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. C5.1-H: mean value theorem with continuity/differentiability hypotheses. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C5.1 Mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.1-H as a theorem study unit: mean value theorem with continuity/differentiability hypotheses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.1-H: mean value theorem with continuity/differentiability hypotheses. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002223-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002223-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002223-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002223-3"]
      },
      hints: [
        "Use the theorem role and the section C5.1 Mean value theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.1-H as a theorem study unit: mean value theorem with continuity/differentiability hypotheses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.1-H: mean value theorem with continuity/differentiability hypotheses. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.1 Mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.1-H as a theorem study unit: mean value theorem with continuity/differentiability hypotheses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002225",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000223",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.1-H: mean value theorem with continuity/differentiability hypotheses. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.1 Mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.1-H as a theorem study unit: mean value theorem with continuity/differentiability hypotheses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-H"
        }
      ],
      tags: ["C5", "C5.1", "theorem", "C5.1-H", "exam-style"],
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
        "Typed LaTeX answer. C5.1-C: verify hypotheses and find/interpret MVT points. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.1 Mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.1-C as a computation study unit: verify hypotheses and find/interpret MVT points. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: ["C5", "C5.1", "computation", "C5.1-C", "exam-style"],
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
      promptMarkdown:
        "Exam-style computation. C5.1-C: verify hypotheses and find/interpret MVT points. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.1 Mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.1-C as a computation study unit: verify hypotheses and find/interpret MVT points. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: ["C5", "C5.1", "computation", "C5.1-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.1-C: verify hypotheses and find/interpret MVT points. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002233-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002233-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002233-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002233-3"]
      },
      hints: [
        "Use the computation role and the section C5.1 Mean value theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.1-C as a computation study unit: verify hypotheses and find/interpret MVT points. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: ["C5", "C5.1", "computation", "C5.1-C", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.1-C: verify hypotheses and find/interpret MVT points. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.1 Mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.1-C as a computation study unit: verify hypotheses and find/interpret MVT points. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: ["C5", "C5.1", "computation", "C5.1-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002235",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000224",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.1-C: verify hypotheses and find/interpret MVT points. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.1 Mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.1-C as a computation study unit: verify hypotheses and find/interpret MVT points. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.1",
          note: "C5.1-C"
        }
      ],
      tags: ["C5", "C5.1", "computation", "C5.1-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.2-P: Rolle-style auxiliary function proof. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the proof role and the section C5.2 Proof of the mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.2-P as a proof study unit: Rolle-style auxiliary function proof. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ],
      tags: ["C5", "C5.2", "proof", "C5.2-P", "exam-style"],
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
        "Exam-style computation. C5.2-P: Rolle-style auxiliary function proof. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the proof role and the section C5.2 Proof of the mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.2-P as a proof study unit: Rolle-style auxiliary function proof. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ],
      tags: ["C5", "C5.2", "proof", "C5.2-P", "exam-style"],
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
        "Concept discrimination. C5.2-P: Rolle-style auxiliary function proof. Choose the statement that matches the notes and the exam move.",
      promptLatex: "\\therefore Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002243-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002243-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002243-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002243-3"]
      },
      hints: [
        "Use the proof role and the section C5.2 Proof of the mean value theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.2-P as a proof study unit: Rolle-style auxiliary function proof. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-P"
        }
      ],
      tags: ["C5", "C5.2", "proof", "C5.2-P", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.2-H: Rolle's theorem as the proof engine where used. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C5.2 Proof of the mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.2-H as a theorem study unit: Rolle's theorem as the proof engine where used. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ],
      tags: ["C5", "C5.2", "theorem", "C5.2-H", "exam-style"],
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
        "Exam-style computation. C5.2-H: Rolle's theorem as the proof engine where used. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C5.2 Proof of the mean value theorem.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.2-H as a theorem study unit: Rolle's theorem as the proof engine where used. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ],
      tags: ["C5", "C5.2", "theorem", "C5.2-H", "exam-style"],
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
        "Concept discrimination. C5.2-H: Rolle's theorem as the proof engine where used. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002253-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002253-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002253-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002253-3"]
      },
      hints: [
        "Use the theorem role and the section C5.2 Proof of the mean value theorem.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.2-H as a theorem study unit: Rolle's theorem as the proof engine where used. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.2",
          note: "C5.2-H"
        }
      ],
      tags: ["C5", "C5.2", "theorem", "C5.2-H", "exam-style"],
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
        "Typed LaTeX answer. C5.3-A: proving inequalities by bounding derivatives. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C5.3 Inequalities using MVT.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.3-A as a application study unit: proving inequalities by bounding derivatives. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ],
      tags: ["C5", "C5.3", "application", "C5.3-A", "exam-style"],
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
        "Exam-style computation. C5.3-A: proving inequalities by bounding derivatives. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C5.3 Inequalities using MVT.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.3-A as a application study unit: proving inequalities by bounding derivatives. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ],
      tags: ["C5", "C5.3", "application", "C5.3-A", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.3-A: proving inequalities by bounding derivatives. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002263-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002263-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002263-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002263-3"]
      },
      hints: [
        "Use the application role and the section C5.3 Inequalities using MVT.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.3-A as a application study unit: proving inequalities by bounding derivatives. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-A"
        }
      ],
      tags: ["C5", "C5.3", "application", "C5.3-A", "exam-style"],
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
        "Typed LaTeX answer. C5.3-C: choose functions and intervals to prove inequalities. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.3 Inequalities using MVT.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.3-C as a computation study unit: choose functions and intervals to prove inequalities. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: ["C5", "C5.3", "computation", "C5.3-C", "exam-style"],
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
        "Exam-style computation. C5.3-C: choose functions and intervals to prove inequalities. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.3 Inequalities using MVT.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.3-C as a computation study unit: choose functions and intervals to prove inequalities. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: ["C5", "C5.3", "computation", "C5.3-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.3-C: choose functions and intervals to prove inequalities. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002273-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002273-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002273-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002273-3"]
      },
      hints: [
        "Use the computation role and the section C5.3 Inequalities using MVT.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.3-C as a computation study unit: choose functions and intervals to prove inequalities. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: ["C5", "C5.3", "computation", "C5.3-C", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.3-C: choose functions and intervals to prove inequalities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.3 Inequalities using MVT.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.3-C as a computation study unit: choose functions and intervals to prove inequalities. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: ["C5", "C5.3", "computation", "C5.3-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002275",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000228",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.3-C: choose functions and intervals to prove inequalities. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.3 Inequalities using MVT.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.3-C as a computation study unit: choose functions and intervals to prove inequalities. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.3",
          note: "C5.3-C"
        }
      ],
      tags: ["C5", "C5.3", "computation", "C5.3-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.4-A: derivative-based approximation error bounds. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C5.4 Error bounds.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.4-A as a application study unit: derivative-based approximation error bounds. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ],
      tags: ["C5", "C5.4", "application", "C5.4-A", "exam-style"],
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
        "Exam-style computation. C5.4-A: derivative-based approximation error bounds. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C5.4 Error bounds.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.4-A as a application study unit: derivative-based approximation error bounds. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ],
      tags: ["C5", "C5.4", "application", "C5.4-A", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.4-A: derivative-based approximation error bounds. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002283-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002283-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002283-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002283-3"]
      },
      hints: [
        "Use the application role and the section C5.4 Error bounds.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.4-A as a application study unit: derivative-based approximation error bounds. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-A"
        }
      ],
      tags: ["C5", "C5.4", "application", "C5.4-A", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.4-C: bound approximation errors. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.4 Error bounds.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.4-C as a computation study unit: bound approximation errors. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: ["C5", "C5.4", "computation", "C5.4-C", "exam-style"],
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
        "Exam-style computation. C5.4-C: bound approximation errors. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.4 Error bounds.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.4-C as a computation study unit: bound approximation errors. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: ["C5", "C5.4", "computation", "C5.4-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.4-C: bound approximation errors. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002293-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002293-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002293-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002293-3"]
      },
      hints: [
        "Use the computation role and the section C5.4 Error bounds.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.4-C as a computation study unit: bound approximation errors. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: ["C5", "C5.4", "computation", "C5.4-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002294",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000230",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.4-C: bound approximation errors. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.4 Error bounds.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.4-C as a computation study unit: bound approximation errors. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: ["C5", "C5.4", "computation", "C5.4-C", "exam-style"],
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
        "Typed LaTeX answer. C5.4-C: bound approximation errors. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.4 Error bounds.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.4-C as a computation study unit: bound approximation errors. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.4",
          note: "C5.4-C"
        }
      ],
      tags: ["C5", "C5.4", "computation", "C5.4-C", "exam-style"],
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
        "Typed LaTeX answer. C5.5-H: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C5.5 Sign of a derivative.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.5-H as a theorem study unit: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style"],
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
        "Exam-style computation. C5.5-H: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C5.5 Sign of a derivative.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.5-H as a theorem study unit: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.5-H: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002303-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002303-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002303-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002303-3"]
      },
      hints: [
        "Use the theorem role and the section C5.5 Sign of a derivative.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.5-H as a theorem study unit: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.5-H: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.5 Sign of a derivative.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.5-H as a theorem study unit: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002305",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000231",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.5-H: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.5 Sign of a derivative.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.5-H as a theorem study unit: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-H"
        }
      ],
      tags: ["C5", "C5.5", "theorem", "C5.5-H", "exam-style"],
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
        "Typed LaTeX answer. C5.5-C: determine monotonicity from f'. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.5 Sign of a derivative.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.5-C as a computation study unit: determine monotonicity from f'. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: ["C5", "C5.5", "computation", "C5.5-C", "exam-style"],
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
        "Exam-style computation. C5.5-C: determine monotonicity from f'. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.5 Sign of a derivative.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.5-C as a computation study unit: determine monotonicity from f'. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: ["C5", "C5.5", "computation", "C5.5-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.5-C: determine monotonicity from f'. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002313-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002313-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002313-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002313-3"]
      },
      hints: [
        "Use the computation role and the section C5.5 Sign of a derivative.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.5-C as a computation study unit: determine monotonicity from f'. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: ["C5", "C5.5", "computation", "C5.5-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002314",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000232",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.5-C: determine monotonicity from f'. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.5 Sign of a derivative.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.5-C as a computation study unit: determine monotonicity from f'. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: ["C5", "C5.5", "computation", "C5.5-C", "exam-style"],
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
        "Typed LaTeX answer. C5.5-C: determine monotonicity from f'. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.5 Sign of a derivative.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.5-C as a computation study unit: determine monotonicity from f'. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.5",
          note: "C5.5-C"
        }
      ],
      tags: ["C5", "C5.5", "computation", "C5.5-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.6-D: concavity and inflection behaviour where introduced. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-D as a definition study unit: concavity and inflection behaviour where introduced. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: ["C5", "C5.6", "definition", "C5.6-D", "exam-style"],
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
        "Exam-style computation. C5.6-D: concavity and inflection behaviour where introduced. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-D as a definition study unit: concavity and inflection behaviour where introduced. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: ["C5", "C5.6", "definition", "C5.6-D", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.6-D: concavity and inflection behaviour where introduced. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002323-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002323-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002323-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002323-3"]
      },
      hints: [
        "Use the definition role and the section C5.6 Second derivative and applications.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.6-D as a definition study unit: concavity and inflection behaviour where introduced. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: ["C5", "C5.6", "definition", "C5.6-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002324",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000233",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.6-D: concavity and inflection behaviour where introduced. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-D as a definition study unit: concavity and inflection behaviour where introduced. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: ["C5", "C5.6", "definition", "C5.6-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.6-D: concavity and inflection behaviour where introduced. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-D as a definition study unit: concavity and inflection behaviour where introduced. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-D"
        }
      ],
      tags: ["C5", "C5.6", "definition", "C5.6-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.6-H: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-H as a theorem study unit: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style"],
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
        "Exam-style computation. C5.6-H: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-H as a theorem study unit: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.6-H: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002333-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002333-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002333-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002333-3"]
      },
      hints: [
        "Use the theorem role and the section C5.6 Second derivative and applications.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.6-H as a theorem study unit: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.6-H: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-H as a theorem study unit: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002335",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000234",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.6-H: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-H as a theorem study unit: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-H"
        }
      ],
      tags: ["C5", "C5.6", "theorem", "C5.6-H", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.6-C: classify stationary points; use concavity. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-C as a computation study unit: classify stationary points; use concavity. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: ["C5", "C5.6", "computation", "C5.6-C", "exam-style"],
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
        "Exam-style computation. C5.6-C: classify stationary points; use concavity. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-C as a computation study unit: classify stationary points; use concavity. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: ["C5", "C5.6", "computation", "C5.6-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.6-C: classify stationary points; use concavity. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002343-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002343-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002343-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002343-3"]
      },
      hints: [
        "Use the computation role and the section C5.6 Second derivative and applications.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.6-C as a computation study unit: classify stationary points; use concavity. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: ["C5", "C5.6", "computation", "C5.6-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000235",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.6-C: classify stationary points; use concavity. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-C as a computation study unit: classify stationary points; use concavity. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: ["C5", "C5.6", "computation", "C5.6-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.6-C: classify stationary points; use concavity. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.6 Second derivative and applications.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.6-C as a computation study unit: classify stationary points; use concavity. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.6",
          note: "C5.6-C"
        }
      ],
      tags: ["C5", "C5.6", "computation", "C5.6-C", "exam-style"],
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
        "Typed LaTeX answer. C5.7-D: global maximum/minimum; local extrema; critical point. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-D as a definition study unit: global maximum/minimum; local extrema; critical point. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: ["C5", "C5.7", "definition", "C5.7-D", "exam-style"],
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
        "Exam-style computation. C5.7-D: global maximum/minimum; local extrema; critical point. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-D as a definition study unit: global maximum/minimum; local extrema; critical point. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: ["C5", "C5.7", "definition", "C5.7-D", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.7-D: global maximum/minimum; local extrema; critical point. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002353-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002353-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002353-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002353-3"]
      },
      hints: [
        "Use the definition role and the section C5.7 Critical points, maxima and minima.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.7-D as a definition study unit: global maximum/minimum; local extrema; critical point. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: ["C5", "C5.7", "definition", "C5.7-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002354",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.7-D: global maximum/minimum; local extrema; critical point. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-D as a definition study unit: global maximum/minimum; local extrema; critical point. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: ["C5", "C5.7", "definition", "C5.7-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002355",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000236",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.7-D: global maximum/minimum; local extrema; critical point. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-D as a definition study unit: global maximum/minimum; local extrema; critical point. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-D"
        }
      ],
      tags: ["C5", "C5.7", "definition", "C5.7-D", "exam-style"],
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
        "Typed LaTeX answer. C5.7-H: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-H as a theorem study unit: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style"],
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
        "Exam-style computation. C5.7-H: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-H as a theorem study unit: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.7-H: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002363-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002363-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002363-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002363-3"]
      },
      hints: [
        "Use the theorem role and the section C5.7 Critical points, maxima and minima.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.7-H as a theorem study unit: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.7-H: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-H as a theorem study unit: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000237",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.7-H: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-H as a theorem study unit: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-H"
        }
      ],
      tags: ["C5", "C5.7", "theorem", "C5.7-H", "exam-style"],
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
        "Typed LaTeX answer. C5.7-C: optimization on closed intervals and open domains. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-C as a computation study unit: optimization on closed intervals and open domains. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: ["C5", "C5.7", "computation", "C5.7-C", "exam-style"],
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
        "Exam-style computation. C5.7-C: optimization on closed intervals and open domains. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-C as a computation study unit: optimization on closed intervals and open domains. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: ["C5", "C5.7", "computation", "C5.7-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.7-C: optimization on closed intervals and open domains. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002373-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002373-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002373-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002373-3"]
      },
      hints: [
        "Use the computation role and the section C5.7 Critical points, maxima and minima.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.7-C as a computation study unit: optimization on closed intervals and open domains. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: ["C5", "C5.7", "computation", "C5.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.7-C: optimization on closed intervals and open domains. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-C as a computation study unit: optimization on closed intervals and open domains. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: ["C5", "C5.7", "computation", "C5.7-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000238",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.7-C: optimization on closed intervals and open domains. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.7 Critical points, maxima and minima.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.7-C as a computation study unit: optimization on closed intervals and open domains. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.7",
          note: "C5.7-C"
        }
      ],
      tags: ["C5", "C5.7", "computation", "C5.7-C", "exam-style"],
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
        "Typed LaTeX answer. C5.8-A: use derivative/MVT reasoning to bound the number of roots. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C5.8 Counting zeros.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.8-A as a application study unit: use derivative/MVT reasoning to bound the number of roots. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ],
      tags: ["C5", "C5.8", "application", "C5.8-A", "exam-style"],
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
        "Exam-style computation. C5.8-A: use derivative/MVT reasoning to bound the number of roots. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "15",
      validation: {
        kind: "numeric",
        expected: 15,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C5.8 Counting zeros.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.8-A as a application study unit: use derivative/MVT reasoning to bound the number of roots. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "15",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ],
      tags: ["C5", "C5.8", "application", "C5.8-A", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.8-A: use derivative/MVT reasoning to bound the number of roots. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002383-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002383-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002383-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002383-3"]
      },
      hints: [
        "Use the application role and the section C5.8 Counting zeros.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.8-A as a application study unit: use derivative/MVT reasoning to bound the number of roots. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-A"
        }
      ],
      tags: ["C5", "C5.8", "application", "C5.8-A", "exam-style"],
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
        "Typed LaTeX answer. C5.8-C: prove functions have at most/exactly a number of zeros. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.8 Counting zeros.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.8-C as a computation study unit: prove functions have at most/exactly a number of zeros. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: ["C5", "C5.8", "computation", "C5.8-C", "exam-style"],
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
        "Exam-style computation. C5.8-C: prove functions have at most/exactly a number of zeros. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.8 Counting zeros.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.8-C as a computation study unit: prove functions have at most/exactly a number of zeros. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: ["C5", "C5.8", "computation", "C5.8-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.8-C: prove functions have at most/exactly a number of zeros. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002393-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002393-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002393-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002393-3"]
      },
      hints: [
        "Use the computation role and the section C5.8 Counting zeros.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.8-C as a computation study unit: prove functions have at most/exactly a number of zeros. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: ["C5", "C5.8", "computation", "C5.8-C", "exam-style"],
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
        "Proof step-fill. C5.8-C: prove functions have at most/exactly a number of zeros. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.8 Counting zeros.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.8-C as a computation study unit: prove functions have at most/exactly a number of zeros. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: ["C5", "C5.8", "computation", "C5.8-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.8-C: prove functions have at most/exactly a number of zeros. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.8 Counting zeros.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.8-C as a computation study unit: prove functions have at most/exactly a number of zeros. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.8",
          note: "C5.8-C"
        }
      ],
      tags: ["C5", "C5.8", "computation", "C5.8-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.9-D: antiderivative and family of primitives. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-D as a definition study unit: antiderivative and family of primitives. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: ["C5", "C5.9", "definition", "C5.9-D", "exam-style"],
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
        "Exam-style computation. C5.9-D: antiderivative and family of primitives. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the definition role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-D as a definition study unit: antiderivative and family of primitives. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: ["C5", "C5.9", "definition", "C5.9-D", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.9-D: antiderivative and family of primitives. Choose the statement that matches the notes and the exam move.",
      promptLatex: "x\\in\\mathbb{R}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002403-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002403-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002403-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002403-3"]
      },
      hints: [
        "Use the definition role and the section C5.9 Antiderivatives.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.9-D as a definition study unit: antiderivative and family of primitives. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: ["C5", "C5.9", "definition", "C5.9-D", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.9-D: antiderivative and family of primitives. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-D as a definition study unit: antiderivative and family of primitives. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: ["C5", "C5.9", "definition", "C5.9-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.9-D: antiderivative and family of primitives. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the definition role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-D as a definition study unit: antiderivative and family of primitives. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-D"
        }
      ],
      tags: ["C5", "C5.9", "definition", "C5.9-D", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.9-H: any two antiderivatives of a continuous function on an interval differ by a constant. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-H as a theorem study unit: any two antiderivatives of a continuous function on an interval differ by a constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style"],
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
        "Exam-style computation. C5.9-H: any two antiderivatives of a continuous function on an interval differ by a constant. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-H as a theorem study unit: any two antiderivatives of a continuous function on an interval differ by a constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.9-H: any two antiderivatives of a continuous function on an interval differ by a constant. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002413-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002413-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002413-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002413-3"]
      },
      hints: [
        "Use the theorem role and the section C5.9 Antiderivatives.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.9-H as a theorem study unit: any two antiderivatives of a continuous function on an interval differ by a constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.9-H: any two antiderivatives of a continuous function on an interval differ by a constant. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-H as a theorem study unit: any two antiderivatives of a continuous function on an interval differ by a constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.9-H: any two antiderivatives of a continuous function on an interval differ by a constant. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-H as a theorem study unit: any two antiderivatives of a continuous function on an interval differ by a constant. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-H"
        }
      ],
      tags: ["C5", "C5.9", "theorem", "C5.9-H", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.9-C: find basic antiderivatives before formal integration. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-C as a computation study unit: find basic antiderivatives before formal integration. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: ["C5", "C5.9", "computation", "C5.9-C", "exam-style"],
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
        "Exam-style computation. C5.9-C: find basic antiderivatives before formal integration. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-C as a computation study unit: find basic antiderivatives before formal integration. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: ["C5", "C5.9", "computation", "C5.9-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.9-C: find basic antiderivatives before formal integration. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002423-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002423-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002423-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002423-3"]
      },
      hints: [
        "Use the computation role and the section C5.9 Antiderivatives.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.9-C as a computation study unit: find basic antiderivatives before formal integration. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: ["C5", "C5.9", "computation", "C5.9-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Typed LaTeX answer. C5.9-C: find basic antiderivatives before formal integration. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-C as a computation study unit: find basic antiderivatives before formal integration. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: ["C5", "C5.9", "computation", "C5.9-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.9-C: find basic antiderivatives before formal integration. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.9 Antiderivatives.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.9-C as a computation study unit: find basic antiderivatives before formal integration. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.9",
          note: "C5.9-C"
        }
      ],
      tags: ["C5", "C5.9", "computation", "C5.9-C", "exam-style"],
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
        "Typed LaTeX answer. C5.10-H: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the theorem role and the section C5.10 L'Hopital's rule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.10-H as a theorem study unit: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style"],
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
        "Exam-style computation. C5.10-H: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the theorem role and the section C5.10 L'Hopital's rule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.10-H as a theorem study unit: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.10-H: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Choose the statement that matches the notes and the exam move.",
      promptLatex: "P\\Rightarrow Q",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002433-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002433-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002433-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002433-3"]
      },
      hints: [
        "Use the theorem role and the section C5.10 L'Hopital's rule.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.10-H as a theorem study unit: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.10-H: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.10 L'Hopital's rule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.10-H as a theorem study unit: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.10-H: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the theorem role and the section C5.10 L'Hopital's rule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.10-H as a theorem study unit: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "P\\Rightarrow Q",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-H"
        }
      ],
      tags: ["C5", "C5.10", "theorem", "C5.10-H", "exam-style"],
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
        "Typed LaTeX answer. C5.10-C: evaluate limits using L'Hopital and identify invalid uses. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.10 L'Hopital's rule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.10-C as a computation study unit: evaluate limits using L'Hopital and identify invalid uses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: ["C5", "C5.10", "computation", "C5.10-C", "exam-style"],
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
        "Exam-style computation. C5.10-C: evaluate limits using L'Hopital and identify invalid uses. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.10 L'Hopital's rule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.10-C as a computation study unit: evaluate limits using L'Hopital and identify invalid uses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: ["C5", "C5.10", "computation", "C5.10-C", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.10-C: evaluate limits using L'Hopital and identify invalid uses. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002443-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002443-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002443-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002443-3"]
      },
      hints: [
        "Use the computation role and the section C5.10 L'Hopital's rule.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.10-C as a computation study unit: evaluate limits using L'Hopital and identify invalid uses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: ["C5", "C5.10", "computation", "C5.10-C", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.10-C: evaluate limits using L'Hopital and identify invalid uses. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.10 L'Hopital's rule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.10-C as a computation study unit: evaluate limits using L'Hopital and identify invalid uses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: ["C5", "C5.10", "computation", "C5.10-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.10-C: evaluate limits using L'Hopital and identify invalid uses. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.10 L'Hopital's rule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.10-C as a computation study unit: evaluate limits using L'Hopital and identify invalid uses. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.10",
          note: "C5.10-C"
        }
      ],
      tags: ["C5", "C5.10", "computation", "C5.10-C", "exam-style"],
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
      promptMarkdown:
        "Typed LaTeX answer. C5.P-Q: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Check endpoints, critical points, and theorem conditions explicitly.",
      promptLatex: "\\frac{d}{dx}x^2",
      validation: {
        kind: "latex",
        acceptedLatex: ["2x", "\\frac{d}{dx}x^2"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C5.P Problems for Chapter 5.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.P-Q as a computation study unit: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This free-form-latex response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: ["C5", "C5.P", "computation", "C5.P-Q", "exam-style"],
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
        "Exam-style computation. C5.P-Q: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "14",
      validation: {
        kind: "numeric",
        expected: 14,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C5.P Problems for Chapter 5.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.P-Q as a computation study unit: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "14",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: ["C5", "C5.P", "computation", "C5.P-Q", "exam-style"],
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
      promptMarkdown:
        "Concept discrimination. C5.P-Q: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002453-3",
          label: "A",
          bodyMarkdown:
            "Apply the chapter method: Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions."
        },
        {
          id: "00000007-0000-4000-8000-000000002453-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002453-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002453-3"]
      },
      hints: [
        "Use the computation role and the section C5.P Problems for Chapter 5.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C5.P-Q as a computation study unit: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: ["C5", "C5.P", "computation", "C5.P-Q", "exam-style"],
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
      promptMarkdown:
        "Proof step-fill. C5.P-Q: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012031",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012032",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.P Problems for Chapter 5.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.P-Q as a computation study unit: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: ["C5", "C5.P", "computation", "C5.P-Q", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000002455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000012",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Proof step-fill. C5.P-Q: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Fill the condition and conclusion fields in order.",
      promptLatex: "P\\Rightarrow Q",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000012041",
            promptMarkdown: "State the condition or hypothesis used first.",
            acceptedLatex: ["P", "condition", "hypothesis"],
            hintMarkdown: "Name the condition before applying the result."
          },
          {
            id: "00000012-0000-4000-8000-000000012042",
            promptMarkdown: "State the conclusion or computed target.",
            acceptedLatex: ["Q", "result", "answer"],
            hintMarkdown: "Finish with the theorem conclusion or final quantity."
          }
        ]
      },
      hints: [
        "Use the computation role and the section C5.P Problems for Chapter 5.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C5.P-Q as a computation study unit: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. Start from $f'(c)=\\frac{f(b)-f(a)}{b-a}$, apply the chapter method (Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.), and avoid the common trap: Using Rolle or MVT when differentiability fails.. This step-derivation response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C5.P",
          note: "C5.P-Q"
        }
      ],
      tags: ["C5", "C5.P", "computation", "C5.P-Q", "exam-style"],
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
        "Use the mvt and optimisation explorer to connect the visual model to the formal chapter method.",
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
        "Use the related rates scenario to connect the visual model to the formal chapter method.",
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
        "Use the functions and inequality refresher to connect the visual model to the formal chapter method.",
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
        "Use the secant to tangent explorer to connect the visual model to the formal chapter method.",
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
        "Use the limit explorer to connect the visual model to the formal chapter method.",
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
      title: "C5.1-H answer help",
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
      title: "C5.1-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.1-H answer help",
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
      title: "C5.1-H answer help",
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
      title: "C5.1-H answer help",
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
      id: "00000010-0000-4000-8000-000000002231",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002231",
      title: "C5.1-C answer help",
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
      title: "C5.1-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.1-C answer help",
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
      title: "C5.1-C answer help",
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
      title: "C5.1-C answer help",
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
      id: "00000010-0000-4000-8000-000000002241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002241",
      title: "C5.2-P answer help",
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
      title: "C5.2-P answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.2-P answer help",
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
      title: "C5.2-H answer help",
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
      title: "C5.2-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.2-H answer help",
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
      title: "C5.3-A answer help",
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
      title: "C5.3-A answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.3-A answer help",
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
      title: "C5.3-C answer help",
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
      title: "C5.3-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.3-C answer help",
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
      title: "C5.3-C answer help",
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
      title: "C5.3-C answer help",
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
      id: "00000010-0000-4000-8000-000000002281",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002281",
      title: "C5.4-A answer help",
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
      title: "C5.4-A answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.4-A answer help",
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
      title: "C5.4-C answer help",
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
      title: "C5.4-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.4-C answer help",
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
      title: "C5.4-C answer help",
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
      title: "C5.4-C answer help",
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
      title: "C5.5-H answer help",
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
      title: "C5.5-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.5-H answer help",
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
      title: "C5.5-H answer help",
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
      title: "C5.5-H answer help",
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
      id: "00000010-0000-4000-8000-000000002311",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002311",
      title: "C5.5-C answer help",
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
      title: "C5.5-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.5-C answer help",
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
      title: "C5.5-C answer help",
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
      title: "C5.5-C answer help",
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
      title: "C5.6-D answer help",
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
      title: "C5.6-D answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.6-D answer help",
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
      title: "C5.6-D answer help",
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
      title: "C5.6-D answer help",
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
      title: "C5.6-H answer help",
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
      title: "C5.6-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.6-H answer help",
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
      title: "C5.6-H answer help",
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
      title: "C5.6-H answer help",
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
      id: "00000010-0000-4000-8000-000000002341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002341",
      title: "C5.6-C answer help",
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
      title: "C5.6-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.6-C answer help",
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
      title: "C5.6-C answer help",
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
      title: "C5.6-C answer help",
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
      title: "C5.7-D answer help",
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
      title: "C5.7-D answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.7-D answer help",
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
      title: "C5.7-D answer help",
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
      title: "C5.7-D answer help",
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
      title: "C5.7-H answer help",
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
      title: "C5.7-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.7-H answer help",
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
      title: "C5.7-H answer help",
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
      title: "C5.7-H answer help",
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
      id: "00000010-0000-4000-8000-000000002371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002371",
      title: "C5.7-C answer help",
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
      title: "C5.7-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.7-C answer help",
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
      title: "C5.7-C answer help",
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
      title: "C5.7-C answer help",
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
      title: "C5.8-A answer help",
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
      title: "C5.8-A answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.8-A answer help",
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
      title: "C5.8-C answer help",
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
      title: "C5.8-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.8-C answer help",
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
      title: "C5.8-C answer help",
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
      title: "C5.8-C answer help",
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
      id: "00000010-0000-4000-8000-000000002401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002401",
      title: "C5.9-D answer help",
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
      title: "C5.9-D answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.9-D answer help",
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
      title: "C5.9-D answer help",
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
      title: "C5.9-D answer help",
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
      title: "C5.9-H answer help",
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
      title: "C5.9-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.9-H answer help",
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
      title: "C5.9-H answer help",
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
      title: "C5.9-H answer help",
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
      id: "00000010-0000-4000-8000-000000002421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002421",
      title: "C5.9-C answer help",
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
      title: "C5.9-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.9-C answer help",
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
      title: "C5.9-C answer help",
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
      title: "C5.9-C answer help",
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
      title: "C5.10-H answer help",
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
      title: "C5.10-H answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.10-H answer help",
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
      title: "C5.10-H answer help",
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
      title: "C5.10-H answer help",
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
      id: "00000010-0000-4000-8000-000000002441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002441",
      title: "C5.10-C answer help",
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
      title: "C5.10-C answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.10-C answer help",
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
      title: "C5.10-C answer help",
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
      title: "C5.10-C answer help",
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
      id: "00000010-0000-4000-8000-000000002451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002451",
      title: "C5.P-Q answer help",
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
      title: "C5.P-Q answer help",
      examples: ["3", "-1.25", "0.001"],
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
      title: "C5.P-Q answer help",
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
      title: "C5.P-Q answer help",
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
      title: "C5.P-Q answer help",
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
      "00000007-0000-4000-8000-000000002231",
      "00000007-0000-4000-8000-000000002232",
      "00000007-0000-4000-8000-000000002233",
      "00000007-0000-4000-8000-000000002241",
      "00000007-0000-4000-8000-000000002242",
      "00000007-0000-4000-8000-000000002243",
      "00000007-0000-4000-8000-000000002251"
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002221",
        "00000007-0000-4000-8000-000000002222",
        "00000007-0000-4000-8000-000000002223"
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002231",
        "00000007-0000-4000-8000-000000002232",
        "00000007-0000-4000-8000-000000002233"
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002271",
        "00000007-0000-4000-8000-000000002272",
        "00000007-0000-4000-8000-000000002273"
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002291",
        "00000007-0000-4000-8000-000000002292",
        "00000007-0000-4000-8000-000000002293",
        "00000007-0000-4000-8000-000000002294",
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002301",
        "00000007-0000-4000-8000-000000002302",
        "00000007-0000-4000-8000-000000002303"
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002311",
        "00000007-0000-4000-8000-000000002312",
        "00000007-0000-4000-8000-000000002313",
        "00000007-0000-4000-8000-000000002314",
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002321",
        "00000007-0000-4000-8000-000000002322",
        "00000007-0000-4000-8000-000000002323",
        "00000007-0000-4000-8000-000000002324",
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002331",
        "00000007-0000-4000-8000-000000002332",
        "00000007-0000-4000-8000-000000002333"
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002341",
        "00000007-0000-4000-8000-000000002342",
        "00000007-0000-4000-8000-000000002343",
        "00000007-0000-4000-8000-000000002344",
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002351",
        "00000007-0000-4000-8000-000000002352",
        "00000007-0000-4000-8000-000000002353",
        "00000007-0000-4000-8000-000000002354",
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002361",
        "00000007-0000-4000-8000-000000002362",
        "00000007-0000-4000-8000-000000002363"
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002371",
        "00000007-0000-4000-8000-000000002372",
        "00000007-0000-4000-8000-000000002373",
        "00000007-0000-4000-8000-000000002374",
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
      authoredOverlay: false,
      authoredQuestionCount: 0,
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002391",
        "00000007-0000-4000-8000-000000002392",
        "00000007-0000-4000-8000-000000002393"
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002401",
        "00000007-0000-4000-8000-000000002402",
        "00000007-0000-4000-8000-000000002403",
        "00000007-0000-4000-8000-000000002404",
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002411",
        "00000007-0000-4000-8000-000000002412",
        "00000007-0000-4000-8000-000000002413"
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
        "free-form-latex",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "secant-tangent",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002421",
        "00000007-0000-4000-8000-000000002422",
        "00000007-0000-4000-8000-000000002423",
        "00000007-0000-4000-8000-000000002424",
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "mvt-optimization",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002431",
        "00000007-0000-4000-8000-000000002432",
        "00000007-0000-4000-8000-000000002433"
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "limit-explorer",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002441",
        "00000007-0000-4000-8000-000000002442",
        "00000007-0000-4000-8000-000000002443"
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
        "step-derivation"
      ],
      questionCount: 5,
      widgetKey: "function-inequality-refresher",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002451",
        "00000007-0000-4000-8000-000000002452",
        "00000007-0000-4000-8000-000000002453"
      ]
    }
  ]
};
