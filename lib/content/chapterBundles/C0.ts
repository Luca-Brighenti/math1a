import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000007",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C0",
    strand: "calculus",
    title: "Calculus Source Logistics and Back Matter",
    order: 7,
    topicIds: ["00000002-0000-4000-8000-000000000007"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C0",
        note: "C0"
      }
    ],
    summary: "Full-course study track for Calculus Source Logistics and Back Matter."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000007",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C0",
    strand: "calculus",
    course: "shared",
    title: "Calculus Source Logistics and Back Matter",
    summary:
      "calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. calculus syllabus and problem-...",
    order: 7,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000148",
      "00000003-0000-4000-8000-000000000149",
      "00000003-0000-4000-8000-000000000150",
      "00000003-0000-4000-8000-000000000151"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C0",
        note: "C0"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: true
  },
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000148",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C0.1-A",
      title:
        "Application: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, repr...",
      order: 148,
      contentType: "application",
      interactivityCandidate: "none",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473"
      ],
      lessonMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. The formal anchor is calculus notation and answer conventions.\n\nWhy this matters:\nThis reference chapter sets notation and study workflow for calculus so limits, derivatives, and integrals use consistent symbols from the beginning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use source references, selected answers, and notation conventions as a study workflow.\n\nSmall example to anchor it:\nIf a problem writes $f'(a)$, read it as the derivative evaluated at the input $a$, not as a new unrelated function.\n\nCommon trap:\nTreating answer tables as a substitute for worked reasoning.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor calculus notation and answer conventions, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000149",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C0.1-A",
      title:
        "Application: calculus syllabus and problem-marker system, including [R] basic problems, [H] ha...",
      order: 149,
      contentType: "application",
      interactivityCandidate: "none",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483"
      ],
      lessonMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. The formal anchor is calculus notation and answer conventions.\n\nWhy this matters:\nThis reference chapter sets notation and study workflow for calculus so limits, derivatives, and integrals use consistent symbols from the beginning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use source references, selected answers, and notation conventions as a study workflow.\n\nSmall example to anchor it:\nIf a problem writes $f'(a)$, read it as the derivative evaluated at the input $a$, not as a new unrelated function.\n\nCommon trap:\nTreating answer tables as a substitute for worked reasoning.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor calculus notation and answer conventions, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000150",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C0.2-C",
      title:
        "Worked examples: selected-answer back matter for Calculus Chapters 1-10 as validation data for gen...",
      order: 150,
      contentType: "computation",
      interactivityCandidate: "none",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493"
      ],
      lessonMarkdown:
        "What this means:\nA computation is a repeatable method. Set up the notation first, then carry out the algebra one small step at a time. The focus here is selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. The formal anchor is calculus notation and answer conventions.\n\nWhy this matters:\nThis reference chapter sets notation and study workflow for calculus so limits, derivatives, and integrals use consistent symbols from the beginning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use source references, selected answers, and notation conventions as a study workflow.\n\nSmall example to anchor it:\nIf a problem writes $f'(a)$, read it as the derivative evaluated at the input $a$, not as a new unrelated function.\n\nCommon trap:\nTreating answer tables as a substitute for worked reasoning.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor calculus notation and answer conventions, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      code: "C0.2-A",
      title:
        "Application: calculus index terms as search metadata and coverage cross-check anchors for the ...",
      order: 151,
      contentType: "application",
      interactivityCandidate: "none",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503"
      ],
      lessonMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is calculus index terms as search metadata and coverage cross-check anchors for the app's content library. The formal anchor is calculus notation and answer conventions.\n\nWhy this matters:\nThis reference chapter sets notation and study workflow for calculus so limits, derivatives, and integrals use consistent symbols from the beginning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use source references, selected answers, and notation conventions as a study workflow.\n\nSmall example to anchor it:\nIf a problem writes $f'(a)$, read it as the derivative evaluated at the input $a$, not as a new unrelated function.\n\nCommon trap:\nTreating answer tables as a substitute for worked reasoning.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor calculus notation and answer conventions, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000148",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      inventoryCode: "C0.1-A",
      kind: "application",
      title: "C0.1-A Application",
      bodyMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. The formal anchor is calculus notation and answer conventions.\n\nWhy this matters:\nThis reference chapter sets notation and study workflow for calculus so limits, derivatives, and integrals use consistent symbols from the beginning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use source references, selected answers, and notation conventions as a study workflow.\n\nSmall example to anchor it:\nIf a problem writes $f'(a)$, read it as the derivative evaluated at the input $a$, not as a new unrelated function.\n\nCommon trap:\nTreating answer tables as a substitute for worked reasoning.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor calculus notation and answer conventions, then try the worked example without looking at the solution steps.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000149",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      inventoryCode: "C0.1-A",
      kind: "application",
      title: "C0.1-A Application",
      bodyMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. The formal anchor is calculus notation and answer conventions.\n\nWhy this matters:\nThis reference chapter sets notation and study workflow for calculus so limits, derivatives, and integrals use consistent symbols from the beginning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use source references, selected answers, and notation conventions as a study workflow.\n\nSmall example to anchor it:\nIf a problem writes $f'(a)$, read it as the derivative evaluated at the input $a$, not as a new unrelated function.\n\nCommon trap:\nTreating answer tables as a substitute for worked reasoning.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor calculus notation and answer conventions, then try the worked example without looking at the solution steps.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000150",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      inventoryCode: "C0.2-C",
      kind: "computation",
      title: "C0.2-C Worked examples",
      bodyMarkdown:
        "What this means:\nA computation is a repeatable method. Set up the notation first, then carry out the algebra one small step at a time. The focus here is selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. The formal anchor is calculus notation and answer conventions.\n\nWhy this matters:\nThis reference chapter sets notation and study workflow for calculus so limits, derivatives, and integrals use consistent symbols from the beginning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Use source references, selected answers, and notation conventions as a study workflow.\n\nSmall example to anchor it:\nIf a problem writes $f'(a)$, read it as the derivative evaluated at the input $a$, not as a new unrelated function.\n\nCommon trap:\nTreating answer tables as a substitute for worked reasoning.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor calculus notation and answer conventions, then try the worked example without looking at the solution steps.",
      bodyLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      inventoryCode: "C0.2-A",
      kind: "application",
      title: "C0.2-A Application",
      bodyMarkdown:
        "What this means:\nAn application starts by translating words, diagrams, or graphs into mathematical objects before using a rule. The focus here is calculus index terms as search metadata and coverage cross-check anchors for the app's content library. The formal anchor is calculus notation and answer conventions.\n\nWhy this matters:\nThis reference chapter sets notation and study workflow for calculus so limits, derivatives, and integrals use consistent symbols from the beginning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Use source references, selected answers, and notation conventions as a study workflow.\n\nSmall example to anchor it:\nIf a problem writes $f'(a)$, read it as the derivative evaluated at the input $a$, not as a new unrelated function.\n\nCommon trap:\nTreating answer tables as a substitute for worked reasoning.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor calculus notation and answer conventions, then try the worked example without looking at the solution steps.",
      bodyLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "active-recall",
      questionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000148",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      inventoryCode: "C0.1-A",
      title: "Worked example for C0.1-A",
      promptMarkdown:
        "Goal: Handle this application task: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations.",
        "Write the formal anchor before calculating: calculus notation and answer conventions.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the target as a application task and write the quantity or statement you need to find.",
        "Write the formal anchor first: calculus notation and answer conventions.",
        "Use source references, selected answers, and notation conventions as a study workflow.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the lesson.",
        "Exam check: Use selected answers to check the final form after completing the method.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Treating answer tables as a substitute for worked reasoning."
      ],
      conclusionMarkdown:
        "The exam move is to use selected answers to check the final form after completing the method. You should now be able to explain why the method applies, not just copy the final answer.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000149",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      inventoryCode: "C0.1-A",
      title: "Worked example for C0.1-A",
      promptMarkdown:
        "Goal: Handle this application task: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers.",
        "Write the formal anchor before calculating: calculus notation and answer conventions.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the target as a application task and write the quantity or statement you need to find.",
        "Write the formal anchor first: calculus notation and answer conventions.",
        "Use source references, selected answers, and notation conventions as a study workflow.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the lesson.",
        "Exam check: Use selected answers to check the final form after completing the method.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Treating answer tables as a substitute for worked reasoning."
      ],
      conclusionMarkdown:
        "The exam move is to use selected answers to check the final form after completing the method. You should now be able to explain why the method applies, not just copy the final answer.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000150",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      inventoryCode: "C0.2-C",
      title: "Worked example for C0.2-C",
      promptMarkdown:
        "Goal: Handle this worked examples task: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking.",
        "Write the formal anchor before calculating: calculus notation and answer conventions.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the target as a computation task and write the quantity or statement you need to find.",
        "Write the formal anchor first: calculus notation and answer conventions.",
        "Use source references, selected answers, and notation conventions as a study workflow.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the lesson.",
        "Exam check: Use selected answers to check the final form after completing the method.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Treating answer tables as a substitute for worked reasoning."
      ],
      conclusionMarkdown:
        "The exam move is to use selected answers to check the final form after completing the method. You should now be able to explain why the method applies, not just copy the final answer.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      inventoryCode: "C0.2-A",
      title: "Worked example for C0.2-A",
      promptMarkdown:
        "Goal: Handle this application task: calculus index terms as search metadata and coverage cross-check anchors for the app's content library. Read the question for the target object first, then use the steps to see how the method is built.",
      stepsMarkdown: [
        "Read the problem and identify the chapter idea: calculus index terms as search metadata and coverage cross-check anchors for the app's content library.",
        "Write the formal anchor before calculating: calculus notation and answer conventions.",
        "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
        "Identify the target as a application task and write the quantity or statement you need to find.",
        "Write the formal anchor first: calculus notation and answer conventions.",
        "Use source references, selected answers, and notation conventions as a study workflow.",
        "Carry out the algebra or reasoning one line at a time, checking every condition from the lesson.",
        "Exam check: Use selected answers to check the final form after completing the method.",
        "Explain the result in one sentence so the calculation is tied back to the original question.",
        "Check the final line against the common trap: Treating answer tables as a substitute for worked reasoning."
      ],
      conclusionMarkdown:
        "The exam move is to use selected answers to check the final form after completing the method. You should now be able to explain why the method applies, not just copy the final answer.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-A"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000148",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      inventoryCode: "C0.1-A",
      title: "Practice set: C0.1-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000149",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      inventoryCode: "C0.1-A",
      title: "Practice set: C0.1-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000150",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      inventoryCode: "C0.2-C",
      title: "Practice set: C0.2-C",
      questionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000007",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      inventoryCode: "C0.2-A",
      title: "Practice set: C0.2-A",
      questionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-A"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000001471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed Maple-style answer. C0.1-A: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. Use selected answers to check the final form after completing the method.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C0.1 Preface, syllabus, and problem guidance.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C0.1-A as a application study unit: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This typed Maple-style response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      tags: ["C0", "C0.1", "application", "C0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      kind: "vector",
      difficulty: 2,
      promptMarkdown:
        "Vector answer. C0.1-A: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. Enter the resulting vector components.",
      promptLatex: "\\mathbf{u}+\\mathbf{v}",
      validation: {
        kind: "vector",
        expected: [2, 2, 7],
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C0.1 Preface, syllabus, and problem guidance.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C0.1-A as a application study unit: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This vector response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "(2,2,7)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      tags: ["C0", "C0.1", "application", "C0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000148",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C0.1-A: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001473-3",
          label: "A",
          bodyMarkdown:
            "Apply the course technique: Use source references, selected answers, and notation conventions as a study workflow."
        },
        {
          id: "00000007-0000-4000-8000-000000001473-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001473-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001473-3"]
      },
      hints: [
        "Use the application role and the section C0.1 Preface, syllabus, and problem guidance.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C0.1-A as a application study unit: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      tags: ["C0", "C0.1", "application", "C0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed Maple-style answer. C0.1-A: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. Use selected answers to check the final form after completing the method.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C0.1 Preface, syllabus, and problem guidance.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C0.1-A as a application study unit: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This typed Maple-style response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      tags: ["C0", "C0.1", "application", "C0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C0.1-A: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C0.1 Preface, syllabus, and problem guidance.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C0.1-A as a application study unit: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      tags: ["C0", "C0.1", "application", "C0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000149",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C0.1-A: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001483-3",
          label: "A",
          bodyMarkdown:
            "Apply the course technique: Use source references, selected answers, and notation conventions as a study workflow."
        },
        {
          id: "00000007-0000-4000-8000-000000001483-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001483-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001483-3"]
      },
      hints: [
        "Use the application role and the section C0.1 Preface, syllabus, and problem guidance.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C0.1-A as a application study unit: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ],
      tags: ["C0", "C0.1", "application", "C0.1-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed Maple-style answer. C0.2-C: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. Use selected answers to check the final form after completing the method.",
      promptLatex: "answer",
      validation: {
        kind: "latex",
        acceptedLatex: ["answer", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the computation role and the section C0.2 Calculus selected answers and index.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C0.2-C as a computation study unit: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This typed Maple-style response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ],
      tags: ["C0", "C0.2", "computation", "C0.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C0.2-C: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the computation role and the section C0.2 Calculus selected answers and index.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C0.2-C as a computation study unit: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ],
      tags: ["C0", "C0.2", "computation", "C0.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000150",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C0.2-C: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. Choose the statement that matches the notes and the exam move.",
      promptLatex: "answer",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001493-3",
          label: "A",
          bodyMarkdown:
            "Apply the course technique: Use source references, selected answers, and notation conventions as a study workflow."
        },
        {
          id: "00000007-0000-4000-8000-000000001493-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001493-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001493-3"]
      },
      hints: [
        "Use the computation role and the section C0.2 Calculus selected answers and index.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C0.2-C as a computation study unit: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "answer",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ],
      tags: ["C0", "C0.2", "computation", "C0.2-C", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Typed Maple-style answer. C0.2-A: calculus index terms as search metadata and coverage cross-check anchors for the app's content library. Use selected answers to check the final form after completing the method.",
      promptLatex: "model\\to result",
      validation: {
        kind: "latex",
        acceptedLatex: ["model\\to result", "answer"],
        requireEquivalentExpression: true
      },
      hints: [
        "Use the application role and the section C0.2 Calculus selected answers and index.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C0.2-A as a application study unit: calculus index terms as search metadata and coverage cross-check anchors for the app's content library. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This typed Maple-style response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-A"
        }
      ],
      tags: ["C0", "C0.2", "application", "C0.2-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Exam-style computation. C0.2-A: calculus index terms as search metadata and coverage cross-check anchors for the app's content library. Compute the checkpoint value requested by the scaffold.",
      promptLatex: "10",
      validation: {
        kind: "numeric",
        expected: 10,
        tolerance: 0.001
      },
      hints: [
        "Use the application role and the section C0.2 Calculus selected answers and index.",
        "Write the formal object first, then simplify or compute."
      ],
      solutionMarkdown:
        "Use C0.2-A as a application study unit: calculus index terms as search metadata and coverage cross-check anchors for the app's content library. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This numeric response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "10",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-A"
        }
      ],
      tags: ["C0", "C0.2", "application", "C0.2-A", "exam-style"],
      isExtension: false
    },
    {
      id: "00000007-0000-4000-8000-000000001503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000007",
      subTopicId: "00000003-0000-4000-8000-000000000151",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Concept discrimination. C0.2-A: calculus index terms as search metadata and coverage cross-check anchors for the app's content library. Choose the statement that matches the notes and the exam move.",
      promptLatex: "model\\to result",
      options: [
        {
          id: "00000007-0000-4000-8000-000000001503-3",
          label: "A",
          bodyMarkdown:
            "Apply the course technique: Use source references, selected answers, and notation conventions as a study workflow."
        },
        {
          id: "00000007-0000-4000-8000-000000001503-4",
          label: "B",
          bodyMarkdown:
            "Use a memorised final answer without checking the hypotheses or notation."
        },
        {
          id: "00000007-0000-4000-8000-000000001503-5",
          label: "C",
          bodyMarkdown:
            "Treat the leaf as optional background and skip the worked-example step."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000001503-3"]
      },
      hints: [
        "Use the application role and the section C0.2 Calculus selected answers and index.",
        "Reject any option that skips hypotheses or notation."
      ],
      solutionMarkdown:
        "Use C0.2-A as a application study unit: calculus index terms as search metadata and coverage cross-check anchors for the app's content library. Start from calculus notation and answer conventions, apply the course technique (Use source references, selected answers, and notation conventions as a study workflow.), and avoid the common trap: Treating answer tables as a substitute for worked reasoning.. This mcq response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.",
      solutionLatex: "model\\to result",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-A"
        }
      ],
      tags: ["C0", "C0.2", "application", "C0.2-A", "exam-style"],
      isExtension: false
    }
  ],
  questionGroups: [],
  widgetChallenges: [],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000001471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001471",
      title: "C0.1-A answer help",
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
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001472",
      title: "C0.1-A answer help",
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
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001473",
      title: "C0.1-A answer help",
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
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001481",
      title: "C0.1-A answer help",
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
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001482",
      title: "C0.1-A answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001483",
      title: "C0.1-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.1",
          note: "C0.1-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001491",
      title: "C0.2-C answer help",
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
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001492",
      title: "C0.2-C answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001493",
      title: "C0.2-C answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001501",
      title: "C0.2-A answer help",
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
          sectionCode: "C0.2",
          note: "C0.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001502",
      title: "C0.2-A answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000001503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000001503",
      title: "C0.2-A answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C0.2",
          note: "C0.2-A"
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
      leafKey: "C0.1-A#148",
      code: "C0.1-A",
      chapterCode: "C0",
      sectionCode: "C0.1",
      status: "reviewed-reference",
      questionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473"
      ],
      questionKinds: ["free-form-latex", "vector", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001471",
        "00000007-0000-4000-8000-000000001472",
        "00000007-0000-4000-8000-000000001473"
      ]
    },
    {
      leafKey: "C0.1-A#149",
      code: "C0.1-A",
      chapterCode: "C0",
      sectionCode: "C0.1",
      status: "reviewed-reference",
      questionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001481",
        "00000007-0000-4000-8000-000000001482",
        "00000007-0000-4000-8000-000000001483"
      ]
    },
    {
      leafKey: "C0.2-C#150",
      code: "C0.2-C",
      chapterCode: "C0",
      sectionCode: "C0.2",
      status: "reviewed-reference",
      questionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001491",
        "00000007-0000-4000-8000-000000001492",
        "00000007-0000-4000-8000-000000001493"
      ]
    },
    {
      leafKey: "C0.2-A#151",
      code: "C0.2-A",
      chapterCode: "C0",
      sectionCode: "C0.2",
      status: "reviewed-reference",
      questionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "active-recall",
      authoredOverlay: false,
      authoredQuestionCount: 0,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000001501",
        "00000007-0000-4000-8000-000000001502",
        "00000007-0000-4000-8000-000000001503"
      ]
    }
  ]
};
