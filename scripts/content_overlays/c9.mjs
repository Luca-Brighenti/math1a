function overlay({
  conclusionMarkdown,
  lessonBodyLatex,
  lessonBodyMarkdown,
  lessonTitle,
  promptMarkdown,
  stepsMarkdown,
  workedExampleTitle
}) {
  return {
    lessonBodyLatex,
    lessonBodyMarkdown,
    lessonTitle,
    reviewStatus: "C9 manual authored exam-quality pass",
    workedExample: {
      conclusionMarkdown,
      promptMarkdown,
      stepsMarkdown,
      title: workedExampleTitle
    }
  };
}

export const C9_AUTHORED_OVERLAYS = {
  "C9.1-T#311": overlay({
    lessonTitle: "C9.1 Powers And Logarithm Laws",
    lessonBodyLatex: "\\log_b(xy)=\\log_bx+\\log_by,\\qquad \\log_b(x^r)=r\\log_bx",
    lessonBodyMarkdown:
      "Chapter 9 begins by reviewing the algebra of powers and logarithms. For $b>0$ and rational $p/q$ with $q>0$, the notes define\n\n$$b^{p/q}=\\sqrt[q]{b^p}.$$\n\nThe familiar laws are then used as prerequisites: $\\log_b1=0$, $\\log_bb=1$, $\\log_b(xy)=\\log_bx+\\log_by$, $\\log_b(x/y)=\\log_bx-\\log_by$, and $\\log_b(x^r)=r\\log_bx$. The important caveat is that the early definition only handles values known to be powers of $b$ with rational exponent; later sections replace it with a complete definition.",
    workedExampleTitle: "Use a logarithm law",
    promptMarkdown: "Simplify $\\log_b(x^3y)$ using log laws.",
    stepsMarkdown: [
      "Split the product using $\\log_b(xy)=\\log_bx+\\log_by$.",
      "Move the rational power down using $\\log_b(x^r)=r\\log_bx$.",
      "Keep the domain assumption $x>0$, $y>0$."
    ],
    conclusionMarkdown: "$\\log_b(x^3y)=3\\log_bx+\\log_by$."
  }),

  "C9.2-D#312": overlay({
    lessonTitle: "C9.2 Natural Logarithm Definition",
    lessonBodyLatex: "\\ln x=\\int_1^x\\frac1t\\,dt",
    lessonBodyMarkdown:
      "The natural logarithm is defined rigorously by an integral:\n\n$$\\ln x=\\int_1^x\\frac1t\\,dt,\\qquad x>0.$$\n\nFor $x>1$ this is area under $y=1/t$ from $1$ to $x$; for $0<x<1$ the reversed orientation makes the value negative. The domain is $(0,\\infty)$ and the range is all real numbers.",
    workedExampleTitle: "Read $\\ln x$ as signed area",
    promptMarkdown: "Explain why $\\ln 1=0$ from the definition.",
    stepsMarkdown: [
      "Set $x=1$ in $\\ln x=\\int_1^x1/t\\,dt$.",
      "The lower and upper limits are both $1$.",
      "An integral over a zero-width interval is $0$."
    ],
    conclusionMarkdown: "$\\ln1=0$."
  }),

  "C9.2-H#313": overlay({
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

  "C9.2-C#314": overlay({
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

  "C9.3-D#315": overlay({
    lessonTitle: "C9.3 Exponential Function Definition",
    lessonBodyLatex: "\\exp=\\ln^{-1}",
    lessonBodyMarkdown:
      "The exponential function is defined as the inverse of $\\ln:(0,\\infty)\\to\\mathbb R$:\n\n$$\\exp:\\mathbb R\\to(0,\\infty).$$\n\nThus $\\exp(\\ln x)=x$ for $x>0$ and $\\ln(\\exp x)=x$ for all real $x$. Reflecting $y=\\ln x$ in the line $y=x$ gives the graph of $y=\\exp x$.",
    workedExampleTitle: "Use inverse identities",
    promptMarkdown: "Simplify $\\ln(\\exp(3))$.",
    stepsMarkdown: [
      "Recognise that $\\ln$ and $\\exp$ are inverse functions.",
      "The input $3$ is a real number, so $\\ln(\\exp3)=3$.",
      "No logarithm law is needed."
    ],
    conclusionMarkdown: "$\\ln(\\exp3)=3$."
  }),

  "C9.3-H#316": overlay({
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

  "C9.3-C#317": overlay({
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

  "C9.4-D#318": overlay({
    lessonTitle: "C9.4 Exponentials And Logarithms With Other Bases",
    lessonBodyLatex: "b^x=e^{x\\ln b}",
    lessonBodyMarkdown:
      "For any positive base $b$, the notes define real powers by\n\n$$b^x=e^{x\\ln b}.$$\n\nThis extends the rational-power definition to irrational exponents. If $b>0$ and $b\\ne1$, the logarithm $\\log_bx$ is then defined as the inverse of $b^x$ on $(0,\\infty)$.",
    workedExampleTitle: "Rewrite an irrational power",
    promptMarkdown: "Rewrite $2^{\\sqrt3}$ using $e$ and $\\ln$.",
    stepsMarkdown: [
      "Use the definition $b^x=e^{x\\ln b}$.",
      "Set $b=2$ and $x=\\sqrt3$.",
      "Keep the result exact."
    ],
    conclusionMarkdown: "$2^{\\sqrt3}=e^{\\sqrt3\\ln2}$."
  }),

  "C9.4-H#319": overlay({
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

  "C9.4-C#320": overlay({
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

  "C9.5-C#321": overlay({
    lessonTitle: "C9.5 Integration Leading To $\\ln|u|$",
    lessonBodyLatex: "\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C",
    lessonBodyMarkdown:
      "The logarithmic integral rule is\n\n$$\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C,$$\n\nprovided $f$ is not zero on the interval. The absolute value matters because $d(\\ln|x|)/dx=1/x$ on any interval not containing zero. The notes use this to compute $\\int\\tan x\\,dx=-\\ln|\\cos x|+C$ and $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$.",
    workedExampleTitle: "Integrate tangent",
    promptMarkdown: "Find $\\int\\tan x\\,dx$.",
    stepsMarkdown: [
      "Rewrite $\\tan x=\\sin x/\\cos x$.",
      "Insert a minus sign so the numerator is the derivative of $\\cos x$.",
      "Apply the $f'/f$ logarithm rule."
    ],
    conclusionMarkdown: "$\\int\\tan x\\,dx=-\\ln|\\cos x|+C$."
  }),

  "C9.6-C#322": overlay({
    lessonTitle: "C9.6 Logarithmic Differentiation",
    lessonBodyLatex: "\\ln y\\text{ turns products into sums and powers into products}",
    lessonBodyMarkdown:
      "Logarithmic differentiation is used when $y$ is a product, quotient, power, or variable-base expression. The method is: assume $y>0$, take $\\ln$ of both sides, simplify using log laws, differentiate implicitly, then multiply by $y$. The positivity condition matters because logarithms are only defined for positive inputs.",
    workedExampleTitle: "Differentiate $10^x$ logarithmically",
    promptMarkdown: "Use logarithmic differentiation to find $d(10^x)/dx$.",
    stepsMarkdown: [
      "Set $y=10^x$ and take logs: $\\ln y=x\\ln10$.",
      "Differentiate implicitly to get $y'/y=\\ln10$.",
      "Multiply by $y=10^x$."
    ],
    conclusionMarkdown: "$\\frac{d}{dx}10^x=(\\ln10)10^x$."
  }),

  "C9.7-A#323": overlay({
    lessonTitle: "C9.7 Indeterminate Powers",
    lessonBodyLatex: "\\lim a(x)^{b(x)}=\\exp\\left(\\lim b(x)\\ln a(x)\\right)",
    lessonBodyMarkdown:
      "Power limits of type $0^0$, $1^\\infty$, and $\\infty^0$ are indeterminate. The standard move is to take logs:\n\n$$a(x)^{b(x)}=\\exp(b(x)\\ln a(x)).$$\n\nThen evaluate the exponent limit, often using algebra or L'Hopital's rule, and finally exponentiate the result.",
    workedExampleTitle: "Transform a power limit",
    promptMarkdown: "Set up $\\lim_{x\\to0^+}x^{2x}$ using logs.",
    stepsMarkdown: [
      "Write $x^{2x}=\\exp(2x\\ln x)$.",
      "Evaluate $\\lim_{x\\to0^+}2x\\ln x$.",
      "Exponentiate the exponent limit."
    ],
    conclusionMarkdown: "$\\lim_{x\\to0^+}x^{2x}=\\exp(\\lim_{x\\to0^+}2x\\ln x)$."
  }),

  "C9.7-C#324": overlay({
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

  "C9.P-Q#325": overlay({
    lessonTitle: "C9 Problems Log-Exp Review",
    lessonBodyLatex:
      "\\text{laws}\\to\\ln\\text{ and }e^x\\to\\text{other bases}\\to\\text{log differentiation}\\to\\text{power limits}",
    lessonBodyMarkdown:
      "The Chapter 9 problem set mixes log laws, rigorous $\\ln$ and $\\exp$ definitions, derivatives and integrals involving logs/exponentials, other bases, logarithmic differentiation, and indeterminate power limits. The main exam habit is to convert everything back to $\\ln$ and $e^x$ when the base or exponent structure becomes complicated.",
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
            hintMarkdown: "Rewrite $x^{2x}$ using $\\exp(\\ln(\cdot))$.",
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
