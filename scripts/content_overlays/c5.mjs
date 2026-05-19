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
    reviewStatus: "C5 manual authored exam-quality pass",
    workedExample: {
      conclusionMarkdown,
      promptMarkdown,
      stepsMarkdown,
      title: workedExampleTitle
    }
  };
}

export const C5_AUTHORED_OVERLAYS = {
  "C5.1-H#223": overlay({
    lessonTitle: "C5.1 Mean Value Theorem",
    lessonBodyLatex: "f'(c)=\\frac{f(b)-f(a)}{b-a}",
    lessonBodyMarkdown:
      "The mean value theorem links an average rate of change to an instantaneous rate of change. If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then there is at least one point $c\\in(a,b)$ such that\n\n$$f'(c)=\\frac{f(b)-f(a)}{b-a}.$$\n\nThe hypotheses are part of the theorem. The function must not have a break on the closed interval and must not have a corner, cusp, vertical tangent, or undefined derivative inside the open interval.",
    workedExampleTitle: "State the MVT conclusion with hypotheses",
    promptMarkdown:
      "State the conclusion of the mean value theorem for a function satisfying the required hypotheses on $[a,b]$.",
    stepsMarkdown: [
      "Check continuity on the closed interval $[a,b]$.",
      "Check differentiability on the open interval $(a,b)$.",
      "Equate the tangent gradient at some interior point to the secant gradient."
    ],
    conclusionMarkdown:
      "There exists $c\\in(a,b)$ such that $f'(c)=\\frac{f(b)-f(a)}{b-a}$."
  }),

  "C5.1-C#224": overlay({
    lessonTitle: "C5.1 Finding the MVT Point",
    lessonBodyLatex: "\\frac{f(b)-f(a)}{b-a}=f'(c)",
    lessonBodyMarkdown:
      "To find an MVT point, compute the secant slope first, then solve $f'(c)$ equal to that slope. The answer must lie inside the open interval. If the solved value is outside the interval, it does not satisfy the theorem for that interval.",
    workedExampleTitle: "Find the MVT point for a polynomial",
    promptMarkdown: "Find $c$ for $f(x)=x^2$ on $[1,3]$.",
    stepsMarkdown: [
      "The hypotheses hold because $x^2$ is continuous and differentiable everywhere.",
      "The secant slope is $\\frac{f(3)-f(1)}{3-1}=\\frac{9-1}{2}=4$.",
      "Solve $f'(c)=2c=4$."
    ],
    conclusionMarkdown: "The required point is $c=2$, and $2\\in(1,3)$."
  }),

  "C5.2-P#225": overlay({
    lessonTitle: "C5.2 Proof of the Mean Value Theorem",
    lessonBodyLatex: "g(x)=f(x)-\\left(\\frac{f(b)-f(a)}{b-a}(x-a)+f(a)\\right)",
    lessonBodyMarkdown:
      "The proof subtracts the chord joining $(a,f(a))$ and $(b,f(b))$. Define\n\n$$g(x)=f(x)-\\left(\\frac{f(b)-f(a)}{b-a}(x-a)+f(a)\\right).$$\n\nThis new function is continuous on $[a,b]$, differentiable on $(a,b)$, and satisfies $g(a)=g(b)=0$. Rolle's theorem then gives $g'(c)=0$, which rearranges to the mean value theorem conclusion.",
    workedExampleTitle: "Use the auxiliary function",
    promptMarkdown: "Explain why subtracting the chord helps prove the MVT.",
    stepsMarkdown: [
      "The chord has slope $\\frac{f(b)-f(a)}{b-a}$.",
      "Subtracting the chord produces a function with equal endpoint values.",
      "Rolle's theorem supplies a horizontal tangent for the adjusted function."
    ],
    conclusionMarkdown: "From $g'(c)=0$, we obtain $f'(c)=\\frac{f(b)-f(a)}{b-a}$."
  }),

  "C5.2-H#226": overlay({
    lessonTitle: "C5.2 Rolle's Theorem",
    lessonBodyLatex: "g(a)=g(b)\\Rightarrow \\exists c\\in(a,b):g'(c)=0",
    lessonBodyMarkdown:
      "Rolle's theorem is the zero-slope version of the mean value theorem. If $g$ is continuous on $[a,b]$, differentiable on $(a,b)$, and $g(a)=g(b)$, then there exists $c\\in(a,b)$ such that\n\n$$g'(c)=0.$$\n\nIn the course proof, Rolle's theorem is applied to the chord-subtracted function.",
    workedExampleTitle: "Apply Rolle's theorem directly",
    promptMarkdown: "Find the Rolle point for $g(x)=(x-2)^2$ on $[1,3]$.",
    stepsMarkdown: [
      "The endpoint values match: $g(1)=g(3)=1$.",
      "Compute $g'(x)=2(x-2)$.",
      "Solve $g'(c)=0$ inside $(1,3)$."
    ],
    conclusionMarkdown: "The Rolle point is $c=2$."
  }),

  "C5.3-A#227": overlay({
    lessonTitle: "C5.3 Inequalities from Derivative Bounds",
    lessonBodyLatex: "f(x)-f(a)=f'(c)(x-a)",
    lessonBodyMarkdown:
      "For $x>a$, the mean value theorem gives\n\n$$f(x)-f(a)=f'(c)(x-a)$$\n\nfor some $c\\in(a,x)$. If $f'(t)<M$ on the interval, then\n\n$$f(x)<f(a)+M(x-a).$$\n\nIf $f'(t)>m$, the inequality reverses in the lower-bound direction. The exam skill is choosing a function whose derivative has a simple bound.",
    workedExampleTitle: "Turn a derivative bound into an inequality",
    promptMarkdown:
      "Use the MVT form to explain why derivative bounds control function values.",
    stepsMarkdown: [
      "Apply MVT on $[a,x]$.",
      "Replace $f'(c)$ by the upper or lower derivative bound.",
      "Rearrange to the requested inequality."
    ],
    conclusionMarkdown:
      "Derivative bounds become value bounds because $x-a$ has a known sign."
  }),

  "C5.3-C#228": overlay({
    lessonTitle: "C5.3 Choosing the Function and Interval",
    lessonBodyLatex: "\\ln(1+x)<x\\quad(x>0)",
    lessonBodyMarkdown:
      "For inequalities, rewrite the target until it looks like a value of a function compared with a tangent-style line. For $x>0$, apply the MVT to $f(t)=\\ln t$ on $[1,1+x]$:\n\n$$\\frac{\\ln(1+x)-\\ln1}{x}=\\frac1c$$\n\nfor some $c\\in(1,1+x)$. Since $c>1$, $1/c<1$, so $\\ln(1+x)<x$.",
    workedExampleTitle: "Prove a logarithm inequality",
    promptMarkdown: "Prove $\\ln(1+x)<x$ for $x>0$ using the MVT.",
    stepsMarkdown: [
      "Use $f(t)=\\ln t$ on $[1,1+x]$.",
      "MVT gives $\\frac{\\ln(1+x)}{x}=\\frac1c$ for some $c>1$.",
      "Since $1/c<1$, multiply by $x>0$."
    ],
    conclusionMarkdown: "Therefore $\\ln(1+x)<x$ for $x>0$."
  }),

  "C5.4-A#229": overlay({
    lessonTitle: "C5.4 Error Bounds from the MVT",
    lessonBodyLatex: "|f(x)-f(a)|\\le M|x-a|",
    lessonBodyMarkdown:
      "The MVT gives a practical error estimate. If $|f'(t)|\\le M$ between $a$ and $x$, then\n\n$$|f(x)-f(a)|\\le M|x-a|.$$\n\nThis is why nearby easy values can be used safely: the derivative tells you how much error the input change can produce.",
    workedExampleTitle: "Set up an approximation bound",
    promptMarkdown:
      "State the error bound when $|f'(t)|\\le M$ on the interval between $a$ and $x$.",
    stepsMarkdown: [
      "Apply the MVT between $a$ and $x$.",
      "Take absolute values.",
      "Replace $|f'(c)|$ by its upper bound $M$."
    ],
    conclusionMarkdown: "The error is bounded by $M|x-a|$."
  }),

  "C5.4-C#230": overlay({
    lessonTitle: "C5.4 Bounding Approximation Errors",
    lessonBodyLatex: "\\sqrt{17}\\approx\\sqrt{16}=4",
    lessonBodyMarkdown:
      "For $f(x)=\\sqrt{x}$, $f'(x)=\\frac1{2\\sqrt{x}}$. On $[16,17]$ the derivative is at most $\\frac18$. Therefore\n\n$$|\\sqrt{17}-4|\\le\\frac18|17-16|=\\frac18.$$\n\nThe notes use this same MVT logic for square roots, trigonometric approximations, and rational approximations.",
    workedExampleTitle: "Bound the error in a square-root estimate",
    promptMarkdown: "Bound the error when $\\sqrt{17}$ is approximated by $4$.",
    stepsMarkdown: [
      "Use $f(x)=\\sqrt{x}$ on $[16,17]$.",
      "On this interval, $|f'(x)|=\\frac1{2\\sqrt{x}}\\le\\frac18$.",
      "Multiply the derivative bound by the input distance $1$."
    ],
    conclusionMarkdown: "The absolute error is at most $\\frac18$."
  }),

  "C5.5-H#231": overlay({
    lessonTitle: "C5.5 The Sign of a Derivative",
    lessonBodyLatex:
      "f'(x)>0\\Rightarrow f\\text{ increasing},\\quad f'(x)<0\\Rightarrow f\\text{ decreasing}",
    lessonBodyMarkdown:
      "The sign of the derivative controls monotonicity on an interval. If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$, then\n\n$$f'(x)>0\\text{ on }(a,b)\\Rightarrow f\\text{ is increasing on }[a,b],$$\n\n$$f'(x)<0\\text{ on }(a,b)\\Rightarrow f\\text{ is decreasing on }[a,b],$$\n\nand $f'(x)=0$ on $(a,b)$ implies $f$ is constant on $[a,b]$.",
    workedExampleTitle: "Use derivative sign to prove increasing",
    promptMarkdown:
      "Explain why $f'(x)>0$ on an interval implies $f$ is increasing there.",
    stepsMarkdown: [
      "Take $x_1<x_2$ in the interval.",
      "Apply the MVT on $[x_1,x_2]$.",
      "The quotient $\\frac{f(x_2)-f(x_1)}{x_2-x_1}$ equals a positive derivative value."
    ],
    conclusionMarkdown: "Since $x_2-x_1>0$, we get $f(x_2)>f(x_1)$."
  }),

  "C5.5-C#232": overlay({
    lessonTitle: "C5.5 Monotonicity from a Sign Chart",
    lessonBodyLatex: "f'(x)=(x-4)(x-1)(x+5)^2",
    lessonBodyMarkdown:
      "To classify stationary points by first derivatives, solve $f'(x)=0$ and inspect the sign of $f'$ on the intervals between roots. A sign change from positive to negative gives a local maximum; negative to positive gives a local minimum; no sign change gives neither.",
    workedExampleTitle: "Classify stationary points from $f'$",
    promptMarkdown: "Classify the stationary points when $f'(x)=(x-4)(x-1)(x+5)^2$.",
    stepsMarkdown: [
      "The stationary points are $x=-5,1,4$.",
      "The squared factor $(x+5)^2$ does not change sign at $-5$.",
      "The sign changes from positive to negative at $1$, and from negative to positive at $4$."
    ],
    conclusionMarkdown:
      "$x=1$ is a local maximum, $x=4$ is a local minimum, and $x=-5$ is neither."
  }),

  "C5.6-D#233": overlay({
    lessonTitle: "C5.6 Concavity and Inflection Behaviour",
    lessonBodyLatex:
      "f''(x)>0\\Rightarrow\\text{concave up},\\quad f''(x)<0\\Rightarrow\\text{concave down}",
    lessonBodyMarkdown:
      "The second derivative measures how the first derivative is changing. On intervals where\n\n$$f''(x)>0,$$\n\nslopes increase and the graph is concave up. Where\n\n$$f''(x)<0,$$\n\nslopes decrease and the graph is concave down. A horizontal point of inflexion can occur when the tangent is horizontal and the concavity changes.",
    workedExampleTitle: "Read concavity from the second derivative",
    promptMarkdown: "Determine concavity for $f''(x)=6x$.",
    stepsMarkdown: [
      "For $x<0$, $f''(x)<0$.",
      "For $x>0$, $f''(x)>0$.",
      "The sign of $f''$ changes at $0$."
    ],
    conclusionMarkdown:
      "The graph is concave down for $x<0$, concave up for $x>0$, and has inflection behaviour at $0$ if the original function is sufficiently smooth."
  }),

  "C5.6-H#234": overlay({
    lessonTitle: "C5.6 Second Derivative Test",
    lessonBodyLatex:
      "f'(c)=0,\\ f''(c)>0\\Rightarrow\\text{local min};\\quad f''(c)<0\\Rightarrow\\text{local max}",
    lessonBodyMarkdown:
      "The second derivative test classifies many stationary points quickly. If $f'(c)=0$ and $f''(c)>0$, then $c$ is a local minimum. If $f'(c)=0$ and $f''(c)<0$, then $c$ is a local maximum. If $f''(c)=0$, the test is inconclusive and a first-derivative sign chart is safer.",
    workedExampleTitle: "Apply the second derivative test",
    promptMarkdown: "Classify the stationary points of $f(x)=x^3-6x^2+9x-5$.",
    stepsMarkdown: [
      "$f'(x)=3(x-1)(x-3)$, so the stationary points are $1$ and $3$.",
      "$f''(x)=6x-12$.",
      "$f''(1)<0$ and $f''(3)>0$."
    ],
    conclusionMarkdown: "$x=1$ is a local maximum and $x=3$ is a local minimum."
  }),

  "C5.6-C#235": overlay({
    lessonTitle: "C5.6 Classifying Stationary Points",
    lessonBodyLatex: "f(x)=x^3-3x",
    lessonBodyMarkdown:
      "A classification computation should show the derivative, the stationary points, and the classification test. For $f(x)=x^3-3x$,\n\n$$f'(x)=3x^2-3=3(x-1)(x+1),\\qquad f''(x)=6x.$$\n\nThus $x=-1$ gives $f''(-1)<0$ and $x=1$ gives $f''(1)>0$.",
    workedExampleTitle: "Classify with $f''$",
    promptMarkdown: "Classify the stationary points of $f(x)=x^3-3x$.",
    stepsMarkdown: [
      "Solve $3x^2-3=0$ to get $x=-1$ and $x=1$.",
      "Use $f''(x)=6x$.",
      "Evaluate the sign of $f''$ at each stationary point."
    ],
    conclusionMarkdown: "$x=-1$ is a local maximum and $x=1$ is a local minimum."
  }),

  "C5.7-D#236": overlay({
    lessonTitle: "C5.7 Critical Points and Extrema",
    lessonBodyLatex:
      "\\text{critical points}=\\text{endpoints}\\cup\\{f'=0\\}\\cup\\{f'\\text{ undefined}\\}",
    lessonBodyMarkdown:
      "For a continuous function on $[a,b]$, critical points include the endpoints, interior points where $f'(x)=0$, and interior points where $f$ is not differentiable. Global maximum and minimum values on a closed interval must occur at critical points in this closed-interval sense.",
    workedExampleTitle: "List critical points",
    promptMarkdown: "Find the critical points of $f(x)=3(x-1)^{2/3}$ on $[0,2]$.",
    stepsMarkdown: [
      "The endpoints $0$ and $2$ are critical points.",
      "$f$ is not differentiable at $x=1$.",
      "The derivative is never zero away from $1$."
    ],
    conclusionMarkdown: "The critical points on $[0,2]$ are $0,1,2$."
  }),

  "C5.7-H#237": overlay({
    lessonTitle: "C5.7 Closed-Interval Extrema Theorem",
    lessonBodyLatex:
      "f\\text{ continuous on }[a,b]\\Rightarrow\\max\\text{ and }\\min\\text{ occur at critical points}",
    lessonBodyMarkdown:
      "The max-min theorem guarantees that a continuous function on $[a,b]$ attains a global maximum and a global minimum. C5.7 adds the practical location rule: these extrema occur at critical points. The exam algorithm is: list endpoints, solve $f'(x)=0$, add nondifferentiable interior points, evaluate $f$ at every candidate, then compare values.",
    workedExampleTitle: "Use the closed-interval algorithm",
    promptMarkdown:
      "Describe the candidate set for finding global extrema on a closed interval.",
    stepsMarkdown: [
      "Include both endpoints.",
      "Include interior points where $f'(x)=0$.",
      "Include interior points where $f$ is not differentiable."
    ],
    conclusionMarkdown: "Evaluate $f$ at all candidates and compare."
  }),

  "C5.7-C#238": overlay({
    lessonTitle: "C5.7 Optimization Computations",
    lessonBodyLatex: "f(x)=x^2-4x+1\\quad 0\\le x\\le5",
    lessonBodyMarkdown:
      "Closed-interval optimization is a table problem after the calculus is done. For $f(x)=x^2-4x+1$ on $[0,5]$,\n\n$$f'(x)=2x-4,$$\n\nso the interior critical point is $x=2$. Compare $f(0)=1$, $f(2)=-3$, and $f(5)=6$.",
    workedExampleTitle: "Find global extrema on $[0,5]$",
    promptMarkdown:
      "Find the global minimum and maximum values of $x^2-4x+1$ on $[0,5]$.",
    stepsMarkdown: [
      "List candidates $x=0,2,5$.",
      "Evaluate: $f(0)=1$, $f(2)=-3$, $f(5)=6$.",
      "Compare the values, not just the $x$-coordinates."
    ],
    conclusionMarkdown: "The global minimum value is $-3$ and the maximum value is $6$."
  }),

  "C5.8-A#239": overlay({
    lessonTitle: "C5.8 Counting Zeros",
    lessonBodyLatex:
      "f'\\text{ fixed sign}\\Rightarrow\\text{at most one zero on the interval}",
    lessonBodyMarkdown:
      "Counting zeros combines the intermediate value theorem with monotonicity. If $f$ is strictly increasing or strictly decreasing on an interval, then it has at most one zero there. If the function also changes sign over that interval, the IVT gives at least one zero, so together the result is exactly one zero.",
    workedExampleTitle: "Use monotonicity plus IVT",
    promptMarkdown:
      "Explain the two ingredients needed to prove exactly one zero on an interval.",
    stepsMarkdown: [
      "Use derivative sign to prove monotonicity, giving at most one zero.",
      "Find two input values with opposite signs.",
      "Apply the IVT to prove at least one zero."
    ],
    conclusionMarkdown: "At most one plus at least one means exactly one zero."
  }),

  "C5.8-C#240": overlay({
    lessonTitle: "C5.8 Zero-Counting Examples",
    lessonBodyLatex: "f(x)=x^3-6x^2-15x+8",
    lessonBodyMarkdown:
      "For a polynomial zero-counting problem, differentiate and split the real line into monotone intervals. In the notes' model example,\n\n$$f'(x)=3(x-5)(x+1).$$\n\nThe function is increasing on $(-\\infty,-1]$ and $[5,\\infty)$, and decreasing on $[-1,5]$. Sign changes on each interval then locate exactly one root in each.",
    workedExampleTitle: "Count roots of a cubic",
    promptMarkdown: "Explain why $x^3-6x^2-15x+8=0$ has exactly three real roots.",
    stepsMarkdown: [
      "Use $f'(x)=3(x-5)(x+1)$ to get three monotone intervals.",
      "Check signs: $f(-5)<0<f(-1)$, $f(-1)>0>f(5)$, and $f(5)<0<f(10)$.",
      "Each interval has one sign change and is monotone."
    ],
    conclusionMarkdown:
      "There is exactly one root in each interval, so the cubic has exactly three real roots."
  }),

  "C5.9-D#241": overlay({
    lessonTitle: "C5.9 Antiderivatives and Primitives",
    lessonBodyLatex: "F'(x)=f(x)",
    lessonBodyMarkdown:
      "An antiderivative, or primitive, reverses differentiation. If $f$ is continuous on an open interval $I$, then $F$ is an antiderivative of $f$ on $I$ when\n\n$$F'(x)=f(x)\\quad\\text{for all }x\\in I.$$\n\nAntiderivatives come in families because adding a constant does not change the derivative.",
    workedExampleTitle: "Recognise an antiderivative",
    promptMarkdown: "Give a family of antiderivatives for $f(x)=x^3$.",
    stepsMarkdown: [
      "Increase the power by one.",
      "Divide by the new power.",
      "Add the arbitrary constant."
    ],
    conclusionMarkdown: "A family is $F(x)=\\frac{x^4}{4}+C$."
  }),

  "C5.9-H#242": overlay({
    lessonTitle: "C5.9 Antiderivatives Differ by a Constant",
    lessonBodyLatex: "G'(x)=F'(x)=f(x)\\Rightarrow G(x)=F(x)+C",
    lessonBodyMarkdown:
      "If $F$ and $G$ are antiderivatives of the same continuous function on an interval, then $H=G-F$ has derivative $0$ everywhere on that interval. By the derivative-sign theorem, $H$ is constant. Therefore\n\n$$G(x)=F(x)+C.$$\n\nThe interval condition matters: constants can differ on disconnected domains.",
    workedExampleTitle: "Prove the constant difference theorem",
    promptMarkdown: "Prove that two antiderivatives differ by a constant.",
    stepsMarkdown: [
      "Let $H(x)=G(x)-F(x)$.",
      "Differentiate to get $H'(x)=G'(x)-F'(x)=0$.",
      "Use the theorem that zero derivative on an interval implies constant."
    ],
    conclusionMarkdown: "Thus $G(x)=F(x)+C$ on the interval."
  }),

  "C5.9-C#243": overlay({
    lessonTitle: "C5.9 Basic Antidifferentiation",
    lessonBodyLatex: "3x^2+2\\cos x\\mapsto x^3+2\\sin x+C",
    lessonBodyMarkdown:
      "Before formal integration, antidifferentiation is checked by differentiating your answer. For\n\n$$f(x)=3x^2+2\\cos x,$$\n\none antiderivative is\n\n$$F(x)=x^3+2\\sin x+C,$$\n\nbecause $F'(x)=3x^2+2\\cos x$.",
    workedExampleTitle: "Find and check a primitive",
    promptMarkdown: "Find an antiderivative of $3x^2+2\\cos x$.",
    stepsMarkdown: [
      "An antiderivative of $3x^2$ is $x^3$.",
      "An antiderivative of $2\\cos x$ is $2\\sin x$.",
      "Add the constant $C$."
    ],
    conclusionMarkdown: "The family is $x^3+2\\sin x+C$."
  }),

  "C5.10-H#244": overlay({
    lessonTitle: "C5.10 L'Hopital's Rule",
    lessonBodyLatex: "\\lim\\frac{f(x)}{g(x)}=\\lim\\frac{f'(x)}{g'(x)}",
    lessonBodyMarkdown:
      "L'Hopital's rule applies only after checking an indeterminate quotient form. If $f(x)$ and $g(x)$ both tend to $0$, or both tend to infinity, and the derivative quotient has a limit, then\n\n$$\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}.$$\n\nThe rule also has one-sided and infinite-limit versions. It is not a licence to differentiate any numerator and denominator.",
    workedExampleTitle: "Check the conditions before applying the rule",
    promptMarkdown: "State the valid setup for L'Hopital's rule.",
    stepsMarkdown: [
      "Check the quotient is $0/0$ or infinity/infinity.",
      "Differentiate numerator and denominator separately.",
      "Use the derivative quotient only if its limit exists."
    ],
    conclusionMarkdown:
      "Under those hypotheses, the original quotient limit equals the derivative quotient limit."
  }),

  "C5.10-C#245": overlay({
    lessonTitle: "C5.10 Evaluating L'Hopital Limits",
    lessonBodyLatex: "\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}=\\frac15",
    lessonBodyMarkdown:
      "For\n\n$$\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2},$$\n\nboth numerator and denominator tend to $0$. Differentiate numerator and denominator to get\n\n$$\\lim_{x\\to0}\\frac{e^x}{5+2x}=\\frac15.$$\n\nFor invalid uses, first ask whether the quotient is actually indeterminate. If not, use ordinary limit algebra.",
    workedExampleTitle: "Apply L'Hopital once",
    promptMarkdown: "Evaluate $\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}$.",
    stepsMarkdown: [
      "Check the form is $0/0$.",
      "Differentiate numerator and denominator separately.",
      "Evaluate the simpler derivative quotient."
    ],
    conclusionMarkdown: "The limit is $\\frac15$."
  }),

  "C5.P-Q#246": overlay({
    lessonTitle: "C5 Practice Strategy",
    lessonBodyLatex:
      "\\text{hypotheses}\\to\\text{derivative information}\\to\\text{conclusion}",
    lessonBodyMarkdown:
      "C5 problems are theorem-selection problems. Start by checking hypotheses, then decide whether the derivative information gives an MVT point, an inequality, an error bound, monotonicity, extrema, root counts, antiderivatives, or a L'Hopital limit. The most common exam error is using the right theorem before proving its conditions.",
    workedExampleTitle: "Choose the correct C5 method",
    promptMarkdown: "Build a checklist for C5 exam questions.",
    stepsMarkdown: [
      "Identify the theorem or application family.",
      "Check continuity, differentiability, interval, and indeterminate-form conditions as relevant.",
      "Carry out the derivative computation and state the conclusion in words."
    ],
    conclusionMarkdown:
      "A reliable C5 answer reads as: hypotheses checked, derivative work shown, theorem conclusion stated."
  })
};

