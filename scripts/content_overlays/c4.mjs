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
    reviewStatus: "C4 manual authored exam-quality pass",
    workedExample: {
      conclusionMarkdown,
      promptMarkdown,
      stepsMarkdown,
      title: workedExampleTitle
    }
  };
}

export const C4_AUTHORED_OVERLAYS = {
  "C4.1-D#204": overlay({
    lessonTitle: "C4.1 Tangents, Difference Quotients, and Derivatives",
    lessonBodyLatex: "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
    lessonBodyMarkdown:
      "The derivative is the limiting gradient of secants through a point. If $f$ is defined on an open interval containing $x$, then $f$ is differentiable at $x$ when\n\n$$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$$\n\nexists. The fraction is the difference quotient. Geometrically, $f'(x)$ is the gradient of the tangent line at $x$.",
    workedExampleTitle: "Compute a derivative from the definition",
    promptMarkdown: "Use the definition to find the derivative of $f(x)=x^2$.",
    stepsMarkdown: [
      "Start with $\\frac{f(x+h)-f(x)}{h}$.",
      "Substitute $f(x)=x^2$: $\\frac{(x+h)^2-x^2}{h}$.",
      "Simplify to $2x+h$, then let $h\\to0$."
    ],
    conclusionMarkdown: "The derivative is $f'(x)=2x$."
  }),

  "C4.1-C#205": overlay({
    lessonTitle: "C4.1 First-Principles and Tangent-Line Examples",
    lessonBodyLatex: "y-f(a)=f'(a)(x-a)",
    lessonBodyMarkdown:
      "A first-principles tangent problem has two targets: the derivative value and the tangent equation. Once the derivative at $a$ is known, use\n\n$$y-f(a)=f'(a)(x-a).$$\n\nRoot expressions often need rationalisation before the limit can be evaluated.",
    workedExampleTitle: "Tangent to a square-root curve",
    promptMarkdown: "Find the tangent to $f(x)=\\sqrt{x}$ at $x=16$.",
    stepsMarkdown: [
      "Rationalise the difference quotient $\\frac{\\sqrt{16+h}-4}{h}$.",
      "It becomes $\\frac{1}{\\sqrt{16+h}+4}$, so the derivative value is $1/8$.",
      "Use the point $(16,4)$ and gradient $1/8$."
    ],
    conclusionMarkdown: "The tangent is $y-4=\\frac18(x-16)$."
  }),

  "C4.2-H#206": overlay({
    lessonTitle: "C4.2 Differentiation Rules",
    lessonBodyLatex:
      "(fg)'=f'g+fg',\\qquad \\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2},\\qquad (f\\circ g)'=f'(g)g'",
    lessonBodyMarkdown:
      "C4.2 replaces repeated first-principles work with rules. The core table includes constants, powers, $\\sin x$, and $e^x$. The main rules are\n\n$$(f+g)'=f'+g',\\qquad (Cf)'=Cf',$$\n\n$$(fg)'=f'g+fg',\\qquad \\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2},$$\n\nand the chain rule\n\n$$(f\\circ g)'(x)=f'(g(x))g'(x).$$",
    workedExampleTitle: "Identify the correct rule",
    promptMarkdown: "Differentiate $y=(\\sin x+1)^7$.",
    stepsMarkdown: [
      "Use the chain rule with outside function $u^7$ and inside function $u=\\sin x+1$.",
      "Differentiate the outside to get $7u^6$.",
      "Multiply by the inside derivative $\\cos x$."
    ],
    conclusionMarkdown: "$y'=7(\\sin x+1)^6\\cos x$."
  }),

  "C4.2-C#207": overlay({
    lessonTitle: "C4.2 Differentiating Mixed Expressions",
    lessonBodyLatex: "\\frac{d}{dx}\\left[x(x^2-4)^{1/2}\\right]",
    lessonBodyMarkdown:
      "Mixed derivative computations usually require choosing the outer structure first. Products need the product rule, quotients need the quotient rule, and powers of composite expressions need the chain rule. Write the rule before simplifying so signs and factors are visible.",
    workedExampleTitle: "Differentiate a product with a chain-rule factor",
    promptMarkdown: "Differentiate $f(x)=x(x^2-4)^{1/2}$.",
    stepsMarkdown: [
      "Use the product rule with $u=x$ and $v=(x^2-4)^{1/2}$.",
      "The derivative of $v$ is $x(x^2-4)^{-1/2}$ by the chain rule.",
      "Combine the two product-rule terms."
    ],
    conclusionMarkdown: "$f'(x)=(x^2-4)^{1/2}+x^2(x^2-4)^{-1/2}$."
  }),

  "C4.3-P#208": overlay({
    lessonTitle: "C4.3 Proofs of Differentiation Rules",
    lessonBodyLatex: "\\frac{(fg)(x+h)-(fg)(x)}{h}",
    lessonBodyMarkdown:
      "Proofs of differentiation rules return to the difference quotient. The product-rule proof adds and subtracts the same middle term:\n\n$$f(x+h)g(x+h)-f(x)g(x+h)+f(x)g(x+h)-f(x)g(x).$$\n\nThis separates the quotient into one derivative for $f$ and one derivative for $g$.",
    workedExampleTitle: "Product-rule proof split",
    promptMarkdown: "What term is added and subtracted in the product-rule proof?",
    stepsMarkdown: [
      "Start from $f(x+h)g(x+h)-f(x)g(x)$.",
      "Insert a term that contains $f(x)$ and $g(x+h)$.",
      "This creates one difference in $f$ and one difference in $g$."
    ],
    conclusionMarkdown: "Add and subtract $f(x)g(x+h)$."
  }),

  "C4.3-H#209": overlay({
    lessonTitle: "C4.3 Derivatives of Sine and Rational Powers",
    lessonBodyLatex:
      "\\lim_{h\\to0}\\frac{\\sin h}{h}=1,\\qquad \\frac{d}{dx}x^q=qx^{q-1}",
    lessonBodyMarkdown:
      "The notes prove $\\frac{d}{dx}\\sin x=\\cos x$ using the angle-sum identity and the standard limit\n\n$$\\lim_{h\\to0}\\frac{\\sin h}{h}=1.$$\n\nThey also extend the power rule to rational exponents by implicit differentiation: if $y=x^q$, raise both sides to an integer power and differentiate.",
    workedExampleTitle: "Use rational-power differentiation",
    promptMarkdown: "Differentiate $x^{1/2}$.",
    stepsMarkdown: [
      "Use the rational-power rule with $q=1/2$.",
      "Compute $q-1=-1/2$.",
      "Write the derivative in radical form if useful."
    ],
    conclusionMarkdown: "$\\frac{d}{dx}x^{1/2}=\\frac12x^{-1/2}=\\frac{1}{2\\sqrt{x}}$."
  }),

  "C4.4-T#210": overlay({
    lessonTitle: "C4.4 Implicit Differentiation",
    lessonBodyLatex: "\\frac{d}{dx}g(y)=g'(y)\\frac{dy}{dx}",
    lessonBodyMarkdown:
      "Implicit differentiation treats $y$ as a function of $x$. When differentiating a term involving $y$, the chain rule contributes a factor of $\\frac{dy}{dx}$:\n\n$$\\frac{d}{dx}g(y)=g'(y)\\frac{dy}{dx}.$$\n\nAfter differentiating both sides, collect the $\\frac{dy}{dx}$ terms and solve for $\\frac{dy}{dx}$.",
    workedExampleTitle: "Differentiate the unit circle implicitly",
    promptMarkdown: "Find $\\frac{dy}{dx}$ from $x^2+y^2=1$.",
    stepsMarkdown: [
      "Differentiate both sides with respect to $x$.",
      "Use $\\frac{d}{dx}(y^2)=2y\\frac{dy}{dx}$.",
      "Solve $2x+2y\\frac{dy}{dx}=0$."
    ],
    conclusionMarkdown: "$\\frac{dy}{dx}=-\\frac{x}{y}$."
  }),

  "C4.4-C#211": overlay({
    lessonTitle: "C4.4 Tangents to Implicit Curves",
    lessonBodyLatex: "x^3+y^3=3(x+y)",
    lessonBodyMarkdown:
      "For a tangent to an implicit curve, first differentiate the relation, then substitute the point to find the gradient. The point must lie on the curve. Once the gradient is known, use the point-gradient line equation.",
    workedExampleTitle: "Find an implicit tangent gradient",
    promptMarkdown: "Find $\\frac{dy}{dx}$ for $x^2-xy+y^2=6$.",
    stepsMarkdown: [
      "Differentiate term by term: $2x-(y+x\\frac{dy}{dx})+2y\\frac{dy}{dx}=0$.",
      "Collect the $\\frac{dy}{dx}$ terms.",
      "Solve for $\\frac{dy}{dx}$."
    ],
    conclusionMarkdown: "$\\frac{dy}{dx}=\\frac{y-2x}{2y-x}$."
  }),

  "C4.5-H#212": overlay({
    lessonTitle: "C4.5 Differentiability, Continuity, and Split Functions",
    lessonBodyLatex:
      "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a",
    lessonBodyMarkdown:
      "Differentiability is stronger than continuity. The theorem is\n\n$$f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a.$$\n\nThe contrapositive is also exam-useful: if $f$ is not continuous at $a$, then $f$ is not differentiable at $a$. The converse is false: $|x|$ is continuous at $0$ but not differentiable there.",
    workedExampleTitle: "Use the contrapositive",
    promptMarkdown:
      "If a function has a jump discontinuity at $a$, what can you conclude about differentiability at $a$?",
    stepsMarkdown: [
      "A jump discontinuity means the function is not continuous at $a$.",
      "Differentiability would imply continuity.",
      "Use the contrapositive."
    ],
    conclusionMarkdown: "The function is not differentiable at $a$."
  }),

  "C4.5-C#213": overlay({
    lessonTitle: "C4.5 Split-Function Differentiability Checks",
    lessonBodyLatex:
      "\\lim_{h\\to0^-}\\frac{f(a+h)-f(a)}{h}=\\lim_{h\\to0^+}\\frac{f(a+h)-f(a)}{h}",
    lessonBodyMarkdown:
      "At a split point, first force continuity, then compare left and right difference quotients. If the pieces are differentiable around the join and the function is continuous there, it is enough to match the one-sided derivatives.",
    workedExampleTitle: "Match a sine-polynomial split",
    promptMarkdown:
      "Let $f(x)=\\sin x$ for $x\\ge0$ and $f(x)=x^2+bx+c$ for $x<0$. Find $b,c$ for differentiability at $0$.",
    stepsMarkdown: [
      "Continuity gives $c=0$.",
      "The right derivative is $\\cos0=1$.",
      "The left derivative is $b$."
    ],
    conclusionMarkdown: "Differentiability requires $b=1$ and $c=0$."
  }),

  "C4.6-T#214": overlay({
    lessonTitle: "C4.6 Linear Approximation",
    lessonBodyLatex: "f(x)\\approx f(a)+f'(a)(x-a)",
    lessonBodyMarkdown:
      "A differentiable function is locally close to its tangent line. Near $x=a$,\n\n$$f(x)\\approx f(a)+f'(a)(x-a).$$\n\nThis approximation is useful when $x$ is close to a value where $f(a)$ and $f'(a)$ are easy to compute.",
    workedExampleTitle: "Build a tangent approximation",
    promptMarkdown: "Use a tangent line at $a=9$ to approximate $\\sqrt{9.001}$.",
    stepsMarkdown: [
      "For $f(x)=\\sqrt{x}$, $f(9)=3$.",
      "The derivative is $f'(x)=\\frac{1}{2\\sqrt{x}}$, so $f'(9)=\\frac16$.",
      "Use $f(x)\\approx3+\\frac16(x-9)$."
    ],
    conclusionMarkdown: "$\\sqrt{9.001}\\approx3+\\frac{1}{6000}$."
  }),

  "C4.6-C#215": overlay({
    lessonTitle: "C4.6 Approximation Computations",
    lessonBodyLatex: "\\sqrt[3]{8.01}\\approx 2+\\frac{0.01}{12}",
    lessonBodyMarkdown:
      "For approximation questions, choose the nearby clean input first. Then compute the tangent line once and substitute the nearby target value. The method is more accurate than using the function value alone because it includes the first-order rate of change.",
    workedExampleTitle: "Approximate a cube root",
    promptMarkdown: "Approximate $\\sqrt[3]{8.01}$ using a tangent at $8$.",
    stepsMarkdown: [
      "Let $f(x)=x^{1/3}$ and choose $a=8$.",
      "$f(8)=2$ and $f'(x)=\\frac13x^{-2/3}$, so $f'(8)=\\frac1{12}$.",
      "Substitute $x=8.01$ into the tangent approximation."
    ],
    conclusionMarkdown: "$\\sqrt[3]{8.01}\\approx 2+\\frac{0.01}{12}$."
  }),

  "C4.7-A#216": overlay({
    lessonTitle: "C4.7 Derivatives as Rates of Change",
    lessonBodyLatex: "\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}",
    lessonBodyMarkdown:
      "A derivative with respect to time is a rate of change. Related-rates questions use the chain rule to connect rates of related variables:\n\n$$\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}.$$\n\nThe reliable setup is variables, known rates, target rate, relation equation, then differentiate.",
    workedExampleTitle: "Balloon volume rate",
    promptMarkdown:
      "A sphere has $V=\\frac43\\pi r^3$ and $\\frac{dr}{dt}=6$. Find $\\frac{dV}{dt}$ when $r=20$.",
    stepsMarkdown: [
      "Differentiate $V$ with respect to $r$: $\\frac{dV}{dr}=4\\pi r^2$.",
      "Use $\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}$.",
      "Substitute $r=20$ and $\\frac{dr}{dt}=6$."
    ],
    conclusionMarkdown: "$\\frac{dV}{dt}=9600\\pi$."
  }),

  "C4.7-C#217": overlay({
    lessonTitle: "C4.7 Related-Rates Workflows",
    lessonBodyLatex: "x^2+y^2=s^2",
    lessonBodyMarkdown:
      "A related-rates solution translates the geometry or physics into an equation before differentiating. For moving points on axes, the distance relation is usually\n\n$$x^2+y^2=s^2.$$\n\nDifferentiate with respect to time and only then substitute the instant values.",
    workedExampleTitle: "Distance between moving points",
    promptMarkdown:
      "If $x=30$, $y=40$, $\\frac{dx}{dt}=5$, and $\\frac{dy}{dt}=10$, find $\\frac{ds}{dt}$ for $s^2=x^2+y^2$.",
    stepsMarkdown: [
      "Differentiate: $2s\\frac{ds}{dt}=2x\\frac{dx}{dt}+2y\\frac{dy}{dt}$.",
      "At the instant, $s=50$.",
      "Substitute the rates and lengths."
    ],
    conclusionMarkdown: "$\\frac{ds}{dt}=\\frac{30(5)+40(10)}{50}=11$."
  }),

  "C4.8-D#218": overlay({
    lessonTitle: "C4.8 Local Extrema and Stationary Points",
    lessonBodyLatex: "f'(c)=0",
    lessonBodyMarkdown:
      "A local minimum point is lower than nearby values; a local maximum point is higher than nearby values. If $f$ is differentiable at an interior local maximum or minimum point $c$, then\n\n$$f'(c)=0.$$\n\nA point where $f'(c)=0$ is called a stationary point, but a stationary point need not be a local maximum or minimum.",
    workedExampleTitle: "Identify stationary point candidates",
    promptMarkdown:
      "Why must an interior differentiable local extremum have horizontal tangent?",
    stepsMarkdown: [
      "At a local maximum, nearby right-hand difference quotients are non-positive.",
      "Nearby left-hand difference quotients are non-negative.",
      "If the two-sided derivative exists, the only possible common value is $0$."
    ],
    conclusionMarkdown: "Thus $f'(c)=0$."
  }),

  "C4.8-H#219": overlay({
    lessonTitle: "C4.8 Derivative-Zero Necessary Condition",
    lessonBodyLatex:
      "c\\text{ interior local extremum and }f\\text{ differentiable at }c\\Rightarrow f'(c)=0",
    lessonBodyMarkdown:
      "The derivative-zero condition is necessary, not sufficient. It only applies to interior points where the derivative exists. It gives candidates for local extrema, but later tools are needed to classify them.",
    workedExampleTitle: "Use the necessary condition carefully",
    promptMarkdown:
      "Does $f'(c)=0$ by itself prove that $c$ is a local maximum or minimum?",
    stepsMarkdown: [
      "The theorem gives one implication: local extremum plus differentiability implies derivative zero.",
      "It does not give the reverse implication.",
      "A stationary point can be neither a maximum nor a minimum."
    ],
    conclusionMarkdown: "No. $f'(c)=0$ identifies a candidate, not a classification."
  }),

  "C4.8-C#220": overlay({
    lessonTitle: "C4.8 Finding Stationary Points",
    lessonBodyLatex: "f'(x)=20x^2(x+2)(x-3)",
    lessonBodyMarkdown:
      "To find stationary points, differentiate and solve $f'(x)=0$. In C4, classification is introductory: you can identify the stationary values, but the systematic max/min tests are developed in the next chapter.",
    workedExampleTitle: "Factor a derivative",
    promptMarkdown: "Find the stationary points of $f(x)=4x^5-5x^4-40x^3-2$.",
    stepsMarkdown: [
      "Differentiate: $f'(x)=20x^4-20x^3-120x^2$.",
      "Factor: $f'(x)=20x^2(x+2)(x-3)$.",
      "Set each factor equal to zero."
    ],
    conclusionMarkdown: "The stationary points occur at $x=-2,0,3$."
  }),

  "C4.9-A#221": overlay({
    lessonTitle: "C4.9 Maple Derivative Syntax",
    lessonBodyLatex: "\\texttt{diff}(f(x),x),\\qquad \\texttt{diff}(f(x),x\\$2)",
    lessonBodyMarkdown:
      "Maple-style derivative syntax uses `diff`. A first derivative is entered as\n\n$$\\texttt{diff}(f(x),x)$$\n\nand an $n$th derivative as\n\n$$\\texttt{diff}(f(x),x\\$n).$$\n\nUse software output as a check, then still interpret the derivative rule and simplify the result for exam work.",
    workedExampleTitle: "Write a Maple derivative command",
    promptMarkdown:
      "Write a Maple-style command for the second derivative of $x^3e^{5x}$.",
    stepsMarkdown: [
      "Use `diff` with the expression first.",
      "Use `x$2` for the second derivative with respect to $x$.",
      "Keep the command local and deterministic."
    ],
    conclusionMarkdown: "A valid command is $\\texttt{diff}(x^3*exp(5*x),x\\$2)$."
  }),

  "C4.P-Q#222": overlay({
    lessonTitle: "C4.P Chapter 4 Exam Practice Checklist",
    lessonBodyLatex:
      "\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}",
    lessonBodyMarkdown:
      "C4 practice mixes derivative definitions, rules, implicit differentiation, split functions, approximation, rates, stationary points, and Maple. The reliable workflow is\n\n$$\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}.$$\n\nUse first principles when requested, otherwise choose the derivative rule, interpret the result in context, and check continuity, domain, or units.",
    workedExampleTitle: "Choose the C4 method",
    promptMarkdown:
      "A problem asks for the rate at which a volume changes as a radius changes. What is the C4 method?",
    stepsMarkdown: [
      "Define the variables and known rates.",
      "Write the relation between volume and radius.",
      "Differentiate with respect to time using the chain rule."
    ],
    conclusionMarkdown:
      "This is a related-rates problem, so use the chain rule after setting up the relation."
  })
};
