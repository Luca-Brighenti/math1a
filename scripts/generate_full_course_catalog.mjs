import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { format, resolveConfig } from "prettier";

const CREATED_AT = "2026-05-19T00:00:00.000Z";
const root = process.cwd();
const inventoryPath = join(root, "content_inventory.md");
const outputPath = join(root, "lib/content/fullCourseCatalog.ts");
const leafPattern =
  /^- \[ \]\s+([^:]+):\s+(.+?)\s+\{\s*contentType:\s*"([^"]+)",\s*interactivityCandidate:\s*"([^"]+)",\s*priority:\s*([123])\s*\}$/;

const entries = parseInventory(readFileSync(inventoryPath, "utf8"));
const chapters = buildChapters(entries);
const records = buildRecords(entries, chapters);
const prettierConfig = (await resolveConfig(outputPath)) ?? {};
writeFileSync(
  outputPath,
  await format(renderCatalog(records), { ...prettierConfig, parser: "typescript" }),
  "utf8"
);

console.log(
  `Generated fullCourseCatalog.ts with ${records.chapters.length} chapters, ${records.topics.length} topics, ${records.subTopics.length} subtopics, ${records.lessonBlocks.length} lesson blocks, ${records.workedExamples.length} worked examples, ${records.practiceSets.length} practice sets, ${records.questions.length} questions, and ${records.bossFights.length} boss fights.`
);

function parseInventory(markdown) {
  const parsed = [];
  let strand = "";
  let chapter = "";
  let section = "";

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (line === "## Algebra") {
      strand = "algebra";
      continue;
    }

    if (line === "## Calculus") {
      strand = "calculus";
      continue;
    }

    if (line.startsWith("## Revision")) {
      strand = "revision";
      continue;
    }

    if (line.startsWith("### ")) {
      chapter = line.replace(/^###\s+/, "");
      continue;
    }

    if (line.startsWith("#### ")) {
      section = line.replace(/^####\s+/, "");
      continue;
    }

    const match = line.match(leafPattern);
    if (!match || !strand) {
      continue;
    }

    const codeAndLabel = match[1] ?? "";
    const firstSpaceIndex = codeAndLabel.indexOf(" ");
    const code =
      firstSpaceIndex === -1 ? codeAndLabel : codeAndLabel.slice(0, firstSpaceIndex);
    const label =
      firstSpaceIndex === -1 ? "" : codeAndLabel.slice(firstSpaceIndex + 1).trim();

    const leafIndex = parsed.length + 1;

    parsed.push({
      leafKey: `${code}#${String(leafIndex).padStart(3, "0")}`,
      strand,
      chapter,
      chapterCode: chapter.split(" ")[0]?.replace(/\.$/, "") ?? code.split(".")[0],
      section,
      sectionCode: section.split(" ")[0]?.replace(/\.$/, "") ?? code,
      code,
      label,
      description: match[2] ?? "",
      contentType: match[3] ?? "",
      interactivityCandidate: match[4] ?? "",
      priority: Number(match[5] ?? 1)
    });
  }

  return parsed;
}

function buildChapters(entries) {
  const byChapter = new Map();
  for (const entry of entries) {
    if (!byChapter.has(entry.chapterCode)) {
      byChapter.set(entry.chapterCode, {
        code: entry.chapterCode,
        title: stripCode(entry.chapter),
        strand: entry.strand,
        order: byChapter.size + 1,
        entries: []
      });
    }
    byChapter.get(entry.chapterCode).entries.push(entry);
  }
  return [...byChapter.values()];
}

function buildRecords(entries, chapters) {
  const chapterIdByCode = new Map();
  const topicIdByCode = new Map();
  const subTopicIdByLeafKey = new Map();
  const questionIdsByLeafKey = new Map();
  const topicIdsByChapterCode = new Map();
  const subTopicIdsByChapterCode = new Map();

  const generatedChapters = chapters.map((chapter, index) => {
    const id = uuid(1, index + 1);
    const topicId = uuid(2, index + 1);
    chapterIdByCode.set(chapter.code, id);
    topicIdByCode.set(chapter.code, topicId);
    topicIdsByChapterCode.set(chapter.code, [topicId]);
    subTopicIdsByChapterCode.set(chapter.code, []);
    return {
      id,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      code: chapter.code,
      strand: chapter.strand,
      title: chapter.title,
      order: index + 1,
      topicIds: [topicId],
      sourceRefs: [sourceRef(chapter.code, chapter.code)],
      summary: `Full-course study track for ${chapter.title}.`
    };
  });

  const topics = chapters.map((chapter, index) => {
    const topicId = topicIdByCode.get(chapter.code);
    const previous = chapters[index - 1];
    const prerequisiteTopicIds =
      previous && previous.strand === chapter.strand
        ? [topicIdByCode.get(previous.code)].filter(Boolean)
        : [];

    return {
      id: topicId,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      code: chapter.code,
      strand: chapter.strand,
      course: "shared",
      title: chapter.title,
      summary: summariseChapter(chapter),
      order: index + 1,
      prerequisiteTopicIds,
      subTopicIds: [],
      sourceRefs: [sourceRef(chapter.code, chapter.code)],
      masteryUnlockThreshold: 70,
      isExtension: chapter.code.includes("0")
    };
  });

  const subTopics = entries.map((entry, index) => {
    const id = uuid(3, index + 1);
    subTopicIdByLeafKey.set(entry.leafKey, id);
    const chapterSubTopics = subTopicIdsByChapterCode.get(entry.chapterCode) ?? [];
    chapterSubTopics.push(id);
    subTopicIdsByChapterCode.set(entry.chapterCode, chapterSubTopics);
    return {
      id,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      topicId: topicIdByCode.get(entry.chapterCode),
      code: entry.code,
      title: `${entry.label || "Study item"}: ${shortTitle(entry.description)}`,
      order: index + 1,
      contentType: entry.contentType,
      interactivityCandidate: entry.interactivityCandidate,
      priority: entry.priority,
      sourceRefs: [sourceRef(entry.sectionCode, entry.code)],
      questionIds: [],
      lessonMarkdown: lessonBody(entry)
    };
  });

  const questions = [];
  for (const [entryIndex, entry] of entries.entries()) {
    const count = questionCount(entry.priority);
    const ids = [];
    for (let questionIndex = 0; questionIndex < count; questionIndex += 1) {
      const id = uuid(7, entryIndex * 10 + questionIndex + 1);
      ids.push(id);
      questions.push(buildQuestion(entry, id, entryIndex, questionIndex));
    }
    questionIdsByLeafKey.set(entry.leafKey, ids);
  }

  const lessonBlocks = entries.map((entry, index) => ({
    id: uuid(4, index + 1),
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    chapterId: chapterIdByCode.get(entry.chapterCode),
    topicId: topicIdByCode.get(entry.chapterCode),
    subTopicId: subTopicIdByLeafKey.get(entry.leafKey),
    inventoryCode: entry.code,
    kind: lessonKind(entry.contentType),
    title: `${entry.code} ${entry.label}`,
    bodyMarkdown: lessonBody(entry),
    bodyLatex: latexAnchor(entry),
    sourceRefs: [sourceRef(entry.sectionCode, entry.code)],
    coverageStatus: "covered",
    widgetKey: widgetKeyFor(entry),
    questionIds: questionIdsByLeafKey.get(entry.leafKey) ?? []
  }));

  const workedExamples = entries.map((entry, index) => ({
    id: uuid(5, index + 1),
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    chapterId: chapterIdByCode.get(entry.chapterCode),
    topicId: topicIdByCode.get(entry.chapterCode),
    subTopicId: subTopicIdByLeafKey.get(entry.leafKey),
    inventoryCode: entry.code,
    title: `Worked example for ${entry.code}`,
    promptMarkdown: `Use the notes' ${entry.label.toLowerCase() || "study"} material to handle: ${entry.description}`,
    stepsMarkdown: workedSteps(entry),
    conclusionMarkdown: `The reliable exam move is to name the relevant ${entry.contentType}, state the condition, then carry out the computation or argument without skipping the justification.`,
    sourceRefs: [sourceRef(entry.sectionCode, entry.code)]
  }));

  const practiceSets = entries.map((entry, index) => ({
    id: uuid(6, index + 1),
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    chapterId: chapterIdByCode.get(entry.chapterCode),
    topicId: topicIdByCode.get(entry.chapterCode),
    subTopicId: subTopicIdByLeafKey.get(entry.leafKey),
    inventoryCode: entry.code,
    title: `Practice set: ${entry.code}`,
    questionIds: questionIdsByLeafKey.get(entry.leafKey) ?? [],
    srsEligible: true,
    sourceRefs: [sourceRef(entry.sectionCode, entry.code)]
  }));

  for (const topic of topics) {
    topic.subTopicIds = subTopicIdsByChapterCode.get(topic.code) ?? [];
  }

  subTopics.forEach((subTopic, index) => {
    const entry = entries[index];
    subTopic.questionIds = entry ? (questionIdsByLeafKey.get(entry.leafKey) ?? []) : [];
  });

  const bossFights = buildBossFights(chapters, topicIdByCode, questions);

  return {
    chapters: generatedChapters,
    topics,
    subTopics,
    lessonBlocks,
    workedExamples,
    practiceSets,
    questions,
    bossFights,
    inventoryEntries: entries.map((entry, index) => ({
      leafKey: entry.leafKey,
      code: entry.code,
      chapterCode: entry.chapterCode,
      sectionCode: entry.sectionCode,
      strand: entry.strand,
      title: `${entry.label}: ${entry.description}`,
      contentType: entry.contentType,
      interactivityCandidate: entry.interactivityCandidate,
      priority: entry.priority,
      widgetKey: widgetKeyFor(entry),
      questionCount: questionCount(entry.priority),
      subTopicId: uuid(3, index + 1),
      lessonBlockId: uuid(4, index + 1),
      workedExampleId: uuid(5, index + 1),
      practiceSetId: uuid(6, index + 1),
      questionIds: questionIdsByLeafKey.get(entry.leafKey) ?? []
    }))
  };
}

function buildQuestion(entry, id, entryIndex, questionIndex) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-${questionIndex + 1}`;
  const distractorOneId = `${optionBase}-${questionIndex + 2}`;
  const distractorTwoId = `${optionBase}-${questionIndex + 3}`;
  const prompts = [
    `Which statement best captures the role of ${entry.code} in the MATH1A notes?`,
    `What should you check first when solving a problem about ${entry.code}?`,
    `Which practice move is most appropriate for ${entry.code}?`,
    `Which source-note category does ${entry.code} belong to?`,
    `Why is ${entry.code} included in the study path?`
  ];

  return {
    id,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: uuid(2, chapterOrder(entry.chapterCode)),
    subTopicId: uuid(3, entryIndex + 1),
    kind: "mcq",
    difficulty: entry.priority,
    promptMarkdown: prompts[questionIndex % prompts.length],
    promptLatex: latexAnchor(entry),
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctOption(entry, questionIndex)
      },
      {
        id: distractorOneId,
        label: "B",
        bodyMarkdown:
          "Skip the formal condition and try to recognise only the final answer form."
      },
      {
        id: distractorTwoId,
        label: "C",
        bodyMarkdown:
          "Treat this as unrelated enrichment and leave it out of exam preparation."
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: [
      `Look at the content type: ${entry.contentType}.`,
      `Use the section context: ${entry.section}.`
    ],
    solutionMarkdown: solution(entry),
    solutionLatex: latexAnchor(entry),
    sourceRefs: [sourceRef(entry.sectionCode, entry.code)],
    tags: [entry.chapterCode, entry.sectionCode, entry.contentType, entry.code],
    isExtension: entry.priority === 3
  };
}

function buildBossFights(chapters, topicIdByCode, questions) {
  const bossFights = [];
  for (const [index, chapter] of chapters.entries()) {
    if (chapter.code === "A0" || chapter.code === "C0") {
      continue;
    }
    const chapterQuestions = questions
      .filter((question) => question.tags.includes(chapter.code))
      .slice(0, 10)
      .map((question) => question.id);
    if (chapterQuestions.length < 10) {
      continue;
    }
    const nextChapter = chapters
      .slice(index + 1)
      .find((candidate) => candidate.strand === chapter.strand);
    bossFights.push({
      id: uuid(8, index + 1),
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      key: `${chapter.code.toLowerCase()}-boss`,
      title: `${chapter.code} Boss Fight: ${chapter.title}`,
      description:
        "Ten no-hint checks drawn from the generated full-course question bank.",
      topicId: topicIdByCode.get(chapter.code),
      questionIds: chapterQuestions,
      timeLimitSeconds: 600,
      passingScorePercent: 70,
      unlockTopicIds: nextChapter ? [topicIdByCode.get(nextChapter.code)] : [],
      sourceRefs: [sourceRef(chapter.code, chapter.code)]
    });
  }
  return bossFights;
}

function renderCatalog(records) {
  return `import type { BossFight, Chapter, LessonBlock, PracticeSet, Question, SubTopic, Topic, WorkedExample } from "./types";

export interface FullCourseInventoryEntry {
  leafKey: string;
  code: string;
  chapterCode: string;
  sectionCode: string;
  strand: "algebra" | "calculus" | "revision";
  title: string;
  contentType: string;
  interactivityCandidate: string;
  priority: 1 | 2 | 3;
  widgetKey: string;
  questionCount: number;
  subTopicId: string;
  lessonBlockId: string;
  workedExampleId: string;
  practiceSetId: string;
  questionIds: string[];
}

export const fullCourseChapters: Chapter[] = ${json(records.chapters)};

export const fullCourseTopics: Topic[] = ${json(records.topics)};

export const fullCourseSubTopics: SubTopic[] = ${json(records.subTopics)};

export const fullCourseLessonBlocks: LessonBlock[] = ${json(records.lessonBlocks)};

export const fullCourseWorkedExamples: WorkedExample[] = ${json(records.workedExamples)};

export const fullCoursePracticeSets: PracticeSet[] = ${json(records.practiceSets)};

export const fullCourseQuestions: Question[] = ${json(records.questions)};

export const fullCourseBossFights: BossFight[] = ${json(records.bossFights)};

export const fullCourseInventoryEntries: FullCourseInventoryEntry[] = ${json(records.inventoryEntries)};

export const fullCourseQuestionsByTopicId = fullCourseQuestions.reduce<Record<string, Question[]>>((byTopicId, question) => {
  byTopicId[question.topicId] = [...(byTopicId[question.topicId] ?? []), question];
  return byTopicId;
}, {});

export const fullCourseLessonBlocksByTopicId = fullCourseLessonBlocks.reduce<Record<string, LessonBlock[]>>((byTopicId, lesson) => {
  byTopicId[lesson.topicId] = [...(byTopicId[lesson.topicId] ?? []), lesson];
  return byTopicId;
}, {});

export const fullCourseWorkedExamplesByTopicId = fullCourseWorkedExamples.reduce<Record<string, WorkedExample[]>>((byTopicId, example) => {
  byTopicId[example.topicId] = [...(byTopicId[example.topicId] ?? []), example];
  return byTopicId;
}, {});

export const fullCoursePracticeSetsByTopicId = fullCoursePracticeSets.reduce<Record<string, PracticeSet[]>>((byTopicId, practiceSet) => {
  byTopicId[practiceSet.topicId] = [...(byTopicId[practiceSet.topicId] ?? []), practiceSet];
  return byTopicId;
}, {});
`;
}

function lessonBody(entry) {
  const lead = {
    definition: "Know the precise meaning and the conditions under which it applies.",
    theorem:
      "Know the hypotheses, conclusion, and how it is used in computations or proofs.",
    proof: "Track the logical structure: assumption, transformation, and conclusion.",
    computation:
      "Set up the calculation cleanly, execute each algebraic step, and check the result.",
    application:
      "Translate the situation into mathematical objects before applying the rule."
  }[entry.contentType];
  return `${lead} ${entry.description} This lesson is tied to ${entry.section} and is included as a required study unit for ${entry.chapter}.`;
}

function workedSteps(entry) {
  return [
    `Identify the item as a ${entry.contentType} task from ${entry.section}.`,
    `Write down the relevant definition, theorem, formula, or method before substituting values.`,
    `Carry out the algebra or reasoning one line at a time, checking every condition from the notes.`,
    `Compare the result with the question wording and state the final conclusion clearly.`
  ];
}

function solution(entry) {
  return `The correct approach is to use ${entry.code} as a ${entry.contentType} study unit: ${entry.description} The section context is ${entry.section}, so the answer must preserve both the formal condition and the computation/application role.`;
}

function correctOption(entry, questionIndex) {
  const options = [
    `Use it as a ${entry.contentType} unit: ${entry.description}`,
    `Check the hypotheses, notation, and target quantity from ${entry.section} before calculating.`,
    `Practise the method attached to ${entry.interactivityCandidate} interaction and then verify the formal statement.`,
    `It is tagged as ${entry.contentType}, priority ${entry.priority}, so it belongs in the active recall and SRS path.`,
    `It closes a required inventory leaf for ${entry.chapter}, so it must be learned, practised, and reviewed.`
  ];
  return options[questionIndex % options.length];
}

function latexAnchor(entry) {
  if (entry.contentType === "definition") {
    return "x\\in\\mathbb{R}";
  }
  if (entry.contentType === "theorem") {
    return "P\\Rightarrow Q";
  }
  if (entry.contentType === "proof") {
    return "\\therefore Q";
  }
  if (entry.contentType === "application") {
    return "model\\to result";
  }
  return "answer";
}

function widgetKeyFor(entry) {
  const text = `${entry.section} ${entry.description}`.toLowerCase();
  if (text.includes("maple")) return "maple-sandbox";
  if (text.includes("line") || text.includes("plane")) return "line-plane-explorer";
  if (
    text.includes("complex") ||
    text.includes("argand") ||
    text.includes("binomial") ||
    text.includes("induction")
  )
    return "complex-roots-loci";
  if (
    text.includes("matrix") ||
    text.includes("determinant") ||
    text.includes("inverse") ||
    text.includes("row")
  )
    return "matrix-inverse-determinant";
  if (
    text.includes("inequal") ||
    text.includes("absolute") ||
    text.includes("function") ||
    text.includes("trig")
  )
    return "function-inequality-refresher";
  if (
    text.includes("continuous") ||
    text.includes("intermediate value") ||
    text.includes("maximum-minimum")
  )
    return "continuity-ivt";
  if (
    text.includes("mean value") ||
    text.includes("stationary") ||
    text.includes("critical") ||
    text.includes("l'hopital") ||
    text.includes("error")
  )
    return "mvt-optimization";
  if (text.includes("inverse")) return "inverse-function";
  if (text.includes("curve") || text.includes("parametric") || text.includes("polar"))
    return "curve-sketching";
  if (
    text.includes("integral") ||
    text.includes("integration") ||
    text.includes("riemann")
  )
    return "integration-technique";
  if (text.includes("logarith") || text.includes("exponential")) return "log-exp";
  if (text.includes("hyperbolic") || text.includes("catenary")) return "hyperbolic";
  if (entry.interactivityCandidate === "plot") return "function-inequality-refresher";
  if (entry.interactivityCandidate === "drag") return "line-plane-explorer";
  if (entry.interactivityCandidate === "step-fill") return "proof-step-fill";
  return "active-recall";
}

function lessonKind(contentType) {
  if (contentType === "definition") return "definition";
  if (contentType === "theorem") return "theorem";
  if (contentType === "proof") return "proof";
  if (contentType === "application") return "application";
  return "computation";
}

function questionCount(priority) {
  if (priority === 1) return 5;
  if (priority === 2) return 3;
  return 2;
}

function sourceRef(sectionCode, code) {
  return {
    sourceId: "math1a-notes",
    sourceFile: "content/raw/math1a-course-notes.md",
    sectionCode,
    note: code
  };
}

function summariseChapter(chapter) {
  const core = chapter.entries
    .slice(0, 3)
    .map((entry) => entry.description)
    .join(" ");
  return core.length > 240 ? `${core.slice(0, 237)}...` : core;
}

function stripCode(value) {
  return value.replace(/^[A-Z][0-9]+\.?\s+/, "");
}

function shortTitle(value) {
  const title = value.replace(/[.;:].*$/, "").trim();
  return title.length > 84 ? `${title.slice(0, 81)}...` : title;
}

function chapterOrder(chapterCode) {
  const chapterNumber = {
    A0: 1,
    A1: 2,
    A2: 3,
    A3: 4,
    A4: 5,
    A5: 6,
    C0: 7,
    C1: 8,
    C2: 9,
    C3: 10,
    C4: 11,
    C5: 12,
    C6: 13,
    C7: 14,
    C8: 15,
    C9: 16,
    C10: 17,
    R1: 18
  }[chapterCode];
  return chapterNumber ?? 99;
}

function uuid(prefix, index) {
  return `${String(prefix).padStart(8, "0")}-0000-4000-8000-${String(index).padStart(12, "0")}`;
}

function json(value) {
  return JSON.stringify(value, null, 2);
}
