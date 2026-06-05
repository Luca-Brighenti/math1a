import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C6",
    strand: "calculus",
    title: "Inverse Functions",
    order: 11,
    topicIds: ["00000002-0000-4000-8000-000000000011"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C6",
        note: "C6"
      }
    ],
    summary: "Full-course study track for Inverse Functions."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "C6",
    strand: "calculus",
    course: "shared",
    title: "Inverse Functions",
    summary:
      "undoing functions and graphical intuition for inverses. one-to-one/injective function and horizontal-line test. horizontal line test; monotone increasing or decreasing functions are one-to-one.",
    order: 11,
    prerequisiteTopicIds: ["00000002-0000-4000-8000-000000000010"],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000240",
      "00000003-0000-4000-8000-000000000241",
      "00000003-0000-4000-8000-000000000242",
      "00000003-0000-4000-8000-000000000243",
      "00000003-0000-4000-8000-000000000244",
      "00000003-0000-4000-8000-000000000245",
      "00000003-0000-4000-8000-000000000246",
      "00000003-0000-4000-8000-000000000247",
      "00000003-0000-4000-8000-000000000248",
      "00000003-0000-4000-8000-000000000249",
      "00000003-0000-4000-8000-000000000250",
      "00000003-0000-4000-8000-000000000251",
      "00000003-0000-4000-8000-000000000252",
      "00000003-0000-4000-8000-000000000253"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C6",
        note: "C6"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subLessons: [
    {
      id: "00000016-0000-4000-8000-000000000090",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.1",
      title: "Preliminary examples",
      summary: "undoing functions and graphical intuition for inverses.",
      order: 1,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000240"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000240"],
      questionIds: [
        "00000007-0000-4000-8000-000000002391",
        "00000007-0000-4000-8000-000000002392",
        "00000007-0000-4000-8000-000000002393",
        "00000007-0000-4000-8000-000000002394",
        "00000007-0000-4000-8000-000000002395"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000091",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.2",
      title: "One-to-one functions",
      summary: "one-to-one/injective function and horizontal-line test.",
      order: 2,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000241",
        "00000004-0000-4000-8000-000000000242",
        "00000004-0000-4000-8000-000000000243"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000241",
        "00000005-0000-4000-8000-000000000242",
        "00000005-0000-4000-8000-000000000243"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002401",
        "00000007-0000-4000-8000-000000002402",
        "00000007-0000-4000-8000-000000002403",
        "00000007-0000-4000-8000-000000002404",
        "00000007-0000-4000-8000-000000002405",
        "00000007-0000-4000-8000-000000002411",
        "00000007-0000-4000-8000-000000002412",
        "00000007-0000-4000-8000-000000002413",
        "00000007-0000-4000-8000-000000002414",
        "00000007-0000-4000-8000-000000002415",
        "00000007-0000-4000-8000-000000002421",
        "00000007-0000-4000-8000-000000002422",
        "00000007-0000-4000-8000-000000002423",
        "00000007-0000-4000-8000-000000002424",
        "00000007-0000-4000-8000-000000002425"
      ],
      quickCheckCount: 15
    },
    {
      id: "00000016-0000-4000-8000-000000000092",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.3",
      title: "Inverse functions",
      summary:
        "inverse function, inverse domain/range relationship, composition identity.",
      order: 3,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000244",
        "00000004-0000-4000-8000-000000000245",
        "00000004-0000-4000-8000-000000000246"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000244",
        "00000005-0000-4000-8000-000000000245",
        "00000005-0000-4000-8000-000000000246"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002431",
        "00000007-0000-4000-8000-000000002432",
        "00000007-0000-4000-8000-000000002433",
        "00000007-0000-4000-8000-000000002434",
        "00000007-0000-4000-8000-000000002435",
        "00000007-0000-4000-8000-000000002441",
        "00000007-0000-4000-8000-000000002442",
        "00000007-0000-4000-8000-000000002443",
        "00000007-0000-4000-8000-000000002444",
        "00000007-0000-4000-8000-000000002445",
        "00000007-0000-4000-8000-000000002451",
        "00000007-0000-4000-8000-000000002452",
        "00000007-0000-4000-8000-000000002453",
        "00000007-0000-4000-8000-000000002454",
        "00000007-0000-4000-8000-000000002455"
      ],
      quickCheckCount: 15
    },
    {
      id: "00000016-0000-4000-8000-000000000093",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.4",
      title: "Inverse function theorem",
      summary:
        "derivative of an inverse function and hypotheses for local inverse behaviour.",
      order: 4,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000247",
        "00000004-0000-4000-8000-000000000248"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000247",
        "00000005-0000-4000-8000-000000000248"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463",
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      quickCheckCount: 8
    },
    {
      id: "00000016-0000-4000-8000-000000000094",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.5",
      title: "Inverse trigonometric functions",
      summary: "arcsin, arccos, arctan and their restricted domains/ranges.",
      order: 5,
      lessonBlockIds: [
        "00000004-0000-4000-8000-000000000249",
        "00000004-0000-4000-8000-000000000250",
        "00000004-0000-4000-8000-000000000251"
      ],
      workedExampleIds: [
        "00000005-0000-4000-8000-000000000249",
        "00000005-0000-4000-8000-000000000250",
        "00000005-0000-4000-8000-000000000251"
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485",
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495",
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ],
      quickCheckCount: 15
    },
    {
      id: "00000016-0000-4000-8000-000000000095",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.6",
      title: "Maple notes",
      summary: "Maple inverse-function and inverse-trig syntax.",
      order: 6,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000252"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000252"],
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513"
      ],
      quickCheckCount: 3
    },
    {
      id: "00000016-0000-4000-8000-000000000096",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.P",
      title: "Problems for Chapter 6",
      summary:
        "injectivity, inverse functions, inverse derivatives, inverse trig, Maple.",
      order: 7,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000253"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000253"],
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523"
      ],
      quickCheckCount: 3
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000240",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.1-T",
      title: "Topic: undoing functions and graphical intuition for inverses",
      order: 240,
      contentType: "definition",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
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
        "What this means:\nAn inverse function runs the machine in reverse — it undoes what the original did.\n\nFor a function to be safely reversible, it must be a lossless mechanical linkage.\n\nIf two different input gears yield the exact same output speed, the system has structural ambiguity.\n\n$$y=f(x)\\ \\Longleftrightarrow\\ x=g(y).$$\n\nRun the engine backwards and the transmission would not know which input path to take — so a reversible function must never collide two inputs onto one output.\n\nIn a Maple-style terminal, probe for that collision with `solve(f(x) = f(a), x)`; if the only answer is $x=a$, the linkage is lossless.\n\nThis is exactly why a process can only be undone when each output came from a single input.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.2-D",
      title: "Definitions: one-to-one/injective function and horizontal-line test",
      order: 241,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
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
        "What this means:\nA function is one-to-one when each output is reached by at most one input.\n\n$$f(x_1)=f(x_2)\\ \\Rightarrow\\ x_1=x_2.$$\n\nA parabola fails this — it climbs up and drops back down, so one height is hit by two inputs.\n\nThe horizontal line test checks for exactly this: if any horizontal line meets the graph more than once, two inputs share an output.\n\nIn a Maple-style terminal, run the check with `solve(f(x) = f(a), x)` — a second distinct solution flags a collision.\n\nThis is exactly the property needed before a function can be reversed.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.2-H",
      title: "Theorem/proposition family: horizontal line test",
      order: 242,
      contentType: "theorem",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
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
        "What this means:\nFor real-valued functions, the horizontal line test says that $f$ is one-to-one exactly when every horizontal line meets the graph at most once. A useful sufficient test is monotonicity:\n\n$$f\\text{ increasing or decreasing}\\Rightarrow f\\text{ one-to-one}.$$\n\nThe domain must be a single interval for derivative-sign monotonicity arguments. The tangent function has positive derivative on its pieces but is not one-to-one on its disconnected full domain.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.2-C",
      title: "Worked examples: test one-to-one behaviour and restrict domains",
      order: 243,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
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
        "What this means:\nTo disprove one-to-one behaviour, find two different inputs with the same output. For $f(x)=x^2$ on $\\mathbb{R}$,\n\n$$f(-2)=4=f(2),\\qquad -2\\ne2,$$\n\nso $f$ is not one-to-one. Restricting the domain to $[0,\\infty)$ or $(-\\infty,0]$ makes $x^2$ one-to-one.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.3-D",
      title:
        "Definitions: inverse function, inverse domain/range relationship, composition identity",
      order: 244,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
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
        "What this means:\nFinding an inverse means swapping the roles of input and output: what was the input $x$ becomes the output, and what was the output $y$ becomes the input.\n\n$$f^{-1}(f(x))=x,\\qquad f(f^{-1}(y))=y.$$\n\nGeometrically that swap executes a perfect structural fold.\n\nThe entire curve reflects across the diagonal $y=x$ mirror line.\n\nThe notation $f^{-1}$ means the inverse function — it is never the reciprocal $1/f$.\n\nIn a Maple-style terminal, find the inverse algebraically with `solve(y = f(x), x)` and read off the swapped variable.\n\nThis reflection is what lets you read the inverse directly off the graph of the original function.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.3-H",
      title:
        "Theorem: a one-to-one function has a unique inverse with swapped domain/range and composit...",
      order: 245,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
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
        "What this means:\nThe inverse-existence theorem says that a one-to-one function has a unique inverse function. For every output $y$ in the range of $f$, there is a unique input $x$ in the domain with $f(x)=y$. Define $f^{-1}(y)=x$. This is why one-to-one behaviour is the exact condition needed for inverse functions.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000246",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.3-C",
      title: "Worked examples: find inverse formulae and graph inverse functions",
      order: 246,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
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
        "What this means:\nTo find an inverse formula, write $y=f(x)$, solve for $x$ in terms of $y$, then rename the input. For $f(x)=3x+1$,\n\n$$y=3x+1\\Longrightarrow x=\\frac{y-1}{3},$$\n\nso\n\n$$f^{-1}(x)=\\frac{x-1}{3}.$$\n\nGraphs of inverse functions are reflections of each other in the line $y=x$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.4-H",
      title:
        "Theorem: derivative of an inverse function and hypotheses for local inverse behaviour",
      order: 247,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463"
      ],
      lessonMarkdown:
        "What this means:\nThe inverse function theorem says reversing the system reciprocates its velocity.\n\nIf the forward transmission is geared up to output a steep slope of 4, running it in reverse drops the velocity to a shallow slope of 1/4.\n\n$$g'(x)=\\frac{1}{f'(g(x))}.$$\n\nYou simply flip the derivative fraction upside down.\n\nIt comes straight from differentiating $f(g(x))=x$ with the chain rule and solving for $g'(x)$.\n\nIn a Maple-style terminal, build it carefully as `1 / diff(f(x), x)`, evaluated at the correct swapped coordinate.\n\nIn short: the inverse's slope at a point is the reciprocal of the original function's slope at the matching point.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.4-C",
      title:
        "Worked examples: compute inverse derivatives without explicitly finding the inverse",
      order: 248,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      lessonMarkdown:
        "What this means:\nTo compute an inverse derivative at a target output $a$, first find the input $u$ such that $f(u)=a$. Then\n\n$$g'(a)=\\frac{1}{f'(u)}.$$\n\nFor $f(x)=4x+\\cos x$, the inverse value at $2\\pi$ is $g(2\\pi)=\\frac{\\pi}{2}$ because $f(\\frac{\\pi}{2})=2\\pi$. Since $f'(x)=4-\\sin x$, $f'(\\frac{\\pi}{2})=3$, so $g'(2\\pi)=\\frac13$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.5-D",
      title: "Definitions: arcsin, arccos, arctan and their restricted domains/ranges",
      order: 249,
      contentType: "definition",
      interactivityCandidate: "match",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ],
      lessonMarkdown:
        "What this means:\nA spinning radar dish — a sine wave — repeats its data endlessly.\n\nReverse-engineer a target from that data and you face infinite ambiguity, because countless angles give the same reading.\n\nTo fix it, you physically lock the sensor sweep to a strict, non-repeating window before hitting the inverse switch.\n\n$$\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2],\\qquad \\cos^{-1}:[-1,1]\\to[0,\\pi].$$\n\nThat restricted window is the principal range, and it fixes the correct sign of every exact-value answer.\n\nIn a Maple-style terminal, never type `sin^(-1)(x)` — use the explicit functional commands `arcsin(x)`, `arccos(x)`, and `arctan(x)`.\n\nEngineers rely on this locked window for phase-angle resolution in AC power grids and for extracting true heading angles from GPS satellite trigonometry.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.5-H",
      title: "Theorem/formula family: applications to the trigonometric functions",
      order: 250,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ],
      lessonMarkdown:
        "What this means:\nThe inverse trig derivatives are\n\n$$\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\cos^{-1}x=-\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\tan^{-1}x=\\frac1{1+x^2}.$$\n\nThey can be derived using implicit differentiation and the principal ranges. A key identity is $\\sin^{-1}x+\\cos^{-1}x=\\frac{\\pi}{2}$ for $-1\\le x\\le1$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.5-C",
      title:
        "Worked examples: evaluate inverse trig expressions and differentiate inverse trig functions",
      order: 251,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ],
      lessonMarkdown:
        "What this means:\nFor mixed inverse trig expressions, introduce an angle in the principal range. If $\\theta=\\cos^{-1}(3/5)$, then $\\cos\\theta=3/5$ and $0\\le\\theta\\le\\pi$. Since the sine is non-negative in this range,\n\n$$\\sin\\theta=\\sqrt{1-(3/5)^2}=4/5.$$\n\nFor derivatives, combine the inverse trig derivative with the chain rule.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.6-A",
      title: "Application: Maple inverse-function and inverse-trig syntax",
      order: 252,
      contentType: "application",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513"
      ],
      lessonMarkdown:
        "What this means:\nThe execution terminal will not guess your domain restrictions.\n\nAsk Maple to invert a repeating wave without locking the window and it returns a principal value you might not expect.\n\n$$\\sin^{-1}x\\ \\leftrightarrow\\ \\texttt{arcsin}(x),\\quad \\tan^{-1}x\\ \\leftrightarrow\\ \\texttt{arctan}(x).$$\n\nNever type `sin^(-1)(x)` — the engine reads it as a reciprocal power, not an inverse function.\n\nUse the explicit arc commands `arcsin(x)`, `arccos(x)`, and `arctan(x)`, and pin down extra solutions with `solve` constraints.\n\nSet up the restriction by hand first, then let the console verify the inverse.\n\nThis is the discipline that keeps a reverse-engineering calculation from returning the wrong branch.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    },
    {
      id: "00000003-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      code: "C6.P-Q",
      title:
        "Practice categories: injectivity, inverse functions, inverse derivatives, inverse trig, Maple",
      order: 253,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523"
      ],
      lessonMarkdown:
        "What this means:\nChapter 6 practice is the reverse-engineering diagnostics console.\n\nAlmost every question is one of four moves — prove one-to-one, find or interpret an inverse, compute an inverse derivative, or handle an inverse-trig principal range.\n\n$$\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}.$$\n\nTrack the domain and range at every step — the inverse swaps them.\n\nThe classic traps are reading $f^{-1}$ as $1/f$ and forgetting a required domain restriction.\n\nIn a Maple-style terminal, chain `solve(y = f(x), x)`, `1 / diff(f(x), x)`, and the arc commands cleanly, never the `sin^(-1)` form.\n\nThis is how an engineer signs off a full reverse-engineering analysis before trusting the inverted result.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000240",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      inventoryCode: "C6.1-T",
      kind: "definition",
      title: "C6.1 Undoing Functions",
      bodyMarkdown:
        "What this means:\nAn inverse function runs the machine in reverse — it undoes what the original did.\n\nFor a function to be safely reversible, it must be a lossless mechanical linkage.\n\nIf two different input gears yield the exact same output speed, the system has structural ambiguity.\n\n$$y=f(x)\\ \\Longleftrightarrow\\ x=g(y).$$\n\nRun the engine backwards and the transmission would not know which input path to take — so a reversible function must never collide two inputs onto one output.\n\nIn a Maple-style terminal, probe for that collision with `solve(f(x) = f(a), x)`; if the only answer is $x=a$, the linkage is lossless.\n\nThis is exactly why a process can only be undone when each output came from a single input.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nAn inverse function is an undo button: it takes the output and gives you back the input, so $y=f(x)$ becomes $x=g(y)$. But undo only works if nothing got scrambled. If two different inputs ever produce the same output, running the machine backwards can't decide which input to return, so the undo breaks. These first examples show that being reversible means never sending two inputs to one output.\n\nWhy this matters:\nSpotting whether a function can be safely reversed is the gatekeeper for everything in this chapter; without it there is no inverse to talk about.",
      bodyLatex: "g(f(x))=x,\\qquad f(g(y))=y",
      visualDirective:
        "Drive the input gear forward to watch the machine produce its output, then hit reverse and watch the inverse track the output cleanly back to the exact original input.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-solving-inverse",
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
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      inventoryCode: "C6.2-D",
      kind: "definition",
      title: "C6.2 One-to-One Functions",
      bodyMarkdown:
        "What this means:\nA function is one-to-one when each output is reached by at most one input.\n\n$$f(x_1)=f(x_2)\\ \\Rightarrow\\ x_1=x_2.$$\n\nA parabola fails this — it climbs up and drops back down, so one height is hit by two inputs.\n\nThe horizontal line test checks for exactly this: if any horizontal line meets the graph more than once, two inputs share an output.\n\nIn a Maple-style terminal, run the check with `solve(f(x) = f(a), x)` — a second distinct solution flags a collision.\n\nThis is exactly the property needed before a function can be reversed.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA one-to-one function is like a vending machine where every button gives a different snack, so from the snack you can always tell which button was pressed. Formally, equal outputs force equal inputs: $f(x_1)=f(x_2)\\Rightarrow x_1=x_2$. A parabola like $y=x^2$ fails, because $x=2$ and $x=-2$ both give $4$. The horizontal line test is the quick visual check: if any horizontal line hits the graph twice, it's not one-to-one.\n\nWhy this matters:\nOnly one-to-one functions can be inverted, so this test decides up front whether an inverse function even exists.",
      bodyLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
      visualDirective:
        "Drag the horizontal collision-scanner down the curve. Watch the telemetry flag a critical system ambiguity the second the laser strikes two points simultaneously, proving the mechanism cannot be safely reversed.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-one-to-one",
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
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      inventoryCode: "C6.2-H",
      kind: "theorem",
      title: "C6.2 Horizontal Line Test and Monotonicity",
      bodyMarkdown:
        "What this means:\nFor real-valued functions, the horizontal line test says that $f$ is one-to-one exactly when every horizontal line meets the graph at most once. A useful sufficient test is monotonicity:\n\n$$f\\text{ increasing or decreasing}\\Rightarrow f\\text{ one-to-one}.$$\n\nThe domain must be a single interval for derivative-sign monotonicity arguments. The tangent function has positive derivative on its pieces but is not one-to-one on its disconnected full domain.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA one-to-one function is like a vending machine where every button gives a different snack, so from the snack you can always tell which button was pressed. Formally, equal outputs force equal inputs: $f(x_1)=f(x_2)\\Rightarrow x_1=x_2$. A parabola like $y=x^2$ fails, because $x=2$ and $x=-2$ both give $4$. The horizontal line test is the quick visual check: if any horizontal line hits the graph twice, it's not one-to-one.\n\nWhy this matters:\nOnly one-to-one functions can be inverted, so this test decides up front whether an inverse function even exists.",
      bodyLatex:
        "\\text{one-to-one}\\Longleftrightarrow\\text{every horizontal line cuts the graph at most once}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-one-to-one",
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
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      inventoryCode: "C6.2-C",
      kind: "computation",
      title: "C6.2 Testing and Restricting Domains",
      bodyMarkdown:
        "What this means:\nTo disprove one-to-one behaviour, find two different inputs with the same output. For $f(x)=x^2$ on $\\mathbb{R}$,\n\n$$f(-2)=4=f(2),\\qquad -2\\ne2,$$\n\nso $f$ is not one-to-one. Restricting the domain to $[0,\\infty)$ or $(-\\infty,0]$ makes $x^2$ one-to-one.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA one-to-one function is like a vending machine where every button gives a different snack, so from the snack you can always tell which button was pressed. Formally, equal outputs force equal inputs: $f(x_1)=f(x_2)\\Rightarrow x_1=x_2$. A parabola like $y=x^2$ fails, because $x=2$ and $x=-2$ both give $4$. The horizontal line test is the quick visual check: if any horizontal line hits the graph twice, it's not one-to-one.\n\nWhy this matters:\nOnly one-to-one functions can be inverted, so this test decides up front whether an inverse function even exists.",
      bodyLatex: "f(-2)=f(2)\\text{ but }-2\\ne2",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-one-to-one",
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
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      inventoryCode: "C6.3-D",
      kind: "definition",
      title: "C6.3 Inverse Function Definition",
      bodyMarkdown:
        "What this means:\nFinding an inverse means swapping the roles of input and output: what was the input $x$ becomes the output, and what was the output $y$ becomes the input.\n\n$$f^{-1}(f(x))=x,\\qquad f(f^{-1}(y))=y.$$\n\nGeometrically that swap executes a perfect structural fold.\n\nThe entire curve reflects across the diagonal $y=x$ mirror line.\n\nThe notation $f^{-1}$ means the inverse function — it is never the reciprocal $1/f$.\n\nIn a Maple-style terminal, find the inverse algebraically with `solve(y = f(x), x)` and read off the swapped variable.\n\nThis reflection is what lets you read the inverse directly off the graph of the original function.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nFinding an inverse is just swapping the roles of input and output, like flipping which pipe is the inlet and which is the outlet. Geometrically that swap reflects the whole graph across the diagonal mirror line $y=x$. The two functions undo each other: $f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$. Careful: the symbol $f^{-1}$ means the inverse, not the reciprocal $\\tfrac{1}{f}$.\n\nWhy this matters:\nOnce you can build $f^{-1}$, you can run any reversible process backwards, like converting a measured voltage back into the signal that produced it.",
      bodyLatex: "f^{-1}(f(x))=x,\\qquad f(f^{-1}(y))=y",
      visualDirective:
        "Pull the mechanical lever to physically swap the x and y sensor feeds. Watch the original curve detach, fold perfectly across the diagonal y = x mirror line, and lock into its new inverse track.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-inverse-reflection",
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
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      inventoryCode: "C6.3-H",
      kind: "theorem",
      title: "C6.3 Existence and Uniqueness of Inverses",
      bodyMarkdown:
        "What this means:\nThe inverse-existence theorem says that a one-to-one function has a unique inverse function. For every output $y$ in the range of $f$, there is a unique input $x$ in the domain with $f(x)=y$. Define $f^{-1}(y)=x$. This is why one-to-one behaviour is the exact condition needed for inverse functions.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nFinding an inverse is just swapping the roles of input and output, like flipping which pipe is the inlet and which is the outlet. Geometrically that swap reflects the whole graph across the diagonal mirror line $y=x$. The two functions undo each other: $f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$. Careful: the symbol $f^{-1}$ means the inverse, not the reciprocal $\\tfrac{1}{f}$.\n\nWhy this matters:\nOnce you can build $f^{-1}$, you can run any reversible process backwards, like converting a measured voltage back into the signal that produced it.",
      bodyLatex:
        "f\\text{ one-to-one}\\Rightarrow \\exists!\\ f^{-1}:\\operatorname{Range}(f)\\to\\operatorname{Dom}(f)",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-inverse-reflection",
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
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      inventoryCode: "C6.3-C",
      kind: "computation",
      title: "C6.3 Finding Inverse Formulae",
      bodyMarkdown:
        "What this means:\nTo find an inverse formula, write $y=f(x)$, solve for $x$ in terms of $y$, then rename the input. For $f(x)=3x+1$,\n\n$$y=3x+1\\Longrightarrow x=\\frac{y-1}{3},$$\n\nso\n\n$$f^{-1}(x)=\\frac{x-1}{3}.$$\n\nGraphs of inverse functions are reflections of each other in the line $y=x$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nFinding an inverse is just swapping the roles of input and output, like flipping which pipe is the inlet and which is the outlet. Geometrically that swap reflects the whole graph across the diagonal mirror line $y=x$. The two functions undo each other: $f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$. Careful: the symbol $f^{-1}$ means the inverse, not the reciprocal $\\tfrac{1}{f}$.\n\nWhy this matters:\nOnce you can build $f^{-1}$, you can run any reversible process backwards, like converting a measured voltage back into the signal that produced it.",
      bodyLatex: "y=3x+1\\quad\\Longrightarrow\\quad x=\\frac{y-1}{3}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-inverse-reflection",
      questionIds: [
        "00000007-0000-4000-8000-000000002451",
        "00000007-0000-4000-8000-000000002452",
        "00000007-0000-4000-8000-000000002453",
        "00000007-0000-4000-8000-000000002454",
        "00000007-0000-4000-8000-000000002455"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      inventoryCode: "C6.4-H",
      kind: "theorem",
      title: "C6.4 Inverse Function Theorem",
      bodyMarkdown:
        "What this means:\nThe inverse function theorem says reversing the system reciprocates its velocity.\n\nIf the forward transmission is geared up to output a steep slope of 4, running it in reverse drops the velocity to a shallow slope of 1/4.\n\n$$g'(x)=\\frac{1}{f'(g(x))}.$$\n\nYou simply flip the derivative fraction upside down.\n\nIt comes straight from differentiating $f(g(x))=x$ with the chain rule and solving for $g'(x)$.\n\nIn a Maple-style terminal, build it carefully as `1 / diff(f(x), x)`, evaluated at the correct swapped coordinate.\n\nIn short: the inverse's slope at a point is the reciprocal of the original function's slope at the matching point.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIf a gear setup makes the output climb steeply, running it in reverse makes that same change feel gentle. The inverse function theorem says the slope of the inverse is just the reciprocal of the original slope: $$g'(x)=\\frac{1}{f'(g(x))}.$$ So if the forward function has slope $4$ at a point, its inverse has slope $\\tfrac14$ at the matching point. It comes from differentiating $f(g(x))=x$ with the chain rule.\n\nWhy this matters:\nIt lets you find the inverse's derivative without ever writing down a formula for the inverse, which is handy when that formula is messy or impossible.",
      bodyLatex: "g'(x)=\\frac{1}{f'(g(x))}",
      visualDirective:
        "Track the velocity tangent on the forward curve, then look at the mirrored point on the inverse curve. Notice how the steep 4 slope instantly flips to a shallow 1/4 slope on the telemetry readout.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-inverse-theorem",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      inventoryCode: "C6.4-C",
      kind: "computation",
      title: "C6.4 Computing Inverse Derivatives",
      bodyMarkdown:
        "What this means:\nTo compute an inverse derivative at a target output $a$, first find the input $u$ such that $f(u)=a$. Then\n\n$$g'(a)=\\frac{1}{f'(u)}.$$\n\nFor $f(x)=4x+\\cos x$, the inverse value at $2\\pi$ is $g(2\\pi)=\\frac{\\pi}{2}$ because $f(\\frac{\\pi}{2})=2\\pi$. Since $f'(x)=4-\\sin x$, $f'(\\frac{\\pi}{2})=3$, so $g'(2\\pi)=\\frac13$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nIf a gear setup makes the output climb steeply, running it in reverse makes that same change feel gentle. The inverse function theorem says the slope of the inverse is just the reciprocal of the original slope: $$g'(x)=\\frac{1}{f'(g(x))}.$$ So if the forward function has slope $4$ at a point, its inverse has slope $\\tfrac14$ at the matching point. It comes from differentiating $f(g(x))=x$ with the chain rule.\n\nWhy this matters:\nIt lets you find the inverse's derivative without ever writing down a formula for the inverse, which is handy when that formula is messy or impossible.",
      bodyLatex: "g'(a)=\\frac{1}{f'(g(a))}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-inverse-theorem",
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      inventoryCode: "C6.5-D",
      kind: "definition",
      title: "C6.5 Inverse Trigonometric Functions",
      bodyMarkdown:
        "What this means:\nA spinning radar dish — a sine wave — repeats its data endlessly.\n\nReverse-engineer a target from that data and you face infinite ambiguity, because countless angles give the same reading.\n\nTo fix it, you physically lock the sensor sweep to a strict, non-repeating window before hitting the inverse switch.\n\n$$\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2],\\qquad \\cos^{-1}:[-1,1]\\to[0,\\pi].$$\n\nThat restricted window is the principal range, and it fixes the correct sign of every exact-value answer.\n\nIn a Maple-style terminal, never type `sin^(-1)(x)` — use the explicit functional commands `arcsin(x)`, `arccos(x)`, and `arctan(x)`.\n\nEngineers rely on this locked window for phase-angle resolution in AC power grids and for extracting true heading angles from GPS satellite trigonometry.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nFirst identify each object in the definition, then check every condition before using the word. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA sine wave repeats forever, so asking 'which angle gave this value?' has endlessly many answers. To get one clean answer, you lock the function to a single non-repeating window before inverting. Those windows are the principal ranges: $$\\sin^{-1}:[-1,1]\\to[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}],\\qquad \\cos^{-1}:[-1,1]\\to[0,\\pi].$$ For instance $\\sin^{-1}(1)=\\tfrac{\\pi}{2}$ and $\\cos^{-1}(0)=\\tfrac{\\pi}{2}$. The window is what fixes the correct sign of every answer.\n\nWhy this matters:\nIt gives trig a well-defined undo button, so you can recover a single, unambiguous angle from a ratio, which is exactly what you need to solve triangles and equations.",
      bodyLatex:
        "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2],\\quad \\cos^{-1}:[-1,1]\\to[0,\\pi]",
      visualDirective:
        "Engage the domain lock slider. Watch the infinite, oscillating sine wave get violently chopped down to a single, locked operational window before the inverse mirror sequence is allowed to execute.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-inverse-trig",
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      inventoryCode: "C6.5-H",
      kind: "theorem",
      title: "C6.5 Inverse Trig Derivatives and Identities",
      bodyMarkdown:
        "What this means:\nThe inverse trig derivatives are\n\n$$\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\cos^{-1}x=-\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\tan^{-1}x=\\frac1{1+x^2}.$$\n\nThey can be derived using implicit differentiation and the principal ranges. A key identity is $\\sin^{-1}x+\\cos^{-1}x=\\frac{\\pi}{2}$ for $-1\\le x\\le1$.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nSeparate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA sine wave repeats forever, so asking 'which angle gave this value?' has endlessly many answers. To get one clean answer, you lock the function to a single non-repeating window before inverting. Those windows are the principal ranges: $$\\sin^{-1}:[-1,1]\\to[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}],\\qquad \\cos^{-1}:[-1,1]\\to[0,\\pi].$$ For instance $\\sin^{-1}(1)=\\tfrac{\\pi}{2}$ and $\\cos^{-1}(0)=\\tfrac{\\pi}{2}$. The window is what fixes the correct sign of every answer.\n\nWhy this matters:\nIt gives trig a well-defined undo button, so you can recover a single, unambiguous angle from a ratio, which is exactly what you need to solve triangles and equations.",
      bodyLatex:
        "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}},\\quad \\frac{d}{dx}\\cos^{-1}x=-\\frac1{\\sqrt{1-x^2}},\\quad \\frac{d}{dx}\\tan^{-1}x=\\frac1{1+x^2}",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-inverse-trig",
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      inventoryCode: "C6.5-C",
      kind: "computation",
      title: "C6.5 Exact Values and Differentiation",
      bodyMarkdown:
        "What this means:\nFor mixed inverse trig expressions, introduce an angle in the principal range. If $\\theta=\\cos^{-1}(3/5)$, then $\\cos\\theta=3/5$ and $0\\le\\theta\\le\\pi$. Since the sine is non-negative in this range,\n\n$$\\sin\\theta=\\sqrt{1-(3/5)^2}=4/5.$$\n\nFor derivatives, combine the inverse trig derivative with the chain rule.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nA sine wave repeats forever, so asking 'which angle gave this value?' has endlessly many answers. To get one clean answer, you lock the function to a single non-repeating window before inverting. Those windows are the principal ranges: $$\\sin^{-1}:[-1,1]\\to[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}],\\qquad \\cos^{-1}:[-1,1]\\to[0,\\pi].$$ For instance $\\sin^{-1}(1)=\\tfrac{\\pi}{2}$ and $\\cos^{-1}(0)=\\tfrac{\\pi}{2}$. The window is what fixes the correct sign of every answer.\n\nWhy this matters:\nIt gives trig a well-defined undo button, so you can recover a single, unambiguous angle from a ratio, which is exactly what you need to solve triangles and equations.",
      bodyLatex: "\\sin(\\cos^{-1}(3/5))=4/5",
      visualDirective: "",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "c6-inverse-trig",
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      inventoryCode: "C6.6-A",
      kind: "application",
      title: "C6.6 Maple Inverse-Function Syntax",
      bodyMarkdown:
        "What this means:\nThe execution terminal will not guess your domain restrictions.\n\nAsk Maple to invert a repeating wave without locking the window and it returns a principal value you might not expect.\n\n$$\\sin^{-1}x\\ \\leftrightarrow\\ \\texttt{arcsin}(x),\\quad \\tan^{-1}x\\ \\leftrightarrow\\ \\texttt{arctan}(x).$$\n\nNever type `sin^(-1)(x)` — the engine reads it as a reciprocal power, not an inverse function.\n\nUse the explicit arc commands `arcsin(x)`, `arccos(x)`, and `arctan(x)`, and pin down extra solutions with `solve` constraints.\n\nSet up the restriction by hand first, then let the console verify the inverse.\n\nThis is the discipline that keeps a reverse-engineering calculation from returning the wrong branch.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nTranslate the situation into variables, equations, vectors, or a graph before trying to calculate. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThis is about driving the Maple computer-algebra system to handle inverse trig safely, since Maple does the algebra but won't read your mind about which answer you want. The trap: typing $\\sin^{-1}(x)$ as `sin^(-1)(x)` makes Maple compute the reciprocal $1/\\sin(x)$, not the inverse angle. So you type the spelled-out names `arcsin(x)`, `arccos(x)`, `arctan(x)` instead, and because a wave like sine repeats forever, Maple only gives you back one standard angle (the principal value). When you need the other angles, you add a `solve` constraint to pin them down.\n\nWhy this matters:\nKnowing the exact command names lets you check inverse-trig work by machine instead of by hand, and stops the silent error of getting a reciprocal when you wanted an angle.",
      bodyLatex: "\\texttt{arcsin},\\ \\texttt{arccos},\\ \\texttt{arctan}",
      visualDirective:
        "Use the interactive console macro chart below to verify your `arcsin` and `arctan` syntax before attempting to reverse-engineer the capstone trajectory limits.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      inventoryCode: "C6.P-Q",
      kind: "computation",
      title: "C6 Practice Strategy",
      bodyMarkdown:
        "What this means:\nChapter 6 practice is the reverse-engineering diagnostics console.\n\nAlmost every question is one of four moves — prove one-to-one, find or interpret an inverse, compute an inverse derivative, or handle an inverse-trig principal range.\n\n$$\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}.$$\n\nTrack the domain and range at every step — the inverse swaps them.\n\nThe classic traps are reading $f^{-1}$ as $1/f$ and forgetting a required domain restriction.\n\nIn a Maple-style terminal, chain `solve(y = f(x), x)`, `1 / diff(f(x), x)`, and the arc commands cleanly, never the `sin^(-1)` form.\n\nThis is how an engineer signs off a full reverse-engineering analysis before trusting the inverted result.\n\nWhy this matters:\nInverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.\n\nHow to use it:\nWrite the target quantity, substitute cleanly, and simplify only after the setup is correct. Restrict to one-to-one intervals and relate inverse values through the original function.\n\nSmall example to anchor it:\nThe graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.\n\nCommon trap:\nForgetting the domain restriction for inverse trig functions.\n\nBefore you practise:\nSay the idea back in plain English, write the formal anchor $(f^{-1})'(y)=\\frac{1}{f'(x)}$, then try the worked example without looking at the solution steps.",
      eli5Markdown:
        "What this means:\nThink of this as a mixed bag of exam questions covering all of Chapter 6, where the first job is to spot which of four moves the question wants. The four moves are: show a function is one-to-one, find or read off an inverse, compute the slope of an inverse with $g'(x)=\\frac{1}{f'(g(x))}$, or handle the restricted range of an inverse trig function. The biggest things to remember: $f^{-1}$ means the inverse machine, never the reciprocal $1/f$, and the inverse always swaps the domain and range.\n\nWhy this matters:\nPractising the 'which move is this?' decision is exactly what makes an exam feel fast, because each Chapter 6 question is really just one of these four reused ideas.",
      bodyLatex:
        "\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}",
      visualDirective:
        "Use the interactive console macro chart below to chain a one-to-one check, an inverse solve, and an arctan evaluation into one verified reverse-engineering script.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "maple-sandbox",
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000240",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      inventoryCode: "C6.1-T",
      title: "Verify that square and square root undo each other",
      promptMarkdown:
        "Let $f:[0,\\infty)\\to[0,\\infty)$ be $f(x)=x^2$ and $g(x)=\\sqrt{x}$. Verify that $g$ is the inverse of $f$.",
      stepsMarkdown: [
        "For $x\\ge0$, $g(f(x))=\\sqrt{x^2}=x$.",
        "For $y\\ge0$, $f(g(y))=(\\sqrt{y})^2=y$.",
        "Both compositions return the starting input on the relevant domain."
      ],
      conclusionMarkdown: "The functions are inverses on the stated domains.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      inventoryCode: "C6.2-D",
      title: "Prove a linear function is one-to-one",
      promptMarkdown: "Show that $f(x)=2x-3$ is one-to-one.",
      stepsMarkdown: [
        "Assume $f(x_1)=f(x_2)$.",
        "Then $2x_1-3=2x_2-3$.",
        "Add $3$ and divide by $2$."
      ],
      conclusionMarkdown: "Since $x_1=x_2$, the function is one-to-one.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      inventoryCode: "C6.2-H",
      title: "Use a derivative to prove injectivity",
      promptMarkdown: "Show that $f(x)=2x^5+x^3+x-10$ is one-to-one.",
      stepsMarkdown: [
        "Compute $f'(x)=10x^4+3x^2+1$.",
        "Since $f'(x)\\ge1$ for all $x$, the function is increasing on $\\mathbb{R}$.",
        "An increasing function is one-to-one."
      ],
      conclusionMarkdown: "Therefore $f$ has an inverse function on its range.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      inventoryCode: "C6.2-C",
      title: "Diagnose a failed inverse",
      promptMarkdown:
        "Explain why $f:\\mathbb{R}\\to[0,\\infty)$, $f(x)=x^2$, has no inverse function.",
      stepsMarkdown: [
        "Find two different inputs with the same output.",
        "$f(-2)=f(2)=4$.",
        "An inverse would need to send $4$ to both $-2$ and $2$, which is impossible for a function."
      ],
      conclusionMarkdown: "The unrestricted square function is not one-to-one.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      inventoryCode: "C6.3-D",
      title: "Use the inverse identities",
      promptMarkdown: "State the two composition identities for an inverse function.",
      stepsMarkdown: [
        "Start with an input of $f$, apply $f$, then apply $f^{-1}$.",
        "Start with an input in the range of $f$, apply $f^{-1}$, then apply $f$.",
        "Both routes return the starting value."
      ],
      conclusionMarkdown:
        "$f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$ on the appropriate domains.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      inventoryCode: "C6.3-H",
      title: "Build the inverse from unique preimages",
      promptMarkdown:
        "Explain why one-to-one behaviour makes the inverse well-defined.",
      stepsMarkdown: [
        "Every $y$ in the range has at least one preimage because it is in the range.",
        "One-to-one behaviour says that preimage is unique.",
        "So assigning $f^{-1}(y)$ to that preimage gives a genuine function."
      ],
      conclusionMarkdown: "The inverse exists uniquely on $\\operatorname{Range}(f)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000246",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      inventoryCode: "C6.3-C",
      title: "Find a linear inverse",
      promptMarkdown: "Find $f^{-1}(x)$ for $f(x)=3x+1$.",
      stepsMarkdown: [
        "Write $y=3x+1$.",
        "Solve for $x$: $x=\\frac{y-1}{3}$.",
        "Swap the input letter to write the inverse function."
      ],
      conclusionMarkdown: "$f^{-1}(x)=\\frac{x-1}{3}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      inventoryCode: "C6.4-H",
      title: "Derive the inverse derivative formula",
      promptMarkdown: "Derive $g'(x)=\\frac1{f'(g(x))}$ from $f(g(x))=x$.",
      stepsMarkdown: [
        "Differentiate both sides of $f(g(x))=x$.",
        "The chain rule gives $f'(g(x))g'(x)=1$.",
        "Divide by $f'(g(x))$, which is non-zero under the theorem hypotheses."
      ],
      conclusionMarkdown: "$g'(x)=\\frac1{f'(g(x))}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      inventoryCode: "C6.4-C",
      title: "Use the theorem without solving the whole inverse",
      promptMarkdown: "Let $f(x)=4x+\\cos x$ and let $g=f^{-1}$. Find $g'(2\\pi)$.",
      stepsMarkdown: [
        "Find the preimage: $f(\\frac{\\pi}{2})=2\\pi$.",
        "Differentiate: $f'(x)=4-\\sin x$.",
        "Use $g'(2\\pi)=1/f'(\\frac{\\pi}{2})$."
      ],
      conclusionMarkdown: "$g'(2\\pi)=\\frac13$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      inventoryCode: "C6.5-D",
      title: "Use the principal range",
      promptMarkdown: "Evaluate $\\sin^{-1}(\\sin(5\\pi/4))$.",
      stepsMarkdown: [
        "$5\\pi/4$ is not in the principal range $[-\\pi/2,\\pi/2]$.",
        "$\\sin(5\\pi/4)=-\\sqrt{2}/2$.",
        "The principal angle with sine $-\\sqrt{2}/2$ is $-\\pi/4$."
      ],
      conclusionMarkdown: "$\\sin^{-1}(\\sin(5\\pi/4))=-\\pi/4$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      inventoryCode: "C6.5-H",
      title: "Derive the derivative of arcsine",
      promptMarkdown: "Derive $\\frac{d}{dx}\\sin^{-1}x$.",
      stepsMarkdown: [
        "Let $y=\\sin^{-1}x$, so $\\sin y=x$.",
        "Differentiate implicitly: $\\cos y\\,dy/dx=1$.",
        "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range."
      ],
      conclusionMarkdown: "$\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      inventoryCode: "C6.5-C",
      title: "Evaluate a mixed inverse trig expression",
      promptMarkdown: "Evaluate $\\sin(\\cos^{-1}(3/5))$.",
      stepsMarkdown: [
        "Let $\\theta=\\cos^{-1}(3/5)$.",
        "Then $\\cos\\theta=3/5$ and $\\theta\\in[0,\\pi]$.",
        "Use $\\sin^2\\theta=1-\\cos^2\\theta$ and choose the non-negative sine."
      ],
      conclusionMarkdown: "$\\sin(\\cos^{-1}(3/5))=4/5$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      inventoryCode: "C6.6-A",
      title: "Translate inverse trig into Maple syntax",
      promptMarkdown: "Write a Maple-style expression for $\\tan^{-1}x$.",
      stepsMarkdown: [
        "Use the arc prefix for inverse trig functions.",
        "Use ordinary function-call parentheses.",
        "Keep the variable inside the parentheses."
      ],
      conclusionMarkdown: "Maple-style syntax is $\\texttt{arctan}(x)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      inventoryCode: "C6.P-Q",
      title: "Choose the correct C6 workflow",
      promptMarkdown: "Build a checklist for inverse-function exam questions.",
      stepsMarkdown: [
        "Check one-to-one behaviour before claiming an inverse.",
        "Swap domain and range when writing the inverse.",
        "Use the inverse function theorem only after identifying the relevant preimage."
      ],
      conclusionMarkdown:
        "The safe workflow is one-to-one, inverse relation, domain/range, then derivative or exact-value work.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000240",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      inventoryCode: "C6.1-T",
      title: "Practice set: C6.1-T",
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
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000241",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      inventoryCode: "C6.2-D",
      title: "Practice set: C6.2-D",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000242",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      inventoryCode: "C6.2-H",
      title: "Practice set: C6.2-H",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000243",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      inventoryCode: "C6.2-C",
      title: "Practice set: C6.2-C",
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
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000244",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      inventoryCode: "C6.3-D",
      title: "Practice set: C6.3-D",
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
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000245",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      inventoryCode: "C6.3-H",
      title: "Practice set: C6.3-H",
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
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000246",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      inventoryCode: "C6.3-C",
      title: "Practice set: C6.3-C",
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
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000247",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      inventoryCode: "C6.4-H",
      title: "Practice set: C6.4-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000248",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      inventoryCode: "C6.4-C",
      title: "Practice set: C6.4-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000249",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      inventoryCode: "C6.5-D",
      title: "Practice set: C6.5-D",
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000250",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      inventoryCode: "C6.5-H",
      title: "Practice set: C6.5-H",
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000251",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      inventoryCode: "C6.5-C",
      title: "Practice set: C6.5-C",
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000252",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      inventoryCode: "C6.6-A",
      title: "Practice set: C6.6-A",
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000253",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000011",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      inventoryCode: "C6.P-Q",
      title: "Practice set: C6.P-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000002391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: Type one composition identity showing that $g$ undoes $f$.",
      promptLatex: "g=f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["g(f(x))=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.1 Preliminary examples, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "On the domain of $f$, applying $f$ then $g$ returns the original input.",
      solutionLatex: "g(f(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: A positive number squares to $49$. Enter the original number.",
      promptLatex: "x^2=49,\\quad x>0",
      validation: {
        kind: "numeric",
        expected: 7,
        tolerance: 0.001
      },
      hints: [
        "For C6.1 Preliminary examples, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "On the positive domain, the inverse of squaring is the positive square root.",
      solutionLatex: "7",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: Choose the correct domain warning for inverse functions.",
      promptLatex: "f(x)=x^2",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002393-a",
          label: "A",
          bodyMarkdown:
            "The inverse of $x^2$ depends on whether the domain is positive, negative, or all real numbers."
        },
        {
          id: "00000007-0000-4000-8000-000000002393-b",
          label: "B",
          bodyMarkdown: "$x^2$ has the same inverse on every possible domain."
        },
        {
          id: "00000007-0000-4000-8000-000000002393-c",
          label: "C",
          bodyMarkdown: "$x^2$ has no inverse on any restricted domain."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002393-a"]
      },
      hints: [
        "For C6.1 Preliminary examples, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Restricting the domain can turn a non-injective function into an invertible one.",
      solutionLatex: "\\text{domain matters}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: Fill the verification that $f$ and $g$ are inverses on $[0,\\infty)$.",
      promptLatex: "f(x)=x^2,\\quad g(x)=\\sqrt{x}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024091",
            promptMarkdown: "Expression for $g(f(x))$.",
            acceptedLatex: ["\\sqrt{x^2}"],
            hintMarkdown: "Substitute $f(x)=x^2$ into $g$."
          },
          {
            id: "00000012-0000-4000-8000-000000024092",
            promptMarkdown: "Simplified $g(f(x))$.",
            acceptedLatex: ["x"],
            hintMarkdown: "Use $x\\ge0$."
          },
          {
            id: "00000012-0000-4000-8000-000000024093",
            promptMarkdown: "Simplified $f(g(x))$.",
            acceptedLatex: ["x"],
            hintMarkdown: "Compute $(\\sqrt{x})^2$."
          }
        ]
      },
      hints: [
        "For C6.1 Preliminary examples, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Both identities hold on the stated domains.",
      solutionLatex: "g(f(x))=x,\\quad f(g(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000240",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.1-T: If $y=f(x)$ and $g=f^{-1}$, type $x$ as a function of $y$.",
      promptLatex: "y=f(x)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=g(y)"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.1 Preliminary examples, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The inverse reverses the input-output relationship.",
      solutionLatex: "x=g(y)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ],
      tags: [
        "C6",
        "C6.1",
        "definition",
        "C6.1-T",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.2-D: Type the algebraic definition of one-to-one.",
      promptLatex: "\\text{one-to-one}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(x_1)=f(x_2)\\Rightarrow x_1=x_2"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Equal outputs must force equal inputs.",
      solutionLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.2-D: Enter $1$ if $f(x)=x^2$ is one-to-one on $\\mathbb{R}$, and $0$ if it is not.",
      promptLatex: "f:\\mathbb{R}\\to\\mathbb{R},\\quad f(x)=x^2",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$f(-2)=f(2)$, so the function is not one-to-one.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.2-D: Choose the correct one-to-one graph test.",
      promptLatex: "\\text{horizontal line test}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002403-a",
          label: "A",
          bodyMarkdown: "Every horizontal line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002403-b",
          label: "B",
          bodyMarkdown: "Every vertical line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002403-c",
          label: "C",
          bodyMarkdown: "Every tangent line must have positive slope."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002403-a"]
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Two intersections on one horizontal line would mean one output has two inputs.",
      solutionLatex: "\\text{horizontal lines cut at most once}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.2-D: Fill the proof that $f(x)=2x-3$ is one-to-one.",
      promptLatex: "f(x)=2x-3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024191",
            promptMarkdown: "Equation after substitution.",
            acceptedLatex: ["2x_1-3=2x_2-3"],
            hintMarkdown: "Start from $f(x_1)=f(x_2)$."
          },
          {
            id: "00000012-0000-4000-8000-000000024192",
            promptMarkdown: "Equation after adding $3$.",
            acceptedLatex: ["2x_1=2x_2"],
            hintMarkdown: "Add $3$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000024193",
            promptMarkdown: "Final equality.",
            acceptedLatex: ["x_1=x_2"],
            hintMarkdown: "Divide by $2$."
          }
        ]
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The definition of one-to-one is satisfied.",
      solutionLatex: "x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000241",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.2-D: Type the monotonicity implication used to prove injectivity.",
      promptLatex: "f\\text{ increasing}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A decreasing function is also one-to-one.",
      solutionLatex: "f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "definition",
        "C6.2-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.2-H: Type the algebraic definition of one-to-one.",
      promptLatex: "\\text{one-to-one}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(x_1)=f(x_2)\\Rightarrow x_1=x_2"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Equal outputs must force equal inputs.",
      solutionLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.2-H: Enter $1$ if $f(x)=x^2$ is one-to-one on $\\mathbb{R}$, and $0$ if it is not.",
      promptLatex: "f:\\mathbb{R}\\to\\mathbb{R},\\quad f(x)=x^2",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$f(-2)=f(2)$, so the function is not one-to-one.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.2-H: Choose the correct one-to-one graph test.",
      promptLatex: "\\text{horizontal line test}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002413-a",
          label: "A",
          bodyMarkdown: "Every horizontal line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002413-b",
          label: "B",
          bodyMarkdown: "Every vertical line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002413-c",
          label: "C",
          bodyMarkdown: "Every tangent line must have positive slope."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002413-a"]
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Two intersections on one horizontal line would mean one output has two inputs.",
      solutionLatex: "\\text{horizontal lines cut at most once}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.2-H: Fill the proof that $f(x)=2x-3$ is one-to-one.",
      promptLatex: "f(x)=2x-3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024291",
            promptMarkdown: "Equation after substitution.",
            acceptedLatex: ["2x_1-3=2x_2-3"],
            hintMarkdown: "Start from $f(x_1)=f(x_2)$."
          },
          {
            id: "00000012-0000-4000-8000-000000024292",
            promptMarkdown: "Equation after adding $3$.",
            acceptedLatex: ["2x_1=2x_2"],
            hintMarkdown: "Add $3$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000024293",
            promptMarkdown: "Final equality.",
            acceptedLatex: ["x_1=x_2"],
            hintMarkdown: "Divide by $2$."
          }
        ]
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The definition of one-to-one is satisfied.",
      solutionLatex: "x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000242",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.2-H: Type the monotonicity implication used to prove injectivity.",
      promptLatex: "f\\text{ increasing}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A decreasing function is also one-to-one.",
      solutionLatex: "f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ],
      tags: ["C6", "C6.2", "theorem", "C6.2-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.2-C: Type the algebraic definition of one-to-one.",
      promptLatex: "\\text{one-to-one}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f(x_1)=f(x_2)\\Rightarrow x_1=x_2"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Equal outputs must force equal inputs.",
      solutionLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.2-C: Enter $1$ if $f(x)=x^2$ is one-to-one on $\\mathbb{R}$, and $0$ if it is not.",
      promptLatex: "f:\\mathbb{R}\\to\\mathbb{R},\\quad f(x)=x^2",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$f(-2)=f(2)$, so the function is not one-to-one.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.2-C: Choose the correct one-to-one graph test.",
      promptLatex: "\\text{horizontal line test}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002423-a",
          label: "A",
          bodyMarkdown: "Every horizontal line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002423-b",
          label: "B",
          bodyMarkdown: "Every vertical line must meet the graph at most once."
        },
        {
          id: "00000007-0000-4000-8000-000000002423-c",
          label: "C",
          bodyMarkdown: "Every tangent line must have positive slope."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002423-a"]
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Two intersections on one horizontal line would mean one output has two inputs.",
      solutionLatex: "\\text{horizontal lines cut at most once}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.2-C: Fill the proof that $f(x)=2x-3$ is one-to-one.",
      promptLatex: "f(x)=2x-3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024391",
            promptMarkdown: "Equation after substitution.",
            acceptedLatex: ["2x_1-3=2x_2-3"],
            hintMarkdown: "Start from $f(x_1)=f(x_2)$."
          },
          {
            id: "00000012-0000-4000-8000-000000024392",
            promptMarkdown: "Equation after adding $3$.",
            acceptedLatex: ["2x_1=2x_2"],
            hintMarkdown: "Add $3$ to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000024393",
            promptMarkdown: "Final equality.",
            acceptedLatex: ["x_1=x_2"],
            hintMarkdown: "Divide by $2$."
          }
        ]
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The definition of one-to-one is satisfied.",
      solutionLatex: "x_1=x_2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000243",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.2-C: Type the monotonicity implication used to prove injectivity.",
      promptLatex: "f\\text{ increasing}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.2 One-to-one functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "A decreasing function is also one-to-one.",
      solutionLatex: "f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ],
      tags: [
        "C6",
        "C6.2",
        "computation",
        "C6.2-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.3-D: Type the identity for applying $f$ then $f^{-1}$.",
      promptLatex: "f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f^{-1}(f(x))=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The identity holds for $x$ in the domain of $f$.",
      solutionLatex: "f^{-1}(f(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C6.3-D: For $f(x)=3x+1$, enter $f^{-1}(10)$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$f^{-1}(x)=(x-1)/3$, so $f^{-1}(10)=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.3-D: Choose the correct inverse-notation warning.",
      promptLatex: "f^{-1}(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002433-a",
          label: "A",
          bodyMarkdown:
            "$f^{-1}$ means the inverse function, not the reciprocal $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002433-b",
          label: "B",
          bodyMarkdown: "$f^{-1}(x)$ always means $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002433-c",
          label: "C",
          bodyMarkdown: "$f^{-1}$ is defined even when $f$ is not one-to-one."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002433-a"]
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $[f(x)]^{-1}$ for a reciprocal.",
      solutionLatex: "f^{-1}\\ne 1/f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.3-D: Fill the inverse formula calculation for $f(x)=3x+1$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024491",
            promptMarkdown: "Initial equation.",
            acceptedLatex: ["y=3x+1"],
            hintMarkdown: "Start with $y=f(x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000024492",
            promptMarkdown: "Solved equation.",
            acceptedLatex: ["x=\\frac{y-1}{3}", "(y-1)/3"],
            hintMarkdown: "Solve for $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000024493",
            promptMarkdown: "Inverse formula.",
            acceptedLatex: ["f^{-1}(x)=\\frac{x-1}{3}"],
            hintMarkdown: "Rename the input variable."
          }
        ]
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The inverse graph is the reflection in $y=x$.",
      solutionLatex: "f^{-1}(x)=\\frac{x-1}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000244",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.3-D: Type the graph relationship between a function and its inverse.",
      promptLatex: "f\\text{ and }f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{reflection in }y=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Points $(x,y)$ on $f$ correspond to $(y,x)$ on $f^{-1}$.",
      solutionLatex: "\\text{reflection in }y=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "definition",
        "C6.3-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.3-H: Type the identity for applying $f$ then $f^{-1}$.",
      promptLatex: "f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f^{-1}(f(x))=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The identity holds for $x$ in the domain of $f$.",
      solutionLatex: "f^{-1}(f(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C6.3-H: For $f(x)=3x+1$, enter $f^{-1}(10)$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$f^{-1}(x)=(x-1)/3$, so $f^{-1}(10)=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.3-H: Choose the correct inverse-notation warning.",
      promptLatex: "f^{-1}(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002443-a",
          label: "A",
          bodyMarkdown:
            "$f^{-1}$ means the inverse function, not the reciprocal $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002443-b",
          label: "B",
          bodyMarkdown: "$f^{-1}(x)$ always means $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002443-c",
          label: "C",
          bodyMarkdown: "$f^{-1}$ is defined even when $f$ is not one-to-one."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002443-a"]
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $[f(x)]^{-1}$ for a reciprocal.",
      solutionLatex: "f^{-1}\\ne 1/f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.3-H: Fill the inverse formula calculation for $f(x)=3x+1$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024591",
            promptMarkdown: "Initial equation.",
            acceptedLatex: ["y=3x+1"],
            hintMarkdown: "Start with $y=f(x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000024592",
            promptMarkdown: "Solved equation.",
            acceptedLatex: ["x=\\frac{y-1}{3}", "(y-1)/3"],
            hintMarkdown: "Solve for $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000024593",
            promptMarkdown: "Inverse formula.",
            acceptedLatex: ["f^{-1}(x)=\\frac{x-1}{3}"],
            hintMarkdown: "Rename the input variable."
          }
        ]
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The inverse graph is the reflection in $y=x$.",
      solutionLatex: "f^{-1}(x)=\\frac{x-1}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000245",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.3-H: Type the graph relationship between a function and its inverse.",
      promptLatex: "f\\text{ and }f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{reflection in }y=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Points $(x,y)$ on $f$ correspond to $(y,x)$ on $f^{-1}$.",
      solutionLatex: "\\text{reflection in }y=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ],
      tags: ["C6", "C6.3", "theorem", "C6.3-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.3-C: Type the identity for applying $f$ then $f^{-1}$.",
      promptLatex: "f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["f^{-1}(f(x))=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The identity holds for $x$ in the domain of $f$.",
      solutionLatex: "f^{-1}(f(x))=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "C6.3-C: For $f(x)=3x+1$, enter $f^{-1}(10)$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$f^{-1}(x)=(x-1)/3$, so $f^{-1}(10)=3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.3-C: Choose the correct inverse-notation warning.",
      promptLatex: "f^{-1}(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002453-a",
          label: "A",
          bodyMarkdown:
            "$f^{-1}$ means the inverse function, not the reciprocal $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002453-b",
          label: "B",
          bodyMarkdown: "$f^{-1}(x)$ always means $1/f(x)$."
        },
        {
          id: "00000007-0000-4000-8000-000000002453-c",
          label: "C",
          bodyMarkdown: "$f^{-1}$ is defined even when $f$ is not one-to-one."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002453-a"]
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use $[f(x)]^{-1}$ for a reciprocal.",
      solutionLatex: "f^{-1}\\ne 1/f",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.3-C: Fill the inverse formula calculation for $f(x)=3x+1$.",
      promptLatex: "f(x)=3x+1",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024691",
            promptMarkdown: "Initial equation.",
            acceptedLatex: ["y=3x+1"],
            hintMarkdown: "Start with $y=f(x)$."
          },
          {
            id: "00000012-0000-4000-8000-000000024692",
            promptMarkdown: "Solved equation.",
            acceptedLatex: ["x=\\frac{y-1}{3}", "(y-1)/3"],
            hintMarkdown: "Solve for $x$."
          },
          {
            id: "00000012-0000-4000-8000-000000024693",
            promptMarkdown: "Inverse formula.",
            acceptedLatex: ["f^{-1}(x)=\\frac{x-1}{3}"],
            hintMarkdown: "Rename the input variable."
          }
        ]
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The inverse graph is the reflection in $y=x$.",
      solutionLatex: "f^{-1}(x)=\\frac{x-1}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000246",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "C6.3-C: Type the graph relationship between a function and its inverse.",
      promptLatex: "f\\text{ and }f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\text{reflection in }y=x"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.3 Inverse functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Points $(x,y)$ on $f$ correspond to $(y,x)$ on $f^{-1}$.",
      solutionLatex: "\\text{reflection in }y=x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ],
      tags: [
        "C6",
        "C6.3",
        "computation",
        "C6.3-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C6.4-H: Type the inverse function theorem derivative formula.",
      promptLatex: "g=f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["g'(x)=\\frac{1}{f'(g(x))}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.4 Inverse function theorem, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator is the derivative of $f$ at the preimage.",
      solutionLatex: "g'(x)=\\frac{1}{f'(g(x))}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      tags: ["C6", "C6.4", "theorem", "C6.4-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C6.4-H: For $f(x)=4x+\\cos x$ and $g=f^{-1}$, enter $g'(2\\pi)$ as a decimal.",
      promptLatex: "f(x)=4x+\\cos x,\\quad g=f^{-1}",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "For C6.4 Inverse function theorem, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$g(2\\pi)=\\pi/2$ and $f'(\\pi/2)=3$, so $g'(2\\pi)=1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      tags: ["C6", "C6.4", "theorem", "C6.4-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000247",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C6.4-H: Choose the correct inverse-function-theorem warning.",
      promptLatex: "f'(u)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002463-a",
          label: "A",
          bodyMarkdown:
            "A zero derivative for $f$ can become a vertical tangent for the inverse."
        },
        {
          id: "00000007-0000-4000-8000-000000002463-b",
          label: "B",
          bodyMarkdown:
            "A zero derivative for $f$ makes the inverse derivative equal to zero."
        },
        {
          id: "00000007-0000-4000-8000-000000002463-c",
          label: "C",
          bodyMarkdown:
            "The inverse function theorem does not need $f'$ to be non-zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002463-a"]
      },
      hints: [
        "For C6.4 Inverse function theorem, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The formula $g'(x)=1/f'(g(x))$ cannot divide by zero.",
      solutionLatex: "\\text{vertical tangent risk}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ],
      tags: ["C6", "C6.4", "theorem", "C6.4-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.4-C: Type the inverse function theorem derivative formula.",
      promptLatex: "g=f^{-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["g'(x)=\\frac{1}{f'(g(x))}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.4 Inverse function theorem, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The denominator is the derivative of $f$ at the preimage.",
      solutionLatex: "g'(x)=\\frac{1}{f'(g(x))}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.4-C: For $f(x)=4x+\\cos x$ and $g=f^{-1}$, enter $g'(2\\pi)$ as a decimal.",
      promptLatex: "f(x)=4x+\\cos x,\\quad g=f^{-1}",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "For C6.4 Inverse function theorem, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "$g(2\\pi)=\\pi/2$ and $f'(\\pi/2)=3$, so $g'(2\\pi)=1/3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.4-C: Choose the correct inverse-function-theorem warning.",
      promptLatex: "f'(u)=0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002473-a",
          label: "A",
          bodyMarkdown:
            "A zero derivative for $f$ can become a vertical tangent for the inverse."
        },
        {
          id: "00000007-0000-4000-8000-000000002473-b",
          label: "B",
          bodyMarkdown:
            "A zero derivative for $f$ makes the inverse derivative equal to zero."
        },
        {
          id: "00000007-0000-4000-8000-000000002473-c",
          label: "C",
          bodyMarkdown:
            "The inverse function theorem does not need $f'$ to be non-zero."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002473-a"]
      },
      hints: [
        "For C6.4 Inverse function theorem, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The formula $g'(x)=1/f'(g(x))$ cannot divide by zero.",
      solutionLatex: "\\text{vertical tangent risk}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.4-C: Fill the derivation of the inverse derivative formula.",
      promptLatex: "f(g(x))=x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024891",
            promptMarkdown: "Differentiated identity.",
            acceptedLatex: ["f'(g(x))g'(x)=1"],
            hintMarkdown: "Use the chain rule on $f(g(x))$."
          },
          {
            id: "00000012-0000-4000-8000-000000024892",
            promptMarkdown: "Solved formula.",
            acceptedLatex: ["g'(x)=\\frac{1}{f'(g(x))}"],
            hintMarkdown: "Divide by $f'(g(x))$."
          }
        ]
      },
      hints: [
        "For C6.4 Inverse function theorem, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The theorem hypotheses guarantee the denominator is non-zero.",
      solutionLatex: "g'(x)=\\frac{1}{f'(g(x))}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000248",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.4-C: Enter $1$ if $g(x)=\\sqrt[3]{x}$ is differentiable at $0$, and $0$ if it is not.",
      promptLatex: "f(x)=x^3,\\quad g(x)=\\sqrt[3]{x}",
      validation: {
        kind: "numeric",
        expected: 0,
        tolerance: 0.001
      },
      hints: [
        "For C6.4 Inverse function theorem, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The original function has $f'(0)=0$, and the inverse has a vertical tangent at $0$.",
      solutionLatex: "0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ],
      tags: [
        "C6",
        "C6.4",
        "computation",
        "C6.4-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-D: Type the domain of $\\sin^{-1}x$.",
      promptLatex: "\\sin^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-1,1]"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The restricted sine range is $[-1,1]$.",
      solutionLatex: "[-1,1]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.5-D: Enter $\\sin^{-1}(\\sin(5\\pi/4))$ as a decimal approximation.",
      promptLatex: "\\sin^{-1}(\\sin(5\\pi/4))",
      validation: {
        kind: "numeric",
        expected: -0.785398,
        tolerance: 0.001
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The principal angle is $-\\pi/4$.",
      solutionLatex: "-\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.5-D: Choose the correct inverse-sine statement.",
      promptLatex: "\\sin^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002483-a",
          label: "A",
          bodyMarkdown:
            "$\\sin^{-1}$ is the inverse of sine restricted to $[-\\pi/2,\\pi/2]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002483-b",
          label: "B",
          bodyMarkdown: "$\\sin^{-1}x$ means $1/\\sin x$ in inverse-function notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002483-c",
          label: "C",
          bodyMarkdown: "$\\sin^{-1}(\\sin x)=x$ for every real $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002483-a"]
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The principal range is what makes the inverse a function.",
      solutionLatex: "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.5-D: Fill the derivative derivation for $\\sin^{-1}x$.",
      promptLatex: "y=\\sin^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000024991",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sin y=x"],
            hintMarkdown: "Apply sine to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000024992",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cos y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000024993",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac{1}{\\sqrt{1-x^2}}"],
            hintMarkdown: "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range."
          }
        ]
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The positive square root is chosen from the arcsine range.",
      solutionLatex: "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000249",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-D: Type the derivative of $\\tan^{-1}x$.",
      promptLatex: "\\frac{d}{dx}\\tan^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{1+x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The arctangent derivative is defined for all real $x$.",
      solutionLatex: "\\frac{1}{1+x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "definition",
        "C6.5-D",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-H: Type the domain of $\\sin^{-1}x$.",
      promptLatex: "\\sin^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-1,1]"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The restricted sine range is $[-1,1]$.",
      solutionLatex: "[-1,1]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.5-H: Enter $\\sin^{-1}(\\sin(5\\pi/4))$ as a decimal approximation.",
      promptLatex: "\\sin^{-1}(\\sin(5\\pi/4))",
      validation: {
        kind: "numeric",
        expected: -0.785398,
        tolerance: 0.001
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The principal angle is $-\\pi/4$.",
      solutionLatex: "-\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.5-H: Choose the correct inverse-sine statement.",
      promptLatex: "\\sin^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002493-a",
          label: "A",
          bodyMarkdown:
            "$\\sin^{-1}$ is the inverse of sine restricted to $[-\\pi/2,\\pi/2]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002493-b",
          label: "B",
          bodyMarkdown: "$\\sin^{-1}x$ means $1/\\sin x$ in inverse-function notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002493-c",
          label: "C",
          bodyMarkdown: "$\\sin^{-1}(\\sin x)=x$ for every real $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002493-a"]
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The principal range is what makes the inverse a function.",
      solutionLatex: "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.5-H: Fill the derivative derivation for $\\sin^{-1}x$.",
      promptLatex: "y=\\sin^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025091",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sin y=x"],
            hintMarkdown: "Apply sine to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000025092",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cos y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000025093",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac{1}{\\sqrt{1-x^2}}"],
            hintMarkdown: "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range."
          }
        ]
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The positive square root is chosen from the arcsine range.",
      solutionLatex: "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000250",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-H: Type the derivative of $\\tan^{-1}x$.",
      promptLatex: "\\frac{d}{dx}\\tan^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{1+x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The arctangent derivative is defined for all real $x$.",
      solutionLatex: "\\frac{1}{1+x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ],
      tags: ["C6", "C6.5", "theorem", "C6.5-H", "exam-style", "authored-c6-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-C: Type the domain of $\\sin^{-1}x$.",
      promptLatex: "\\sin^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-1,1]"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The restricted sine range is $[-1,1]$.",
      solutionLatex: "[-1,1]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000002502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "C6.5-C: Enter $\\sin^{-1}(\\sin(5\\pi/4))$ as a decimal approximation.",
      promptLatex: "\\sin^{-1}(\\sin(5\\pi/4))",
      validation: {
        kind: "numeric",
        expected: -0.785398,
        tolerance: 0.001
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The principal angle is $-\\pi/4$.",
      solutionLatex: "-\\frac{\\pi}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "C6.5-C: Choose the correct inverse-sine statement.",
      promptLatex: "\\sin^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002503-a",
          label: "A",
          bodyMarkdown:
            "$\\sin^{-1}$ is the inverse of sine restricted to $[-\\pi/2,\\pi/2]$."
        },
        {
          id: "00000007-0000-4000-8000-000000002503-b",
          label: "B",
          bodyMarkdown: "$\\sin^{-1}x$ means $1/\\sin x$ in inverse-function notation."
        },
        {
          id: "00000007-0000-4000-8000-000000002503-c",
          label: "C",
          bodyMarkdown: "$\\sin^{-1}(\\sin x)=x$ for every real $x$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002503-a"]
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The principal range is what makes the inverse a function.",
      solutionLatex: "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "C6.5-C: Fill the derivative derivation for $\\sin^{-1}x$.",
      promptLatex: "y=\\sin^{-1}x",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000025191",
            promptMarkdown: "Implicit equation.",
            acceptedLatex: ["\\sin y=x"],
            hintMarkdown: "Apply sine to both sides."
          },
          {
            id: "00000012-0000-4000-8000-000000025192",
            promptMarkdown: "Differentiated equation.",
            acceptedLatex: ["\\cos y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly."
          },
          {
            id: "00000012-0000-4000-8000-000000025193",
            promptMarkdown: "Derivative.",
            acceptedLatex: ["\\frac{1}{\\sqrt{1-x^2}}"],
            hintMarkdown: "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range."
          }
        ]
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The positive square root is chosen from the arcsine range.",
      solutionLatex: "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000002505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000251",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "C6.5-C: Type the derivative of $\\tan^{-1}x$.",
      promptLatex: "\\frac{d}{dx}\\tan^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{1}{1+x^2}"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.5 Inverse trigonometric functions, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "The arctangent derivative is defined for all real $x$.",
      solutionLatex: "\\frac{1}{1+x^2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ],
      tags: [
        "C6",
        "C6.5",
        "computation",
        "C6.5-C",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C6.6-A: Type Maple-style syntax for $\\sin^{-1}x$.",
      promptLatex: "\\sin^{-1}x",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\texttt{arcsin}(x)"],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.6 Maple notes, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Maple uses the arc prefix for inverse trig functions.",
      solutionLatex: "\\texttt{arcsin}(x)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      tags: [
        "C6",
        "C6.6",
        "application",
        "C6.6-A",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C6.6-A: Enter the number of inverse trig names listed in the C6 Maple notes.",
      promptLatex:
        "\\texttt{arcsin},\\texttt{arccos},\\texttt{arctan},\\texttt{arccsc},\\texttt{arcsec},\\texttt{arccot}",
      validation: {
        kind: "numeric",
        expected: 6,
        tolerance: 0.001
      },
      hints: [
        "For C6.6 Maple notes, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The notes list arcsin, arccos, arctan, arccsc, arcsec, and arccot.",
      solutionLatex: "6",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      tags: [
        "C6",
        "C6.6",
        "application",
        "C6.6-A",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000252",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "C6.6-A: Choose the correct explanation for the graph gap around zero.",
      promptLatex: "\\texttt{arccsc}(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002513-a",
          label: "A",
          bodyMarkdown:
            "$\\texttt{arccsc}(x)$ has a gap around zero because cosecant values satisfy $|x|\\ge1$."
        },
        {
          id: "00000007-0000-4000-8000-000000002513-b",
          label: "B",
          bodyMarkdown:
            "$\\texttt{arccsc}(x)$ is missing near zero because Maple cannot plot inverse functions."
        },
        {
          id: "00000007-0000-4000-8000-000000002513-c",
          label: "C",
          bodyMarkdown:
            "$\\texttt{arccsc}(x)$ has the same domain as $\\texttt{arctan}(x)$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002513-a"]
      },
      hints: [
        "For C6.6 Maple notes, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "The reciprocal sine cannot produce outputs between $-1$ and $1$.",
      solutionLatex: "|x|\\ge1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ],
      tags: [
        "C6",
        "C6.6",
        "application",
        "C6.6-A",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000002521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown: "C6.P-Q: Type the C6 inverse-function checklist.",
      promptLatex: "C6\\text{ checklist}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "For C6.P Problems for Chapter 6, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "This order prevents unsupported inverse claims and lost domain restrictions.",
      solutionLatex:
        "\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      tags: [
        "C6",
        "C6.P",
        "computation",
        "C6.P-Q",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000002522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "C6.P-Q: As a C6 review, enter $g'(2\\pi)$ for $f(x)=4x+\\cos x$ as a decimal.",
      promptLatex: "f(x)=4x+\\cos x,\\quad g=f^{-1}",
      validation: {
        kind: "numeric",
        expected: 0.333333,
        tolerance: 0.001
      },
      hints: [
        "For C6.P Problems for Chapter 6, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown: "Use the preimage $\\pi/2$ and $f'(\\pi/2)=3$.",
      solutionLatex: "\\frac13",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      tags: [
        "C6",
        "C6.P",
        "computation",
        "C6.P-Q",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000002523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000011",
      subTopicId: "00000003-0000-4000-8000-000000000253",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown: "C6.P-Q: Choose the safest C6 exam habit.",
      promptLatex: "f^{-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000002523-a",
          label: "A",
          bodyMarkdown:
            "Check one-to-one behaviour and domain/range before finding or differentiating an inverse."
        },
        {
          id: "00000007-0000-4000-8000-000000002523-b",
          label: "B",
          bodyMarkdown: "Start by taking reciprocals of the function formula."
        },
        {
          id: "00000007-0000-4000-8000-000000002523-c",
          label: "C",
          bodyMarkdown: "Ignore domain restrictions once a formula has been solved."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000002523-a"]
      },
      hints: [
        "For C6.P Problems for Chapter 6, confirm the function is one-to-one on the stated domain before attempting an inverse.",
        "Swap x and y and solve, or use the inverse-derivative rule (f^-1)'(y)=1/f'(x); track the domain and range as they swap.",
        "Write the inverse and its domain explicitly, distinguishing inverse notation from a reciprocal. Type inverse formulae in Maple-style input and check the preview."
      ],
      solutionMarkdown:
        "Inverse-function answers are only meaningful on the correct domains.",
      solutionLatex: "\\text{check one-to-one and domain/range}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ],
      tags: [
        "C6",
        "C6.P",
        "computation",
        "C6.P-Q",
        "exam-style",
        "authored-c6-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000011",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      title: "C6 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000002391",
        "00000007-0000-4000-8000-000000002392",
        "00000007-0000-4000-8000-000000002393",
        "00000007-0000-4000-8000-000000002394",
        "00000007-0000-4000-8000-000000002395",
        "00000007-0000-4000-8000-000000002401"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ],
      tags: ["C6", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000096",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "inverse-function",
      title: "C6: Inverse Function Visualiser",
      promptMarkdown:
        "Use the inverse function visualiser to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000097",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "c6-solving-inverse",
      title: "C6: c6 solving inverse",
      promptMarkdown:
        "Use the c6 solving inverse to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000098",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "c6-one-to-one",
      title: "C6: c6 one to one",
      promptMarkdown:
        "Use the c6 one to one to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000099",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "c6-inverse-reflection",
      title: "C6: c6 inverse reflection",
      promptMarkdown:
        "Use the c6 inverse reflection to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000100",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "c6-inverse-theorem",
      title: "C6: c6 inverse theorem",
      promptMarkdown:
        "Use the c6 inverse theorem to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000101",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "c6-inverse-trig",
      title: "C6: c6 inverse trig",
      promptMarkdown:
        "Use the c6 inverse trig to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000102",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "C6",
      topicId: "00000002-0000-4000-8000-000000000011",
      widgetKey: "maple-sandbox",
      title: "C6: Maple-Style Command Sandbox",
      promptMarkdown:
        "Use the maple-style command sandbox to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6",
          note: "C6"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000002391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002391",
      title: "C6.1-T C6 answer help",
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
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002392",
      title: "C6.1-T C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002393",
      title: "C6.1-T C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002394",
      title: "C6.1-T C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002395",
      title: "C6.1-T C6 answer help",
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
          sectionCode: "C6.1",
          note: "C6.1-T"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002401",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002402",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002403",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002404",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002405",
      title: "C6.2-D C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002411",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002412",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002413",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002414",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002415",
      title: "C6.2-H C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002421",
      title: "C6.2-C C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002422",
      title: "C6.2-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002423",
      title: "C6.2-C C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002424",
      title: "C6.2-C C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002425",
      title: "C6.2-C C6 answer help",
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
          sectionCode: "C6.2",
          note: "C6.2-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002431",
      title: "C6.3-D C6 answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002432",
      title: "C6.3-D C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002433",
      title: "C6.3-D C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002434",
      title: "C6.3-D C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002435",
      title: "C6.3-D C6 answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002441",
      title: "C6.3-H C6 answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002442",
      title: "C6.3-H C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002443",
      title: "C6.3-H C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002444",
      title: "C6.3-H C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002445",
      title: "C6.3-H C6 answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002451",
      title: "C6.3-C C6 answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002452",
      title: "C6.3-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002453",
      title: "C6.3-C C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002454",
      title: "C6.3-C C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002455",
      title: "C6.3-C C6 answer help",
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
          sectionCode: "C6.3",
          note: "C6.3-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002461",
      title: "C6.4-H C6 answer help",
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
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002462",
      title: "C6.4-H C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002463",
      title: "C6.4-H C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002471",
      title: "C6.4-C C6 answer help",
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
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002472",
      title: "C6.4-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002473",
      title: "C6.4-C C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002474",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002474",
      title: "C6.4-C C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002475",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002475",
      title: "C6.4-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.4",
          note: "C6.4-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002481",
      title: "C6.5-D C6 answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002482",
      title: "C6.5-D C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002483",
      title: "C6.5-D C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002484",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002484",
      title: "C6.5-D C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002485",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002485",
      title: "C6.5-D C6 answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-D"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002491",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002491",
      title: "C6.5-H C6 answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002492",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002492",
      title: "C6.5-H C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002493",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002493",
      title: "C6.5-H C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002494",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002494",
      title: "C6.5-H C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002495",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002495",
      title: "C6.5-H C6 answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-H"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002501",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002501",
      title: "C6.5-C C6 answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002502",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002502",
      title: "C6.5-C C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002503",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002503",
      title: "C6.5-C C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002504",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002504",
      title: "C6.5-C C6 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002505",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002505",
      title: "C6.5-C C6 answer help",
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
          sectionCode: "C6.5",
          note: "C6.5-C"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002511",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002511",
      title: "C6.6-A C6 answer help",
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
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002512",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002512",
      title: "C6.6-A C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002513",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002513",
      title: "C6.6-A C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.6",
          note: "C6.6-A"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002521",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002521",
      title: "C6.P-Q C6 answer help",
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
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002522",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002522",
      title: "C6.P-Q C6 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000002523",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000002523",
      title: "C6.P-Q C6 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "C6.P",
          note: "C6.P-Q"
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
    id: "00000008-0000-4000-8000-000000000011",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "c6-boss",
    title: "C6 Boss Fight: Inverse Functions",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000011",
    questionIds: [
      "00000007-0000-4000-8000-000000002391",
      "00000007-0000-4000-8000-000000002392",
      "00000007-0000-4000-8000-000000002393",
      "00000007-0000-4000-8000-000000002395",
      "00000007-0000-4000-8000-000000002401",
      "00000007-0000-4000-8000-000000002402",
      "00000007-0000-4000-8000-000000002403",
      "00000007-0000-4000-8000-000000002405",
      "00000007-0000-4000-8000-000000002411",
      "00000007-0000-4000-8000-000000002412"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: ["00000002-0000-4000-8000-000000000012"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "C6",
        note: "C6"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "C6.1-T#240",
      code: "C6.1-T",
      chapterCode: "C6",
      sectionCode: "C6.1",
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-solving-inverse",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002391",
        "00000007-0000-4000-8000-000000002392",
        "00000007-0000-4000-8000-000000002393",
        "00000007-0000-4000-8000-000000002395"
      ]
    },
    {
      leafKey: "C6.2-D#241",
      code: "C6.2-D",
      chapterCode: "C6",
      sectionCode: "C6.2",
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
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-one-to-one",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002401",
        "00000007-0000-4000-8000-000000002402",
        "00000007-0000-4000-8000-000000002403",
        "00000007-0000-4000-8000-000000002405"
      ]
    },
    {
      leafKey: "C6.2-H#242",
      code: "C6.2-H",
      chapterCode: "C6",
      sectionCode: "C6.2",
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-one-to-one",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002411",
        "00000007-0000-4000-8000-000000002412",
        "00000007-0000-4000-8000-000000002413",
        "00000007-0000-4000-8000-000000002415"
      ]
    },
    {
      leafKey: "C6.2-C#243",
      code: "C6.2-C",
      chapterCode: "C6",
      sectionCode: "C6.2",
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
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-one-to-one",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002421",
        "00000007-0000-4000-8000-000000002422",
        "00000007-0000-4000-8000-000000002423",
        "00000007-0000-4000-8000-000000002425"
      ]
    },
    {
      leafKey: "C6.3-D#244",
      code: "C6.3-D",
      chapterCode: "C6",
      sectionCode: "C6.3",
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-inverse-reflection",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002431",
        "00000007-0000-4000-8000-000000002432",
        "00000007-0000-4000-8000-000000002433",
        "00000007-0000-4000-8000-000000002435"
      ]
    },
    {
      leafKey: "C6.3-H#245",
      code: "C6.3-H",
      chapterCode: "C6",
      sectionCode: "C6.3",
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-inverse-reflection",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002441",
        "00000007-0000-4000-8000-000000002442",
        "00000007-0000-4000-8000-000000002443",
        "00000007-0000-4000-8000-000000002445"
      ]
    },
    {
      leafKey: "C6.3-C#246",
      code: "C6.3-C",
      chapterCode: "C6",
      sectionCode: "C6.3",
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
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-inverse-reflection",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002451",
        "00000007-0000-4000-8000-000000002452",
        "00000007-0000-4000-8000-000000002453",
        "00000007-0000-4000-8000-000000002455"
      ]
    },
    {
      leafKey: "C6.4-H#247",
      code: "C6.4-H",
      chapterCode: "C6",
      sectionCode: "C6.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "c6-inverse-theorem",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002461",
        "00000007-0000-4000-8000-000000002462",
        "00000007-0000-4000-8000-000000002463"
      ]
    },
    {
      leafKey: "C6.4-C#248",
      code: "C6.4-C",
      chapterCode: "C6",
      sectionCode: "C6.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002474",
        "00000007-0000-4000-8000-000000002475"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "c6-inverse-theorem",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002471",
        "00000007-0000-4000-8000-000000002472",
        "00000007-0000-4000-8000-000000002473",
        "00000007-0000-4000-8000-000000002475"
      ]
    },
    {
      leafKey: "C6.5-D#249",
      code: "C6.5-D",
      chapterCode: "C6",
      sectionCode: "C6.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002484",
        "00000007-0000-4000-8000-000000002485"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-inverse-trig",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002481",
        "00000007-0000-4000-8000-000000002482",
        "00000007-0000-4000-8000-000000002483",
        "00000007-0000-4000-8000-000000002485"
      ]
    },
    {
      leafKey: "C6.5-H#250",
      code: "C6.5-H",
      chapterCode: "C6",
      sectionCode: "C6.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002494",
        "00000007-0000-4000-8000-000000002495"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-inverse-trig",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002491",
        "00000007-0000-4000-8000-000000002492",
        "00000007-0000-4000-8000-000000002493",
        "00000007-0000-4000-8000-000000002495"
      ]
    },
    {
      leafKey: "C6.5-C#251",
      code: "C6.5-C",
      chapterCode: "C6",
      sectionCode: "C6.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002504",
        "00000007-0000-4000-8000-000000002505"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "c6-inverse-trig",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002501",
        "00000007-0000-4000-8000-000000002502",
        "00000007-0000-4000-8000-000000002503",
        "00000007-0000-4000-8000-000000002505"
      ]
    },
    {
      leafKey: "C6.6-A#252",
      code: "C6.6-A",
      chapterCode: "C6",
      sectionCode: "C6.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002511",
        "00000007-0000-4000-8000-000000002512",
        "00000007-0000-4000-8000-000000002513"
      ]
    },
    {
      leafKey: "C6.P-Q#253",
      code: "C6.P-Q",
      chapterCode: "C6",
      sectionCode: "C6.P",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "maple-sandbox",
      authoredOverlay: true,
      authoredReview: "C6 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000002521",
        "00000007-0000-4000-8000-000000002522",
        "00000007-0000-4000-8000-000000002523"
      ]
    }
  ]
};
