import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("C9 manual authored exam-quality pass");

export const C9_AUTHORED_OVERLAYS = {
  "C9.1-T#304": overlay({
    lessonTitle: "C9.1 Powers And Logarithm Laws",
    lessonBodyLatex: "\\log_b(xy)=\\log_bx+\\log_by,\\qquad \\log_b(x^r)=r\\log_bx",
    lessonBodyMarkdown:
      "A logarithm is a structural tool. Its whole job is to decouple a calculation that is too big to handle in one piece. It takes a number locked up as a power and tells you the exponent that built it.\n\nThat is why the laws look the way they do. A logarithm trades a hard operation for an easy one: multiplication becomes addition, $\\log_b(xy)=\\log_bx+\\log_by$, and a power becomes a plain multiplier, $\\log_b(x^r)=r\\log_bx$. The anchors $\\log_b1=0$ and $\\log_bb=1$ just fix the scale.\n\nThink of decibels: sound intensities span a brutal range, so they are read on a log scale where each step is an addition instead of a multiplication.\n\nFor $b>0$ and rational $p/q$ with $q>0$, the notes start from\n\n$$b^{p/q}=\\sqrt[q]{b^p}.$$\n\nThis early definition only handles exponents that are rational; the later sections rebuild it for every real exponent. In the Maple terminal you write the natural log as `ln(x)`, and any other base with the bracketed form `log[b](x)`.",
    visualDirective:
      "Slide the input magnitude across many orders of magnitude. Watch the raw linear readout blow off the chart, while the logarithmic readout beside it compresses every multiplicative jump into an even, evenly-spaced addition ladder.",
    workedExampleTitle: "Use a logarithm law",
    promptMarkdown: "Simplify $\\log_b(x^3y)$ using log laws.",
    stepsMarkdown: [
      "Split the product using $\\log_b(xy)=\\log_bx+\\log_by$.",
      "Move the rational power down using $\\log_b(x^r)=r\\log_bx$.",
      "Keep the domain assumption $x>0$, $y>0$."
    ],
    conclusionMarkdown: "$\\log_b(x^3y)=3\\log_bx+\\log_by$."
  }),

  "C9.2-D#305": overlay({
    lessonTitle: "C9.2 Natural Logarithm Definition",
    lessonBodyLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
    lessonBodyMarkdown:
      "The natural logarithm reverse-engineers continuous growth. It asks one question: how much time exactly did it take for this system to reach this specific size?\n\nC9 pins that idea down rigorously, defining $\\ln$ not by a guess but by an accumulated area:\n\n$$\\ln x=\\int_1^x\\frac1t\\,dt,\\qquad x>0.$$\n\nStart the clock at size $1$. For a target $x>1$ you accumulate area under $y=1/t$, banking positive elapsed time. For a target $0<x<1$ you run the interval backward, so the value is negative, meaning the system was smaller than $1$ in the past.\n\nThis is exactly how a continuously decaying quantity works: $\\ln$ back-calculates the time at which it reached a given level. The domain is every positive size $(0,\\infty)$, and the range is all real time. In the Maple terminal this function is `ln(x)`.",
    visualDirective:
      "Drag the target-size marker $x$ along the positive axis. Watch the shaded region under $y=1/t$ grow as the timestamp readout climbs, then flip negative and shade backward as you pull $x$ below $1$.",
    workedExampleTitle: "Read $\\ln x$ as signed area",
    promptMarkdown: "Explain why $\\ln 1=0$ from the definition.",
    stepsMarkdown: [
      "Set $x=1$ in $\\ln x=\\int_1^x1/t\\,dt$.",
      "The lower and upper limits are both $1$.",
      "An integral over a zero-width interval is $0$."
    ],
    conclusionMarkdown: "$\\ln1=0$."
  }),

  "C9.2-H#306": overlay({
    lessonTitle: "C9.2 Properties Of The Natural Logarithm",
    lessonBodyLatex: "\\frac{d}{dx}\\ln x=\\frac1x,\\qquad \\ln(xy)=\\ln x+\\ln y",
    lessonBodyMarkdown:
      "By FTC I, $\\ln x$ is differentiable on $(0,\\infty)$ and\n\n$$\\frac{d}{dx}\\ln x=\\frac1x.$$\n\nThe function is increasing, satisfies $\\ln x<0$ for $0<x<1$, $\\ln1=0$, and $\\ln x>0$ for $x>1$. It obeys the logarithm laws $\\ln(xy)=\\ln x+\\ln y$, $\\ln(x/y)=\\ln x-\\ln y$, and $\\ln(x^r)=r\\ln x$ for rational $r$. The number $e$ is defined by the unique solution of $\\ln e=1$.",
    workedExampleTitle: "Prove a log law by differentiating",
    promptMarkdown: "Outline why $\\ln(xy)=\\ln x+\\ln y$ for fixed $y>0$.",
    stepsMarkdown: [
      "Differentiate $\\ln(xy)$ with respect to $x$.",
      "The derivative is $1/x$, the same as the derivative of $\\ln x$.",
      "Therefore the two functions differ by a constant; set $x=1$ to find the constant $\\ln y$."
    ],
    conclusionMarkdown: "$\\ln(xy)=\\ln x+\\ln y$."
  }),

  "C9.2-C#307": overlay({
    lessonTitle: "C9.2 Logarithm Computations",
    lessonBodyLatex: "\\frac{d}{dx}\\ln(g(x))=\\frac{g'(x)}{g(x)}",
    lessonBodyMarkdown:
      "Logarithm computations combine the derivative $d(\\ln x)/dx=1/x$ with the chain rule. For a positive differentiable function $g$,\n\n$$\\frac{d}{dx}\\ln(g(x))=\\frac{g'(x)}{g(x)}.$$\n\nLog laws are also used to simplify before differentiating, especially products, quotients, and powers.",
    workedExampleTitle: "Differentiate a composite logarithm",
    promptMarkdown: "Differentiate $f(x)=\\ln(x^3+1)$.",
    stepsMarkdown: [
      "Identify the inside function $g(x)=x^3+1$.",
      "Compute $g'(x)=3x^2$.",
      "Use $g'(x)/g(x)$."
    ],
    conclusionMarkdown: "$f'(x)=\\frac{3x^2}{x^3+1}$."
  }),

  "C9.3-D#308": overlay({
    lessonTitle: "C9.3 Exponential Function Definition",
    lessonBodyLatex: "\\exp=\\ln^{-1}",
    lessonBodyMarkdown:
      "An exponential function is a continuous feedback loop. The bigger the system gets, the faster it grows, and that faster growth makes it bigger still. The loop never breaks.\n\nIf $\\ln$ runs that loop backward, asking how much time a size took, then the exponential runs it forward, asking what size a given amount of time produces. So $\\exp$ is defined as the exact inverse of $\\ln$:\n\n$$\\exp:\\mathbb R\\to(0,\\infty),\\qquad \\exp(\\ln x)=x,\\qquad \\ln(\\exp x)=x.$$\n\nFeed it elapsed time, get back system size. Graphically you just reflect $y=\\ln x$ across the line $y=x$.\n\nHere is the single most important Maple rule of this chapter. Never type `e^x` in the terminal. The engine does not treat `e` as the growth constant; it will misread it. You must always call the function explicitly as `exp(x)`. That command is the continuous feedback loop itself.",
    visualDirective:
      "Slide the continuous-growth throttle. Watch the exponential feedback loop compound in real-time, while the natural log readout instantly back-calculates the exact timestamp required to reach the target mass.",
    workedExampleTitle: "Use inverse identities",
    promptMarkdown: "Simplify $\\ln(\\exp(3))$.",
    stepsMarkdown: [
      "Recognise that $\\ln$ and $\\exp$ are inverse functions.",
      "The input $3$ is a real number, so $\\ln(\\exp3)=3$.",
      "No logarithm law is needed."
    ],
    conclusionMarkdown: "$\\ln(\\exp3)=3$."
  }),

  "C9.3-H#309": overlay({
    lessonTitle: "C9.3 Exponential Properties",
    lessonBodyLatex: "\\frac{d}{dx}\\exp x=\\exp x,\\qquad \\exp(x+y)=\\exp x\\exp y",
    lessonBodyMarkdown:
      "The exponential function satisfies $\\exp0=1$, $\\exp1=e$, $\\exp x\\to\\infty$ as $x\\to\\infty$, and $\\exp x\\to0$ as $x\\to-\\infty$. Differentiating $\\ln(\\exp x)=x$ gives\n\n$$\\frac{d}{dx}\\exp x=\\exp x.$$\n\nThe addition law $\\exp(x+y)=\\exp x\\exp y$ follows from the logarithm product law.",
    workedExampleTitle: "Differentiate exp from the inverse identity",
    promptMarkdown: "Derive $\\frac{d}{dx}\\exp x=\\exp x$.",
    stepsMarkdown: [
      "Start with $\\ln(\\exp x)=x$.",
      "Differentiate both sides.",
      "Solve for $d(\\exp x)/dx$."
    ],
    conclusionMarkdown: "$\\frac{d}{dx}\\exp x=\\exp x$."
  }),

  "C9.3-C#310": overlay({
    lessonTitle: "C9.3 Exponential Calculations",
    lessonBodyLatex: "\\int e^{kx}\\,dx=\\frac1k e^{kx}+C",
    lessonBodyMarkdown:
      "Once $\\exp x=e^x$, exponential differentiation and integration become direct. The derivative of $e^{kx}$ is $ke^{kx}$, and the antiderivative is $e^{kx}/k+C$ for $k\\ne0$. Always check whether a constant multiplier belongs inside or outside the exponent.",
    workedExampleTitle: "Integrate an exponential",
    promptMarkdown: "Find $\\int e^{2x}\\,dx$.",
    stepsMarkdown: [
      "The inside derivative of $2x$ is $2$.",
      "Divide by the inside derivative.",
      "Add the constant of integration."
    ],
    conclusionMarkdown: "$\\int e^{2x}\\,dx=\\frac12e^{2x}+C$."
  }),

  "C9.4-D#311": overlay({
    lessonTitle: "C9.4 Exponentials And Logarithms With Other Bases",
    lessonBodyLatex: "b^x=e^{x\\ln b}",
    lessonBodyMarkdown:
      "Base $e$ is the perfect 1:1 mechanical gear ratio of continuous growth. Every other base is just that same engine running through a fixed gearbox.\n\nThat is what this definition says. For any positive base $b$, a real power is built by routing $e$ through a gear factor of $\\ln b$:\n\n$$b^x=e^{x\\ln b}.$$\n\nA base larger than $e$ is geared up, a base smaller than $e$ is geared down, but the underlying motor is always the same continuous loop. This is also what finally lets irrational exponents make sense, since $e^{x\\ln b}$ is defined for every real $x$.\n\nReverse it and $\\log_bx$ is the inverse of $b^x$. In the Maple terminal you still never write `e^x`: you write the motor as `exp(x)`, and a different base as the bracketed `log[b](x)`, like `log[2](x)` for a binary scale.",
    visualDirective:
      "Drag the base selector $b$ up and down. Watch a single $\\exp$ curve stay fixed while a gear-ratio dial of $\\ln b$ stretches or compresses its horizontal scale to produce every other-base curve.",
    workedExampleTitle: "Rewrite an irrational power",
    promptMarkdown: "Rewrite $2^{\\sqrt3}$ using $e$ and $\\ln$.",
    stepsMarkdown: [
      "Use the definition $b^x=e^{x\\ln b}$.",
      "Set $b=2$ and $x=\\sqrt3$.",
      "Keep the result exact."
    ],
    conclusionMarkdown: "$2^{\\sqrt3}=e^{\\sqrt3\\ln2}$."
  }),

  "C9.4-H#312": overlay({
    lessonTitle: "C9.4 Change Of Base And Derivative Rules",
    lessonBodyLatex:
      "\\log_bx=\\frac{\\ln x}{\\ln b},\\qquad \\frac{d}{dx}b^x=(\\ln b)b^x",
    lessonBodyMarkdown:
      "The change-of-base formula is\n\n$$\\log_bx=\\frac{\\ln x}{\\ln b}.$$\n\nTogether with $b^x=e^{x\\ln b}$, this gives the derivative rules\n\n$$\\frac{d}{dx}b^x=(\\ln b)b^x,\\qquad \\frac{d}{dx}\\log_bx=\\frac1{x\\ln b}.$$\n\nThese formulas are valid for $b>0$ and $b\\ne1$ where required.",
    workedExampleTitle: "Differentiate another base",
    promptMarkdown: "Differentiate $2^x$.",
    stepsMarkdown: [
      "Rewrite $2^x=e^{x\\ln2}$.",
      "Differentiate using the chain rule.",
      "Substitute back to $2^x$."
    ],
    conclusionMarkdown: "$\\frac{d}{dx}2^x=(\\ln2)2^x$."
  }),

  "C9.4-C#313": overlay({
    lessonTitle: "C9.4 Other-Base Worked Examples",
    lessonBodyLatex: "\\frac{d}{dx}\\log_2x=\\frac1{x\\ln2}",
    lessonBodyMarkdown:
      "Other-base logarithms are best handled by converting to $\\ln$. For example,\n\n$$\\log_2x=\\frac{\\ln x}{\\ln2},$$\n\nso\n\n$$\\frac{d}{dx}\\log_2x=\\frac1{x\\ln2}.$$\n\nThis avoids memorising separate rules for each base.",
    workedExampleTitle: "Change base before differentiating",
    promptMarkdown: "Differentiate $\\log_3x$.",
    stepsMarkdown: [
      "Write $\\log_3x=\\ln x/\\ln3$.",
      "Treat $1/\\ln3$ as a constant.",
      "Differentiate $\\ln x$."
    ],
    conclusionMarkdown: "$\\frac{d}{dx}\\log_3x=\\frac1{x\\ln3}$."
  }),

  "C9.5-C#314": overlay({
    lessonTitle: "C9.5 Integration Leading To $\\ln|u|$",
    lessonBodyLatex: "\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C",
    lessonBodyMarkdown:
      "Whenever you accumulate a rate that is itself a fraction of the current level, the natural log shows up as the answer. That single pattern is the logarithmic integral rule:\n\n$$\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C,$$\n\nvalid as long as $f$ never hits zero on the interval. The trigger to recognise is simple. If the numerator is exactly the derivative of the denominator, the integral collapses straight to a log.\n\nThe absolute value bars are not optional. They exist because $\\ln$ only accepts positive inputs, while $d(\\ln|x|)/dx=1/x$ holds on either side of zero, so $\\ln|f(x)|$ keeps the rule alive even where $f$ runs negative.\n\nThe notes squeeze two classic results out of this: $\\int\\tan x\\,dx=-\\ln|\\cos x|+C$ and $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$. In the Maple terminal you confirm these with `int(tan(x), x)`, and the engine returns the same log form.",
    visualDirective:
      "Highlight the numerator and denominator of the integrand. Watch the system flash a match when the numerator equals the denominator's derivative, then collapse the whole fraction into a single $\\ln|f|$ accumulator track.",
    workedExampleTitle: "Integrate tangent",
    promptMarkdown: "Find $\\int\\tan x\\,dx$.",
    stepsMarkdown: [
      "Rewrite $\\tan x=\\sin x/\\cos x$.",
      "Insert a minus sign so the numerator is the derivative of $\\cos x$.",
      "Apply the $f'/f$ logarithm rule."
    ],
    conclusionMarkdown: "$\\int\\tan x\\,dx=-\\ln|\\cos x|+C$."
  }),

  "C9.6-C#315": overlay({
    lessonTitle: "C9.6 Logarithmic Differentiation",
    lessonBodyLatex: "\\ln y\\text{ turns products into sums and powers into products}",
    lessonBodyMarkdown:
      "When a system is crushed under the weight of massive nested products and exponents, a standard derivative will fail or take forever. Logarithmic differentiation is a structural wrecking ball.\n\nThe move is to swing the `ln` hammer at the whole equation first. Taking $\\ln$ of both sides violently shatters the multiplication gears into simple addition strings, and drops every exponent down into a plain multiplier. Only then do you differentiate.\n\nThe routine is fixed. Assume $y>0$, take $\\ln y$, flatten it with the log laws, differentiate implicitly, and remember the left side becomes $\\frac1y\\frac{dy}{dx}$. Finally multiply through by $y$ to free $\\frac{dy}{dx}$.\n\nThe positivity assumption matters because $\\ln$ rejects negative inputs. In the Maple terminal you mirror it: form `ln(y(x))`, run `diff(..., x)`, and keep track of that $1/y$ factor the chain rule produces.",
    visualDirective:
      "Engage the 'ln' hammer tool on the massive nested equation. Watch the complex multiplication brackets instantly shatter and unfold into a clean, flat line of simple addition components.",
    workedExampleTitle: "Differentiate $10^x$ logarithmically",
    promptMarkdown: "Use logarithmic differentiation to find $d(10^x)/dx$.",
    stepsMarkdown: [
      "Set $y=10^x$ and take logs: $\\ln y=x\\ln10$.",
      "Differentiate implicitly to get $y'/y=\\ln10$.",
      "Multiply by $y=10^x$."
    ],
    conclusionMarkdown: "$\\frac{d}{dx}10^x=(\\ln10)10^x$."
  }),

  "C9.7-A#316": overlay({
    lessonTitle: "C9.7 Indeterminate Powers",
    lessonBodyLatex: "\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)",
    lessonBodyMarkdown:
      "Indeterminate powers are mechanical paradoxes. In a $0^0$, $1^\\infty$, or $\\infty^0$ form, the base is trying to crush the system to zero while the exponent is trying to blow it up to infinity. You cannot call that drag race mid-air.\n\nSo you use the natural log as a physical winch. Taking logs hauls the floating exponent down to ground level, where it becomes an ordinary multiplier:\n\n$$a(x)^{b(x)}=\\exp(b(x)\\ln a(x)).$$\n\nNow $b(x)\\ln a(x)$ is a standard product limit. Rearrange it into a $0/0$ or $\\infty/\\infty$ fraction and L'Hopital's rule applies. Critically, the winch only moved the exponent for inspection. The exponent's limit is not the answer. You must re-exponentiate at the end, wrapping the result back in $\\exp$.\n\nIn the Maple terminal the whole winch-and-rehoist sequence is `limit(exp(ln(f(x))), x = a)`.",
    visualDirective:
      "Activate the log-winch. Watch the floating infinite exponent get physically dragged down to the baseline level, transforming the paradox into a standard fractional drag race that L'Hopital's scanner can resolve.",
    workedExampleTitle: "Transform a power limit",
    promptMarkdown: "Set up $\\lim_{x\\to0^+}x^{2x}$ using logs.",
    stepsMarkdown: [
      "Write $x^{2x}=\\exp(2x\\ln x)$.",
      "Evaluate $\\lim_{x\\to0^+}2x\\ln x$.",
      "Exponentiate the exponent limit."
    ],
    conclusionMarkdown: "$\\lim_{x\\to0^+}x^{2x}=\\exp(\\lim_{x\\to0^+}2x\\ln x)$."
  }),

  "C9.7-C#317": overlay({
    lessonTitle: "C9.7 Indeterminate Power Examples",
    lessonBodyLatex: "\\lim_{x\\to0^+}x^{2x}=1",
    lessonBodyMarkdown:
      "The notes' model example evaluates $\\lim_{x\\to0^+}x^{2x}$. Taking logs gives $2x\\ln x=\\ln x/(1/(2x))$, an $\\infty/\\infty$ form after signs are considered. L'Hopital's rule reduces the exponent limit to $\\lim_{x\\to0^+}(-2x)=0$, so the original limit is $e^0=1$.",
    workedExampleTitle: "Evaluate $x^{2x}$",
    promptMarkdown: "Evaluate $\\lim_{x\\to0^+}x^{2x}$.",
    stepsMarkdown: [
      "Write the expression as $\\exp(2x\\ln x)$.",
      "Convert $2x\\ln x$ to $\\ln x/(1/(2x))$.",
      "Use L'Hopital to get exponent limit $0$."
    ],
    conclusionMarkdown: "The limit is $e^0=1$."
  }),

  "C9.P-Q#318": overlay({
    lessonTitle: "C9 Problems Log-Exp Review",
    lessonBodyLatex:
      "\\text{laws}\\to\\ln\\text{ and }e^x\\to\\text{other bases}\\to\\text{log differentiation}\\to\\text{power limits}",
    lessonBodyMarkdown:
      "This is the master transcendental diagnostics terminal. The Chapter 9 problem set wires every system together: log laws, the rigorous $\\ln$ and $\\exp$ definitions, derivatives and integrals of logs and exponentials, other bases, logarithmic differentiation, and indeterminate power limits.\n\nThe terminal engine is unforgiving with transcendental syntax, so three habits keep the algebraic state clean. Always deploy the `exp()` command and never the broken `e^x`. Swing the `ln` wrecking ball to dismantle any product, quotient, or nested power before differentiating. And winch indeterminate powers down with `limit(exp(ln(...)))`, remembering to re-exponentiate.\n\nThe exam reflex underneath all of it is one rewrite: whenever a base or exponent gets complicated, convert everything back to `ln` and `exp` first. Once a problem is in those two functions, it becomes a standard differentiate, integrate, or limit task.",
    visualDirective:
      "Use the interactive console macro chart below to verify your `exp(x)` versus `e^x` syntax, and practice the `limit(exp(ln(...)))` sequence before pushing the final system check.",
    workedExampleTitle: "Choose a C9 method",
    promptMarkdown: "Give a decision order for a mixed logarithm/exponential problem.",
    stepsMarkdown: [
      "Use log laws first if the expression is a product, quotient, or power.",
      "Convert other bases using $b^x=e^{x\\ln b}$ and $\\log_bx=\\ln x/\\ln b$.",
      "For power limits, take logs before applying L'Hopital."
    ],
    conclusionMarkdown:
      "Most C9 questions become standard once rewritten in terms of $\\ln$ and $e^x$."
  })
};

