import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("C6 manual authored exam-quality pass");

export const C6_AUTHORED_OVERLAYS = {
  "C6.1-T#240": overlay({
    lessonTitle: "C6.1 Undoing Functions",
    lessonBodyLatex: "g(f(x))=x,\\qquad f(g(y))=y",
    lessonBodyMarkdown:
      "An inverse function runs the machine in reverse — it undoes what the original did.\n\n" +
      "For a function to be safely reversible, it must be a lossless mechanical linkage.\n\n" +
      "If two different input gears yield the exact same output speed, the system has structural ambiguity.\n\n" +
      "$$y=f(x)\\ \\Longleftrightarrow\\ x=g(y).$$\n\n" +
      "Run the engine backwards and the transmission would not know which input path to take — so a reversible function must never collide two inputs onto one output.\n\n" +
      "In a Maple-style terminal, probe for that collision with `solve(f(x) = f(a), x)`; if the only answer is $x=a$, the linkage is lossless.\n\n" +
      "This is exactly why a process can only be undone when each output came from a single input.",
    visualDirective:
      "Drive the input gear forward to watch the machine produce its output, then hit reverse and watch the inverse track the output cleanly back to the exact original input.",
    workedExampleTitle: "Verify that square and square root undo each other",
    promptMarkdown:
      "Let $f:[0,\\infty)\\to[0,\\infty)$ be $f(x)=x^2$ and $g(x)=\\sqrt{x}$. Verify that $g$ is the inverse of $f$.",
    stepsMarkdown: [
      "For $x\\ge0$, $g(f(x))=\\sqrt{x^2}=x$.",
      "For $y\\ge0$, $f(g(y))=(\\sqrt{y})^2=y$.",
      "Both compositions return the starting input on the relevant domain."
    ],
    conclusionMarkdown: "The functions are inverses on the stated domains."
  }),

  "C6.2-D#241": overlay({
    lessonTitle: "C6.2 One-to-One Functions",
    lessonBodyLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
    lessonBodyMarkdown:
      "A function is one-to-one when each output is reached by at most one input.\n\n" +
      "$$f(x_1)=f(x_2)\\ \\Rightarrow\\ x_1=x_2.$$\n\n" +
      "A parabola fails this — it climbs up and drops back down, so one height is hit by two inputs.\n\n" +
      "The horizontal line test checks for exactly this: if any horizontal line meets the graph more than once, two inputs share an output.\n\n" +
      "In a Maple-style terminal, run the check with `solve(f(x) = f(a), x)` — a second distinct solution flags a collision.\n\n" +
      "This is exactly the property needed before a function can be reversed.",
    visualDirective:
      "Drag the horizontal collision-scanner down the curve. Watch the telemetry flag a critical system ambiguity the second the laser strikes two points simultaneously, proving the mechanism cannot be safely reversed.",
    workedExampleTitle: "Prove a linear function is one-to-one",
    promptMarkdown: "Show that $f(x)=2x-3$ is one-to-one.",
    stepsMarkdown: [
      "Assume $f(x_1)=f(x_2)$.",
      "Then $2x_1-3=2x_2-3$.",
      "Add $3$ and divide by $2$."
    ],
    conclusionMarkdown: "Since $x_1=x_2$, the function is one-to-one."
  }),

  "C6.2-H#242": overlay({
    lessonTitle: "C6.2 Horizontal Line Test and Monotonicity",
    lessonBodyLatex:
      "\\text{one-to-one}\\Longleftrightarrow\\text{every horizontal line cuts the graph at most once}",
    lessonBodyMarkdown:
      "For real-valued functions, the horizontal line test says that $f$ is one-to-one exactly when every horizontal line meets the graph at most once. A useful sufficient test is monotonicity:\n\n$$f\\text{ increasing or decreasing}\\Rightarrow f\\text{ one-to-one}.$$\n\nThe domain must be a single interval for derivative-sign monotonicity arguments. The tangent function has positive derivative on its pieces but is not one-to-one on its disconnected full domain.",
    workedExampleTitle: "Use a derivative to prove injectivity",
    promptMarkdown: "Show that $f(x)=2x^5+x^3+x-10$ is one-to-one.",
    stepsMarkdown: [
      "Compute $f'(x)=10x^4+3x^2+1$.",
      "Since $f'(x)\\ge1$ for all $x$, the function is increasing on $\\mathbb{R}$.",
      "An increasing function is one-to-one."
    ],
    conclusionMarkdown: "Therefore $f$ has an inverse function on its range."
  }),

  "C6.2-C#243": overlay({
    lessonTitle: "C6.2 Testing and Restricting Domains",
    lessonBodyLatex: "f(-2)=f(2)\\text{ but }-2\\ne2",
    lessonBodyMarkdown:
      "To disprove one-to-one behaviour, find two different inputs with the same output. For $f(x)=x^2$ on $\\mathbb{R}$,\n\n$$f(-2)=4=f(2),\\qquad -2\\ne2,$$\n\nso $f$ is not one-to-one. Restricting the domain to $[0,\\infty)$ or $(-\\infty,0]$ makes $x^2$ one-to-one.",
    workedExampleTitle: "Diagnose a failed inverse",
    promptMarkdown:
      "Explain why $f:\\mathbb{R}\\to[0,\\infty)$, $f(x)=x^2$, has no inverse function.",
    stepsMarkdown: [
      "Find two different inputs with the same output.",
      "$f(-2)=f(2)=4$.",
      "An inverse would need to send $4$ to both $-2$ and $2$, which is impossible for a function."
    ],
    conclusionMarkdown: "The unrestricted square function is not one-to-one."
  }),

  "C6.3-D#244": overlay({
    lessonTitle: "C6.3 Inverse Function Definition",
    lessonBodyLatex: "f^{-1}(f(x))=x,\\qquad f(f^{-1}(y))=y",
    lessonBodyMarkdown:
      "Finding an inverse means swapping the roles of input and output: what was the input $x$ becomes the output, and what was the output $y$ becomes the input.\n\n" +
      "$$f^{-1}(f(x))=x,\\qquad f(f^{-1}(y))=y.$$\n\n" +
      "Geometrically that swap executes a perfect structural fold.\n\n" +
      "The entire curve reflects across the diagonal $y=x$ mirror line.\n\n" +
      "The notation $f^{-1}$ means the inverse function — it is never the reciprocal $1/f$.\n\n" +
      "In a Maple-style terminal, find the inverse algebraically with `solve(y = f(x), x)` and read off the swapped variable.\n\n" +
      "This reflection is what lets you read the inverse directly off the graph of the original function.",
    visualDirective:
      "Pull the mechanical lever to physically swap the x and y sensor feeds. Watch the original curve detach, fold perfectly across the diagonal y = x mirror line, and lock into its new inverse track.",
    workedExampleTitle: "Use the inverse identities",
    promptMarkdown: "State the two composition identities for an inverse function.",
    stepsMarkdown: [
      "Start with an input of $f$, apply $f$, then apply $f^{-1}$.",
      "Start with an input in the range of $f$, apply $f^{-1}$, then apply $f$.",
      "Both routes return the starting value."
    ],
    conclusionMarkdown:
      "$f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$ on the appropriate domains."
  }),

  "C6.3-H#245": overlay({
    lessonTitle: "C6.3 Existence and Uniqueness of Inverses",
    lessonBodyLatex:
      "f\\text{ one-to-one}\\Rightarrow \\exists!\\ f^{-1}:\\operatorname{Range}(f)\\to\\operatorname{Dom}(f)",
    lessonBodyMarkdown:
      "The inverse-existence theorem says that a one-to-one function has a unique inverse function. For every output $y$ in the range of $f$, there is a unique input $x$ in the domain with $f(x)=y$. Define $f^{-1}(y)=x$. This is why one-to-one behaviour is the exact condition needed for inverse functions.",
    workedExampleTitle: "Build the inverse from unique preimages",
    promptMarkdown: "Explain why one-to-one behaviour makes the inverse well-defined.",
    stepsMarkdown: [
      "Every $y$ in the range has at least one preimage because it is in the range.",
      "One-to-one behaviour says that preimage is unique.",
      "So assigning $f^{-1}(y)$ to that preimage gives a genuine function."
    ],
    conclusionMarkdown: "The inverse exists uniquely on $\\operatorname{Range}(f)$."
  }),

  "C6.3-C#246": overlay({
    lessonTitle: "C6.3 Finding Inverse Formulae",
    lessonBodyLatex: "y=3x+1\\quad\\Longrightarrow\\quad x=\\frac{y-1}{3}",
    lessonBodyMarkdown:
      "To find an inverse formula, write $y=f(x)$, solve for $x$ in terms of $y$, then rename the input. For $f(x)=3x+1$,\n\n$$y=3x+1\\Longrightarrow x=\\frac{y-1}{3},$$\n\nso\n\n$$f^{-1}(x)=\\frac{x-1}{3}.$$\n\nGraphs of inverse functions are reflections of each other in the line $y=x$.",
    workedExampleTitle: "Find a linear inverse",
    promptMarkdown: "Find $f^{-1}(x)$ for $f(x)=3x+1$.",
    stepsMarkdown: [
      "Write $y=3x+1$.",
      "Solve for $x$: $x=\\frac{y-1}{3}$.",
      "Swap the input letter to write the inverse function."
    ],
    conclusionMarkdown: "$f^{-1}(x)=\\frac{x-1}{3}$."
  }),

  "C6.4-H#247": overlay({
    lessonTitle: "C6.4 Inverse Function Theorem",
    lessonBodyLatex: "g'(x)=\\frac{1}{f'(g(x))}",
    lessonBodyMarkdown:
      "The inverse function theorem says reversing the system reciprocates its velocity.\n\n" +
      "If the forward transmission is geared up to output a steep slope of 4, running it in reverse drops the velocity to a shallow slope of 1/4.\n\n" +
      "$$g'(x)=\\frac{1}{f'(g(x))}.$$\n\n" +
      "You simply flip the derivative fraction upside down.\n\n" +
      "It comes straight from differentiating $f(g(x))=x$ with the chain rule and solving for $g'(x)$.\n\n" +
      "In a Maple-style terminal, build it carefully as `1 / diff(f(x), x)`, evaluated at the correct swapped coordinate.\n\n" +
      "In short: the inverse's slope at a point is the reciprocal of the original function's slope at the matching point.",
    visualDirective:
      "Track the velocity tangent on the forward curve, then look at the mirrored point on the inverse curve. Notice how the steep 4 slope instantly flips to a shallow 1/4 slope on the telemetry readout.",
    workedExampleTitle: "Derive the inverse derivative formula",
    promptMarkdown: "Derive $g'(x)=\\frac1{f'(g(x))}$ from $f(g(x))=x$.",
    stepsMarkdown: [
      "Differentiate both sides of $f(g(x))=x$.",
      "The chain rule gives $f'(g(x))g'(x)=1$.",
      "Divide by $f'(g(x))$, which is non-zero under the theorem hypotheses."
    ],
    conclusionMarkdown: "$g'(x)=\\frac1{f'(g(x))}$."
  }),

  "C6.4-C#248": overlay({
    lessonTitle: "C6.4 Computing Inverse Derivatives",
    lessonBodyLatex: "g'(a)=\\frac{1}{f'(g(a))}",
    lessonBodyMarkdown:
      "To compute an inverse derivative at a target output $a$, first find the input $u$ such that $f(u)=a$. Then\n\n$$g'(a)=\\frac{1}{f'(u)}.$$\n\nFor $f(x)=4x+\\cos x$, the inverse value at $2\\pi$ is $g(2\\pi)=\\frac{\\pi}{2}$ because $f(\\frac{\\pi}{2})=2\\pi$. Since $f'(x)=4-\\sin x$, $f'(\\frac{\\pi}{2})=3$, so $g'(2\\pi)=\\frac13$.",
    workedExampleTitle: "Use the theorem without solving the whole inverse",
    promptMarkdown: "Let $f(x)=4x+\\cos x$ and let $g=f^{-1}$. Find $g'(2\\pi)$.",
    stepsMarkdown: [
      "Find the preimage: $f(\\frac{\\pi}{2})=2\\pi$.",
      "Differentiate: $f'(x)=4-\\sin x$.",
      "Use $g'(2\\pi)=1/f'(\\frac{\\pi}{2})$."
    ],
    conclusionMarkdown: "$g'(2\\pi)=\\frac13$."
  }),

  "C6.5-D#249": overlay({
    lessonTitle: "C6.5 Inverse Trigonometric Functions",
    lessonBodyLatex:
      "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2],\\quad \\cos^{-1}:[-1,1]\\to[0,\\pi]",
    lessonBodyMarkdown:
      "A spinning radar dish — a sine wave — repeats its data endlessly.\n\n" +
      "Reverse-engineer a target from that data and you face infinite ambiguity, because countless angles give the same reading.\n\n" +
      "To fix it, you physically lock the sensor sweep to a strict, non-repeating window before hitting the inverse switch.\n\n" +
      "$$\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2],\\qquad \\cos^{-1}:[-1,1]\\to[0,\\pi].$$\n\n" +
      "That restricted window is the principal range, and it fixes the correct sign of every exact-value answer.\n\n" +
      "In a Maple-style terminal, never type `sin^(-1)(x)` — use the explicit functional commands `arcsin(x)`, `arccos(x)`, and `arctan(x)`.\n\n" +
      "Engineers rely on this locked window for phase-angle resolution in AC power grids and for extracting true heading angles from GPS satellite trigonometry.",
    visualDirective:
      "Engage the domain lock slider. Watch the infinite, oscillating sine wave get violently chopped down to a single, locked operational window before the inverse mirror sequence is allowed to execute.",
    workedExampleTitle: "Use the principal range",
    promptMarkdown: "Evaluate $\\sin^{-1}(\\sin(5\\pi/4))$.",
    stepsMarkdown: [
      "$5\\pi/4$ is not in the principal range $[-\\pi/2,\\pi/2]$.",
      "$\\sin(5\\pi/4)=-\\sqrt{2}/2$.",
      "The principal angle with sine $-\\sqrt{2}/2$ is $-\\pi/4$."
    ],
    conclusionMarkdown: "$\\sin^{-1}(\\sin(5\\pi/4))=-\\pi/4$."
  }),

  "C6.5-H#250": overlay({
    lessonTitle: "C6.5 Inverse Trig Derivatives and Identities",
    lessonBodyLatex:
      "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}},\\quad \\frac{d}{dx}\\cos^{-1}x=-\\frac1{\\sqrt{1-x^2}},\\quad \\frac{d}{dx}\\tan^{-1}x=\\frac1{1+x^2}",
    lessonBodyMarkdown:
      "The inverse trig derivatives are\n\n$$\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\cos^{-1}x=-\\frac1{\\sqrt{1-x^2}},$$\n\n$$\\frac{d}{dx}\\tan^{-1}x=\\frac1{1+x^2}.$$\n\nThey can be derived using implicit differentiation and the principal ranges. A key identity is $\\sin^{-1}x+\\cos^{-1}x=\\frac{\\pi}{2}$ for $-1\\le x\\le1$.",
    workedExampleTitle: "Derive the derivative of arcsine",
    promptMarkdown: "Derive $\\frac{d}{dx}\\sin^{-1}x$.",
    stepsMarkdown: [
      "Let $y=\\sin^{-1}x$, so $\\sin y=x$.",
      "Differentiate implicitly: $\\cos y\\,dy/dx=1$.",
      "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range."
    ],
    conclusionMarkdown: "$\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}$."
  }),

  "C6.5-C#251": overlay({
    lessonTitle: "C6.5 Exact Values and Differentiation",
    lessonBodyLatex: "\\sin(\\cos^{-1}(3/5))=4/5",
    lessonBodyMarkdown:
      "For mixed inverse trig expressions, introduce an angle in the principal range. If $\\theta=\\cos^{-1}(3/5)$, then $\\cos\\theta=3/5$ and $0\\le\\theta\\le\\pi$. Since the sine is non-negative in this range,\n\n$$\\sin\\theta=\\sqrt{1-(3/5)^2}=4/5.$$\n\nFor derivatives, combine the inverse trig derivative with the chain rule.",
    workedExampleTitle: "Evaluate a mixed inverse trig expression",
    promptMarkdown: "Evaluate $\\sin(\\cos^{-1}(3/5))$.",
    stepsMarkdown: [
      "Let $\\theta=\\cos^{-1}(3/5)$.",
      "Then $\\cos\\theta=3/5$ and $\\theta\\in[0,\\pi]$.",
      "Use $\\sin^2\\theta=1-\\cos^2\\theta$ and choose the non-negative sine."
    ],
    conclusionMarkdown: "$\\sin(\\cos^{-1}(3/5))=4/5$."
  }),

  "C6.6-A#252": overlay({
    lessonTitle: "C6.6 Maple Inverse-Function Syntax",
    lessonBodyLatex: "\\texttt{arcsin},\\ \\texttt{arccos},\\ \\texttt{arctan}",
    lessonBodyMarkdown:
      "The execution terminal will not guess your domain restrictions.\n\n" +
      "Ask Maple to invert a repeating wave without locking the window and it returns a principal value you might not expect.\n\n" +
      "$$\\sin^{-1}x\\ \\leftrightarrow\\ \\texttt{arcsin}(x),\\quad \\tan^{-1}x\\ \\leftrightarrow\\ \\texttt{arctan}(x).$$\n\n" +
      "Never type `sin^(-1)(x)` — the engine reads it as a reciprocal power, not an inverse function.\n\n" +
      "Use the explicit arc commands `arcsin(x)`, `arccos(x)`, and `arctan(x)`, and pin down extra solutions with `solve` constraints.\n\n" +
      "Set up the restriction by hand first, then let the console verify the inverse.\n\n" +
      "This is the discipline that keeps a reverse-engineering calculation from returning the wrong branch.",
    visualDirective:
      "Use the interactive console macro chart below to verify your `arcsin` and `arctan` syntax before attempting to reverse-engineer the capstone trajectory limits.",
    workedExampleTitle: "Translate inverse trig into Maple syntax",
    promptMarkdown: "Write a Maple-style expression for $\\tan^{-1}x$.",
    stepsMarkdown: [
      "Use the arc prefix for inverse trig functions.",
      "Use ordinary function-call parentheses.",
      "Keep the variable inside the parentheses."
    ],
    conclusionMarkdown: "Maple-style syntax is $\\texttt{arctan}(x)$."
  }),

  "C6.P-Q#253": overlay({
    lessonTitle: "C6 Practice Strategy",
    lessonBodyLatex:
      "\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}",
    lessonBodyMarkdown:
      "Chapter 6 practice is the reverse-engineering diagnostics console.\n\n" +
      "Almost every question is one of four moves — prove one-to-one, find or interpret an inverse, compute an inverse derivative, or handle an inverse-trig principal range.\n\n" +
      "$$\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}.$$\n\n" +
      "Track the domain and range at every step — the inverse swaps them.\n\n" +
      "The classic traps are reading $f^{-1}$ as $1/f$ and forgetting a required domain restriction.\n\n" +
      "In a Maple-style terminal, chain `solve(y = f(x), x)`, `1 / diff(f(x), x)`, and the arc commands cleanly, never the `sin^(-1)` form.\n\n" +
      "This is how an engineer signs off a full reverse-engineering analysis before trusting the inverted result.",
    visualDirective:
      "Use the interactive console macro chart below to chain a one-to-one check, an inverse solve, and an arctan evaluation into one verified reverse-engineering script.",
    workedExampleTitle: "Choose the correct C6 workflow",
    promptMarkdown: "Build a checklist for inverse-function exam questions.",
    stepsMarkdown: [
      "Check one-to-one behaviour before claiming an inverse.",
      "Swap domain and range when writing the inverse.",
      "Use the inverse function theorem only after identifying the relevant preimage."
    ],
    conclusionMarkdown:
      "The safe workflow is one-to-one, inverse relation, domain/range, then derivative or exact-value work."
  })
};