export function c5QuestionScenario(entry, id, questionIndex, helpers) {
  const sectionScenarios =
    C5_QUESTION_SCENARIOS[entry.sectionCode] ?? C5_QUESTION_SCENARIOS["C5.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id, helpers);
}

const C5_QUESTION_SCENARIOS = {
  "C5.1": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["f'(c)=\\frac{f(b)-f(a)}{b-a}"],
        promptLatex: "\\text{MVT conclusion}",
        promptMarkdown: "Type the mean value theorem conclusion for $f$ on $[a,b]$.",
        solutionLatex: "f'(c)=\\frac{f(b)-f(a)}{b-a}",
        solutionMarkdown:
          "After checking continuity on $[a,b]$ and differentiability on $(a,b)$, the tangent slope equals the secant slope at some $c\\in(a,b)$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 2,
        promptLatex: "f(x)=x^2,\\quad [1,3]",
        promptMarkdown: "For $f(x)=x^2$ on $[1,3]$, enter the MVT point $c$.",
        solutionLatex: "2",
        solutionMarkdown: "The secant slope is $4$, and $f'(c)=2c$, so $c=2$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The function is continuous on the closed interval and differentiable on the open interval.",
        distractors: [
          "The function only needs to be defined at the endpoints.",
          "The derivative must be positive everywhere on the interval."
        ],
        promptLatex: "[a,b],\\ (a,b)",
        promptMarkdown: "Choose the required hypotheses for the MVT.",
        solutionLatex: "\\text{continuous on }[a,b],\\ \\text{differentiable on }(a,b)",
        solutionMarkdown:
          "The endpoint condition is continuity; differentiability is only required inside."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(x)=x^2,\\quad [1,3]",
        promptMarkdown: "Fill the MVT computation for $f(x)=x^2$ on $[1,3]$.",
        steps: [
          {
            acceptedLatex: ["4"],
            hintMarkdown: "Compute $\\frac{f(3)-f(1)}{3-1}$.",
            promptMarkdown: "Secant slope."
          },
          {
            acceptedLatex: ["2c"],
            hintMarkdown: "Differentiate $f(x)=x^2$ and substitute $x=c$.",
            promptMarkdown: "Expression for $f'(c)$."
          },
          {
            acceptedLatex: ["2"],
            hintMarkdown: "Solve $2c=4$.",
            promptMarkdown: "MVT point $c$."
          }
        ],
        solutionLatex: "c=2",
        solutionMarkdown: "The required point is inside $(1,3)$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["c\\in(a,b)", "c\\in (a,b)"],
        promptLatex: "c",
        promptMarkdown: "Type the interval where the MVT point $c$ must lie.",
        solutionLatex: "c\\in(a,b)",
        solutionMarkdown: "The tangent point is strictly inside the interval."
      })
  ],
  "C5.2": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["g'(c)=0"],
        promptLatex: "\\text{Rolle conclusion}",
        promptMarkdown: "Type Rolle's theorem conclusion.",
        solutionLatex: "g'(c)=0",
        solutionMarkdown:
          "Equal endpoint values force a horizontal tangent somewhere inside."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 2,
        promptLatex: "g(x)=(x-2)^2,\\quad [1,3]",
        promptMarkdown: "For $g(x)=(x-2)^2$ on $[1,3]$, enter the Rolle point $c$.",
        solutionLatex: "2",
        solutionMarkdown: "$g'(x)=2(x-2)$, so $g'(c)=0$ gives $c=2$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Subtract the chord so the adjusted function has equal endpoint values.",
        distractors: [
          "Square the function so every value becomes non-negative.",
          "Differentiate first and then choose endpoints."
        ],
        promptLatex: "g(x)=f(x)-\\ell(x)",
        promptMarkdown:
          "Choose the proof move that turns the MVT into Rolle's theorem.",
        solutionLatex: "g(x)=f(x)-\\ell(x)",
        solutionMarkdown:
          "The chord-subtracted function satisfies the hypotheses of Rolle's theorem."
      })
  ],
  "C5.3": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["|f(b)-f(a)|\\le M|b-a|"],
        promptLatex: "|f'(x)|\\le M",
        promptMarkdown:
          "Type the MVT inequality that follows from $|f'(x)|\\le M$ on $[a,b]$.",
        solutionLatex: "|f(b)-f(a)|\\le M|b-a|",
        solutionMarkdown:
          "Apply the MVT, take absolute values, then use the derivative bound."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 3,
        promptLatex: "0<f'(x)<1,\\quad b-a=3",
        promptMarkdown:
          "If $0<f'(x)<1$ on an interval of length $3$, enter the largest simple MVT upper bound for $f(b)-f(a)$.",
        solutionLatex: "3",
        solutionMarkdown: "The increase is less than $1\\cdot3=3$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "Apply the MVT to $f(t)=\\ln t$ on $[1,1+x]$ and use $1/c<1$.",
        distractors: [
          "Apply the MVT to $f(t)=t^2$ on $[0,x]$.",
          "Assume $\\ln(1+x)=x$ for small $x$."
        ],
        promptLatex: "\\ln(1+x)<x",
        promptMarkdown: "Choose the right MVT setup for proving $\\ln(1+x)<x$.",
        solutionLatex: "f(t)=\\ln t\\text{ on }[1,1+x]",
        solutionMarkdown:
          "The derivative $1/t$ is less than $1$ after the left endpoint."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\ln(1+x)<x",
        promptMarkdown: "Fill the MVT proof of $\\ln(1+x)<x$ for $x>0$.",
        steps: [
          {
            acceptedLatex: ["f(t)=\\ln t"],
            hintMarkdown: "Choose a function whose value difference is $\\ln(1+x)$.",
            promptMarkdown: "Function to use."
          },
          {
            acceptedLatex: ["[1,1+x]"],
            hintMarkdown: "The endpoints should give $\\ln1$ and $\\ln(1+x)$.",
            promptMarkdown: "Interval."
          },
          {
            acceptedLatex: ["\\frac{1}{c}<1", "1/c<1"],
            hintMarkdown: "The MVT point satisfies $c>1$.",
            promptMarkdown: "Derivative bound."
          }
        ],
        solutionLatex: "\\ln(1+x)<x",
        solutionMarkdown: "Multiplying by $x>0$ preserves the inequality."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["1+x<e^x"],
        promptLatex: "x>0",
        promptMarkdown:
          "Type the standard exponential inequality proved by MVT for $x>0$.",
        solutionLatex: "1+x<e^x",
        solutionMarkdown:
          "Apply the MVT to $e^t$ on $[0,x]$; the derivative value is greater than $1$."
      })
  ],
  "C5.4": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["|f(x)-f(a)|\\le M|x-a|"],
        promptLatex: "|f'(t)|\\le M",
        promptMarkdown: "Type the derivative-based error bound.",
        solutionLatex: "|f(x)-f(a)|\\le M|x-a|",
        solutionMarkdown:
          "The derivative bound multiplied by the input error bounds the output error."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.125,
        promptLatex: "\\sqrt{17}\\approx4",
        promptMarkdown:
          "Enter the MVT upper bound for the error in approximating $\\sqrt{17}$ by $4$.",
        solutionLatex: "\\frac18",
        solutionMarkdown:
          "On $[16,17]$, $|f'(x)|=1/(2\\sqrt{x})\\le1/8$, so the bound is $1/8=0.125$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Bound the derivative on the whole interval between the exact input and the convenient input.",
        distractors: [
          "Use only the derivative at the endpoint where the function is harder to evaluate.",
          "Ignore the distance between the two input values."
        ],
        promptLatex: "|f(x)-f(a)|",
        promptMarkdown: "Choose the safe error-bound setup.",
        solutionLatex: "\\max |f'|\\cdot |x-a|",
        solutionMarkdown: "The MVT point is unknown, so use a bound over the interval."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\sqrt{17}\\approx4",
        promptMarkdown: "Fill the error-bound calculation for $\\sqrt{17}\\approx4$.",
        steps: [
          {
            acceptedLatex: ["\\frac{1}{2\\sqrt{x}}"],
            hintMarkdown: "Differentiate $f(x)=\\sqrt{x}$.",
            promptMarkdown: "Derivative."
          },
          {
            acceptedLatex: ["\\frac18", "1/8"],
            hintMarkdown: "The derivative is largest at $x=16$ on $[16,17]$.",
            promptMarkdown: "Derivative bound."
          },
          {
            acceptedLatex: ["\\frac18", "1/8"],
            hintMarkdown: "Multiply the derivative bound by $17-16$.",
            promptMarkdown: "Error bound."
          }
        ],
        solutionLatex: "|\\sqrt{17}-4|\\le\\frac18",
        solutionMarkdown: "The approximation is within $0.125$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["0.1", "\\frac{1}{10}"],
        promptLatex: "|f'(x)|\\le0.02,\\quad |x-a|\\le5",
        promptMarkdown: "Type the error bound when $|f'(x)|\\le0.02$ and $|x-a|\\le5$.",
        solutionLatex: "0.1",
        solutionMarkdown: "Multiply $0.02$ by $5$."
      })
  ],
  "C5.5": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["f'(x)>0\\Rightarrow f\\text{ increasing}"],
        promptLatex: "f'(x)>0",
        promptMarkdown:
          "Type the derivative-sign implication for an increasing function.",
        solutionLatex: "f'(x)>0\\Rightarrow f\\text{ increasing}",
        solutionMarkdown:
          "A positive derivative on an interval makes every secant slope positive."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: -1,
        promptLatex: "f'(x)=-2",
        promptMarkdown:
          "Enter $1$ for increasing and $-1$ for decreasing when $f'(x)=-2$ on an interval.",
        solutionLatex: "-1",
        solutionMarkdown: "A negative derivative means the function is decreasing."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "If $f'(x)=0$ throughout an interval, then $f$ is constant on that interval.",
        distractors: [
          "If $f'(x)=0$ at one point, then $f$ is constant everywhere.",
          "If $f'(x)=0$ throughout an interval, then $f$ must be undefined there."
        ],
        promptLatex: "f'(x)=0",
        promptMarkdown: "Choose the correct zero-derivative theorem.",
        solutionLatex: "f\\text{ constant on the interval}",
        solutionMarkdown:
          "The condition must hold throughout the interval, not just at one point."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f'(x)=(x-1)(x+2)",
        promptMarkdown: "Fill the sign chart conclusions for $f'(x)=(x-1)(x+2)$.",
        steps: [
          {
            acceptedLatex: ["x=-2,1", "-2,1"],
            hintMarkdown: "Stationary points come from zeros of $f'$.",
            promptMarkdown: "Zeros of $f'$."
          },
          {
            acceptedLatex: ["\\text{positive}", "+", ">0"],
            hintMarkdown: "Test $x=-3$.",
            promptMarkdown: "Sign of $f'$ on $(-\\infty,-2)$."
          },
          {
            acceptedLatex: ["\\text{negative}", "-", "<0"],
            hintMarkdown: "Test $x=0$.",
            promptMarkdown: "Sign of $f'$ on $(-2,1)$."
          }
        ],
        solutionLatex: "\\text{increasing, decreasing, increasing}",
        solutionMarkdown:
          "The function increases on $(-\\infty,-2)$, decreases on $(-2,1)$, and increases on $(1,\\infty)$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["f(x_1)<f(x_2)"],
        promptLatex: "x_1<x_2,\\quad f'>0",
        promptMarkdown:
          "If $x_1<x_2$ and $f'>0$ on the interval, type the resulting inequality between function values.",
        solutionLatex: "f(x_1)<f(x_2)",
        solutionMarkdown: "This is the definition of increasing applied after the MVT."
      })
  ],
  "C5.6": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\text{local minimum}", "\\text{local min}"],
        promptLatex: "f'(c)=0,\\quad f''(c)>0",
        promptMarkdown: "Type the classification when $f'(c)=0$ and $f''(c)>0$.",
        solutionLatex: "\\text{local minimum}",
        solutionMarkdown:
          "Positive second derivative means the slope is increasing through zero."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "f(x)=x^3-3x,\\quad c=1",
        promptMarkdown:
          "Enter $1$ if $x=1$ is a local minimum for $f(x)=x^3-3x$, and $0$ otherwise.",
        solutionLatex: "1",
        solutionMarkdown: "$f''(x)=6x$, so $f''(1)>0$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "If $f'(c)=0$ and $f''(c)=0$, the second derivative test is inconclusive.",
        distractors: [
          "If $f''(c)=0$, then $c$ is always a local maximum.",
          "If $f''(c)=0$, then $c$ is always a local minimum."
        ],
        promptLatex: "f'(c)=0,\\ f''(c)=0",
        promptMarkdown: "Choose the correct second-derivative-test warning.",
        solutionLatex: "\\text{inconclusive}",
        solutionMarkdown:
          "Use a first-derivative sign chart or other analysis when $f''(c)=0$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(x)=x^3-3x",
        promptMarkdown: "Fill the classification of $f(x)=x^3-3x$.",
        steps: [
          {
            acceptedLatex: ["3x^2-3", "3(x^2-1)"],
            hintMarkdown: "Differentiate $x^3-3x$.",
            promptMarkdown: "First derivative."
          },
          {
            acceptedLatex: ["-1,1", "1,-1"],
            hintMarkdown: "Solve $3x^2-3=0$.",
            promptMarkdown: "Stationary $x$-values."
          },
          {
            acceptedLatex: ["x=-1\\text{ max},\\ x=1\\text{ min}"],
            hintMarkdown: "Use $f''(x)=6x$.",
            promptMarkdown: "Classification."
          }
        ],
        solutionLatex: "x=-1\\text{ local max},\\quad x=1\\text{ local min}",
        solutionMarkdown:
          "The second derivative is negative at $-1$ and positive at $1$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["f''(x)>0"],
        promptLatex: "\\text{concave up}",
        promptMarkdown: "Type the second-derivative condition for concave up.",
        solutionLatex: "f''(x)>0",
        solutionMarkdown: "Positive second derivative means increasing slopes."
      })
  ],
  "C5.7": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\text{endpoints and critical points}",
          "\\text{critical points and endpoints}"
        ],
        promptLatex: "\\max,\\min\\text{ on }[a,b]",
        promptMarkdown:
          "Type the candidate set for global extrema on a closed interval.",
        solutionLatex: "\\text{endpoints and critical points}",
        solutionMarkdown:
          "Closed-interval candidates include endpoints, stationary points, and nondifferentiable points."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: -3,
        promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
        promptMarkdown: "Enter the global minimum value of $f(x)=x^2-4x+1$ on $[0,5]$.",
        solutionLatex: "-3",
        solutionMarkdown: "The candidates $0,2,5$ give values $1,-3,6$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Evaluate endpoints, points where $f'=0$, and points where $f$ is not differentiable.",
        distractors: [
          "Evaluate only points where $f'=0$.",
          "Evaluate only the endpoints."
        ],
        promptLatex: "[a,b]",
        promptMarkdown: "Choose the closed-interval optimization checklist.",
        solutionLatex: "\\text{endpoints, }f'=0,\\text{ and nondifferentiable points}",
        solutionMarkdown:
          "The theorem says global extrema on a closed interval occur at critical points."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
        promptMarkdown: "Fill the closed-interval optimization table.",
        steps: [
          {
            acceptedLatex: ["2"],
            hintMarkdown: "Solve $2x-4=0$.",
            promptMarkdown: "Interior critical point."
          },
          {
            acceptedLatex: ["1,-3,6", "1, -3, 6"],
            hintMarkdown: "Evaluate $f(0)$, $f(2)$, and $f(5)$.",
            promptMarkdown: "Candidate values."
          },
          {
            acceptedLatex: ["6"],
            hintMarkdown: "Take the largest candidate value.",
            promptMarkdown: "Maximum value."
          }
        ],
        solutionLatex: "\\min=-3,\\quad \\max=6",
        solutionMarkdown: "The minimum occurs at $x=2$ and the maximum occurs at $x=5$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 6,
        promptLatex: "f(x)=x^2-4x+1,\\quad [0,5]",
        promptMarkdown: "Enter the global maximum value of $f(x)=x^2-4x+1$ on $[0,5]$.",
        solutionLatex: "6",
        solutionMarkdown: "The largest candidate value is $f(5)=6$."
      })
  ],
  "C5.8": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\text{at most one zero}"],
        promptLatex: "f'\\text{ has fixed sign}",
        promptMarkdown:
          "If $f$ is strictly monotone on an interval, type what this implies about zeros on that interval.",
        solutionLatex: "\\text{at most one zero}",
        solutionMarkdown:
          "A strictly monotone function cannot cross the axis twice on the same interval."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "f\\text{ strictly increasing}",
        promptMarkdown:
          "Enter the maximum number of zeros a strictly increasing function can have on one interval.",
        solutionLatex: "1",
        solutionMarkdown: "Strict monotonicity allows at most one crossing."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Use monotonicity for uniqueness and IVT sign changes for existence.",
        distractors: [
          "Use IVT alone to prove uniqueness.",
          "Use derivative sign alone to prove existence."
        ],
        promptLatex: "f(x)=0",
        promptMarkdown: "Choose the correct zero-counting strategy.",
        solutionLatex: "\\text{IVT plus monotonicity}",
        solutionMarkdown:
          "IVT gives at least one root; monotonicity gives at most one root."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(0)<0,\\ f(1)>0,\\ f'(x)>0\\text{ on }[0,1]",
        promptMarkdown: "Fill the proof that there is exactly one zero on $[0,1]$.",
        steps: [
          {
            acceptedLatex: ["\\text{at least one zero}"],
            hintMarkdown: "Use the sign change and continuity.",
            promptMarkdown: "IVT conclusion."
          },
          {
            acceptedLatex: ["\\text{at most one zero}"],
            hintMarkdown: "Use $f'(x)>0$.",
            promptMarkdown: "Monotonicity conclusion."
          },
          {
            acceptedLatex: ["\\text{exactly one zero}"],
            hintMarkdown: "Combine the previous two conclusions.",
            promptMarkdown: "Final conclusion."
          }
        ],
        solutionLatex: "\\text{exactly one zero}",
        solutionMarkdown: "Existence and uniqueness together prove exactly one zero."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\text{IVT plus monotonicity}"],
        promptLatex: "f(x)=0",
        promptMarkdown: "Type the two tools used for C5 zero-counting.",
        solutionLatex: "\\text{IVT plus monotonicity}",
        solutionMarkdown: "This is the standard C5.8 proof pattern."
      })
  ],
  "C5.9": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["F'(x)=f(x)"],
        promptLatex: "\\text{antiderivative}",
        promptMarkdown: "Type the defining equation for an antiderivative.",
        solutionLatex: "F'(x)=f(x)",
        solutionMarkdown:
          "An antiderivative is a function whose derivative is the original function."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "F(x)=x^3,\\quad f(x)=3x^2",
        promptMarkdown:
          "Enter $1$ if $F(x)=x^3$ is an antiderivative of $3x^2$, and $0$ otherwise.",
        solutionLatex: "1",
        solutionMarkdown: "Differentiating $x^3$ gives $3x^2$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "On an interval, any two antiderivatives of the same continuous function differ by a constant.",
        distractors: [
          "Any two antiderivatives must be identical.",
          "Any two antiderivatives can differ by any differentiable function."
        ],
        promptLatex: "F'=G'=f",
        promptMarkdown: "Choose the correct antiderivative theorem.",
        solutionLatex: "G(x)=F(x)+C",
        solutionMarkdown:
          "The derivative of $G-F$ is zero, so $G-F$ is constant on the interval."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "3x^2+2\\cos x",
        promptMarkdown: "Fill an antiderivative of $3x^2+2\\cos x$.",
        steps: [
          {
            acceptedLatex: ["x^3"],
            hintMarkdown: "Differentiate $x^3$ to get $3x^2$.",
            promptMarkdown: "Antiderivative of $3x^2$."
          },
          {
            acceptedLatex: ["2\\sin x"],
            hintMarkdown: "Differentiate $\\sin x$ to get $\\cos x$.",
            promptMarkdown: "Antiderivative of $2\\cos x$."
          },
          {
            acceptedLatex: ["C", "+C"],
            hintMarkdown: "Every family of primitives includes an arbitrary constant.",
            promptMarkdown: "Constant term."
          }
        ],
        solutionLatex: "x^3+2\\sin x+C",
        solutionMarkdown: "Differentiate the final expression to check it."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x^3+2\\sin x+C"],
        promptLatex: "3x^2+2\\cos x",
        promptMarkdown: "Type a family of antiderivatives for $3x^2+2\\cos x$.",
        solutionLatex: "x^3+2\\sin x+C",
        solutionMarkdown: "The derivative of $x^3+2\\sin x+C$ is $3x^2+2\\cos x$."
      })
  ],
  "C5.10": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}"],
        promptLatex: "\\text{L'Hopital}",
        promptMarkdown:
          "Type the compact L'Hopital conclusion after the hypotheses are checked.",
        solutionLatex: "\\lim\\frac{f}{g}=\\lim\\frac{f'}{g'}",
        solutionMarkdown:
          "The original quotient limit equals the derivative quotient limit only under the valid indeterminate-form hypotheses."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.2,
        promptLatex: "\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}",
        promptMarkdown:
          "Enter the value of $\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}$ as a decimal.",
        solutionLatex: "\\frac15",
        solutionMarkdown: "L'Hopital gives $\\lim_{x\\to0}\\frac{e^x}{5+2x}=1/5$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "First check the quotient is $0/0$ or infinity/infinity and that the derivative quotient limit exists.",
        distractors: [
          "Differentiate numerator and denominator for every quotient limit.",
          "Apply the rule only when numerator and denominator are polynomials."
        ],
        promptLatex: "\\frac{f(x)}{g(x)}",
        promptMarkdown: "Choose the valid L'Hopital habit.",
        solutionLatex: "\\text{check indeterminate form first}",
        solutionMarkdown:
          "Misusing L'Hopital on a non-indeterminate quotient can change the answer."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\lim_{x\\to0}\\frac{e^x-1}{5x+x^2}",
        promptMarkdown: "Fill the L'Hopital computation.",
        steps: [
          {
            acceptedLatex: ["e^x"],
            hintMarkdown: "Differentiate the numerator.",
            promptMarkdown: "Derivative of $e^x-1$."
          },
          {
            acceptedLatex: ["5+2x"],
            hintMarkdown: "Differentiate the denominator.",
            promptMarkdown: "Derivative of $5x+x^2$."
          },
          {
            acceptedLatex: ["\\frac15", "1/5"],
            hintMarkdown: "Evaluate at $x=0$.",
            promptMarkdown: "Limit value."
          }
        ],
        solutionLatex: "\\frac15",
        solutionMarkdown: "The derivative quotient is continuous at $0$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["-1"],
        promptLatex: "\\lim_{x\\to1}\\frac{\\ln x}{1-x}",
        promptMarkdown: "Evaluate $\\lim_{x\\to1}\\frac{\\ln x}{1-x}$.",
        solutionLatex: "-1",
        solutionMarkdown:
          "The form is $0/0$ and L'Hopital gives $\\lim_{x\\to1}\\frac{1/x}{-1}=-1$."
      })
  ],
  "C5.P": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\text{hypotheses}\\to\\text{derivative}\\to\\text{conclusion}"
        ],
        promptLatex: "C5\\text{ checklist}",
        promptMarkdown: "Type the C5 theorem-use checklist.",
        solutionLatex: "\\text{hypotheses}\\to\\text{derivative}\\to\\text{conclusion}",
        solutionMarkdown:
          "Most C5 mistakes come from using a correct theorem before checking its hypotheses."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 2,
        promptLatex: "f(x)=x^2,\\quad [1,3]",
        promptMarkdown:
          "As a quick C5 review, enter the MVT point for $f(x)=x^2$ on $[1,3]$.",
        solutionLatex: "2",
        solutionMarkdown: "The secant slope is $4$ and $2c=4$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Select the theorem by the target conclusion, then verify the conditions before computing.",
        distractors: [
          "Start differentiating immediately and choose a theorem afterward.",
          "Use L'Hopital for every limit in Chapter 5."
        ],
        promptLatex: "\\text{C5 exam method}",
        promptMarkdown: "Choose the safest Chapter 5 exam habit.",
        solutionLatex: "\\text{check conditions first}",
        solutionMarkdown: "C5 blends theorem hypotheses with derivative computations."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\text{C5 method}",
        promptMarkdown: "Fill the general C5 proof/computation order.",
        steps: [
          {
            acceptedLatex: ["\\text{check hypotheses}"],
            hintMarkdown:
              "Continuity, differentiability, interval, or indeterminate-form conditions come first.",
            promptMarkdown: "First step."
          },
          {
            acceptedLatex: ["\\text{differentiate}"],
            hintMarkdown: "Most C5 tools use derivative information.",
            promptMarkdown: "Second step."
          },
          {
            acceptedLatex: ["\\text{state conclusion}"],
            hintMarkdown: "Finish with the theorem's exact conclusion.",
            promptMarkdown: "Final step."
          }
        ],
        solutionLatex:
          "\\text{check hypotheses}\\to\\text{differentiate}\\to\\text{state conclusion}",
        solutionMarkdown:
          "This pattern covers MVT, monotonicity, extrema, zero counts, antiderivatives, and L'Hopital."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\text{check hypotheses first}"],
        promptLatex: "\\text{common C5 trap}",
        promptMarkdown: "Type the short warning that prevents most C5 theorem errors.",
        solutionLatex: "\\text{check hypotheses first}",
        solutionMarkdown:
          "Correct derivative work is not enough if the theorem conditions fail."
      })
  ]
};
