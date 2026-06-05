import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { CourseLearningWorkspace } from "@/components/game/course-learning-workspace";
import type { LessonBlock, Question, Topic } from "@/lib/content";

const revisionTopic: Topic = {
  id: "topic-r1",
  createdAt: "2026-05-19T00:00:00.000Z",
  updatedAt: "2026-05-19T00:00:00.000Z",
  code: "R1",
  strand: "revision",
  course: "shared",
  title: "Prerequisite Algebra and Calculus Revision",
  summary: "Revision basics.",
  order: 1,
  prerequisiteTopicIds: [],
  subTopicIds: [],
  sourceRefs: [],
  masteryUnlockThreshold: 70,
  isExtension: false
};

const r11Lesson: LessonBlock = {
  id: "lesson-r1-1",
  createdAt: "2026-05-19T00:00:00.000Z",
  updatedAt: "2026-05-19T00:00:00.000Z",
  chapterId: "chapter-r1",
  topicId: "topic-r1",
  subTopicId: "subtopic-r1-1",
  inventoryCode: "R1-Q",
  kind: "computation",
  title: "R1 Inequalities And Absolute Values",
  bodyMarkdown:
    "What this means:\nStart with the number line. Boundary points are the only places where the answer can change. For a product such as $x(x-1)$, the sign can change only when one factor becomes zero. That happens at $x=0$ and $x=1$. These points split the number line into three intervals: $(-\\infty,0)$, $(0,1)$, and $(1,\\infty)$.\n\nWhy this matters:\nIntervals control later domain work.",
  bodyLatex: "|x-a|<\\delta",
  sourceRefs: [],
  coverageStatus: "covered",
  widgetKey: "revision-inequality-simulator",
  questionIds: []
};

describe("CourseLearningWorkspace", () => {
  it("shows the R1.1 boundary-point sketch inside the Big Idea explanation", () => {
    render(
      <CourseLearningWorkspace
        activeTopic={revisionTopic}
        contentRequested
        error=""
        examples={[]}
        lessons={[r11Lesson]}
        loading={false}
        onRequestContent={() => undefined}
        questions={[]}
        searchPool={{ topics: [revisionTopic] }}
        widgetChallenges={[]}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Boundary points split the number line" })
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(
        "Number line split by boundary points x equals 0 and x equals 1 into three intervals."
      )
    ).toBeInTheDocument();
    expect(screen.getByText("For > 0")).toBeInTheDocument();
    expect(screen.getAllByText("keep")).toHaveLength(2);
    expect(screen.getByText("drop")).toBeInTheDocument();
  });

  it("blocks Finish until every Quick Check question is cleared (Bug B gate)", () => {
    const gateQuestion: Question = {
      id: "q-r1-1-gate",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "topic-r1",
      subTopicId: "subtopic-r1-1",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "Is $0$ a boundary point of $x(x-1)$?",
      options: [
        { id: "opt-yes", label: "Yes", bodyMarkdown: "Yes" },
        { id: "opt-no", label: "No", bodyMarkdown: "No" }
      ],
      validation: { kind: "mcq", correctOptionIds: ["opt-yes"] },
      hints: ["Set each factor to zero.", "x=0 makes x zero.", "So x=0 is a boundary."],
      syntaxHint: "",
      solutionMarkdown: "Yes, $x=0$ is a boundary point.",
      sourceRefs: [],
      tags: ["boundary"],
      isExtension: false
    };

    render(
      <CourseLearningWorkspace
        activeTopic={revisionTopic}
        contentRequested
        error=""
        examples={[]}
        initialTab="practice"
        lessons={[r11Lesson]}
        loading={false}
        onRequestContent={() => undefined}
        questions={[gateQuestion]}
        searchPool={{ topics: [revisionTopic] }}
        widgetChallenges={[]}
      />
    );

    const finish = screen.getByRole("button", { name: /Finish Steps/ });
    expect(finish).toBeDisabled();
    expect(screen.getByText(/Clear every Quick Check to finish/)).toBeInTheDocument();
    expect(screen.getByText("0/1 cleared")).toBeInTheDocument();
  });

  it("releases the Finish gate once the question is answered correctly", async () => {
    const user = userEvent.setup();
    const gateQuestion: Question = {
      id: "q-r1-1-release",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "topic-r1",
      subTopicId: "subtopic-r1-1",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "Which value is a boundary point of $x(x-1)$?",
      // Wrong option first so the default selection is incorrect.
      options: [
        { id: "opt-half", label: "x = 1/2", bodyMarkdown: "x = 1/2" },
        { id: "opt-one", label: "x = 1", bodyMarkdown: "x = 1" }
      ],
      validation: { kind: "mcq", correctOptionIds: ["opt-one"] },
      hints: ["Set each factor to zero.", "x-1=0 gives x=1.", "So x=1 is a boundary."],
      syntaxHint: "",
      solutionMarkdown: "x=1 is a boundary point.",
      sourceRefs: [],
      tags: ["boundary"],
      isExtension: false
    };

    render(
      <CourseLearningWorkspace
        activeTopic={revisionTopic}
        contentRequested
        error=""
        examples={[]}
        initialTab="practice"
        lessons={[r11Lesson]}
        loading={false}
        onRequestContent={() => undefined}
        questions={[gateQuestion]}
        searchPool={{ topics: [revisionTopic] }}
        widgetChallenges={[]}
      />
    );

    expect(screen.getByRole("button", { name: /Finish Steps/ })).toBeDisabled();

    // Select the correct (second) option, then submit.
    await user.click(screen.getAllByRole("radio")[1]!);
    await user.click(screen.getByRole("button", { name: /Submit/ }));

    expect(await screen.findByText("1/1 cleared", undefined, { timeout: 4000 })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Finish Steps/ })).toBeEnabled();
  });

  it("renders the interval labels with a single infinity glyph and no forced line break", () => {
    render(
      <CourseLearningWorkspace
        activeTopic={revisionTopic}
        contentRequested
        error=""
        examples={[]}
        lessons={[r11Lesson]}
        loading={false}
        onRequestContent={() => undefined}
        questions={[]}
        searchPool={{ topics: [revisionTopic] }}
        widgetChallenges={[]}
      />
    );

    const numberLine = screen.getByLabelText(
      "Number line split by boundary points x equals 0 and x equals 1 into three intervals."
    );
    const html = numberLine.innerHTML;
    // KaTeX must render \infty as the glyph, not a "\\" line break followed by the letters "infty".
    expect(html).toContain("∞");
    expect(html).not.toContain("newline");
  });
});
