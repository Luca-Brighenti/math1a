import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000001",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A0",
    strand: "algebra",
    title: "Algebra Source Logistics and Back Matter",
    order: 1,
    topicIds: ["00000002-0000-4000-8000-000000000001"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A0",
        note: "A0"
      }
    ],
    summary: "Full-course study track for Algebra Source Logistics and Back Matter."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000001",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "A0",
    strand: "algebra",
    course: "shared",
    title: "Algebra Source Logistics and Back Matter",
    summary:
      "algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. algebra problem sched...",
    order: 1,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000001",
      "00000003-0000-4000-8000-000000000002",
      "00000003-0000-4000-8000-000000000003"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "A0",
        note: "A0"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: true
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      code: "A0.1-A",
      title:
        "Application: algebra preface guidance on pacing, lecture/tutorial use, representative problem ...",
      order: 1,
      contentType: "application",
      interactivityCandidate: "none",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000001",
        "00000007-0000-4000-8000-000000000002",
        "00000007-0000-4000-8000-000000000003"
      ],
      lessonMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. The formal anchor is course structure and notation.\n\nWhy this matters:\nThis reference chapter explains how the course material is organised, how answer conventions work, and how to use Maple-style support locally without depending on it for reasoning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use the problem markers, Maple expectations, and selected answers as study logistics.\n\nSmall example to anchor it:\nIf a selected answer gives $2\\sqrt{3}$, use it to check your final form after you have written your own method.\n\nCommon trap:\nTreating source logistics as examinable theory instead of workflow guidance.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor course structure and notation, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      code: "A0.1-A",
      title:
        "Application: algebra problem schedule and problem-marker system, including [R] recommended/bas...",
      order: 2,
      contentType: "application",
      interactivityCandidate: "none",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000011",
        "00000007-0000-4000-8000-000000000012",
        "00000007-0000-4000-8000-000000000013"
      ],
      lessonMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. The formal anchor is course structure and notation.\n\nWhy this matters:\nThis reference chapter explains how the course material is organised, how answer conventions work, and how to use Maple-style support locally without depending on it for reasoning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use the problem markers, Maple expectations, and selected answers as study logistics.\n\nSmall example to anchor it:\nIf a selected answer gives $2\\sqrt{3}$, use it to check your final form after you have written your own method.\n\nCommon trap:\nTreating source logistics as examinable theory instead of workflow guidance.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor course structure and notation, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      code: "A0.2-C",
      title:
        "Worked examples: selected-answer back matter for Algebra Chapters 1-5 as validation data for gener...",
      order: 3,
      contentType: "computation",
      interactivityCandidate: "none",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.2",
          note: "A0.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000000021",
        "00000007-0000-4000-8000-000000000022",
        "00000007-0000-4000-8000-000000000023"
      ],
      lessonMarkdown:
        "What this means:\nA computation is a repeatable method. Set up the notation first, then carry out the algebra one small step at a time. The focus here is selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. The formal anchor is course structure and notation.\n\nWhy this matters:\nThis reference chapter explains how the course material is organised, how answer conventions work, and how to use Maple-style support locally without depending on it for reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use the problem markers, Maple expectations, and selected answers as study logistics.\n\nSmall example to anchor it:\nIf a selected answer gives $2\\sqrt{3}$, use it to check your final form after you have written your own method.\n\nCommon trap:\nTreating source logistics as examinable theory instead of workflow guidance.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor course structure and notation, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000001",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000001",
      inventoryCode: "A0.1-A",
      kind: "application",
      title: "A0.1-A Application",
      bodyMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. The formal anchor is course structure and notation.\n\nWhy this matters:\nThis reference chapter explains how the course material is organised, how answer conventions work, and how to use Maple-style support locally without depending on it for reasoning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use the problem markers, Maple expectations, and selected answers as study logistics.\n\nSmall example to anchor it:\nIf a selected answer gives $2\\sqrt{3}$, use it to check your final form after you have written your own method.\n\nCommon trap:\nTreating source logistics as examinable theory instead of workflow guidance.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor course structure and notation, then try the worked example without looking at the solution steps.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000001",
        "00000007-0000-4000-8000-000000000002",
        "00000007-0000-4000-8000-000000000003"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000001",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000002",
      inventoryCode: "A0.1-A",
      kind: "application",
      title: "A0.1-A Application",
      bodyMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. The formal anchor is course structure and notation.\n\nWhy this matters:\nThis reference chapter explains how the course material is organised, how answer conventions work, and how to use Maple-style support locally without depending on it for reasoning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use the problem markers, Maple expectations, and selected answers as study logistics.\n\nSmall example to anchor it:\nIf a selected answer gives $2\\sqrt{3}$, use it to check your final form after you have written your own method.\n\nCommon trap:\nTreating source logistics as examinable theory instead of workflow guidance.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor course structure and notation, then try the worked example without looking at the solution steps.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000000011",
        "00000007-0000-4000-8000-000000000012",
        "00000007-0000-4000-8000-000000000013"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000001",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000003",
      inventoryCode: "A0.2-C",
      kind: "computation",
      title: "A0.2-C Worked examples",
      bodyMarkdown:
        "What this means:\nA computation is a repeatable method. Set up the notation first, then carry out the algebra one small step at a time. The focus here is selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. The formal anchor is course structure and notation.\n\nWhy this matters:\nThis reference chapter explains how the course material is organised, how answer conventions work, and how to use Maple-style support locally without depending on it for reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use the problem markers, Maple expectations, and selected answers as study logistics.\n\nSmall example to anchor it:\nIf a selected answer gives $2\\sqrt{3}$, use it to check your final form after you have written your own method.\n\nCommon trap:\nTreating source logistics as examinable theory instead of workflow guidance.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor course structure and notation, then try the worked example without looking at the solution steps.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.2",
          note: "A0.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000000021",
        "00000007-0000-4000-8000-000000000022",
        "00000007-0000-4000-8000-000000000023"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000001",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000001",
      inventoryCode: "A0.1-A",
      title: "Worked example for A0.1-A",
      promptMarkdown:
        "Goal: Handle this application task: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat.",
        "Write the formal anchor before calculating: course structure and notation.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the target as a application task and write the quantity or statement you need to find.",
        "Write the formal anchor first: course structure and notation.",
        "Use the problem markers, Maple expectations, and selected answers as study logistics.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the lesson.",
        "Exam check: Use the references to choose representative practice and verify answers.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Treating source logistics as examinable theory instead of workflow guidance."
      ],
      conclusionMarkdown:
        "The exam move is to use the references to choose representative practice and verify answers. You should now be able to explain why the method applies, not just copy the final answer.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000001",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000002",
      inventoryCode: "A0.1-A",
      title: "Worked example for A0.1-A",
      promptMarkdown:
        "Goal: Handle this application task: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems.",
        "Write the formal anchor before calculating: course structure and notation.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the target as a application task and write the quantity or statement you need to find.",
        "Write the formal anchor first: course structure and notation.",
        "Use the problem markers, Maple expectations, and selected answers as study logistics.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the lesson.",
        "Exam check: Use the references to choose representative practice and verify answers.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Treating source logistics as examinable theory instead of workflow guidance."
      ],
      conclusionMarkdown:
        "The exam move is to use the references to choose representative practice and verify answers. You should now be able to explain why the method applies, not just copy the final answer.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000001",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000003",
      inventoryCode: "A0.2-C",
      title: "Worked example for A0.2-C",
      promptMarkdown:
        "Goal: Handle this worked examples task: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking.",
        "Write the formal anchor before calculating: course structure and notation.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the target as a computation task and write the quantity or statement you need to find.",
        "Write the formal anchor first: course structure and notation.",
        "Use the problem markers, Maple expectations, and selected answers as study logistics.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the lesson.",
        "Exam check: Use the references to choose representative practice and verify answers.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Treating source logistics as examinable theory instead of workflow guidance."
      ],
      conclusionMarkdown:
        "The exam move is to use the references to choose representative practice and verify answers. You should now be able to explain why the method applies, not just copy the final answer.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.2",
          note: "A0.2-C"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000001",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000001",
      inventoryCode: "A0.1-A",
      title: "Practice set: A0.1-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000001",
        "00000007-0000-4000-8000-000000000002",
        "00000007-0000-4000-8000-000000000003"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000001",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000002",
      inventoryCode: "A0.1-A",
      title: "Practice set: A0.1-A",
      questionIds: [
        "00000007-0000-4000-8000-000000000011",
        "00000007-0000-4000-8000-000000000012",
        "00000007-0000-4000-8000-000000000013"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000001",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000003",
      inventoryCode: "A0.2-C",
      title: "Practice set: A0.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000000021",
        "00000007-0000-4000-8000-000000000022",
        "00000007-0000-4000-8000-000000000023"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.2",
          note: "A0.2-C"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000001",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed Maple-style answer. A0.1-A: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. Use the references to choose representative practice and verify answers.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A0.1 Preface, syllabus, and problem schedule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A0.1-A as a application study unit: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. Start from course structure and notation, apply the course technique (Use the problem markers, Maple expectations, and selected answers as study logistics.), and avoid the common trap: Treating source logistics as examinable theory instead of workflow guidance.. This typed Maple-style response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      tags: ["A0", "A0.1", "application", "A0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000001",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. A0.1-A: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "4",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A0.1 Preface, syllabus, and problem schedule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A0.1-A as a application study unit: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. Start from course structure and notation, apply the course technique (Use the problem markers, Maple expectations, and selected answers as study logistics.), and avoid the common trap: Treating source logistics as examinable theory instead of workflow guidance.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      tags: ["A0", "A0.1", "application", "A0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000001",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A0.1-A: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000003-3",
          label: "A",
          bodyMarkdown:
            "Apply the course technique: Use the problem markers, Maple expectations, and selected answers as study logistics."
        },
        {
          id: "00000007-0000-4000-8000-000000000003-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000003-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000003-3"]
      },
      hints: [
        "Use the application role and the section A0.1 Preface, syllabus, and problem schedule.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A0.1-A as a application study unit: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. Start from course structure and notation, apply the course technique (Use the problem markers, Maple expectations, and selected answers as study logistics.), and avoid the common trap: Treating source logistics as examinable theory instead of workflow guidance.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      tags: ["A0", "A0.1", "application", "A0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000002",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed Maple-style answer. A0.1-A: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. Use the references to choose representative practice and verify answers.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section A0.1 Preface, syllabus, and problem schedule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A0.1-A as a application study unit: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. Start from course structure and notation, apply the course technique (Use the problem markers, Maple expectations, and selected answers as study logistics.), and avoid the common trap: Treating source logistics as examinable theory instead of workflow guidance.. This typed Maple-style response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      tags: ["A0", "A0.1", "application", "A0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000002",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. A0.1-A: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "4",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section A0.1 Preface, syllabus, and problem schedule.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A0.1-A as a application study unit: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. Start from course structure and notation, apply the course technique (Use the problem markers, Maple expectations, and selected answers as study logistics.), and avoid the common trap: Treating source logistics as examinable theory instead of workflow guidance.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      tags: ["A0", "A0.1", "application", "A0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000002",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A0.1-A: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000013-3",
          label: "A",
          bodyMarkdown:
            "Apply the course technique: Use the problem markers, Maple expectations, and selected answers as study logistics."
        },
        {
          id: "00000007-0000-4000-8000-000000000013-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000013-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000013-3"]
      },
      hints: [
        "Use the application role and the section A0.1 Preface, syllabus, and problem schedule.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A0.1-A as a application study unit: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. Start from course structure and notation, apply the course technique (Use the problem markers, Maple expectations, and selected answers as study logistics.), and avoid the common trap: Treating source logistics as examinable theory instead of workflow guidance.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ],
      tags: ["A0", "A0.1", "application", "A0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000003",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed Maple-style answer. A0.2-C: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. Use the references to choose representative practice and verify answers.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section A0.2 Algebra selected answers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A0.2-C as a computation study unit: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. Start from course structure and notation, apply the course technique (Use the problem markers, Maple expectations, and selected answers as study logistics.), and avoid the common trap: Treating source logistics as examinable theory instead of workflow guidance.. This typed Maple-style response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.2",
          note: "A0.2-C"
        }
      ],
      tags: ["A0", "A0.2", "computation", "A0.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000003",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. A0.2-C: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "4",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section A0.2 Algebra selected answers.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use A0.2-C as a computation study unit: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. Start from course structure and notation, apply the course technique (Use the problem markers, Maple expectations, and selected answers as study logistics.), and avoid the common trap: Treating source logistics as examinable theory instead of workflow guidance.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.2",
          note: "A0.2-C"
        }
      ],
      tags: ["A0", "A0.2", "computation", "A0.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000001",
      subTopicId: "00000003-0000-4000-8000-000000000003",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. A0.2-C: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000000023-3",
          label: "A",
          bodyMarkdown:
            "Apply the course technique: Use the problem markers, Maple expectations, and selected answers as study logistics."
        },
        {
          id: "00000007-0000-4000-8000-000000000023-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000000023-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000000023-3"]
      },
      hints: [
        "Use the computation role and the section A0.2 Algebra selected answers.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use A0.2-C as a computation study unit: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. Start from course structure and notation, apply the course technique (Use the problem markers, Maple expectations, and selected answers as study logistics.), and avoid the common trap: Treating source logistics as examinable theory instead of workflow guidance.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.2",
          note: "A0.2-C"
        }
      ],
      tags: ["A0", "A0.2", "computation", "A0.2-C", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [],
  widgetChallenges: [],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000001",
      title: "A0.1-A answer help",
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
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000002",
      title: "A0.1-A answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000003",
      title: "A0.1-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000011",
      title: "A0.1-A answer help",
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
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000012",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000012",
      title: "A0.1-A answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000013",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000013",
      title: "A0.1-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.1",
          note: "A0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000021",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000021",
      title: "A0.2-C answer help",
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
          sectionCode: "A0.2",
          note: "A0.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000022",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000022",
      title: "A0.2-C answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.2",
          note: "A0.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000000023",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000000023",
      title: "A0.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "A0.2",
          note: "A0.2-C"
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
  qualityEntries: [
    {
      leafKey: "A0.1-A#001",
      code: "A0.1-A",
      chapterCode: "A0",
      sectionCode: "A0.1",
      status: "reviewed-reference",
      questionIds: [
        "00000007-0000-4000-8000-000000000001",
        "00000007-0000-4000-8000-000000000002",
        "00000007-0000-4000-8000-000000000003"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000001",
        "00000007-0000-4000-8000-000000000002",
        "00000007-0000-4000-8000-000000000003"
      ]
    },
    {
      leafKey: "A0.1-A#002",
      code: "A0.1-A",
      chapterCode: "A0",
      sectionCode: "A0.1",
      status: "reviewed-reference",
      questionIds: [
        "00000007-0000-4000-8000-000000000011",
        "00000007-0000-4000-8000-000000000012",
        "00000007-0000-4000-8000-000000000013"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000011",
        "00000007-0000-4000-8000-000000000012",
        "00000007-0000-4000-8000-000000000013"
      ]
    },
    {
      leafKey: "A0.2-C#003",
      code: "A0.2-C",
      chapterCode: "A0",
      sectionCode: "A0.2",
      status: "reviewed-reference",
      questionIds: [
        "00000007-0000-4000-8000-000000000021",
        "00000007-0000-4000-8000-000000000022",
        "00000007-0000-4000-8000-000000000023"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000000021",
        "00000007-0000-4000-8000-000000000022",
        "00000007-0000-4000-8000-000000000023"
      ]
    }
  ]
};
