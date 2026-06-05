import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("C1 manual authored exam-quality pass");

export const C1_AUTHORED_OVERLAYS = {
  "C1.1-D#145": overlay({
    lessonTitle: "C1.1 Sets of Numbers, Intervals, and Subsets",
    lessonBodyLatex:
      "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}",
    lessonBodyMarkdown:
      "A set is simply a collection of objects that meet a strict membership rule.\n\n" +
      "Think of it as a security clearance group or a network membership roster.\n\n" +
      "A union is an inclusive guest list — if you are on roster A OR roster B, you pass through the gate.\n\n" +
      "An intersection is a dual-factor authentication check — you must simultaneously exist on BOTH lists to clear security.\n\n" +
      "$$A\\cup B\\ \\text{means OR},\\qquad A\\cap B\\ \\text{means AND}.$$\n\n" +
      "If the intersection is empty, the two sets have no elements in common.\n\n" +
      "When you type a solution, write a union with a capital 'U', and keep interval brackets exact — parentheses exclude an endpoint and square brackets include it.\n\n" +
      "A typed answer for two separated regions looks like `(-infinity, 0) U (1, infinity)`.",
    visualDirective:
      "Manipulate the boundary rings of Set A and Set B on the interactive Venn deck. Watch how the overlapping region representing the intersection dynamically highlights or starves on your HUD as you separate the nodes.",
    workedExampleTitle: "Translate an interval",
    promptMarkdown:
      "Write the set $\\{x\\in\\mathbb{R}: -2<x\\leq3\\}$ in interval notation.",
    stepsMarkdown: [
      "The lower endpoint $-2$ is excluded, so use a parenthesis.",
      "The upper endpoint $3$ is included, so use a bracket.",
      "The interval is $(-2,3]$."
    ],
    conclusionMarkdown:
      "The exam move is to match each inequality sign to the correct endpoint symbol."
  }),

  "C1.1-C#146": overlay({
    lessonTitle: "C1.1 Working with Set and Interval Notation",
    lessonBodyLatex: "A\\subseteq B",
    lessonBodyMarkdown:
      "A subset relation $A\\subseteq B$ means every element of $A$ is also an element of $B$. For interval and set-builder questions, translate both directions: from inequalities to intervals and from intervals back to inequalities.",
    workedExampleTitle: "Use union notation",
    promptMarkdown: "Write $x<-1$ or $x\\geq2$ in interval notation.",
    stepsMarkdown: [
      "$x<-1$ becomes $(-\\infty,-1)$.",
      "$x\\geq2$ becomes $[2,\\infty)$.",
      "The word 'or' becomes a union."
    ],
    conclusionMarkdown: "The solution set is $(-\\infty,-1)\\cup[2,\\infty)$."
  }),

  "C1.2-T#147": overlay({
    lessonTitle: "C1.2 Inequalities and Sign Charts",
    lessonBodyLatex: "f(x)>0",
    lessonBodyMarkdown:
      "To solve an inequality like $\\frac{x-3}{x+1}\\ge0$, you find where the expression is positive, negative, or zero. The key fact: a fraction is positive when the top and bottom share the same sign, and negative when their signs differ.\n\n" +
      "A sign chart is an engineering sensor array.\n\n" +
      "It tracks exactly where your system crosses from a stable positive state into a negative failure zone.\n\n" +
      "$$\\frac{x-3}{x+1}\\ge0.$$\n\n" +
      "When you type the answer, write infinities with no spaces as `infinity` and `-infinity`.\n\n" +
      "Use an open parenthesis at any denominator-zero boundary so the error point is excluded, like `(-infinity, -1) U [3, infinity)`.\n\n" +
      "",
    visualDirective:
      "Hover your cursor over the interactive sign chart. Notice how the vertical asymptote at the denominator's zero (x = -1) acts like a physical barrier, throwing an error or cutting a permanent hole completely out of your continuous valid interval domain.",
    workedExampleTitle: "Solve a quadratic inequality",
    promptMarkdown: "Solve $(x-1)(x+2)>0$.",
    stepsMarkdown: [
      "The critical points are $x=-2$ and $x=1$.",
      "The product is positive when both factors have the same sign.",
      "This occurs on $(-\\infty,-2)$ and $(1,\\infty)$."
    ],
    conclusionMarkdown: "The solution is $(-\\infty,-2)\\cup(1,\\infty)$."
  }),

  "C1.2-C#148": overlay({
    lessonTitle: "C1.2 Solving Rational Inequalities",
    lessonBodyLatex: "\\frac{x-1}{x+2}\\geq0",
    lessonBodyMarkdown:
      "A rational inequality combines zeros and exclusions. The numerator controls where the expression is zero; the denominator controls where the expression is undefined. Use a sign chart and include a critical point only if the expression is defined there and the inequality allows equality.",
    workedExampleTitle: "Solve a rational inequality",
    promptMarkdown: "Solve $\\frac{x-1}{x+2}\\geq0$.",
    stepsMarkdown: [
      "Critical points are $x=-2$ and $x=1$.",
      "$x=-2$ is excluded because the denominator is zero.",
      "Testing intervals gives positive signs on $(-\\infty,-2)$ and $[1,\\infty)$."
    ],
    conclusionMarkdown: "The solution is $(-\\infty,-2)\\cup[1,\\infty)$."
  }),

  "C1.3-D#149": overlay({
    lessonTitle: "C1.3 Absolute Value as Distance and Piecewise Rule",
    lessonBodyLatex: "|x|=\\begin{cases}x,&x\\geq0\\\\-x,&x<0\\end{cases}",
    lessonBodyMarkdown:
      "The absolute value $|x|$ is the distance from $x$ to $0$ on the real line. Algebraically,\n\n$$|x|=\\begin{cases}x,&x\\geq0\\\\-x,&x<0.\\end{cases}$$\n\nFor $|x-a|$, read it as the distance from $x$ to $a$.",
    workedExampleTitle: "Interpret an absolute-value inequality",
    promptMarkdown: "Solve $|x-3|<2$.",
    stepsMarkdown: [
      "$|x-3|<2$ means $x$ is within distance $2$ of $3$.",
      "Write $-2<x-3<2$.",
      "Add $3$ throughout."
    ],
    conclusionMarkdown: "The solution is $(1,5)$."
  }),

  "C1.3-H#150": overlay({
    lessonTitle: "C1.3 Absolute-Value Properties",
    lessonBodyLatex: "|xy|=|x||y|",
    lessonBodyMarkdown:
      "Useful absolute-value facts include\n\n$$|xy|=|x||y|,\\qquad |x/y|=|x|/|y|\\ (y\\neq0),\\qquad |x|<a\\iff -a<x<a\\quad(a>0).$$\n\nFor $|x|>a$, the solution splits into two rays.",
    workedExampleTitle: "Use the two-ray rule",
    promptMarkdown: "Solve $|2x-1|\\geq3$.",
    stepsMarkdown: [
      "Split into $2x-1\\geq3$ or $2x-1\\leq-3$.",
      "The first inequality gives $x\\geq2$.",
      "The second gives $x\\leq-1$."
    ],
    conclusionMarkdown: "The solution is $(-\\infty,-1]\\cup[2,\\infty)$."
  }),

  "C1.3-C#151": overlay({
    lessonTitle: "C1.3 Absolute-Value Equations and Inequalities",
    lessonBodyLatex: "|f(x)|=a",
    lessonBodyMarkdown:
      "For absolute-value equations, first check that the right side is non-negative. Then split $|f(x)|=a$ into $f(x)=a$ or $f(x)=-a$. For inequalities, decide whether the answer is an interval around the centre or two outer intervals.",
    workedExampleTitle: "Solve an absolute-value equation",
    promptMarkdown: "Solve $|x+2|=5$.",
    stepsMarkdown: [
      "Split into $x+2=5$ or $x+2=-5$.",
      "The first gives $x=3$.",
      "The second gives $x=-7$."
    ],
    conclusionMarkdown: "The solutions are $x=-7$ and $x=3$."
  }),

  "C1.4-D#152": overlay({
    lessonTitle: "C1.4 Functions, Domain, Codomain, Range, and Composition",
    lessonBodyLatex: "f:A\\to B",
    lessonBodyMarkdown:
      "A function is a hardcoded data-processing factory — a deterministic assembly line.\n\n" +
      "The domain is the complete set of raw materials the factory can safely ingest at the intake valve.\n\n" +
      "Some inputs jam the machines — no negative numbers into a square-root line, no zeros into a division press.\n\n" +
      "The range is the catalog of completed products — the vertical coordinate heights that actually roll out of the exit gate.\n\n" +
      "$$f:A\\to B,\\qquad \\text{domain }A,\\quad \\text{range}\\subseteq B.$$\n\n" +
      "When you type a function, make every operator explicit — use `*` for multiplication and `^` for powers.\n\n" +
      "Write roots cleanly as `sqrt(...)` so the parser reads them correctly.",
    visualDirective:
      "Fire test inputs into the processing engine slider. Watch the vertical range terminal on the right side of the screen illuminate. Notice how certain input thresholds are structurally blocked at the intake valve because they violate the machine's domain permissions.",
    workedExampleTitle: "Compute a composition",
    promptMarkdown: "Let $f(x)=x^2$ and $g(x)=x+1$. Find $(f\\circ g)(x)$.",
    stepsMarkdown: [
      "Composition means substitute $g(x)$ into $f$.",
      "$(f\\circ g)(x)=f(x+1)$.",
      "Since $f(u)=u^2$, the result is $(x+1)^2$."
    ],
    conclusionMarkdown: "$(f\\circ g)(x)=(x+1)^2$."
  }),

  "C1.4-C#153": overlay({
    lessonTitle: "C1.4 Domains, Ranges, Composition, and Sketching",
    lessonBodyLatex: "\\operatorname{Dom}(f)",
    lessonBodyMarkdown:
      "Domain questions ask where a formula makes real-valued sense. Denominators cannot be zero, even roots need non-negative radicands, logarithms need positive arguments, and compositions inherit restrictions from both functions.",
    workedExampleTitle: "Find a domain",
    promptMarkdown: "Find the domain of $f(x)=\\sqrt{x-1}/(x-3)$.",
    stepsMarkdown: [
      "The square root needs $x-1\\geq0$, so $x\\geq1$.",
      "The denominator needs $x-3\\neq0$.",
      "Combine these restrictions."
    ],
    conclusionMarkdown: "The domain is $[1,3)\\cup(3,\\infty)$."
  }),

  "C1.5-D#154": overlay({
    lessonTitle: "C1.5 Polynomial and Rational Functions",
    lessonBodyLatex: "f(x)=\\frac{p(x)}{q(x)}",
    lessonBodyMarkdown:
      "A polynomial function is built from non-negative integer powers of $x$. A rational function is a quotient of polynomials,\n\n$$f(x)=\\frac{p(x)}{q(x)},$$\n\nwith domain restricted by $q(x)\\neq0$. Polynomial domains are usually all real numbers; rational-function domains must exclude denominator zeros.",
    workedExampleTitle: "Find a rational-function domain",
    promptMarkdown: "Find the domain of $f(x)=\\frac{x+1}{x^2-4}$.",
    stepsMarkdown: [
      "Factor the denominator: $x^2-4=(x-2)(x+2)$.",
      "Exclude $x=2$ and $x=-2$.",
      "All other real numbers are allowed."
    ],
    conclusionMarkdown: "The domain is $\\mathbb{R}\\setminus\\{-2,2\\}$."
  }),

  "C1.5-C#155": overlay({
    lessonTitle: "C1.5 Basic Graph Features of Rational Functions",
    lessonBodyLatex: "q(x)\\neq0",
    lessonBodyMarkdown:
      "For a rational function, zeros usually come from the numerator and restrictions come from the denominator. In this chapter the main goal is not full curve sketching; it is to identify the algebraic features that later affect limits, continuity, and graph behaviour.",
    workedExampleTitle: "Find zeros and excluded points",
    promptMarkdown:
      "For $f(x)=\\frac{x-1}{x+2}$, find the zero and the excluded point.",
    stepsMarkdown: [
      "The zero comes from $x-1=0$, so $x=1$.",
      "The excluded point comes from $x+2=0$, so $x=-2$.",
      "The function is not defined at $x=-2$."
    ],
    conclusionMarkdown: "The zero is $1$ and the excluded point is $-2$."
  }),

  "C1.6-T#156": overlay({
    lessonTitle: "C1.6 Trigonometric Functions and Radian Measure",
    lessonBodyLatex: "\\sin^2x+\\cos^2x=1",
    lessonBodyMarkdown:
      "Calculus uses radians. Sine and cosine are defined on all real numbers and have period $2\\pi$. Tangent has period $\\pi$ and is undefined where $\\cos x=0$. Core identities such as\n\n$$\\sin^2x+\\cos^2x=1$$\n\nare used constantly for simplification.",
    workedExampleTitle: "Use exact trig values",
    promptMarkdown: "Compute $\\sin(\\pi/6)$ and $\\cos(\\pi/3)$.",
    stepsMarkdown: [
      "Use the standard exact-value table.",
      "$\\sin(\\pi/6)=1/2$.",
      "$\\cos(\\pi/3)=1/2$."
    ],
    conclusionMarkdown: "Both values are $1/2$."
  }),

  "C1.6-H#157": overlay({
    lessonTitle: "C1.6 Trigonometric Identities",
    lessonBodyLatex: "\\tan x=\\frac{\\sin x}{\\cos x}",
    lessonBodyMarkdown:
      "The reciprocal and quotient identities connect the six trigonometric functions:\n\n$$\\tan x=\\frac{\\sin x}{\\cos x},\\qquad \\sec x=\\frac{1}{\\cos x},\\qquad \\csc x=\\frac{1}{\\sin x},\\qquad \\cot x=\\frac{1}{\\tan x}.$$\n\nAlways track domains when dividing by a trig function.",
    workedExampleTitle: "Simplify a trig expression",
    promptMarkdown: "Simplify $\\frac{1-\\cos^2x}{\\sin x}$ where $\\sin x\\neq0$.",
    stepsMarkdown: [
      "Use $1-\\cos^2x=\\sin^2x$.",
      "Then $\\frac{1-\\cos^2x}{\\sin x}=\\frac{\\sin^2x}{\\sin x}$.",
      "Since $\\sin x\\neq0$, cancel one factor."
    ],
    conclusionMarkdown: "The simplified expression is $\\sin x$."
  }),

  "C1.6-C#158": overlay({
    lessonTitle: "C1.6 Trigonometric Computation Practice",
    lessonBodyLatex: "\\sin x=\\frac{1}{2}",
    lessonBodyMarkdown:
      "Trig equation solving starts with exact values and period. On a bounded interval, list the angles in the interval only. On the real line, add the correct period family.",
    workedExampleTitle: "Solve a basic trig equation",
    promptMarkdown: "Solve $\\sin x=\\frac12$ for $0\\leq x\\leq2\\pi$.",
    stepsMarkdown: [
      "The reference angle is $\\pi/6$.",
      "Sine is positive in quadrants I and II.",
      "The angles are $\\pi/6$ and $5\\pi/6$."
    ],
    conclusionMarkdown: "The solutions are $x=\\pi/6,5\\pi/6$."
  }),

  "C1.7-T#159": overlay({
    lessonTitle: "C1.7 Elementary Functions",
    lessonBodyLatex: "\\text{elementary functions}",
    lessonBodyMarkdown:
      "Elementary functions are built from polynomials, rational functions, roots, trigonometric functions, exponential and logarithmic functions, inverse trigonometric functions, and finite combinations and compositions of these. This chapter treats them as the standard function library used throughout first-year calculus.",
    workedExampleTitle: "Recognise an elementary function",
    promptMarkdown: "Decide whether $f(x)=\\sqrt{x^2+1}+\\sin x$ is elementary.",
    stepsMarkdown: [
      "$x^2+1$ is polynomial.",
      "The square root and sine functions are elementary.",
      "A finite sum of elementary functions is elementary."
    ],
    conclusionMarkdown: "The function is elementary."
  }),

  "C1.8-D#160": overlay({
    lessonTitle: "C1.8 Implicit Relations and Implicitly Defined Functions",
    lessonBodyLatex: "F(x,y)=0",
    lessonBodyMarkdown:
      "An implicit relation is often written as $F(x,y)=0$. It may define $y$ as a function of $x$ on some parts of the curve, but not always globally. The vertical-line idea still matters: one $x$ value cannot correspond to two different $y$ values for a single-valued function.",
    workedExampleTitle: "Check whether a relation is a function",
    promptMarkdown:
      "Does $x^2+y^2=1$ define $y$ as a single function of $x$ on $[-1,1]$?",
    stepsMarkdown: [
      "For many $x$ values, there are two possible $y$ values.",
      "For example, at $x=0$, $y=1$ or $y=-1$.",
      "This fails the single-output requirement."
    ],
    conclusionMarkdown: "The full circle does not define one function $y=f(x)$."
  }),

  "C1.8-C#161": overlay({
    lessonTitle: "C1.8 Interpreting Implicit Curves",
    lessonBodyLatex: "y=\\pm\\sqrt{1-x^2}",
    lessonBodyMarkdown:
      "To understand an implicit curve, solve locally where possible and note branches. The circle $x^2+y^2=1$ splits into upper and lower branches\n\n$$y=\\sqrt{1-x^2}\\quad\\text{and}\\quad y=-\\sqrt{1-x^2}.$$\n\nEach branch can be a function on a suitable interval.",
    workedExampleTitle: "Find branches of a circle",
    promptMarkdown: "Solve $x^2+y^2=1$ for $y$.",
    stepsMarkdown: [
      "Move $x^2$ to the right: $y^2=1-x^2$.",
      "Take square roots with both signs.",
      "Require $1-x^2\\geq0$, so $-1\\leq x\\leq1$."
    ],
    conclusionMarkdown: "The branches are $y=\\pm\\sqrt{1-x^2}$ for $x\\in[-1,1]$."
  }),

  "C1.9-D#162": overlay({
    lessonTitle: "C1.9 Continuity at a Point and on a Domain",
    lessonBodyLatex: "\\lim_{x\\to a}f(x)=f(a)",
    lessonBodyMarkdown:
      "A function is continuous at $a$ when the value exists, the limit exists, and they agree:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nContinuity on a domain means continuity at each point of the domain, with the appropriate one-sided interpretation at endpoints.",
    workedExampleTitle: "Identify a removable discontinuity",
    promptMarkdown: "Is $f(x)=\\frac{x^2-1}{x-1}$ continuous at $x=1$?",
    stepsMarkdown: [
      "The formula is undefined at $x=1$ because the denominator is zero.",
      "Even though it simplifies to $x+1$ for $x\\neq1$, $f(1)$ does not exist.",
      "Continuity requires the function value to exist."
    ],
    conclusionMarkdown: "The function is not continuous at $x=1$."
  }),

  "C1.9-C#163": overlay({
    lessonTitle: "C1.9 Classifying Continuity of Elementary and Piecewise Functions",
    lessonBodyLatex: "f(a)=\\lim_{x\\to a}f(x)",
    lessonBodyMarkdown:
      "Elementary functions are continuous where their formulas are defined. Piecewise functions require checking the join points: left-hand value, right-hand value, and the actual function value must agree.",
    workedExampleTitle: "Choose a parameter for continuity",
    promptMarkdown:
      "Find $k$ so that $f(x)=x^2$ for $x<1$ and $f(x)=kx$ for $x\\geq1$ is continuous at $x=1$.",
    stepsMarkdown: [
      "The left-hand limit at $1$ is $1^2=1$.",
      "The value from the right-hand formula is $k\\cdot1=k$.",
      "Set $k=1$."
    ],
    conclusionMarkdown: "Continuity at the join requires $k=1$."
  }),

  "C1.10-A#164": overlay({
    lessonTitle: "C1.10 Maple Syntax for Chapter 1",
    lessonBodyLatex: "\\texttt{solve},\\quad\\texttt{plot}",
    lessonBodyMarkdown:
      "Maple support in Chapter 1 focuses on functions, inequalities, plotting, and symbolic checks. The important student habit is to understand what the command is checking: a domain restriction, a sign chart, a graph, or a simplification. Maple output should confirm the mathematics, not replace it.",
    workedExampleTitle: "Choose a Maple command",
    promptMarkdown: "Which Maple-style command would you use to graph $y=x^2-1$?",
    stepsMarkdown: [
      "The task is graphing, not solving.",
      "Use the plotting command.",
      "A typical command is `plot(x^2-1,x=-3..3)`."
    ],
    conclusionMarkdown: "Use a plot command with an explicit $x$ range."
  }),

  "C1.P-Q#165": overlay({
    lessonTitle: "C1.P Chapter 1 Practice Strategy",
    lessonBodyLatex:
      "\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}",
    lessonBodyMarkdown:
      "Chapter 1 practice prepares the rest of calculus. The checklist is\n\n$$\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}.$$\n\nBefore applying later limit or derivative rules, make sure the function is defined on the relevant inputs and that any algebraic transformation preserves the domain.",
    workedExampleTitle: "Run the C1 checklist",
    promptMarkdown:
      "What should you check before simplifying $\\frac{x^2-1}{x-1}$ to $x+1$?",
    stepsMarkdown: [
      "Factor the numerator: $(x-1)(x+1)$.",
      "The original expression excludes $x=1$.",
      "The simplified formula has the same values only for $x\\neq1$."
    ],
    conclusionMarkdown: "The domain restriction must be kept after simplification."
  })
};