export function c9QuestionScenario(entry, id, questionIndex, helpers) {
  const sectionScenarios =
    C9_QUESTION_SCENARIOS[entry.sectionCode] ?? C9_QUESTION_SCENARIOS["C9.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id, helpers);
}

const C9_QUESTION_SCENARIOS = {
  "C9.1": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\log_b(xy)=\\log_bx+\\log_by"],
        promptLatex: "x>0,\\ y>0",
        promptMarkdown: "Type the product law for logarithms.",
        solutionLatex: "\\log_b(xy)=\\log_bx+\\log_by",
        solutionMarkdown: "Products become sums under a logarithm."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\log_b b",
        promptMarkdown: "Enter the value of $\\log_bb$.",
        solutionLatex: "1",
        solutionMarkdown: "The exponent needed to obtain $b$ from base $b$ is $1$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The early definition of $\\log_ba$ only applies when $a=b^c$ for rational $c$.",
        distractors: [
          "The early definition covers every positive real $a$ immediately.",
          "The early definition only works when $b=1$."
        ],
        promptLatex: "\\log_ba",
        promptMarkdown: "Choose the caveat in Definition 9.1.2.",
        solutionLatex: "a=b^c,\\ c\\in\\mathbb Q",
        solutionMarkdown:
          "This limitation is fixed later using $\\ln$ and exponentials."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\log_b(x^3y)",
        promptMarkdown: "Fill the log-law simplification.",
        steps: [
          {
            acceptedLatex: ["\\log_b(x^3)+\\log_by"],
            hintMarkdown: "Split the product first.",
            promptMarkdown: "After product law."
          },
          {
            acceptedLatex: ["3\\log_bx+\\log_by"],
            hintMarkdown: "Move the power down.",
            promptMarkdown: "Simplified expression."
          }
        ],
        solutionLatex: "3\\log_bx+\\log_by",
        solutionMarkdown: "Use product and power laws in that order."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["b^{p/q}=\\sqrt[q]{b^p}"],
        promptLatex: "p,q\\in\\mathbb Z,\\ q>0",
        promptMarkdown: "Type the rational-power definition.",
        solutionLatex: "b^{p/q}=\\sqrt[q]{b^p}",
        solutionMarkdown: "The root is the unique positive $q$th root."
      })
  ],
  "C9.2": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\ln x=\\int_1^x\\frac1t\\,dt"],
        promptLatex: "x>0",
        promptMarkdown: "Type the integral definition of $\\ln x$.",
        solutionLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
        solutionMarkdown: "This is the rigorous C9 definition."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\ln e",
        promptMarkdown: "Enter $\\ln e$.",
        solutionLatex: "1",
        solutionMarkdown: "The number $e$ is defined by $\\ln e=1$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$\\ln:(0,\\infty)\\to\\mathbb R$.",
        distractors: [
          "$\\ln:\\mathbb R\\to(0,\\infty)$.",
          "$\\ln:(-\\infty,\\infty)\\to(-1,1)$."
        ],
        promptLatex: "\\ln x",
        promptMarkdown: "Choose the correct domain and range of $\\ln$.",
        solutionLatex: "(0,\\infty)\\to\\mathbb R",
        solutionMarkdown:
          "The logarithm input must be positive, and the range is all real numbers."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
        promptMarkdown: "Fill the FTC derivation of $d(\\ln x)/dx$.",
        steps: [
          {
            acceptedLatex: ["f(t)=\\frac1t"],
            hintMarkdown: "Identify the integrand.",
            promptMarkdown: "Integrand."
          },
          {
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is the outer variable.",
            promptMarkdown: "Upper limit."
          },
          {
            acceptedLatex: ["\\frac1x", "1/x"],
            hintMarkdown: "Substitute the upper limit into $1/t$.",
            promptMarkdown: "Derivative."
          }
        ],
        solutionLatex: "\\frac{d}{dx}\\ln x=\\frac1x",
        solutionMarkdown: "FTC I gives the derivative directly."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\ln(xy)=\\ln x+\\ln y"],
        promptLatex: "x,y>0",
        promptMarkdown: "Type the product law for $\\ln$.",
        solutionLatex: "\\ln(xy)=\\ln x+\\ln y",
        solutionMarkdown: "This is Proposition 9.2.2(iv)."
      })
  ],
  "C9.3": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\exp(\\ln x)=x,\\ \\ln(\\exp x)=x"],
        promptLatex: "\\exp=\\ln^{-1}",
        promptMarkdown: "Type both inverse identities for $\\ln$ and $\\exp$.",
        solutionLatex: "\\exp(\\ln x)=x,\\ \\ln(\\exp x)=x",
        solutionMarkdown: "Use the correct domain for each identity."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\exp0",
        promptMarkdown: "Enter $\\exp0$.",
        solutionLatex: "1",
        solutionMarkdown: "$\\ln1=0$, so $\\exp0=1$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$\\frac{d}{dx}\\exp x=\\exp x$.",
        distractors: ["$\\frac{d}{dx}\\exp x=1/x$.", "$\\frac{d}{dx}\\exp x=\\ln x$."],
        promptLatex: "\\exp x",
        promptMarkdown: "Choose the derivative of $\\exp x$.",
        solutionLatex: "\\exp x",
        solutionMarkdown: "The exponential function is its own derivative."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\ln(\\exp x)=x",
        promptMarkdown:
          "Fill the inverse-function derivation of the exponential derivative.",
        steps: [
          {
            acceptedLatex: [
              "\\frac1{\\exp x}\\frac{d}{dx}\\exp x=1",
              "\\frac{(\\exp x)'}{\\exp x}=1"
            ],
            hintMarkdown: "Differentiate $\\ln(\\exp x)$ by the chain rule.",
            promptMarkdown: "Differentiated identity."
          },
          {
            acceptedLatex: ["\\frac{d}{dx}\\exp x=\\exp x"],
            hintMarkdown: "Multiply by $\\exp x$.",
            promptMarkdown: "Solved derivative."
          }
        ],
        solutionLatex: "\\frac{d}{dx}\\exp x=\\exp x",
        solutionMarkdown: "This proof uses the inverse relation with $\\ln$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["e^x=\\exp x"],
        promptLatex: "x\\in\\mathbb R",
        promptMarkdown: "Type the notation identifying $e^x$ with $\\exp x$.",
        solutionLatex: "e^x=\\exp x",
        solutionMarkdown: "The notes extend $e^x$ to all real $x$ using $\\exp x$."
      })
  ],
  "C9.4": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["b^x=e^{x\\ln b}"],
        promptLatex: "b>0",
        promptMarkdown: "Type the real-power definition for base $b$.",
        solutionLatex: "b^x=e^{x\\ln b}",
        solutionMarkdown: "This handles irrational exponents."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.693147,
        promptLatex: "\\left.\\frac{d}{dx}2^x\\right|_{x=0}",
        promptMarkdown: "Enter $\\left.\\frac{d}{dx}2^x\\right|_{x=0}$ as a decimal.",
        solutionLatex: "\\ln2",
        solutionMarkdown: "$d(2^x)/dx=(\\ln2)2^x$, so the value at $0$ is $\\ln2$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$\\log_bx=\\frac{\\ln x}{\\ln b}$.",
        distractors: ["$\\log_bx=\\ln x\\ln b$.", "$\\log_bx=\\frac{\\ln b}{\\ln x}$."],
        promptLatex: "\\log_bx",
        promptMarkdown: "Choose the change-of-base formula.",
        solutionLatex: "\\frac{\\ln x}{\\ln b}",
        solutionMarkdown: "The denominator is the logarithm of the base."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "b^x",
        promptMarkdown: "Fill the derivative derivation for $b^x$.",
        steps: [
          {
            acceptedLatex: ["b^x=e^{x\\ln b}"],
            hintMarkdown: "Rewrite using the C9.4 definition.",
            promptMarkdown: "Exponential rewrite."
          },
          {
            acceptedLatex: ["(\\ln b)e^{x\\ln b}"],
            hintMarkdown: "Differentiate by the chain rule.",
            promptMarkdown: "Derivative after differentiating $e^{x\\ln b}$."
          },
          {
            acceptedLatex: ["(\\ln b)b^x"],
            hintMarkdown: "Substitute back to $b^x$.",
            promptMarkdown: "Final derivative."
          }
        ],
        solutionLatex: "\\frac{d}{dx}b^x=(\\ln b)b^x",
        solutionMarkdown: "The base must satisfy $b>0$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\log_bx=\\frac{\\ln x}{\\ln b}"],
        promptLatex: "b>0,\\ b\\ne1",
        promptMarkdown: "Type the change-of-base formula.",
        solutionLatex: "\\log_bx=\\frac{\\ln x}{\\ln b}",
        solutionMarkdown: "This replaces the restrictive early log definition."
      })
  ],
  "C9.5": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C"],
        promptLatex: "f(x)\\ne0",
        promptMarkdown: "Type the logarithmic integral rule.",
        solutionLatex: "\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C",
        solutionMarkdown:
          "The absolute value is required on intervals where $f$ may be negative."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\int_1^e\\frac1x\\,dx",
        promptMarkdown: "Enter the value of $\\int_1^e\\frac1x\\,dx$.",
        solutionLatex: "1",
        solutionMarkdown:
          "The antiderivative is $\\ln x$, so the value is $\\ln e-\\ln1=1$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "Use $\\ln|f(x)|$ because $d(\\ln|x|)/dx=1/x$ away from zero.",
        distractors: [
          "Use $\\ln f(x)$ even across zeros of $f$.",
          "Never use absolute values inside logarithms."
        ],
        promptLatex: "\\int\\frac{f'}{f}",
        promptMarkdown: "Choose the correct absolute-value warning.",
        solutionLatex: "\\ln|f(x)|+C",
        solutionMarkdown: "The formula is valid on intervals where $f$ is never zero."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int\\tan x\\,dx",
        promptMarkdown: "Fill the tangent integral calculation.",
        steps: [
          {
            acceptedLatex: ["\\int\\frac{\\sin x}{\\cos x}\\,dx"],
            hintMarkdown: "Rewrite tangent using sine and cosine.",
            promptMarkdown: "Ratio form."
          },
          {
            acceptedLatex: ["-\\int\\frac{-\\sin x}{\\cos x}\\,dx"],
            hintMarkdown: "Create the derivative of $\\cos x$ in the numerator.",
            promptMarkdown: "Prepared $f'/f$ form."
          },
          {
            acceptedLatex: ["-\\ln|\\cos x|+C"],
            hintMarkdown: "Apply the logarithmic integral rule.",
            promptMarkdown: "Final antiderivative."
          }
        ],
        solutionLatex: "-\\ln|\\cos x|+C",
        solutionMarkdown: "Equivalently, this is $\\ln|\\sec x|+C$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\ln|\\sec x+\\tan x|+C"],
        promptLatex: "\\int\\sec x\\,dx",
        promptMarkdown: "Type the notes' antiderivative of $\\sec x$.",
        solutionLatex: "\\ln|\\sec x+\\tan x|+C",
        solutionMarkdown: "Multiply by $(\\sec x+\\tan x)/(\\sec x+\\tan x)$."
      })
  ],
  "C9.6": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\ln y=x\\ln10"],
        promptLatex: "y=10^x",
        promptMarkdown: "Type the first logarithmic-differentiation line for $y=10^x$.",
        solutionLatex: "\\ln y=x\\ln10",
        solutionMarkdown: "Taking logs turns the power into a product."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 2.302585,
        promptLatex: "\\frac{d}{dx}10^x\\bigg|_{x=0}",
        promptMarkdown: "Enter $\\left.\\frac{d}{dx}10^x\\right|_{x=0}$ as a decimal.",
        solutionLatex: "\\ln10",
        solutionMarkdown: "The derivative is $(\\ln10)10^x$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Logarithmic differentiation assumes $y>0$ on the interval being considered.",
        distractors: [
          "Logarithmic differentiation is valid for negative $y$ without modification.",
          "Taking logs removes all domain restrictions."
        ],
        promptLatex: "\\ln y",
        promptMarkdown: "Choose the correct domain warning.",
        solutionLatex: "y>0",
        solutionMarkdown: "The natural logarithm only accepts positive inputs."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "y=10^x",
        promptMarkdown: "Fill the logarithmic differentiation of $10^x$.",
        steps: [
          {
            acceptedLatex: ["\\ln y=x\\ln10"],
            hintMarkdown: "Take $\\ln$ of both sides.",
            promptMarkdown: "Logged equation."
          },
          {
            acceptedLatex: ["\\frac{1}{y}\\frac{dy}{dx}=\\ln10"],
            hintMarkdown: "Differentiate implicitly.",
            promptMarkdown: "Differentiated equation."
          },
          {
            acceptedLatex: ["\\frac{dy}{dx}=(\\ln10)10^x"],
            hintMarkdown: "Multiply by $y$ and substitute $y=10^x$.",
            promptMarkdown: "Derivative."
          }
        ],
        solutionLatex: "\\frac{dy}{dx}=(\\ln10)10^x",
        solutionMarkdown: "This agrees with differentiating $e^{x\\ln10}$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["(\\ln10)10^x"],
        promptLatex: "\\frac{d}{dx}10^x",
        promptMarkdown: "Type the derivative of $10^x$.",
        solutionLatex: "(\\ln10)10^x",
        solutionMarkdown: "The multiplier is the logarithm of the base."
      })
  ],
  "C9.7": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)"],
        promptLatex: "a(x)>0",
        promptMarkdown: "Type the log-transform strategy for a power limit.",
        solutionLatex: "\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)",
        solutionMarkdown: "Evaluate the exponent limit, then exponentiate."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\lim_{x\\to0^+}x^{2x}",
        promptMarkdown: "Enter $\\lim_{x\\to0^+}x^{2x}$.",
        solutionLatex: "1",
        solutionMarkdown:
          "The exponent limit $\\lim 2x\\ln x$ is $0$, so the answer is $e^0$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$0^0$, $1^\\infty$, and $\\infty^0$ are indeterminate power forms.",
        distractors: [
          "$0^0$ always equals $1$ in limit problems.",
          "$1^\\infty$ always equals $1$ in limit problems."
        ],
        promptLatex: "0^0,\\ 1^\\infty,\\ \\infty^0",
        promptMarkdown: "Choose the correct power-limit warning.",
        solutionLatex: "\\text{indeterminate}",
        solutionMarkdown:
          "Different examples of the same form can have different limits."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\lim_{x\\to0^+}x^{2x}",
        promptMarkdown: "Fill the log-transform evaluation.",
        steps: [
          {
            acceptedLatex: ["\\exp(\\lim_{x\\to0^+}2x\\ln x)"],
            hintMarkdown: "Rewrite $x^{2x}$ using $\\exp(\\ln(\\cdot))$.",
            promptMarkdown: "Transformed limit."
          },
          {
            acceptedLatex: ["\\lim_{x\\to0^+}\\frac{\\ln x}{1/(2x)}"],
            hintMarkdown: "Write $2x\\ln x$ as a quotient for L'Hopital.",
            promptMarkdown: "Quotient form."
          },
          {
            acceptedLatex: ["1"],
            hintMarkdown: "The exponent limit is $0$, so exponentiate.",
            promptMarkdown: "Final limit."
          }
        ],
        solutionLatex: "\\lim_{x\\to0^+}x^{2x}=1",
        solutionMarkdown:
          "The original $0^0$ form is indeterminate, but this example tends to $1$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac1e", "1/e"],
        promptLatex: "\\lim_{x\\to0^+}(e^{-1/x})^x",
        promptMarkdown: "Type the value of $\\lim_{x\\to0^+}(e^{-1/x})^x$.",
        solutionLatex: "\\frac1e",
        solutionMarkdown: "$(e^{-1/x})^x=e^{-1}$ for $x>0$."
      })
  ],
  "C9.P": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\text{rewrite in }\\ln\\text{ and }e^x\\to\\text{differentiate/integrate/limit}"
        ],
        promptLatex: "C9\\text{ checklist}",
        promptMarkdown: "Type the C9 mixed-problem strategy.",
        solutionLatex:
          "\\text{rewrite in }\\ln\\text{ and }e^x\\to\\text{differentiate/integrate/limit}",
        solutionMarkdown:
          "The standard rewrite controls other bases, log differentiation, and power limits."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\lim_{x\\to\\infty}x^{1/x}",
        promptMarkdown: "As a C9 review, enter $\\lim_{x\\to\\infty}x^{1/x}$.",
        solutionLatex: "1",
        solutionMarkdown: "The log is $\\ln x/x\\to0$, so the limit is $e^0=1$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Convert other bases to $\\ln$ and $e^x$ before differentiating or taking limits.",
        distractors: [
          "Avoid natural logarithms when bases are not $e$.",
          "Treat $a^x$ as if its derivative were always $a^x$."
        ],
        promptLatex: "\\log_bx,\\ b^x",
        promptMarkdown: "Choose the safest C9 exam habit.",
        solutionLatex: "\\ln\\text{ and }e^x",
        solutionMarkdown:
          "The natural log and exponential definitions power the whole chapter."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "y=2^x",
        promptMarkdown: "Fill the C9 rewrite-and-differentiate review.",
        steps: [
          {
            acceptedLatex: ["2^x=e^{x\\ln2}"],
            hintMarkdown: "Use $b^x=e^{x\\ln b}$.",
            promptMarkdown: "Rewrite."
          },
          {
            acceptedLatex: ["(\\ln2)e^{x\\ln2}"],
            hintMarkdown: "Differentiate by the chain rule.",
            promptMarkdown: "Derivative before substituting back."
          },
          {
            acceptedLatex: ["(\\ln2)2^x"],
            hintMarkdown: "Return to the original base.",
            promptMarkdown: "Final derivative."
          }
        ],
        solutionLatex: "\\frac{d}{dx}2^x=(\\ln2)2^x",
        solutionMarkdown: "This is the core other-base derivative rule."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int\\frac1x\\,dx=\\ln|x|+C"],
        promptLatex: "\\int\\frac1x\\,dx",
        promptMarkdown: "Type the C9 logarithmic antiderivative.",
        solutionLatex: "\\int\\frac1x\\,dx=\\ln|x|+C",
        solutionMarkdown: "The formula holds on intervals not containing zero."
      })
  ]
};
