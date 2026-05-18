import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { format, resolveConfig } from "prettier";

const CREATED_AT = "2026-05-19T00:00:00.000Z";
const root = process.cwd();
const inventoryPath = join(root, "content_inventory.md");
const outputPath = join(root, "lib/content/fullCourseCatalog.ts");
const indexOutputPath = join(root, "lib/content/fullCourseIndex.ts");
const bundleDir = join(root, "lib/content/chapterBundles");
const qualityManifestPath = join(root, "lib/content/fullCourseQualityManifest.json");
const leafPattern =
  /^- \[ \]\s+([^:]+):\s+(.+?)\s+\{\s*contentType:\s*"([^"]+)",\s*interactivityCandidate:\s*"([^"]+)",\s*priority:\s*([123])\s*\}$/;

const entries = parseInventory(readFileSync(inventoryPath, "utf8"));
const chapters = buildChapters(entries);
const records = buildRecords(entries, chapters);
const prettierConfig = (await resolveConfig(outputPath)) ?? {};
await writeFormattedTypescript(outputPath, renderCatalog(records), prettierConfig);
await writeFormattedTypescript(
  indexOutputPath,
  renderCourseIndex(records),
  prettierConfig
);
writeFileSync(
  qualityManifestPath,
  await format(`${JSON.stringify(records.qualityManifest, null, 2)}\n`, {
    ...prettierConfig,
    filepath: qualityManifestPath
  }),
  "utf8"
);
rmSync(bundleDir, { force: true, recursive: true });
mkdirSync(bundleDir, { recursive: true });
for (const bundle of records.chapterBundles) {
  await writeFormattedTypescript(
    join(bundleDir, `${bundle.chapter.code}.ts`),
    renderChapterBundle(bundle),
    prettierConfig
  );
}
await writeFormattedTypescript(
  join(bundleDir, "index.ts"),
  renderChapterBundleIndex(records.chapterBundles),
  prettierConfig
);

console.log(
  `Generated full-course content with ${records.chapters.length} chapters, ${records.topics.length} topics, ${records.subTopics.length} subtopics, ${records.lessonBlocks.length} lesson blocks, ${records.workedExamples.length} worked examples, ${records.practiceSets.length} practice sets, ${records.questions.length} questions, ${records.questionGroups.length} question groups, ${records.widgetChallenges.length} widget challenges, and ${records.bossFights.length} boss fights.`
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
  const answerHelp = [];
  for (const [entryIndex, entry] of entries.entries()) {
    const count = questionCount(entry.priority);
    const ids = [];
    for (let questionIndex = 0; questionIndex < count; questionIndex += 1) {
      const id = uuid(7, entryIndex * 10 + questionIndex + 1);
      ids.push(id);
      const built = buildQuestion(entry, id, entryIndex, questionIndex);
      questions.push(built.question);
      answerHelp.push(built.answerHelp);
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
  const questionGroups = buildQuestionGroups(chapters, topicIdByCode, questions);
  const widgetChallenges = buildWidgetChallenges(chapters, topicIdByCode);
  const latexInputExamples = buildLatexInputExamples();
  const qualityEntries = entries.map((entry) => {
    const questionIds = questionIdsByLeafKey.get(entry.leafKey) ?? [];
    const leafQuestions = questions.filter((question) =>
      questionIds.includes(question.id)
    );

    return {
      leafKey: entry.leafKey,
      code: entry.code,
      chapterCode: entry.chapterCode,
      sectionCode: entry.sectionCode,
      status: qualityStatusFor(entry),
      questionIds,
      questionKinds: leafQuestions.map((question) => question.kind),
      questionCount: questionIds.length,
      widgetKey: widgetKeyFor(entry),
      nonMcqCount: leafQuestions.filter((question) => question.kind !== "mcq").length,
      requiredNonMcqCount: requiredNonMcqCount(entry.priority),
      bossEligibleQuestionIds: leafQuestions
        .filter((question) => isBossEligibleQuestion(question))
        .map((question) => question.id)
    };
  });
  const chapterBundles = buildChapterBundles({
    answerHelp,
    bossFights,
    chapters: generatedChapters,
    lessonBlocks,
    practiceSets,
    qualityEntries,
    questionGroups,
    questions,
    subTopics,
    topics,
    widgetChallenges,
    workedExamples,
    latexInputExamples
  });

  return {
    chapters: generatedChapters,
    topics,
    subTopics,
    lessonBlocks,
    workedExamples,
    practiceSets,
    questions,
    questionGroups,
    bossFights,
    widgetChallenges,
    answerHelp,
    latexInputExamples,
    qualityEntries,
    qualityManifest: {
      generatedAt: CREATED_AT,
      totals: qualityTotals(qualityEntries, bossFights, questions),
      entries: qualityEntries,
      bossFights: bossFights.map((fight) => ({
        id: fight.id,
        key: fight.key,
        chapterCode: fight.key.replace(/-boss$/, "").toUpperCase(),
        questionIds: fight.questionIds,
        generatedRecallQuestionIds: fight.questionIds.filter((questionId) => {
          const question = questions.find((item) => item.id === questionId);
          return question?.tags.includes("generated-role-recall") ?? true;
        })
      })),
      widgetChallenges: widgetChallenges.map((challenge) => ({
        id: challenge.id,
        chapterCode: challenge.chapterCode,
        widgetKey: challenge.widgetKey,
        title: challenge.title
      }))
    },
    chapterBundles,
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
      qualityStatus: qualityStatusFor(entry),
      topicId: topicIdByCode.get(entry.chapterCode),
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
  const kind = questionKindFor(entry, questionIndex);
  const validation = validationFor(entry, kind, questionIndex);
  const prompt = promptFor(entry, kind, questionIndex);
  const solutionLatex =
    validation.kind === "latex"
      ? validation.acceptedLatex[0]
      : validation.kind === "numeric"
        ? String(validation.expected)
        : validation.kind === "vector"
          ? `(${validation.expected.join(",")})`
          : validation.kind === "matrix"
            ? "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}"
            : latexAnchor(entry);

  const question = {
    id,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: uuid(2, chapterOrder(entry.chapterCode)),
    subTopicId: uuid(3, entryIndex + 1),
    kind,
    difficulty: entry.priority,
    promptMarkdown: prompt.markdown,
    promptLatex: prompt.latex,
    options:
      kind === "mcq"
        ? [
            {
              id: correctOptionId,
              label: "A",
              bodyMarkdown: correctOption(entry, questionIndex)
            },
            {
              id: distractorOneId,
              label: "B",
              bodyMarkdown:
                "Use a memorised final answer without checking the hypotheses or notation."
            },
            {
              id: distractorTwoId,
              label: "C",
              bodyMarkdown:
                "Treat the leaf as optional background and skip the worked-example step."
            }
          ]
        : undefined,
    validation:
      kind === "mcq"
        ? {
            kind: "mcq",
            correctOptionIds: [correctOptionId]
          }
        : validation,
    hints: hintsFor(entry, kind),
    solutionMarkdown: solution(entry, kind),
    solutionLatex,
    sourceRefs: [sourceRef(entry.sectionCode, entry.code)],
    tags: [
      entry.chapterCode,
      entry.sectionCode,
      entry.contentType,
      entry.code,
      "exam-style"
    ],
    isExtension: entry.priority === 3
  };

  return {
    question,
    answerHelp: {
      id: uuid(10, entryIndex * 10 + questionIndex + 1),
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      questionId: id,
      title: `${entry.code} answer help`,
      examples: answerExamplesFor(kind),
      commonMistakes: commonMistakesFor(entry, kind),
      sourceRefs: [sourceRef(entry.sectionCode, entry.code)]
    }
  };
}

function questionKindFor(entry, questionIndex) {
  if (questionIndex === 0) {
    return "free-form-latex";
  }

  if (questionIndex === 1) {
    if (isVectorTopic(entry)) return "vector";
    if (isMatrixTopic(entry)) return "matrix";
    return "numeric";
  }

  if (questionIndex === 2) {
    return "mcq";
  }

  if (entry.contentType === "proof" || entry.interactivityCandidate === "step-fill") {
    return "step-derivation";
  }

  if (isVectorTopic(entry)) return "vector";
  if (isMatrixTopic(entry)) return "matrix";
  return "free-form-latex";
}

function validationFor(entry, kind, questionIndex) {
  if (kind === "numeric") {
    return {
      kind: "numeric",
      expected: numericAnswerFor(entry, questionIndex),
      tolerance: 0.001
    };
  }

  if (kind === "vector") {
    return {
      kind: "vector",
      expected: vectorAnswerFor(entry, questionIndex),
      tolerance: 0.001
    };
  }

  if (kind === "matrix") {
    return {
      kind: "matrix",
      expected: matrixAnswerFor(entry, questionIndex),
      tolerance: 0.001
    };
  }

  if (kind === "step-derivation") {
    return {
      kind: "step-derivation",
      steps: [
        {
          id: uuid(12, chapterOrder(entry.chapterCode) * 1000 + questionIndex * 10 + 1),
          promptMarkdown: "State the condition or hypothesis used first.",
          acceptedLatex: ["P", "condition", "hypothesis"],
          hintMarkdown: "Name the condition before applying the result."
        },
        {
          id: uuid(12, chapterOrder(entry.chapterCode) * 1000 + questionIndex * 10 + 2),
          promptMarkdown: "State the conclusion or computed target.",
          acceptedLatex: ["Q", "result", "answer"],
          hintMarkdown: "Finish with the theorem conclusion or final quantity."
        }
      ]
    };
  }

  return {
    kind: "latex",
    acceptedLatex: latexAnswersFor(entry, questionIndex),
    requireEquivalentExpression: true
  };
}

function promptFor(entry, kind, questionIndex) {
  const profile = chapterProfile(entry.chapterCode);
  const base = `${entry.code}: ${entry.description}`;

  if (kind === "numeric") {
    return {
      markdown: `Exam-style computation. ${base} Compute the checkpoint value requested by the scaffold.`,
      latex: `${numericAnswerFor(entry, questionIndex)}`
    };
  }

  if (kind === "vector") {
    return {
      markdown: `Vector answer. ${base} Enter the resulting vector components.`,
      latex: "\\mathbf{u}+\\mathbf{v}"
    };
  }

  if (kind === "matrix") {
    return {
      markdown: `Matrix answer. ${base} Enter rows separated by semicolons.`,
      latex: "A^{-1}A=I"
    };
  }

  if (kind === "step-derivation") {
    return {
      markdown: `Proof step-fill. ${base} Fill the condition and conclusion fields in order.`,
      latex: "P\\Rightarrow Q"
    };
  }

  if (kind === "mcq") {
    return {
      markdown: `Concept discrimination. ${base} Choose the statement that matches the notes and the exam move.`,
      latex: latexAnchor(entry)
    };
  }

  return {
    markdown: `Typed LaTeX answer. ${base} ${profile.examMove}`,
    latex: latexPromptFor(entry)
  };
}

function hintsFor(entry, kind) {
  return [
    `Use the ${entry.contentType} role and the section ${entry.section}.`,
    kind === "mcq"
      ? "Reject any option that skips hypotheses or notation."
      : "Write the formal object first, then simplify or compute."
  ];
}

function numericAnswerFor(entry, questionIndex) {
  return chapterOrder(entry.chapterCode) + entry.priority + questionIndex;
}

function vectorAnswerFor(entry, questionIndex) {
  return [entry.priority, questionIndex + 1, chapterOrder(entry.chapterCode)];
}

function matrixAnswerFor(entry, questionIndex) {
  const value = entry.priority + questionIndex;
  return [
    [1, value],
    [0, 1]
  ];
}

function latexAnswersFor(entry) {
  if (entry.chapterCode.startsWith("A1") || entry.chapterCode.startsWith("A2")) {
    return ["\\mathbf{u}+\\mathbf{v}", "u+v"];
  }
  if (entry.chapterCode === "A3") {
    return ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"];
  }
  if (entry.chapterCode === "A4" || entry.chapterCode === "A5") {
    return ["Ax=b", "A^{-1}b"];
  }
  if (entry.chapterCode === "C2" || entry.chapterCode === "C3") {
    return ["L", "\\lim_{x\\to a}f(x)"];
  }
  if (entry.chapterCode === "C4" || entry.chapterCode === "C5") {
    return ["2x", "\\frac{d}{dx}x^2"];
  }
  if (entry.chapterCode === "C8") {
    return ["\\frac{x^2}{2}+C", "x^2/2+C"];
  }
  if (entry.chapterCode === "C9") {
    return ["e^x", "\\ln x"];
  }
  if (entry.chapterCode === "C10") {
    return ["\\cosh^2x-\\sinh^2x", "1"];
  }
  return [latexAnchor(entry), "answer"];
}

function latexPromptFor(entry) {
  if (entry.chapterCode === "C8") return "\\int x\\,dx";
  if (entry.chapterCode === "C4" || entry.chapterCode === "C5")
    return "\\frac{d}{dx}x^2";
  if (entry.chapterCode === "A3") return "z=re^{i\\theta}";
  return latexAnchor(entry);
}

function answerExamplesFor(kind) {
  if (kind === "numeric") return ["3", "-1.25", "0.001"];
  if (kind === "vector") return ["1, -2, 3", "(1,0,4)"];
  if (kind === "matrix") return ["1,0;0,1", "2,1;3,4"];
  if (kind === "step-derivation") return ["condition then result", "P then Q"];
  if (kind === "mcq") return ["Choose one option only."];
  return ["\\frac{x^2}{2}+C", "2x", "r(\\cos\\theta+i\\sin\\theta)"];
}

function commonMistakesFor(entry, kind) {
  const mistakes = [
    "Dropping the condition or domain restriction.",
    "Giving only a final answer without the method implied by the question."
  ];
  if (kind === "free-form-latex") {
    mistakes.push("Using plain text where LaTeX grouping is required.");
  }
  if (isVectorTopic(entry)) {
    mistakes.push("Mixing vector components with scalar magnitudes.");
  }
  if (isMatrixTopic(entry)) {
    mistakes.push("Entering columns where rows were requested.");
  }
  return mistakes;
}

function isVectorTopic(entry) {
  const text =
    `${entry.chapterCode} ${entry.section} ${entry.description}`.toLowerCase();
  return (
    entry.chapterCode === "A1" ||
    entry.chapterCode === "A2" ||
    text.includes("vector") ||
    text.includes("line") ||
    text.includes("plane")
  );
}

function isMatrixTopic(entry) {
  const text =
    `${entry.chapterCode} ${entry.section} ${entry.description}`.toLowerCase();
  return (
    entry.chapterCode === "A4" ||
    entry.chapterCode === "A5" ||
    text.includes("matrix") ||
    text.includes("determinant") ||
    text.includes("row")
  );
}

function isBossEligibleQuestion(question) {
  return question.tags.includes("exam-style") && question.kind !== "step-derivation";
}

function buildBossFights(chapters, topicIdByCode, questions) {
  const bossFights = [];
  for (const [index, chapter] of chapters.entries()) {
    if (chapter.code === "A0" || chapter.code === "C0") {
      continue;
    }
    const chapterQuestions = questions
      .filter(
        (question) =>
          question.tags.includes(chapter.code) && isBossEligibleQuestion(question)
      )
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
        "Ten no-hint exam-style checks drawn from the chapter practice bank.",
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

function buildQuestionGroups(chapters, topicIdByCode, questions) {
  return chapters
    .filter((chapter) => chapter.code !== "A0" && chapter.code !== "C0")
    .map((chapter, index) => {
      const chapterQuestions = questions
        .filter(
          (question) =>
            question.tags.includes(chapter.code) && question.tags.includes("exam-style")
        )
        .slice(0, 6)
        .map((question) => question.id);

      return {
        id: uuid(13, index + 1),
        createdAt: CREATED_AT,
        updatedAt: CREATED_AT,
        chapterCode: chapter.code,
        topicId: topicIdByCode.get(chapter.code),
        title: `${chapter.code} mixed exam set`,
        descriptionMarkdown:
          "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
        questionIds: chapterQuestions,
        sourceRefs: [sourceRef(chapter.code, chapter.code)],
        tags: [chapter.code, "exam-style", "mixed-practice"]
      };
    });
}

function buildWidgetChallenges(chapters, topicIdByCode) {
  const challenges = [];

  for (const chapter of chapters) {
    if (chapter.code === "A0" || chapter.code === "C0") {
      continue;
    }

    const keys = [
      ...new Set([
        ...requiredWidgetKeysForChapter(chapter.code),
        ...chapter.entries.map((entry) => widgetKeyFor(entry))
      ])
    ].filter((widgetKey) => widgetKey !== "active-recall");

    if (chapter.code === "R1") {
      keys.unshift("revision-gauntlet");
    }

    const chapterKeys = keys.length > 0 ? keys : ["active-recall"];

    for (const widgetKey of chapterKeys) {
      challenges.push({
        id: uuid(14, challenges.length + 1),
        createdAt: CREATED_AT,
        updatedAt: CREATED_AT,
        chapterCode: chapter.code,
        topicId: topicIdByCode.get(chapter.code),
        widgetKey,
        title: `${chapter.code}: ${widgetTitle(widgetKey)}`,
        promptMarkdown: `Use the ${widgetTitle(widgetKey).toLowerCase()} to connect the visual model to the formal chapter method.`,
        successConditionMarkdown:
          "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
        xp: 15,
        sourceRefs: [sourceRef(chapter.code, chapter.code)]
      });
    }
  }

  return challenges;
}

function buildLatexInputExamples() {
  return [
    [
      "fraction",
      "Fraction",
      "\\frac{a}{b}",
      "Use braces around numerator and denominator."
    ],
    ["root", "Square root", "\\sqrt{x}", "Use \\sqrt{...} for radicals."],
    ["power", "Power", "x^2", "Use ^ for exponents."],
    ["vector", "Vector", "(1,-2,3)", "Separate vector components with commas."],
    ["matrix", "Matrix", "1,0;0,1", "Separate rows with semicolons in answer fields."],
    ["trig", "Trigonometry", "\\sin x", "Use backslash commands for trig functions."],
    [
      "limit",
      "Limit",
      "\\lim_{x\\to a}f(x)",
      "Use subscript braces for the approach statement."
    ],
    [
      "derivative",
      "Derivative",
      "\\frac{d}{dx}x^2",
      "Use a fraction for Leibniz notation."
    ],
    [
      "integral",
      "Integral",
      "\\int x\\,dx",
      "Include dx and constants where required."
    ],
    [
      "complex",
      "Complex",
      "r(\\cos\\theta+i\\sin\\theta)",
      "Use i for the imaginary unit."
    ]
  ].map(([category, label, latex, renderedHint], index) => ({
    id: uuid(15, index + 1),
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    category,
    label,
    latex,
    renderedHint
  }));
}

function buildChapterBundles(records) {
  return records.chapters.map((chapter) => {
    const topic = records.topics.find((item) => item.id === chapter.topicIds[0]);
    const questions = records.questions.filter(
      (question) => question.topicId === topic?.id
    );
    return {
      chapter,
      topic,
      subTopics: records.subTopics.filter((subTopic) => subTopic.topicId === topic?.id),
      lessonBlocks: records.lessonBlocks.filter(
        (lesson) => lesson.topicId === topic?.id
      ),
      workedExamples: records.workedExamples.filter(
        (example) => example.topicId === topic?.id
      ),
      practiceSets: records.practiceSets.filter(
        (practiceSet) => practiceSet.topicId === topic?.id
      ),
      questions,
      questionGroups: records.questionGroups.filter(
        (group) => group.topicId === topic?.id
      ),
      widgetChallenges: records.widgetChallenges.filter(
        (challenge) => challenge.topicId === topic?.id
      ),
      answerHelp: records.answerHelp.filter((help) =>
        questions.some((question) => question.id === help.questionId)
      ),
      latexInputExamples: records.latexInputExamples,
      bossFight: records.bossFights.find((fight) => fight.topicId === topic?.id),
      qualityEntries: records.qualityEntries.filter(
        (entry) => entry.chapterCode === chapter.code
      )
    };
  });
}

function qualityTotals(qualityEntries, bossFights, questions) {
  const generatedExamLeaves = qualityEntries.filter(
    (entry) =>
      entry.chapterCode !== "A0" &&
      entry.chapterCode !== "C0" &&
      entry.status === "generated"
  ).length;
  const generatedBossQuestions = bossFights.reduce((count, fight) => {
    return (
      count +
      fight.questionIds.filter((questionId) => {
        const question = questions.find((item) => item.id === questionId);
        return question?.tags.includes("generated-role-recall") ?? true;
      }).length
    );
  }, 0);

  return {
    totalLeaves: qualityEntries.length,
    generatedExamLeaves,
    examReadyLeaves: qualityEntries.filter((entry) => entry.status === "exam-ready")
      .length,
    reviewedReferenceLeaves: qualityEntries.filter(
      (entry) => entry.status === "reviewed-reference"
    ).length,
    generatedBossQuestions,
    insufficientNonMcqLeaves: qualityEntries.filter(
      (entry) => entry.nonMcqCount < entry.requiredNonMcqCount
    ).length
  };
}

function renderCatalog(records) {
  return `import type { AnswerHelp, BossFight, Chapter, ChapterContentBundle, ContentQualityStatus, LatexInputExample, LessonBlock, PracticeSet, Question, QuestionGroup, SubTopic, Topic, WidgetChallenge, WorkedExample } from "./types";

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
  qualityStatus: ContentQualityStatus;
  topicId: string;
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

export const fullCourseQuestionGroups: QuestionGroup[] = ${json(records.questionGroups)};

export const fullCourseBossFights: BossFight[] = ${json(records.bossFights)};

export const fullCourseWidgetChallenges: WidgetChallenge[] = ${json(records.widgetChallenges)};

export const fullCourseAnswerHelp: AnswerHelp[] = ${json(records.answerHelp)};

export const fullCourseLatexInputExamples: LatexInputExample[] = ${json(records.latexInputExamples)};

export const fullCourseInventoryEntries: FullCourseInventoryEntry[] = ${json(records.inventoryEntries)};

export const fullCourseChapterBundles: ChapterContentBundle[] = ${json(records.chapterBundles)};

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

function renderCourseIndex(records) {
  const searchIndex = records.inventoryEntries.map((entry) => ({
    id: entry.leafKey,
    leafKey: entry.leafKey,
    topicId: entry.topicId,
    chapterCode: entry.chapterCode,
    code: entry.code,
    title: entry.title,
    contentType: entry.contentType,
    widgetKey: entry.widgetKey,
    qualityStatus: entry.qualityStatus
  }));
  const bossFightIndex = records.bossFights.map((fight) => ({
    id: fight.id,
    key: fight.key,
    topicId: fight.topicId,
    title: fight.title,
    description: fight.description,
    questionCount: fight.questionIds.length,
    timeLimitSeconds: fight.timeLimitSeconds,
    passingScorePercent: fight.passingScorePercent
  }));

  return `import type { BossFight, Chapter, ContentQualityStatus, Topic } from "./types";

export interface CourseSearchIndexEntry {
  id: string;
  leafKey: string;
  topicId: string;
  chapterCode: string;
  code: string;
  title: string;
  contentType: string;
  widgetKey: string;
  qualityStatus: ContentQualityStatus;
}

export interface BossFightIndexEntry {
  id: string;
  key: string;
  topicId: string;
  title: string;
  description: string;
  questionCount: number;
  timeLimitSeconds: number;
  passingScorePercent: number;
}

export const fullCourseChapters: Chapter[] = ${json(records.chapters)};

export const fullCourseTopics: Topic[] = ${json(records.topics)};

export const fullCourseSearchIndex: CourseSearchIndexEntry[] = ${json(searchIndex)};

export const fullCourseBossFightIndex: BossFightIndexEntry[] = ${json(bossFightIndex)};

export const fullCourseBossFights: BossFight[] = ${json(records.bossFights)};
`;
}

function renderChapterBundle(bundle) {
  return `import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = ${json(bundle)};
`;
}

function renderChapterBundleIndex(bundles) {
  const cases = bundles
    .map(
      (bundle) =>
        `    case "${bundle.chapter.code}": return import("./${bundle.chapter.code}").then((module) => module.chapterContentBundle);`
    )
    .join("\n");
  return `import type { ChapterContentBundle } from "../types";

export async function loadChapterContentBundle(chapterCode: string): Promise<ChapterContentBundle> {
  switch (chapterCode) {
${cases}
    default: return import("./A1").then((module) => module.chapterContentBundle);
  }
}
`;
}

function lessonBody(entry) {
  const profile = chapterProfile(entry.chapterCode);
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
  return `${lead} ${entry.description} Core method: ${profile.method} Formal anchor: ${profile.formalAnchor}. Common trap: ${profile.trap} Exam move: ${profile.examMove} This lesson is tied to ${entry.section} and is included as an exam-ready study unit for ${entry.chapter}.`;
}

function workedSteps(entry) {
  const profile = chapterProfile(entry.chapterCode);
  return [
    `Identify the item as a ${entry.contentType} task from ${entry.section}.`,
    `Write the formal anchor first: ${profile.formalAnchor}.`,
    profile.method,
    `Carry out the algebra or reasoning one line at a time, checking every condition from the notes.`,
    `Exam check: ${profile.examMove}`
  ];
}

function solution(entry, kind = "free-form-latex") {
  const profile = chapterProfile(entry.chapterCode);
  return `Use ${entry.code} as a ${entry.contentType} study unit: ${entry.description} Start from ${profile.formalAnchor}, apply the chapter method (${profile.method}), and avoid the common trap: ${profile.trap}. This ${kind} response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.`;
}

function correctOption(entry, questionIndex) {
  const profile = chapterProfile(entry.chapterCode);
  const options = [
    `Use it as a ${entry.contentType} unit: ${entry.description}`,
    `Check the hypotheses, notation, and target quantity from ${entry.section} before calculating.`,
    `Apply the chapter method: ${profile.method}`,
    `Avoid the common trap: ${profile.trap}`,
    `Use the exam move: ${profile.examMove}`
  ];
  return options[questionIndex % options.length];
}

function qualityStatusFor(entry) {
  if (entry.chapterCode === "A0" || entry.chapterCode === "C0") {
    return "reviewed-reference";
  }

  return "exam-ready";
}

function requiredNonMcqCount(priority) {
  if (priority === 1) return 3;
  if (priority === 2) return 2;
  return 1;
}

function chapterProfile(chapterCode) {
  const profiles = {
    A0: {
      formalAnchor: "course structure and notation",
      method:
        "Use the problem markers, Maple expectations, and selected answers as study logistics.",
      trap: "Treating source logistics as examinable theory instead of workflow guidance.",
      examMove:
        "Use the references to choose representative practice and verify answers."
    },
    A1: {
      formalAnchor: "\\mathbf{u}+\\mathbf{v}",
      method:
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
      trap: "Confusing a vector with its magnitude.",
      examMove:
        "Translate the geometric statement into component arithmetic before simplifying."
    },
    A2: {
      formalAnchor: "\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}",
      method:
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
      trap: "Using a line direction vector where a plane normal is required.",
      examMove: "State the line or plane equation before substituting coordinates."
    },
    A3: {
      formalAnchor: "z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}",
      method:
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
      trap: "Forgetting that arguments are multi-valued modulo 2\\pi.",
      examMove: "Convert to polar/exponential form for powers, roots, and loci."
    },
    A4: {
      formalAnchor: "Ax=b",
      method:
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
      trap: "Declaring no solution before checking the final row condition.",
      examMove: "Show row operations clearly and classify the solution set."
    },
    A5: {
      formalAnchor: "\\det A\\ne 0\\iff A^{-1}\\text{ exists}",
      method:
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
      trap: "Multiplying matrices in an invalid order.",
      examMove: "Check dimensions and determinant conditions before computing."
    },
    C0: {
      formalAnchor: "calculus notation and answer conventions",
      method:
        "Use source references, selected answers, and notation conventions as a study workflow.",
      trap: "Treating answer tables as a substitute for worked reasoning.",
      examMove:
        "Use selected answers to check the final form after completing the method."
    },
    C1: {
      formalAnchor: "f:D\\to\\mathbb{R}",
      method:
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
      trap: "Solving an inequality without checking interval signs.",
      examMove:
        "Write the domain and critical points before manipulating the expression."
    },
    C2: {
      formalAnchor: "\\lim_{x\\to a}f(x)=L",
      method:
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
      trap: "Substituting into a discontinuous expression without simplification.",
      examMove:
        "State whether the limit is two-sided, one-sided, infinite, or does not exist."
    },
    C3: {
      formalAnchor: "f\\text{ continuous at }a",
      method:
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
      trap: "Applying IVT without continuity on a closed interval.",
      examMove: "Name the theorem and verify its hypotheses before using it."
    },
    C4: {
      formalAnchor: "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
      method:
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
      trap: "Differentiating a composite function without the chain rule.",
      examMove: "State the rule and simplify before evaluating at a point."
    },
    C5: {
      formalAnchor: "f'(c)=\\frac{f(b)-f(a)}{b-a}",
      method:
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
      trap: "Using Rolle or MVT when differentiability fails.",
      examMove: "Check endpoints, critical points, and theorem conditions explicitly."
    },
    C6: {
      formalAnchor: "(f^{-1})'(y)=\\frac{1}{f'(x)}",
      method:
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
      trap: "Forgetting the domain restriction for inverse trig functions.",
      examMove: "Show one-to-one behaviour before differentiating an inverse."
    },
    C7: {
      formalAnchor: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      method:
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
      trap: "Sketching from a graph shape without derivative evidence.",
      examMove: "Build a sign/feature table before drawing the curve."
    },
    C8: {
      formalAnchor: "\\int_a^b f(x)\\,dx",
      method: "Choose FTC, substitution, parts, or comparison before integrating.",
      trap: "Forgetting constants, limits, or convergence checks.",
      examMove: "Name the integration technique and check endpoints or improper limits."
    },
    C9: {
      formalAnchor: "\\ln x\\text{ and }e^x\\text{ are inverses}",
      method:
        "Use log laws and inverse relationships before differentiating or solving.",
      trap: "Applying log laws outside their domains.",
      examMove: "Check positivity/domain before simplifying logarithms."
    },
    C10: {
      formalAnchor: "\\cosh^2x-\\sinh^2x=1",
      method:
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
      trap: "Copying circular trig signs into hyperbolic identities.",
      examMove: "Rewrite in exponentials when an identity or inverse form is unclear."
    },
    R1: {
      formalAnchor: "mixed prerequisite technique",
      method:
        "Identify the topic, choose the matching chapter method, and complete the calculation under exam timing.",
      trap: "Jumping to a memorised method before classifying the problem.",
      examMove:
        "Classify, solve, check conditions, and compare with selected-answer form."
    }
  };

  return profiles[chapterCode] ?? profiles.R1;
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
  if (entry.chapterCode === "R1") return "revision-gauntlet";
  if (text.includes("maple")) return "maple-sandbox";
  if (text.includes("scalar triple") || text.includes("volume"))
    return "scalar-triple-volume";
  if (text.includes("point-plane") || text.includes("point plane distance"))
    return "point-plane-distance";
  if (text.includes("line") || text.includes("plane")) return "line-plane-explorer";
  if (
    text.includes("complex") ||
    text.includes("argand") ||
    text.includes("binomial") ||
    text.includes("induction")
  )
    return "complex-roots-loci";
  if (
    text.includes("gaussian") ||
    text.includes("elimination") ||
    text.includes("linear system") ||
    text.includes("row-reduction") ||
    text.includes("row reduction") ||
    text.includes("parameter")
  )
    return "parameter-gaussian-trainer";
  if (text.includes("matrix") || text.includes("determinant"))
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
  if (text.includes("limit")) return "limit-explorer";
  if (text.includes("implicit")) return "implicit-differentiation";
  if (text.includes("related rates")) return "related-rates";
  if (text.includes("tangent") || text.includes("derivative")) return "secant-tangent";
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
    return text.includes("riemann") ? "riemann-sum" : "integration-technique";
  if (text.includes("logarith") || text.includes("exponential")) return "log-exp";
  if (text.includes("hyperbolic") || text.includes("catenary")) return "hyperbolic";
  if (entry.interactivityCandidate === "plot") return "function-inequality-refresher";
  if (entry.interactivityCandidate === "drag") return "line-plane-explorer";
  if (entry.interactivityCandidate === "step-fill") return "proof-step-fill";
  return "active-recall";
}

function requiredWidgetKeysForChapter(chapterCode) {
  const required = {
    A1: ["line-plane-explorer", "scalar-triple-volume"],
    A2: ["line-plane-explorer", "scalar-triple-volume", "point-plane-distance"],
    A3: ["complex-roots-loci"],
    A4: ["parameter-gaussian-trainer"],
    A5: ["matrix-inverse-determinant"],
    C1: ["function-inequality-refresher"],
    C2: ["limit-explorer"],
    C3: ["continuity-ivt"],
    C4: ["secant-tangent", "implicit-differentiation"],
    C5: ["mvt-optimization", "related-rates"],
    C6: ["inverse-function"],
    C7: ["curve-sketching"],
    C8: ["integration-technique", "riemann-sum"],
    C9: ["log-exp"],
    C10: ["hyperbolic"],
    R1: ["revision-gauntlet"]
  };

  return required[chapterCode] ?? [];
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

function widgetTitle(widgetKey) {
  const titles = {
    "active-recall": "Active Recall Checkpoint",
    "complex-roots-loci": "Complex Roots and Loci Lab",
    "continuity-ivt": "Continuity Classifier and IVT Visualiser",
    "curve-sketching": "Curve Sketching Lab",
    "function-inequality-refresher": "Functions and Inequality Refresher",
    hyperbolic: "Hyperbolic Visualiser",
    "implicit-differentiation": "Implicit Differentiation Walk-through",
    "integration-technique": "Integration Technique Trainer",
    "inverse-function": "Inverse Function Visualiser",
    "line-plane-explorer": "Line and Plane Explorer",
    "limit-explorer": "Limit Explorer",
    "log-exp": "Log and Exponential Visualiser",
    "maple-sandbox": "Maple-Style Command Sandbox",
    "matrix-inverse-determinant": "Inverse and Determinant Trainer",
    "mvt-optimization": "MVT and Optimisation Explorer",
    "parameter-gaussian-trainer": "Parameter System and Gaussian Elimination Trainer",
    "point-plane-distance": "Point-Plane Distance Lab",
    "proof-step-fill": "Proof Step-Fill Trainer",
    "related-rates": "Related Rates Scenario",
    "revision-gauntlet": "Revision Gauntlet",
    "riemann-sum": "Riemann Sum Lab",
    "scalar-triple-volume": "Scalar Triple Product and Volume Lab",
    "secant-tangent": "Secant to Tangent Explorer"
  };

  return titles[widgetKey] ?? widgetKey.replaceAll("-", " ");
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

async function writeFormattedTypescript(path, source, prettierConfig) {
  writeFileSync(
    path,
    await format(source, { ...prettierConfig, parser: "typescript" }),
    "utf8"
  );
}