export function c6QuestionScenario(entry, id, questionIndex, helpers) {
  const sectionScenarios =
    C6_QUESTION_SCENARIOS[entry.sectionCode] ?? C6_QUESTION_SCENARIOS["C6.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id, helpers);
}

const C6_QUESTION_SCENARIOS = {
  "C6.1": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["g(f(x))=x"],
        promptLatex: "g=f^{-1}",
        promptMarkdown: "Type one composition identity showing that $g$ undoes $f$.",
        solutionLatex: "g(f(x))=x",
        solutionMarkdown:
          "On the domain of $f$, applying $f$ then $g$ returns the original input."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 7,
        promptLatex: "x^2=49,\\quad x>0",
        promptMarkdown: "A positive number squares to $49$. Enter the original number.",
        solutionLatex: "7",
        solutionMarkdown:
          "On the positive domain, the inverse of squaring is the positive square root."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The inverse of $x^2$ depends on whether the domain is positive, negative, or all real numbers.",
        distractors: [
          "$x^2$ has the same inverse on every possible domain.",
          "$x^2$ has no inverse on any restricted domain."
        ],
        promptLatex: "f(x)=x^2",
        promptMarkdown: "Choose the correct domain warning for inverse functions.",
        solutionLatex: "\\text{domain matters}",
        solutionMarkdown:
          "Restricting the domain can turn a non-injective function into an invertible one."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(x)=x^2,\\quad g(x)=\\sqrt{x}",
        promptMarkdown:
          "Fill the verification that $f$ and $g$ are inverses on $[0,\\infty)$.",
        steps: [
          {
            acceptedLatex: ["\\sqrt{x^2}"],
            hintMarkdown: "Substitute $f(x)=x^2$ into $g$.",
            promptMarkdown: "Expression for $g(f(x))$."
          },
          {
            acceptedLatex: ["x"],
            hintMarkdown: "Use $x\\ge0$.",
            promptMarkdown: "Simplified $g(f(x))$."
          },
          {
            acceptedLatex: ["x"],
            hintMarkdown: "Compute $(\\sqrt{x})^2$.",
            promptMarkdown: "Simplified $f(g(x))$."
          }
        ],
        solutionLatex: "g(f(x))=x,\\quad f(g(x))=x",
        solutionMarkdown: "Both identities hold on the stated domains."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x=g(y)"],
        promptLatex: "y=f(x)",
        promptMarkdown: "If $y=f(x)$ and $g=f^{-1}$, type $x$ as a function of $y$.",
        solutionLatex: "x=g(y)",
        solutionMarkdown: "The inverse reverses the input-output relationship."
      })
  ],
  "C6.2": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["f(x_1)=f(x_2)\\Rightarrow x_1=x_2"],
        promptLatex: "\\text{one-to-one}",
        promptMarkdown: "Type the algebraic definition of one-to-one.",
        solutionLatex: "f(x_1)=f(x_2)\\Rightarrow x_1=x_2",
        solutionMarkdown: "Equal outputs must force equal inputs."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0,
        promptLatex: "f:\\mathbb{R}\\to\\mathbb{R},\\quad f(x)=x^2",
        promptMarkdown:
          "Enter $1$ if $f(x)=x^2$ is one-to-one on $\\mathbb{R}$, and $0$ if it is not.",
        solutionLatex: "0",
        solutionMarkdown: "$f(-2)=f(2)$, so the function is not one-to-one."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "Every horizontal line must meet the graph at most once.",
        distractors: [
          "Every vertical line must meet the graph at most once.",
          "Every tangent line must have positive slope."
        ],
        promptLatex: "\\text{horizontal line test}",
        promptMarkdown: "Choose the correct one-to-one graph test.",
        solutionLatex: "\\text{horizontal lines cut at most once}",
        solutionMarkdown:
          "Two intersections on one horizontal line would mean one output has two inputs."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(x)=2x-3",
        promptMarkdown: "Fill the proof that $f(x)=2x-3$ is one-to-one.",
        steps: [
          {
            acceptedLatex: ["2x_1-3=2x_2-3"],
            hintMarkdown: "Start from $f(x_1)=f(x_2)$.",
            promptMarkdown: "Equation after substitution."
          },
          {
            acceptedLatex: ["2x_1=2x_2"],
            hintMarkdown: "Add $3$ to both sides.",
            promptMarkdown: "Equation after adding $3$."
          },
          {
            acceptedLatex: ["x_1=x_2"],
            hintMarkdown: "Divide by $2$.",
            promptMarkdown: "Final equality."
          }
        ],
        solutionLatex: "x_1=x_2",
        solutionMarkdown: "The definition of one-to-one is satisfied."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}"],
        promptLatex: "f\\text{ increasing}",
        promptMarkdown: "Type the monotonicity implication used to prove injectivity.",
        solutionLatex: "f\\text{ increasing}\\Rightarrow f\\text{ one-to-one}",
        solutionMarkdown: "A decreasing function is also one-to-one."
      })
  ],
  "C6.3": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["f^{-1}(f(x))=x"],
        promptLatex: "f^{-1}",
        promptMarkdown: "Type the identity for applying $f$ then $f^{-1}$.",
        solutionLatex: "f^{-1}(f(x))=x",
        solutionMarkdown: "The identity holds for $x$ in the domain of $f$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 3,
        promptLatex: "f(x)=3x+1",
        promptMarkdown: "For $f(x)=3x+1$, enter $f^{-1}(10)$.",
        solutionLatex: "3",
        solutionMarkdown: "$f^{-1}(x)=(x-1)/3$, so $f^{-1}(10)=3$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$f^{-1}$ means the inverse function, not the reciprocal $1/f(x)$.",
        distractors: [
          "$f^{-1}(x)$ always means $1/f(x)$.",
          "$f^{-1}$ is defined even when $f$ is not one-to-one."
        ],
        promptLatex: "f^{-1}(x)",
        promptMarkdown: "Choose the correct inverse-notation warning.",
        solutionLatex: "f^{-1}\\ne 1/f",
        solutionMarkdown: "Use $[f(x)]^{-1}$ for a reciprocal."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(x)=3x+1",
        promptMarkdown: "Fill the inverse formula calculation for $f(x)=3x+1$.",
        steps: [
          {
            acceptedLatex: ["y=3x+1"],
            hintMarkdown: "Start with $y=f(x)$.",
            promptMarkdown: "Initial equation."
          },
          {
            acceptedLatex: ["x=\\frac{y-1}{3}", "(y-1)/3"],
            hintMarkdown: "Solve for $x$.",
            promptMarkdown: "Solved equation."
          },
          {
            acceptedLatex: ["f^{-1}(x)=\\frac{x-1}{3}"],
            hintMarkdown: "Rename the input variable.",
            promptMarkdown: "Inverse formula."
          }
        ],
        solutionLatex: "f^{-1}(x)=\\frac{x-1}{3}",
        solutionMarkdown: "The inverse graph is the reflection in $y=x$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\text{reflection in }y=x"],
        promptLatex: "f\\text{ and }f^{-1}",
        promptMarkdown:
          "Type the graph relationship between a function and its inverse.",
        solutionLatex: "\\text{reflection in }y=x",
        solutionMarkdown: "Points $(x,y)$ on $f$ correspond to $(y,x)$ on $f^{-1}$."
      })
  ],
  "C6.4": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["g'(x)=\\frac{1}{f'(g(x))}"],
        promptLatex: "g=f^{-1}",
        promptMarkdown: "Type the inverse function theorem derivative formula.",
        solutionLatex: "g'(x)=\\frac{1}{f'(g(x))}",
        solutionMarkdown: "The denominator is the derivative of $f$ at the preimage."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.333333,
        promptLatex: "f(x)=4x+\\cos x,\\quad g=f^{-1}",
        promptMarkdown:
          "For $f(x)=4x+\\cos x$ and $g=f^{-1}$, enter $g'(2\\pi)$ as a decimal.",
        solutionLatex: "\\frac13",
        solutionMarkdown: "$g(2\\pi)=\\pi/2$ and $f'(\\pi/2)=3$, so $g'(2\\pi)=1/3$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "A zero derivative for $f$ can become a vertical tangent for the inverse.",
        distractors: [
          "A zero derivative for $f$ makes the inverse derivative equal to zero.",
          "The inverse function theorem does not need $f'$ to be non-zero."
        ],
        promptLatex: "f'(u)=0",
        promptMarkdown: "Choose the correct inverse-function-theorem warning.",
        solutionLatex: "\\text{vertical tangent risk}",
        solutionMarkdown: "The formula $g'(x)=1/f'(g(x))$ cannot divide by zero."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(g(x))=x",
        promptMarkdown: "Fill the derivation of the inverse derivative formula.",
        steps: [
          {
            acceptedLatex: ["f'(g(x))g'(x)=1"],
            hintMarkdown: "Use the chain rule on $f(g(x))$.",
            promptMarkdown: "Differentiated identity."
          },
          {
            acceptedLatex: ["g'(x)=\\frac{1}{f'(g(x))}"],
            hintMarkdown: "Divide by $f'(g(x))$.",
            promptMarkdown: "Solved formula."
          }
        ],
        solutionLatex: "g'(x)=\\frac{1}{f'(g(x))}",
        solutionMarkdown:
          "The theorem hypotheses guarantee the denominator is non-zero."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0,
        promptLatex: "f(x)=x^3,\\quad g(x)=\\sqrt[3]{x}",
        promptMarkdown:
          "Enter $1$ if $g(x)=\\sqrt[3]{x}$ is differentiable at $0$, and $0$ if it is not.",
        solutionLatex: "0",
        solutionMarkdown:
          "The original function has $f'(0)=0$, and the inverse has a vertical tangent at $0$."
      })
  ],
  "C6.5": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["[-1,1]"],
        promptLatex: "\\sin^{-1}x",
        promptMarkdown: "Type the domain of $\\sin^{-1}x$.",
        solutionLatex: "[-1,1]",
        solutionMarkdown: "The restricted sine range is $[-1,1]$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: -0.785398,
        promptLatex: "\\sin^{-1}(\\sin(5\\pi/4))",
        promptMarkdown:
          "Enter $\\sin^{-1}(\\sin(5\\pi/4))$ as a decimal approximation.",
        solutionLatex: "-\\frac{\\pi}{4}",
        solutionMarkdown: "The principal angle is $-\\pi/4$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$\\sin^{-1}$ is the inverse of sine restricted to $[-\\pi/2,\\pi/2]$.",
        distractors: [
          "$\\sin^{-1}x$ means $1/\\sin x$ in inverse-function notation.",
          "$\\sin^{-1}(\\sin x)=x$ for every real $x$."
        ],
        promptLatex: "\\sin^{-1}",
        promptMarkdown: "Choose the correct inverse-sine statement.",
        solutionLatex: "\\sin^{-1}:[-1,1]\\to[-\\pi/2,\\pi/2]",
        solutionMarkdown: "The principal range is what makes the inverse a function."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "y=\\sin^{-1}x",
        promptMarkdown: "Fill the derivative derivation for $\\sin^{-1}x$.",
        steps: [
          {
            acceptedLatex: ["\\sin y=x"],
            hintMarkdown: "Apply sine to both sides.",
            promptMarkdown: "Implicit equation."
          },
          {
            acceptedLatex: ["\\cos y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly.",
            promptMarkdown: "Differentiated equation."
          },
          {
            acceptedLatex: ["\\frac{1}{\\sqrt{1-x^2}}"],
            hintMarkdown: "Use $\\cos y=\\sqrt{1-x^2}$ on the principal range.",
            promptMarkdown: "Derivative."
          }
        ],
        solutionLatex: "\\frac{d}{dx}\\sin^{-1}x=\\frac1{\\sqrt{1-x^2}}",
        solutionMarkdown: "The positive square root is chosen from the arcsine range."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac{1}{1+x^2}"],
        promptLatex: "\\frac{d}{dx}\\tan^{-1}x",
        promptMarkdown: "Type the derivative of $\\tan^{-1}x$.",
        solutionLatex: "\\frac{1}{1+x^2}",
        solutionMarkdown: "The arctangent derivative is defined for all real $x$."
      })
  ],
  "C6.6": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\texttt{arcsin}(x)"],
        promptLatex: "\\sin^{-1}x",
        promptMarkdown: "Type Maple-style syntax for $\\sin^{-1}x$.",
        solutionLatex: "\\texttt{arcsin}(x)",
        solutionMarkdown: "Maple uses the arc prefix for inverse trig functions."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 6,
        promptLatex:
          "\\texttt{arcsin},\\texttt{arccos},\\texttt{arctan},\\texttt{arccsc},\\texttt{arcsec},\\texttt{arccot}",
        promptMarkdown:
          "Enter the number of inverse trig names listed in the C6 Maple notes.",
        solutionLatex: "6",
        solutionMarkdown:
          "The notes list arcsin, arccos, arctan, arccsc, arcsec, and arccot."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$\\texttt{arccsc}(x)$ has a gap around zero because cosecant values satisfy $|x|\\ge1$.",
        distractors: [
          "$\\texttt{arccsc}(x)$ is missing near zero because Maple cannot plot inverse functions.",
          "$\\texttt{arccsc}(x)$ has the same domain as $\\texttt{arctan}(x)$."
        ],
        promptLatex: "\\texttt{arccsc}(x)",
        promptMarkdown: "Choose the correct explanation for the graph gap around zero.",
        solutionLatex: "|x|\\ge1",
        solutionMarkdown:
          "The reciprocal sine cannot produce outputs between $-1$ and $1$."
      })
  ],
  "C6.P": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}"
        ],
        promptLatex: "C6\\text{ checklist}",
        promptMarkdown: "Type the C6 inverse-function checklist.",
        solutionLatex:
          "\\text{one-to-one}\\to\\text{inverse}\\to\\text{domain/range}\\to\\text{derivative}",
        solutionMarkdown:
          "This order prevents unsupported inverse claims and lost domain restrictions."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.333333,
        promptLatex: "f(x)=4x+\\cos x,\\quad g=f^{-1}",
        promptMarkdown:
          "As a C6 review, enter $g'(2\\pi)$ for $f(x)=4x+\\cos x$ as a decimal.",
        solutionLatex: "\\frac13",
        solutionMarkdown: "Use the preimage $\\pi/2$ and $f'(\\pi/2)=3$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Check one-to-one behaviour and domain/range before finding or differentiating an inverse.",
        distractors: [
          "Start by taking reciprocals of the function formula.",
          "Ignore domain restrictions once a formula has been solved."
        ],
        promptLatex: "f^{-1}",
        promptMarkdown: "Choose the safest C6 exam habit.",
        solutionLatex: "\\text{check one-to-one and domain/range}",
        solutionMarkdown:
          "Inverse-function answers are only meaningful on the correct domains."
      })
  ]
};
