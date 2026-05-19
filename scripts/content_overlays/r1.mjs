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
    reviewStatus: "R1 manual authored exam-quality pass",
    workedExample: {
      conclusionMarkdown,
      promptMarkdown,
      stepsMarkdown,
      title: workedExampleTitle
    }
  };
}

export const R1_AUTHORED_OVERLAYS = {
  "R1-Q#344": overlay({
    lessonTitle: "R1 Inequalities And Absolute Values",
    lessonBodyLatex:
      "x(x-1)>0\\Rightarrow x<0\\text{ or }x>1,\\qquad |x+1|<3\\Rightarrow -4<x<2",
    lessonBodyMarkdown:
      "The revision sheet starts with graphing regions and solving polynomial, rational, and absolute-value inequalities. Use sign charts for factored polynomial/rational expressions, remember to exclude zeros of denominators, and split absolute-value inequalities into distance statements or cases. For sketching regions, draw every boundary first and then test one point.",
    workedExampleTitle: "Solve a polynomial inequality",
    promptMarkdown: "Solve $x(x-1)>0$.",
    stepsMarkdown: [
      "Find critical points $x=0$ and $x=1$.",
      "Test the signs on $(-\\infty,0)$, $(0,1)$, and $(1,\\infty)$.",
      "Keep intervals where the product is positive."
    ],
    conclusionMarkdown: "The solution is $x<0$ or $x>1$."
  }),

  "R2-Q#345": overlay({
    lessonTitle: "R2 Trigonometry Revision",
    lessonBodyLatex:
      "\\cos\\frac{\\pi}{12}=\\frac{\\sqrt6+\\sqrt2}{4},\\qquad R\\sin(x+\\alpha)",
    lessonBodyMarkdown:
      "The trigonometry revision covers exact values, compound-angle formulae, double-angle formulae, amplitude and period, and rewriting $a\\sin x+b\\cos x$ as a single sine function. Keep exact triangles visible: if $\\sin A=3/5$ and $A$ is acute, then $\\cos A=4/5$.",
    workedExampleTitle: "Use compound angles",
    promptMarkdown:
      "If $\\sin A=3/5$ and $\\tan B=12/5$ with $A,B$ acute, find $\\sin(A+B)$.",
    stepsMarkdown: [
      "Find $\\cos A=4/5$.",
      "From $\\tan B=12/5$, use a $5$-$12$-$13$ triangle.",
      "Use $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$."
    ],
    conclusionMarkdown: "$\\sin(A+B)=63/65$."
  }),

  "R3-Q#346": overlay({
    lessonTitle: "R3 Functions Revision",
    lessonBodyLatex: "g(f(x))=(x+5)^2-3=x^2+10x+22",
    lessonBodyMarkdown:
      "The functions revision asks for domains, ranges, sketches, even/odd extensions, compositions, products, quotients, and explicit formulae. Work from restrictions first: square roots need non-negative radicands, denominators cannot vanish, and trig functions bring their own excluded points.",
    workedExampleTitle: "Compose two functions",
    promptMarkdown: "Given $f(x)=x+5$ and $g(x)=x^2-3$, find $g(f(x))$.",
    stepsMarkdown: [
      "Substitute $f(x)$ into $g$.",
      "Compute $(x+5)^2-3$.",
      "Expand and simplify."
    ],
    conclusionMarkdown: "$g(f(x))=x^2+10x+22$."
  }),

  "R4-Q#347": overlay({
    lessonTitle: "R4 Rational Function Limits",
    lessonBodyLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}=-1",
    lessonBodyMarkdown:
      "For rational limits, try direct substitution first. If it gives $0/0$, factor and cancel only common factors, while remembering the original function may still have a hole. For limits at infinity, compare leading powers and leading coefficients.",
    workedExampleTitle: "Factor a removable limit",
    promptMarkdown: "Evaluate $\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}$.",
    stepsMarkdown: [
      "Factor the denominator as $(x-2)(x-3)$.",
      "Cancel the common factor for the limit calculation.",
      "Substitute $x=2$ into $1/(x-3)$."
    ],
    conclusionMarkdown: "The limit is $-1$."
  }),

  "R5-Q#348": overlay({
    lessonTitle: "R5 Simple Differentiation Revision",
    lessonBodyLatex: "\\frac{d}{dx}(x\\ln x)=1+\ln x",
    lessonBodyMarkdown:
      "The differentiation revision mixes power, chain, product, quotient, trig, exponential, and logarithmic derivatives. Classify the expression before differentiating. Products such as $x\\cos2x$ need the product rule; composites such as $\\cos(x^3)$ need the chain rule.",
    workedExampleTitle: "Differentiate a product with a logarithm",
    promptMarkdown: "Differentiate $h(x)=x\\ln x$.",
    stepsMarkdown: [
      "Use the product rule with $u=x$ and $v=\\ln x$.",
      "Compute $u'=1$ and $v'=1/x$.",
      "Simplify $1\\cdot\\ln x+x\\cdot1/x$."
    ],
    conclusionMarkdown: "$h'(x)=1+\ln x$."
  }),

  "R6-Q#349": overlay({
    lessonTitle: "R6 Tangents And Normals",
    lessonBodyLatex: "m_T=f'(a),\\qquad m_N=-\\frac1{m_T}",
    lessonBodyMarkdown:
      "Tangent and normal questions require a point and a slope. Differentiate to find the tangent slope, then use point-slope form. The normal slope is the negative reciprocal of the tangent slope, unless the tangent is horizontal or vertical.",
    workedExampleTitle: "Find tangent and normal lines",
    promptMarkdown: "For $y=4x+1/x$ at $(1,5)$, find the tangent and normal equations.",
    stepsMarkdown: [
      "Differentiate: $y'=4-1/x^2$.",
      "At $x=1$, the tangent slope is $3$.",
      "Use slopes $3$ and $-1/3$ through $(1,5)$."
    ],
    conclusionMarkdown: "The tangent is $y=3x+2$ and the normal is $x+3y=16$."
  }),

  "R7-Q#350": overlay({
    lessonTitle: "R7 Stationary Points",
    lessonBodyLatex: "f'(x)=0\\quad\\text{and sign changes classify maxima/minima}",
    lessonBodyMarkdown:
      "Stationary-point revision focuses on locating $f'(x)=0$ and classifying by sign changes or second-derivative information. A derivative that changes from positive to negative gives a local maximum; negative to positive gives a local minimum; no sign change often indicates a stationary point of inflection.",
    workedExampleTitle: "Classify cubic stationary points",
    promptMarkdown: "Classify the stationary points of $y=2x^3-9x^2+12x-3$.",
    stepsMarkdown: [
      "Differentiate to get $y'=6(x-1)(x-2)$.",
      "Stationary points occur at $x=1$ and $x=2$.",
      "Check the sign of $y'$ across those points."
    ],
    conclusionMarkdown: "$(1,2)$ is a local maximum and $(2,1)$ is a local minimum."
  }),

  "R8-Q#351": overlay({
    lessonTitle: "R8 Integration Revision",
    lessonBodyLatex: "\\int\\ln x\\,dx=x\\ln x-x+C",
    lessonBodyMarkdown:
      "The integration revision covers basic antiderivatives, definite integrals, and recovering a function from its derivative plus one point. Always differentiate an indefinite-integral answer to check it. For a recovery problem, integrate first, then use the point to determine $C$.",
    workedExampleTitle: "Recover a function from its derivative",
    promptMarkdown: "If $f'(x)=3x^2-2x+1$ and $f(2)=3$, find $f(x)$.",
    stepsMarkdown: [
      "Integrate to get $f(x)=x^3-x^2+x+C$.",
      "Substitute $x=2$ and $f(2)=3$.",
      "Solve for $C$."
    ],
    conclusionMarkdown: "$f(x)=x^3-x^2+x-3$."
  }),

  "R9-Q#352": overlay({
    lessonTitle: "R9 Integration By Substitution",
    lessonBodyLatex: "u=x^3+1\\Rightarrow du=3x^2\\,dx",
    lessonBodyMarkdown:
      "The substitution revision asks you to choose a suggested $u$, rewrite the differential, and either substitute back for indefinite integrals or change limits for definite integrals. The common trap is leaving a spare factor of $x$ or mixing $x$-limits with a $u$-integral.",
    workedExampleTitle: "Use a suggested substitution",
    promptMarkdown: "Evaluate $\\int x^2(x^3+1)^5\\,dx$ using $u=x^3+1$.",
    stepsMarkdown: [
      "Compute $du=3x^2\\,dx$.",
      "Rewrite the integral as $\\frac13\\int u^5\\,du$.",
      "Integrate and substitute back."
    ],
    conclusionMarkdown: "$\\int x^2(x^3+1)^5\\,dx=\\frac1{18}(x^3+1)^6+C$."
  }),

  "R10-Q#353": overlay({
    lessonTitle: "R10 Area And Volume Revision",
    lessonBodyLatex: "A=\\int_a^b |f(x)|\\,dx,\\qquad V=\\pi\\int_a^b f(x)^2\\,dx",
    lessonBodyMarkdown:
      "Area questions ask for geometric area, so split at zeros or use $|f|$ when necessary. Volume about the $x$-axis uses the disc formula\n\n$$V=\\pi\\int_a^b f(x)^2\\,dx.$$\n\nCheck whether the curve crosses the axis before using a signed integral as an area.",
    workedExampleTitle: "Area under a positive curve",
    promptMarkdown: "Find the area under $f(x)=2x^2-1$ from $x=1$ to $2$.",
    stepsMarkdown: [
      "The function is positive on $[1,2]$.",
      "Integrate $2x^2-1$.",
      "Evaluate from $1$ to $2$."
    ],
    conclusionMarkdown: "The area is $11/3$."
  }),

  "R11-Q#354": overlay({
    lessonTitle: "R11 Logarithms Revision",
    lessonBodyLatex: "\\log_4 12-\\log_4 3=\\log_4 4=1",
    lessonBodyMarkdown:
      "The logarithms revision asks for simplification and solving. Use product, quotient, and power laws, then convert exponential equations to a single base where possible. For $\\ln x=3\\ln2+2\\ln3$, combine the right side as $\\ln(2^3 3^2)$.",
    workedExampleTitle: "Solve a logarithmic equation",
    promptMarkdown: "Solve $\\ln x=3\\ln2+2\\ln3$.",
    stepsMarkdown: [
      "Use $3\\ln2=\\ln2^3$ and $2\\ln3=\\ln3^2$.",
      "Combine logs to get $\\ln(2^3\\cdot3^2)$.",
      "Use one-to-one behaviour of $\\ln$."
    ],
    conclusionMarkdown: "$x=72$."
  }),

  "R12-Q#355": overlay({
    lessonTitle: "R12 Remainder Theorem",
    lessonBodyLatex: "p(x)\\text{ divided by }x-a\\text{ has remainder }p(a)",
    lessonBodyMarkdown:
      "The remainder theorem says that when $p(x)$ is divided by $x-a$, the remainder is $p(a)$. A linear factor $x-a$ is a factor exactly when $p(a)=0$. This lets you test remainders without polynomial division.",
    workedExampleTitle: "Find a remainder without division",
    promptMarkdown:
      "For $p(x)=x^3-5x^2+10x-6$, find the remainder on division by $x-2$.",
    stepsMarkdown: [
      "Use the remainder theorem with $a=2$.",
      "Compute $p(2)=8-20+20-6$.",
      "Simplify."
    ],
    conclusionMarkdown: "The remainder is $2$."
  }),

  "R13-Q#356": overlay({
    lessonTitle: "R13 Binomial Theorem",
    lessonBodyLatex: "(a+b)^n=\\sum_{k=0}^n\\binom nk a^{n-k}b^k",
    lessonBodyMarkdown:
      "The binomial theorem expands powers of two-term expressions. Track the coefficient, the power chosen from each term, and the target power of $x$. Pascal's triangle is a quick way to expand small powers such as $(x+y)^5$.",
    workedExampleTitle: "Expand with Pascal's triangle",
    promptMarkdown: "Expand $(x+y)^5$.",
    stepsMarkdown: [
      "Use row $1,5,10,10,5,1$.",
      "Decrease powers of $x$ from $5$ to $0$.",
      "Increase powers of $y$ from $0$ to $5$."
    ],
    conclusionMarkdown: "$(x+y)^5=x^5+5x^4y+10x^3y^2+10x^2y^3+5xy^4+y^5$."
  }),

  "R14-C#357": overlay({
    lessonTitle: "R14 Revision Answer Data",
    lessonBodyLatex: "32\\text{ revision questions with selected-answer validation}",
    lessonBodyMarkdown:
      "The answer section supplies validation targets for the revision gauntlet and warmup remediation. It covers all 32 revision questions across inequalities, trig, functions, rational limits, differentiation, tangents/normals, stationary points, integration, substitution, area/volume, logarithms, the remainder theorem, and the binomial theorem. Treat the answers as checks after doing the method, not as a replacement for the worked solution.",
    workedExampleTitle: "Use answers as validation",
    promptMarkdown: "Explain how the revision answers should be used in the app.",
    stepsMarkdown: [
      "Attempt the revision problem first.",
      "Submit the answer in the relevant format.",
      "Use the answer section to validate and trigger remediation when needed."
    ],
    conclusionMarkdown:
      "The answer data closes the local-first revision loop without requiring the PDF."
  })
};

export function r1QuestionScenario(entry, id, questionIndex, helpers) {
  const codeScenarios =
    R1_QUESTION_SCENARIOS[entry.code] ?? R1_QUESTION_SCENARIOS["R14-C"];
  return codeScenarios[questionIndex % codeScenarios.length](entry, id, helpers);
}

const R1_QUESTION_SCENARIOS = {
  "R1-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["(-\\infty,0)\\cup(1,\\infty)"],
        promptLatex: "x(x-1)>0",
        promptMarkdown: "Solve $x(x-1)>0$ in interval notation.",
        solutionLatex: "(-\\infty,0)\\cup(1,\\infty)",
        solutionMarkdown: "The product is positive outside the roots $0$ and $1$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 3,
        promptLatex: "0\\le y\\le2x,\\quad0\\le x\\le2",
        promptMarkdown:
          "Enter the number of vertices in the triangular region from revision question 1(a).",
        solutionLatex: "3",
        solutionMarkdown:
          "The region is the triangle with vertices $(0,0)$, $(2,0)$, and $(2,4)$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Mark zeros of numerator and denominator, exclude denominator zeros, then test signs.",
        distractors: [
          "Cancel all denominator factors before checking the domain.",
          "Solve rational inequalities by testing only the numerator."
        ],
        promptLatex: "\\frac{x-1}{x+1}<1",
        promptMarkdown: "Choose the safest rational-inequality method.",
        solutionLatex: "\\text{sign chart with exclusions}",
        solutionMarkdown: "Domain exclusions are part of the answer."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "|x+1|<3",
        promptMarkdown: "Fill the absolute-value solution.",
        steps: [
          {
            acceptedLatex: ["-3<x+1<3"],
            hintMarkdown: "Use $|u|<a\\Rightarrow -a<u<a$.",
            promptMarkdown: "Compound inequality."
          },
          {
            acceptedLatex: ["-4<x<2"],
            hintMarkdown: "Subtract $1$ throughout.",
            promptMarkdown: "Solution interval."
          }
        ],
        solutionLatex: "-4<x<2",
        solutionMarkdown: "This matches revision answer 3(a)."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["-1<x<1"],
        promptLatex: "\\frac1{1-x}>\\frac12",
        promptMarkdown: "Type the revision-sheet answer for $1/(1-x)>1/2$.",
        solutionLatex: "-1<x<1",
        solutionMarkdown: "The denominator sign controls the inequality direction."
      })
  ],
  "R2-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac{\\sqrt6+\\sqrt2}{4}"],
        promptLatex: "\\cos\\frac{\\pi}{12}",
        promptMarkdown: "Type the exact value of $\\cos(\\pi/12)$.",
        solutionLatex: "\\frac{\\sqrt6+\\sqrt2}{4}",
        solutionMarkdown: "Use $\\cos(45^\\circ-30^\\circ)$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 3,
        promptLatex: "y=3\\sin(2x-\\pi/4)",
        promptMarkdown: "Enter the amplitude.",
        solutionLatex: "3",
        solutionMarkdown: "Amplitude is the absolute value of the sine coefficient."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "For $a\\sin x+b\\cos x$, use $R=\\sqrt{a^2+b^2}$ and an acute angle from the coefficients.",
        distractors: [
          "Set $R=a+b$ for every single-sine rewrite.",
          "The phase angle is always $\\pi/4$."
        ],
        promptLatex: "a\\sin x+b\\cos x",
        promptMarkdown: "Choose the correct single-sine setup.",
        solutionLatex: "R=\\sqrt{a^2+b^2}",
        solutionMarkdown: "Then match signs and quadrant with the chosen form."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\sin A=3/5,\\quad \\tan B=12/5",
        promptMarkdown: "Fill $\\sin(A+B)$ for acute $A,B$.",
        steps: [
          {
            acceptedLatex: ["\\cos A=\\frac45"],
            hintMarkdown: "Use the $3$-$4$-$5$ triangle.",
            promptMarkdown: "$\\cos A$."
          },
          {
            acceptedLatex: ["\\sin B=\\frac{12}{13},\\ \\cos B=\\frac5{13}"],
            hintMarkdown: "Use the $5$-$12$-$13$ triangle.",
            promptMarkdown: "$B$ triangle values."
          },
          {
            acceptedLatex: ["\\frac{63}{65}"],
            hintMarkdown: "Use $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$.",
            promptMarkdown: "$\\sin(A+B)$."
          }
        ],
        solutionLatex: "\\sin(A+B)=\\frac{63}{65}",
        solutionMarkdown: "The numerator is $15+48=63$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["6\\pi"],
        promptLatex: "y=-2\\cos(x/3+\\pi/2)",
        promptMarkdown: "Type the period.",
        solutionLatex: "6\\pi",
        solutionMarkdown: "The period is $2\\pi/(1/3)=6\\pi$."
      })
  ],
  "R3-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["[-5,5]"],
        promptLatex: "f(x)=\\sqrt{25-x^2}",
        promptMarkdown: "Type the maximal domain of $f(x)=\\sqrt{25-x^2}$.",
        solutionLatex: "[-5,5]",
        solutionMarkdown: "Require $25-x^2\\ge0$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 22,
        promptLatex: "f(x)=x+5,\\quad g(x)=x^2-3",
        promptMarkdown: "Enter $g(f(0))$.",
        solutionLatex: "22",
        solutionMarkdown: "$f(0)=5$ and $g(5)=22$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Find domain restrictions before simplifying or composing functions.",
        distractors: [
          "Ignore square-root and denominator restrictions until after graphing.",
          "A composition always has the same domain as the outer function."
        ],
        promptLatex: "f(g(x))",
        promptMarkdown: "Choose the safest domain habit.",
        solutionLatex: "\\text{domain first}",
        solutionMarkdown: "Composition domains must also satisfy the inner function."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "g(f(x)),\\quad f(x)=x+5,\\ g(x)=x^2-3",
        promptMarkdown: "Fill the composition calculation.",
        steps: [
          {
            acceptedLatex: ["(x+5)^2-3"],
            hintMarkdown: "Substitute $x+5$ into $g$.",
            promptMarkdown: "Unexpanded composition."
          },
          {
            acceptedLatex: ["x^2+10x+22"],
            hintMarkdown: "Expand and collect terms.",
            promptMarkdown: "Expanded form."
          }
        ],
        solutionLatex: "g(f(x))=x^2+10x+22",
        solutionMarkdown: "This matches revision answer 12(b)."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["y\\ge0"],
        promptLatex: "f(x)=\\sqrt{x^2-5}",
        promptMarkdown: "Type the range condition for $f(x)=\\sqrt{x^2-5}$.",
        solutionLatex: "y\\ge0",
        solutionMarkdown: "A principal square root is always non-negative."
      })
  ],
  "R4-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["-1"],
        promptLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}",
        promptMarkdown: "Type the limit value.",
        solutionLatex: "-1",
        solutionMarkdown: "Cancel $(x-2)$ and substitute into $1/(x-3)$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: -0.2,
        promptLatex: "\\lim_{x\\to2}\\frac{x^2-5x+6}{2x^2-3x-2}",
        promptMarkdown: "Enter the value of revision limit 14(b) as a decimal.",
        solutionLatex: "-\\frac15",
        solutionMarkdown: "Factor and cancel the common $(x-2)$ term."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "For equal highest powers at infinity, use the ratio of leading coefficients.",
        distractors: [
          "For equal highest powers, every rational limit is $0$.",
          "Always substitute infinity into every term separately."
        ],
        promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}",
        promptMarkdown: "Choose the correct infinite-limit method.",
        solutionLatex: "\\frac23",
        solutionMarkdown: "Leading coefficients give $2/3$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}",
        promptMarkdown: "Fill the removable-limit calculation.",
        steps: [
          {
            acceptedLatex: ["(x-2)(x-3)"],
            hintMarkdown: "Factor the denominator.",
            promptMarkdown: "Denominator factorisation."
          },
          {
            acceptedLatex: ["\\frac1{x-3}"],
            hintMarkdown: "Cancel the common nonzero factor for the limit.",
            promptMarkdown: "Simplified expression."
          },
          {
            acceptedLatex: ["-1"],
            hintMarkdown: "Substitute $x=2$.",
            promptMarkdown: "Limit value."
          }
        ],
        solutionLatex: "-1",
        solutionMarkdown: "The original function has a hole, but the limit exists."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac23"],
        promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}",
        promptMarkdown: "Type the infinite rational limit.",
        solutionLatex: "\\frac23",
        solutionMarkdown: "The top and bottom have the same degree."
      })
  ],
  "R5-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["1+\\ln x"],
        promptLatex: "\\frac{d}{dx}(x\\ln x)",
        promptMarkdown: "Type the derivative of $x\\ln x$.",
        solutionLatex: "1+\\ln x",
        solutionMarkdown: "Use the product rule."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 150,
        promptLatex: "f(x)=(2x+5)^3",
        promptMarkdown: "Enter $f'(0)$.",
        solutionLatex: "150",
        solutionMarkdown: "$f'(x)=6(2x+5)^2$, so $f'(0)=150$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$x\\cos2x$ needs the product rule and the chain rule.",
        distractors: [
          "$x\\cos2x$ needs only the power rule.",
          "$x\\cos2x$ has derivative $\\cos2x$."
        ],
        promptLatex: "x\\cos2x",
        promptMarkdown: "Choose the correct differentiation rule combination.",
        solutionLatex: "\\text{product and chain rules}",
        solutionMarkdown: "Differentiate both $x$ and $\\cos2x$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\frac{d}{dx}(x\\cos2x)",
        promptMarkdown: "Fill the product-rule derivative.",
        steps: [
          {
            acceptedLatex: ["\\cos2x"],
            hintMarkdown: "Differentiate $x$ and leave $\\cos2x$.",
            promptMarkdown: "First product-rule term."
          },
          {
            acceptedLatex: ["-2x\\sin2x"],
            hintMarkdown: "Leave $x$ and differentiate $\\cos2x$.",
            promptMarkdown: "Second product-rule term."
          },
          {
            acceptedLatex: ["\\cos2x-2x\\sin2x"],
            hintMarkdown: "Add the two terms.",
            promptMarkdown: "Final derivative."
          }
        ],
        solutionLatex: "\\cos2x-2x\\sin2x",
        solutionMarkdown: "This matches revision answer 15(j)."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["-xe^{-x^2/2}"],
        promptLatex: "\\frac{d}{dx}e^{-x^2/2}",
        promptMarkdown: "Type the derivative.",
        solutionLatex: "-xe^{-x^2/2}",
        solutionMarkdown: "Use the chain rule on the exponent."
      })
  ],
  "R6-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["y=3x+2"],
        promptLatex: "y=4x+\\frac1x,\\quad (1,5)",
        promptMarkdown: "Type the tangent line.",
        solutionLatex: "y=3x+2",
        solutionMarkdown: "The derivative at $x=1$ is $3$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 3,
        promptLatex: "y=4x+\\frac1x",
        promptMarkdown: "Enter the tangent slope at $x=1$.",
        solutionLatex: "3",
        solutionMarkdown: "$y'=4-1/x^2$, so $y'(1)=3$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The normal slope is the negative reciprocal of the tangent slope.",
        distractors: [
          "The normal slope is always equal to the tangent slope.",
          "The normal slope is the reciprocal without changing sign."
        ],
        promptLatex: "m_T=3",
        promptMarkdown: "Choose the normal-line rule.",
        solutionLatex: "m_N=-\\frac13",
        solutionMarkdown: "Perpendicular nonzero slopes multiply to $-1$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "m_T=3,\\quad (1,5)",
        promptMarkdown: "Fill the normal-line calculation.",
        steps: [
          {
            acceptedLatex: ["-\\frac13"],
            hintMarkdown: "Take the negative reciprocal.",
            promptMarkdown: "Normal slope."
          },
          {
            acceptedLatex: ["y-5=-\\frac13(x-1)"],
            hintMarkdown: "Use point-slope form.",
            promptMarkdown: "Point-slope equation."
          },
          {
            acceptedLatex: ["x+3y=16"],
            hintMarkdown: "Rearrange.",
            promptMarkdown: "Standard form."
          }
        ],
        solutionLatex: "x+3y=16",
        solutionMarkdown: "This is revision answer 16(a)."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x+3y=16"],
        promptLatex: "y=4x+\\frac1x,\\quad (1,5)",
        promptMarkdown: "Type the normal line.",
        solutionLatex: "x+3y=16",
        solutionMarkdown: "Use normal slope $-1/3$ through $(1,5)$."
      })
  ],
  "R7-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["(1,2)\\text{ max},\\ (2,1)\\text{ min}"],
        promptLatex: "y=2x^3-9x^2+12x-3",
        promptMarkdown: "Type the classified stationary points.",
        solutionLatex: "(1,2)\\text{ max},\\ (2,1)\\text{ min}",
        solutionMarkdown:
          "The derivative changes from positive to negative at $1$, then negative to positive at $2$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.5,
        promptLatex: "y=e^{2x}(1-x)",
        promptMarkdown: "Enter the $x$-coordinate of the local maximum.",
        solutionLatex: "\\frac12",
        solutionMarkdown: "Revision answer 17(c) gives $(1/2,e/2)$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "A derivative changing from positive to negative gives a local maximum.",
        distractors: [
          "A derivative changing from positive to negative gives a local minimum.",
          "Any root of $f'$ is automatically a local maximum."
        ],
        promptLatex: "f'\\text{ sign}",
        promptMarkdown: "Choose the correct first-derivative test statement.",
        solutionLatex: "+\\to-\\Rightarrow\\text{max}",
        solutionMarkdown: "A sign chart is often the safest classification method."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f'(x)=x^2(2x-1)(x-1)",
        promptMarkdown: "Fill the classification from revision question 18.",
        steps: [
          {
            acceptedLatex: ["x=0,\\frac12,1"],
            hintMarkdown: "Set each factor equal to zero.",
            promptMarkdown: "Stationary $x$-values."
          },
          {
            acceptedLatex: ["x=\\frac12\\text{ max}"],
            hintMarkdown: "The derivative changes from positive to negative.",
            promptMarkdown: "Local maximum."
          },
          {
            acceptedLatex: ["x=1\\text{ min}"],
            hintMarkdown: "The derivative changes from negative to positive.",
            promptMarkdown: "Local minimum."
          }
        ],
        solutionLatex:
          "x=0\\text{ inflection},\\ x=\\frac12\\text{ max},\\ x=1\\text{ min}",
        solutionMarkdown: "The repeated factor at $0$ does not change the sign."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x=2"],
        promptLatex: "3(x-1)^2(x-2)^3(x-3)^4(x-4)",
        promptMarkdown:
          "Type the revision answer for the local maximum in question 19.",
        solutionLatex: "x=2",
        solutionMarkdown:
          "The odd-power factor at $2$ changes the sign from positive to negative."
      })
  ],
  "R8-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x\\ln x-x+C"],
        promptLatex: "\\int\\ln x\\,dx",
        promptMarkdown: "Type a primitive of $\\ln x$.",
        solutionLatex: "x\\ln x-x+C",
        solutionMarkdown: "Use integration by parts or reverse the product-rule answer."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 6.361846,
        promptLatex: "\\int_0^1e^{3x}\\,dx",
        promptMarkdown: "Enter $\\int_0^1e^{3x}\\,dx$ as a decimal.",
        solutionLatex: "\\frac{e^3-1}{3}",
        solutionMarkdown: "This is revision question 23(b)."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "An indefinite integral needs a constant of integration; a definite integral does not.",
        distractors: [
          "A definite integral needs $+C$.",
          "No integral answer should ever include $+C$."
        ],
        promptLatex: "\\int f(x)\\,dx",
        promptMarkdown: "Choose the correct constant rule.",
        solutionLatex: "+C\\text{ for indefinite integrals}",
        solutionMarkdown: "Differentiate to check indefinite-integral answers."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f'(x)=3x^2-2x+1,\\quad f(2)=3",
        promptMarkdown: "Fill the recovery calculation.",
        steps: [
          {
            acceptedLatex: ["x^3-x^2+x+C"],
            hintMarkdown: "Integrate term by term.",
            promptMarkdown: "General antiderivative."
          },
          {
            acceptedLatex: ["6+C=3"],
            hintMarkdown: "Substitute $x=2$.",
            promptMarkdown: "Equation for $C$."
          },
          {
            acceptedLatex: ["x^3-x^2+x-3"],
            hintMarkdown: "Solve $C=-3$.",
            promptMarkdown: "Function."
          }
        ],
        solutionLatex: "f(x)=x^3-x^2+x-3",
        solutionMarkdown: "This matches revision answer 21."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac13\\ln|3x+1|+C"],
        promptLatex: "\\int\\frac{dx}{3x+1}",
        promptMarkdown: "Type the antiderivative.",
        solutionLatex: "\\frac13\\ln|3x+1|+C",
        solutionMarkdown: "Use the logarithmic integral rule."
      })
  ],
  "R9-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac1{18}(x^3+1)^6+C"],
        promptLatex: "\\int x^2(x^3+1)^5\\,dx",
        promptMarkdown: "Type the substituted antiderivative.",
        solutionLatex: "\\frac1{18}(x^3+1)^6+C",
        solutionMarkdown: "Use $u=x^3+1$ and $du=3x^2\\,dx$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 66,
        promptLatex: "\\int_5^{20}\\frac{t}{\\sqrt{t-4}}\\,dt",
        promptMarkdown: "Enter the revision answer for question 25(d).",
        solutionLatex: "66",
        solutionMarkdown: "Use $u=t-4$ and change the limits."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "For a definite substitution, change the limits to $u$-values or substitute back before evaluating.",
        distractors: [
          "Keep $x$-limits after converting the integrand to $u$.",
          "Never change limits in substitution."
        ],
        promptLatex: "u=g(x)",
        promptMarkdown: "Choose the correct definite-substitution habit.",
        solutionLatex: "u=g(a),\\ g(b)",
        solutionMarkdown: "Do not mix variables and limits."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int\\frac{e^x}{1+e^x}\\,dx",
        promptMarkdown: "Fill the substitution calculation.",
        steps: [
          {
            acceptedLatex: ["u=1+e^x"],
            hintMarkdown: "Use the suggested inside expression.",
            promptMarkdown: "Substitution."
          },
          {
            acceptedLatex: ["du=e^x\\,dx"],
            hintMarkdown: "Differentiate $u$.",
            promptMarkdown: "Differential."
          },
          {
            acceptedLatex: ["\\ln(1+e^x)+C"],
            hintMarkdown: "Integrate $1/u$ and substitute back.",
            promptMarkdown: "Final answer."
          }
        ],
        solutionLatex: "\\ln(1+e^x)+C",
        solutionMarkdown: "This matches revision answer 24(i)."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["-\\cos(\\ln x)+C"],
        promptLatex: "\\int\\frac{\\sin(\\ln x)}{x}\\,dx",
        promptMarkdown: "Type the antiderivative.",
        solutionLatex: "-\\cos(\\ln x)+C",
        solutionMarkdown: "Use $u=\\ln x$."
      })
  ],
  "R10-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac{11}{3}"],
        promptLatex: "\\int_1^2(2x^2-1)\\,dx",
        promptMarkdown: "Type the area for revision question 26(a).",
        solutionLatex: "\\frac{11}{3}",
        solutionMarkdown: "The function is positive on the interval."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 5.864306,
        promptLatex: "V=\\pi\\int_0^1(x^2+1)^2\\,dx",
        promptMarkdown: "Enter the volume for revision question 27(a) as a decimal.",
        solutionLatex: "\\frac{28\\pi}{15}",
        solutionMarkdown: "Use the disc method around the $x$-axis."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Volume about the $x$-axis uses $V=\\pi\\int_a^b f(x)^2\\,dx$.",
        distractors: [
          "Volume about the $x$-axis uses $V=\\int_a^b f(x)\\,dx$.",
          "Volume about the $x$-axis uses $V=2\\pi\\int_a^b f(x)\\,dx$."
        ],
        promptLatex: "\\text{x-axis rotation}",
        promptMarkdown: "Choose the correct volume formula.",
        solutionLatex: "V=\\pi\\int_a^bf(x)^2\\,dx",
        solutionMarkdown:
          "The radius is $|f(x)|$, so the cross-sectional area is $\\pi f(x)^2$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int_0^3e^{-x/3}\\,dx",
        promptMarkdown: "Fill the area calculation for revision question 26(d).",
        steps: [
          {
            acceptedLatex: ["-3e^{-x/3}"],
            hintMarkdown: "Find an antiderivative.",
            promptMarkdown: "Antiderivative."
          },
          {
            acceptedLatex: ["-3e^{-1}+3"],
            hintMarkdown: "Evaluate from $0$ to $3$.",
            promptMarkdown: "Endpoint result."
          },
          {
            acceptedLatex: ["3-\\frac3e"],
            hintMarkdown: "Rewrite $3e^{-1}$.",
            promptMarkdown: "Final area."
          }
        ],
        solutionLatex: "3-\\frac3e",
        solutionMarkdown: "This matches the revision answer."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\pi\\int_a^b f(x)^2\\,dx"],
        promptLatex: "\\text{volume about the }x\\text{-axis}",
        promptMarkdown: "Type the disc-method formula.",
        solutionLatex: "\\pi\\int_a^b f(x)^2\\,dx",
        solutionMarkdown: "Use this for revision question 27 style problems."
      })
  ],
  "R11-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["1"],
        promptLatex: "\\log_4 12-\\log_4 3",
        promptMarkdown: "Type the simplified value.",
        solutionLatex: "1",
        solutionMarkdown: "$\\log_4(12/3)=\\log_44=1$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 72,
        promptLatex: "\\ln x=3\\ln2+2\\ln3",
        promptMarkdown: "Enter the solution for $x$.",
        solutionLatex: "72",
        solutionMarkdown: "$x=2^3\\cdot3^2=72$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Use log laws to combine the right side before using one-to-one behaviour.",
        distractors: [
          "Divide by $\\ln$ as if it were a common factor.",
          "Drop logarithms without first combining them."
        ],
        promptLatex: "\\ln x=3\\ln2+2\\ln3",
        promptMarkdown: "Choose the correct solving habit.",
        solutionLatex: "\\ln x=\\ln(2^3 3^2)",
        solutionMarkdown: "Then $x=72$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "2^{2x+1}-17\\cdot2^x+8=0",
        promptMarkdown: "Fill the exponential-equation substitution.",
        steps: [
          {
            acceptedLatex: ["u=2^x"],
            hintMarkdown: "Use the repeated base.",
            promptMarkdown: "Substitution."
          },
          {
            acceptedLatex: ["2u^2-17u+8=0"],
            hintMarkdown: "Rewrite $2^{2x+1}$ as $2(2^x)^2$.",
            promptMarkdown: "Quadratic in $u$."
          },
          {
            acceptedLatex: ["x=-1,3"],
            hintMarkdown: "Solve for $u$, then for $x$.",
            promptMarkdown: "Solutions."
          }
        ],
        solutionLatex: "x=-1,3",
        solutionMarkdown: "This matches revision answer 29(a)."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac15"],
        promptLatex: "\\log_x125=-3",
        promptMarkdown: "Type the solution for $x$.",
        solutionLatex: "\\frac15",
        solutionMarkdown: "$x^{-3}=125$, so $x=1/5$."
      })
  ],
  "R12-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["p(a)"],
        promptLatex: "\\frac{p(x)}{x-a}",
        promptMarkdown: "Type the remainder theorem result.",
        solutionLatex: "p(a)",
        solutionMarkdown: "The remainder on division by $x-a$ is $p(a)$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 2,
        promptLatex: "p(x)=x^3-5x^2+10x-6,\\quad x-2",
        promptMarkdown: "Enter the remainder.",
        solutionLatex: "2",
        solutionMarkdown: "$p(2)=2$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$x-a$ is a factor exactly when $p(a)=0$.",
        distractors: [
          "$x-a$ is a factor exactly when $p(a)=1$.",
          "The remainder theorem only works for quadratics."
        ],
        promptLatex: "x-a\\mid p(x)",
        promptMarkdown: "Choose the correct factor test.",
        solutionLatex: "p(a)=0",
        solutionMarkdown:
          "Revision question 30 uses this to identify $x-1$ as a factor."
      })
  ],
  "R13-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x^5+5x^4y+10x^3y^2+10x^2y^3+5xy^4+y^5"],
        promptLatex: "(x+y)^5",
        promptMarkdown: "Type the binomial expansion.",
        solutionLatex: "x^5+5x^4y+10x^3y^2+10x^2y^3+5xy^4+y^5",
        solutionMarkdown: "Use Pascal row $1,5,10,10,5,1$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: -15120,
        promptLatex: "(2x^3-3)^7",
        promptMarkdown: "Enter the coefficient of $x^{12}$.",
        solutionLatex: "-15120",
        solutionMarkdown: "This is revision answer 32(a)."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "The coefficient of $a^{n-k}b^k$ is $\\binom nk$.",
        distractors: [
          "Every term in $(a+b)^n$ has coefficient $1$.",
          "The powers of $a$ and $b$ both increase together."
        ],
        promptLatex: "(a+b)^n",
        promptMarkdown: "Choose the binomial theorem pattern.",
        solutionLatex: "\\binom nk a^{n-k}b^k",
        solutionMarkdown: "One power decreases as the other increases."
      })
  ],
  "R14-C": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["32\\text{ revision questions}"],
        promptLatex: "R1\\text{ answer bank}",
        promptMarkdown: "Type the scope of the revision answer bank.",
        solutionLatex: "32\\text{ revision questions}",
        solutionMarkdown: "The answer section covers all revision questions."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 32,
        promptLatex: "\\text{Revision questions}",
        promptMarkdown:
          "Enter the number of revision questions covered by the answer bank.",
        solutionLatex: "32",
        solutionMarkdown: "The sheet lists questions 1 through 32."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The answer bank validates attempts and routes weak areas back into warmup/remediation.",
        distractors: [
          "The answer bank replaces all worked solution steps.",
          "The answer bank is only a PDF-viewer index."
        ],
        promptLatex: "R1\\text{ answers}",
        promptMarkdown: "Choose how the app should use the answer section.",
        solutionLatex: "\\text{validation and remediation}",
        solutionMarkdown:
          "The product remains a local-first study tool, not a PDF reader."
      })
  ]
};
