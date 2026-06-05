import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("C10 manual authored exam-quality pass");

export const C10_AUTHORED_OVERLAYS = {
  "C10.1-D#319": overlay({
    lessonTitle: "C10.1 Hyperbolic Sine And Cosine Definitions",
    lessonBodyLatex:
      "\\sinh x=\\frac{e^x-e^{-x}}2,\\qquad \\cosh x=\\frac{e^x+e^{-x}}2",
    lessonBodyMarkdown:
      "Forget circles and triangles. Hyperbolic functions are not fake trigonometry. They map structural tension.\n\nString a heavy physical cable between two anchor points and let it hang under its own weight. The shape it settles into is not a parabola. It is a perfect hyperbolic cosine curve, $\\cosh x$. The math is just bookkeeping on the balance between gravity pulling the cable down and tension pulling it sideways.\n\nUnderneath, $\\sinh$ and $\\cosh$ are pure exponential combinations:\n\n$$\\sinh x=\\frac{e^x-e^{-x}}2,\\qquad \\cosh x=\\frac{e^x+e^{-x}}2.$$\n\nNothing periodic, nothing oscillating. The name comes from the identity $\\cosh^2x-\\sinh^2x=1$, which traces a hyperbola exactly as $\\cos^2t+\\sin^2t=1$ traces a circle. In the Maple terminal you call the cable shape directly: `sinh(x)`, `cosh(x)`, and the ratio `tanh(x)`.",
    visualDirective:
      "Drag the two physical anchor points apart on the HUD. Watch how the heavy catenary cable dynamically sags and stretches, automatically calculating the exact $\\cosh(x)$ tension curve required to prevent the line from snapping.",
    workedExampleTitle: "Evaluate at zero",
    promptMarkdown: "Evaluate $\\sinh0$ and $\\cosh0$ from the definitions.",
    stepsMarkdown: [
      "Use $e^0=1$ and $e^{-0}=1$.",
      "$\\sinh0=(1-1)/2$.",
      "$\\cosh0=(1+1)/2$."
    ],
    conclusionMarkdown: "$\\sinh0=0$ and $\\cosh0=1$."
  }),

  "C10.1-H#320": overlay({
    lessonTitle: "C10.1 Basic Properties Of $\\sinh$ And $\\cosh$",
    lessonBodyLatex:
      "\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x",
    lessonBodyMarkdown:
      "Differentiating the definitions gives\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x.$$\n\nThe function $\\sinh$ is odd and increasing. The function $\\cosh$ is even, satisfies $\\cosh0=1$, has minimum value $1$, and decreases on $(-\\infty,0)$ then increases on $(0,\\infty)$. The key identity is $\\cosh^2x-\\sinh^2x=1$.",
    workedExampleTitle: "Prove the main identity",
    promptMarkdown: "Use definitions to prove $\\cosh^2x-\\sinh^2x=1$.",
    stepsMarkdown: [
      "Write $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$.",
      "Use difference of squares.",
      "Simplify $e^xe^{-x}=1$."
    ],
    conclusionMarkdown: "$\\cosh^2x-\\sinh^2x=1$."
  }),

  "C10.1-C#321": overlay({
    lessonTitle: "C10.1 Evaluating And Graphing $\\sinh$ And $\\cosh$",
    lessonBodyLatex:
      "x(t)=\\cosh t,\\qquad y(t)=\\sinh t\\quad\\Rightarrow\\quad x^2-y^2=1",
    lessonBodyMarkdown:
      "The graph of $\\sinh x$ is odd, increasing, and behaves like $e^x/2$ for large positive $x$. The graph of $\\cosh x$ is even, has vertex $(0,1)$, and also behaves like $e^x/2$ for large positive $x$. The parametric curve $x=\\cosh t$, $y=\\sinh t$ lies on $x^2-y^2=1$, the right branch of a hyperbola.",
    workedExampleTitle: "Eliminate the parameter",
    promptMarkdown:
      "For $x(t)=\\cosh t$, $y(t)=\\sinh t$, find the Cartesian equation.",
    stepsMarkdown: [
      "Use the identity $\\cosh^2t-\\sinh^2t=1$.",
      "Substitute $x=\\cosh t$ and $y=\\sinh t$.",
      "Note that $x>0$."
    ],
    conclusionMarkdown: "The curve is $x^2-y^2=1$ with $x>0$."
  }),

  "C10.2-D#322": overlay({
    lessonTitle: "C10.2 Other Hyperbolic Function Definitions",
    lessonBodyLatex:
      "\\tanh x=\\frac{\\sinh x}{\\cosh x},\\quad \\operatorname{sech}x=\\frac1{\\cosh x}",
    lessonBodyMarkdown:
      "Once you have the hanging cable, the other hyperbolic functions are just useful ratios read off it. The headline one is $\\tanh x$: it is the slope of the cable at a point.\n\nThe four ratios are defined by analogy with trig:\n\n$$\\tanh x=\\frac{\\sinh x}{\\cosh x},\\qquad \\coth x=\\frac{\\cosh x}{\\sinh x},$$\n\n$$\\operatorname{sech}x=\\frac1{\\cosh x},\\qquad \\operatorname{csch}x=\\frac1{\\sinh x}.$$\n\nWatch the denominators. Since $\\sinh 0=0$, both $\\coth x$ and $\\operatorname{csch}x$ blow up and are undefined at $x=0$, the bottom of the sag. The $\\tanh$ slope is the well-behaved one: it stays trapped between $-1$ and $1$ because a hanging cable never goes vertical. In the Maple terminal it is `tanh(x)`.",
    visualDirective:
      "Slide a marker along the catenary cable. Watch the $\\tanh$ readout report the local slope, climbing toward but never reaching the asymptote of $1$ near the anchors and sitting at exactly $0$ at the lowest point of the sag.",
    workedExampleTitle: "Evaluate $\\tanh0$",
    promptMarkdown: "Use the definition to evaluate $\\tanh0$.",
    stepsMarkdown: ["$\\sinh0=0$.", "$\\cosh0=1$.", "Divide $\\sinh0$ by $\\cosh0$."],
    conclusionMarkdown: "$\\tanh0=0$."
  }),

  "C10.2-C#323": overlay({
    lessonTitle: "C10.2 Manipulating Hyperbolic Ratios",
    lessonBodyLatex: "\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
    lessonBodyMarkdown:
      "Because $\\tanh x=\\sinh x/\\cosh x$, the quotient rule and $\\cosh^2x-\\sinh^2x=1$ give\n\n$$\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nThe graph of $\\tanh x$ is odd, increasing, has slope $1$ at the origin, and approaches horizontal asymptotes $y=1$ and $y=-1$.",
    workedExampleTitle: "Differentiate $\\tanh x$",
    promptMarkdown: "Differentiate $\\tanh x=\\sinh x/\\cosh x$.",
    stepsMarkdown: [
      "Apply the quotient rule.",
      "Use $\\sinh' x=\\cosh x$ and $\\cosh' x=\\sinh x$.",
      "Simplify with $\\cosh^2x-\\sinh^2x=1$."
    ],
    conclusionMarkdown: "$\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x$."
  }),

  "C10.3-H#324": overlay({
    lessonTitle: "C10.3 Hyperbolic Identities",
    lessonBodyLatex:
      "\\cosh^2x-\\sinh^2x=1,\\qquad 1-\\tanh^2x=\\operatorname{sech}^2x",
    lessonBodyMarkdown:
      "Hyperbolic identities are the structural constraints of the cable. They are not arbitrary trig facts to memorise. Each one is a rule that the tension geometry can never violate.\n\nThe master constraint is $\\cosh^2x-\\sinh^2x=1$. Read it as: no matter how you drag the anchors, this combination of vertical tension and horizontal tension always balances out to a fixed unit. Divide that one rule by $\\cosh^2x$ and the slope version drops out:\n\n$$\\cosh^2x-\\sinh^2x=1,$$\n\n$$1-\\tanh^2x=\\operatorname{sech}^2x,$$\n\n$$\\coth^2x-1=\\operatorname{csch}^2x.$$\n\nThe addition formulas, $\\sinh(x\\pm y)=\\sinh x\\cosh y\\pm\\cosh x\\sinh y$ and $\\cosh(x\\pm y)=\\cosh x\\cosh y\\pm\\sinh x\\sinh y$, mirror the trig ones but watch the signs: there is no sign flip on the $\\cosh$ addition. In the Maple terminal you can verify any of them with `simplify(cosh(x)^2 - sinh(x)^2)`.",
    visualDirective:
      "Drag the anchor points to reshape the cable. Watch the live identity meter holding $\\cosh^2x-\\sinh^2x$ pinned to exactly $1$ for every configuration, confirming the structural constraint never breaks.",
    workedExampleTitle: "Derive a ratio identity",
    promptMarkdown: "Derive $1-\\tanh^2x=\\operatorname{sech}^2x$.",
    stepsMarkdown: [
      "Start from $\\cosh^2x-\\sinh^2x=1$.",
      "Divide by $\\cosh^2x$.",
      "Use the definitions of $\\tanh$ and $\\operatorname{sech}$."
    ],
    conclusionMarkdown: "$1-\\tanh^2x=\\operatorname{sech}^2x$."
  }),

  "C10.3-C#325": overlay({
    lessonTitle: "C10.3 Proving And Using Hyperbolic Identities",
    lessonBodyLatex: "\\cosh(2x)=\\cosh^2x+\\sinh^2x",
    lessonBodyMarkdown:
      "Hyperbolic identities can be proved directly from the exponential definitions or by adapting trig identities with the sign changes noted in the course. The common double-angle identities are\n\n$$\\sinh(2x)=2\\sinh x\\cosh x,$$\n\n$$\\cosh(2x)=\\cosh^2x+\\sinh^2x,$$\n\n$$\\tanh(2x)=\\frac{2\\tanh x}{1+\\tanh^2x}.$$",
    workedExampleTitle: "Use a double-angle identity",
    promptMarkdown: "Simplify $\\cosh(2\\sinh^{-1}3)$.",
    stepsMarkdown: [
      "Use $\\cosh(2t)=1+2\\sinh^2t$.",
      "Let $t=\\sinh^{-1}3$.",
      "Then $\\sinh t=3$."
    ],
    conclusionMarkdown: "$\\cosh(2\\sinh^{-1}3)=1+2\\cdot3^2=19$."
  }),

  "C10.4-H#326": overlay({
    lessonTitle: "C10.4 Hyperbolic Derivatives And Integrals",
    lessonBodyLatex:
      "\\frac{d}{dx}\\sinh x=\\cosh x,\\quad \\frac{d}{dx}\\cosh x=\\sinh x,\\quad \\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
    lessonBodyMarkdown:
      "Hyperbolic calculus is cleaner than circular trigonometry because the cable does not loop or oscillate. There is no cycle to chase, so the sign bookkeeping is simpler.\n\nDifferentiating the cable curve gives its slope at each point: how steeply the cable rises there. Here is the rule that trips people up: unlike $\\cos$, whose derivative goes negative, the derivative of $\\cosh x$ is positive $\\sinh x$. No minus sign appears. The slope is steepest near the anchors and exactly zero at the lowest point of the sag.\n\n$$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x,\\qquad \\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x.$$\n\nThe reciprocal functions do carry minus signs: $\\coth' x=-\\operatorname{csch}^2x$, $\\operatorname{sech}'x=-\\operatorname{sech}x\\tanh x$, $\\operatorname{csch}'x=-\\operatorname{csch}x\\coth x$. Integration just reverses these, accumulating the total cable load between the towers. In the Maple terminal run `diff(cosh(x), x)` and trust the positive `sinh(x)` it returns.",
    visualDirective:
      "Slide the shear-force scanner along the hanging cable. Notice how the derivative readout perfectly tracks the steepest tension points near the anchors, while registering exactly zero shear stress at the absolute bottom of the sag.",
    workedExampleTitle: "Differentiate a composite hyperbolic expression",
    promptMarkdown: "Differentiate $f(x)=\\ln(\\operatorname{sech}(2x))$.",
    stepsMarkdown: [
      "Differentiate $\\operatorname{sech}(2x)$ using the chain rule.",
      "Divide by $\\operatorname{sech}(2x)$ because $f=\\ln u$.",
      "Cancel the common factor."
    ],
    conclusionMarkdown: "$f'(x)=-2\\tanh(2x)$."
  }),

  "C10.4-C#327": overlay({
    lessonTitle: "C10.4 Hyperbolic Differentiation And Integration Examples",
    lessonBodyLatex: "\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C",
    lessonBodyMarkdown:
      "Hyperbolic integration usually reverses a derivative and then accounts for the chain rule. For example,\n\n$$\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C.$$\n\nFor products such as $\\int x\\cosh x\\,dx$, use integration by parts. For mixed exponential-hyperbolic expressions, expand $\\sinh x$ or $\\cosh x$ into exponentials.",
    workedExampleTitle: "Integrate a scaled hyperbolic sine",
    promptMarkdown: "Find $\\int\\sinh(5x)\\,dx$.",
    stepsMarkdown: [
      "The antiderivative of $\\sinh u$ is $\\cosh u$.",
      "Here $u=5x$ and $du/dx=5$.",
      "Divide by $5$."
    ],
    conclusionMarkdown: "$\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C$."
  }),

  "C10.5-D#328": overlay({
    lessonTitle: "C10.5 Inverse Hyperbolic Functions",
    lessonBodyLatex:
      "\\sinh^{-1}:\\mathbb R\\to\\mathbb R,\\quad \\tanh^{-1}:(-1,1)\\to\\mathbb R",
    lessonBodyMarkdown:
      "The forward functions calculate the sag of the cable from the anchor towers. The inverse functions reverse-engineer the towers.\n\nIf all you know is the maximum tension your cable can survive and the depth of clearance you need, an inverse hyperbolic function back-solves the question: exactly how far apart must the physical anchor points be built? It runs the structural geometry backward.\n\nThe domains follow which forwards are reversible. Since $\\sinh$ is increasing across all of $\\mathbb R$, its inverse $\\sinh^{-1}$ accepts every real number. Since $\\tanh$ only ever lands in $(-1,1)$, its inverse $\\tanh^{-1}$ is defined only on $(-1,1)$. And $\\cosh$ is not one-to-one, so $\\cosh^{-1}$ uses the restricted branch $\\cosh:[0,\\infty)\\to[1,\\infty)$ and always returns the non-negative anchor coordinate.\n\nCritical Maple rule: never type `sinh^(-1)(x)`. The terminal reads that as a reciprocal power and corrupts the calculation. You must use the explicit functional commands `arcsinh(x)`, `arccosh(x)`, and `arctanh(x)`.",
    visualDirective:
      "Lock the maximum tension gauge and the required clearance depth. Watch the system run in reverse, automatically sliding the structural anchor towers to the exact physical coordinates required to support the load.",
    workedExampleTitle: "Use the restricted inverse of $\\cosh$",
    promptMarkdown: "Simplify $\\cosh^{-1}(\\cosh(-7))$.",
    stepsMarkdown: [
      "Use evenness: $\\cosh(-7)=\\cosh7$.",
      "$\\cosh^{-1}$ returns the non-negative input on the restricted domain.",
      "Therefore the result is $7$, not $-7$."
    ],
    conclusionMarkdown: "$\\cosh^{-1}(\\cosh(-7))=7$."
  }),

  "C10.5-H#329": overlay({
    lessonTitle: "C10.5 Logarithmic Forms And Inverse Hyperbolic Derivatives",
    lessonBodyLatex:
      "\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1}),\\qquad \\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}",
    lessonBodyMarkdown:
      "The inverse hyperbolic functions have logarithmic forms:\n\n$$\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1}),$$\n\n$$\\cosh^{-1}x=\\ln(x+\\sqrt{x^2-1}),$$\n\n$$\\tanh^{-1}x=\\frac12\\ln\\left(\\frac{1+x}{1-x}\\right).$$\n\nTheir derivatives are $1/\\sqrt{1+x^2}$, $1/\\sqrt{x^2-1}$, and $1/(1-x^2)$ respectively, on the appropriate domains.",
    workedExampleTitle: "Derive $\\sinh^{-1}$ as a logarithm",
    promptMarkdown: "Outline the derivation of $\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})$.",
    stepsMarkdown: [
      "Set $y=\\sinh^{-1}x$, so $\\sinh y=x$.",
      "Write $(e^y-e^{-y})/2=x$ and multiply by $2e^y$.",
      "Solve the quadratic for $e^y$ and take logs."
    ],
    conclusionMarkdown: "$\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})$."
  }),

  "C10.5-C#330": overlay({
    lessonTitle: "C10.5 Inverse Hyperbolic Worked Examples",
    lessonBodyLatex: "\\sinh(\\cosh^{-1}(4/3))=\\frac{\\sqrt7}{3}",
    lessonBodyMarkdown:
      "Inverse-hyperbolic simplification uses identities plus domain signs. For $\\sinh(\\cosh^{-1}(4/3))$, set $t=\\cosh^{-1}(4/3)$. Then $t\\ge0$ and $\\cosh t=4/3$. From $\\cosh^2t-\\sinh^2t=1$, we get $\\sinh^2t=7/9$, and the positive sign gives $\\sqrt7/3$.",
    workedExampleTitle: "Simplify a mixed inverse expression",
    promptMarkdown: "Simplify $\\sinh(\\cosh^{-1}(4/3))$.",
    stepsMarkdown: [
      "Let $t=\\cosh^{-1}(4/3)$.",
      "Use $\\sinh^2t=\\cosh^2t-1$.",
      "Choose the positive root because $t\\ge0$."
    ],
    conclusionMarkdown: "$\\sinh(\\cosh^{-1}(4/3))=\\sqrt7/3$."
  }),

  "C10.6-C#331": overlay({
    lessonTitle: "C10.6 Integrals Leading To Inverse Hyperbolic Functions",
    lessonBodyLatex:
      "\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C",
    lessonBodyMarkdown:
      "Whenever an integral hides a $\\sqrt{x^2+a^2}$ or $\\sqrt{x^2-a^2}$ in its denominator, that is the structural fingerprint of a cable problem running backward. The accumulation resolves straight into an inverse hyperbolic function.\n\nThe three standard results come from reversing the inverse-hyperbolic derivative table:\n\n$$\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C,$$\n\n$$\\int\\frac{dx}{\\sqrt{x^2-a^2}}=\\cosh^{-1}\\left(\\frac xa\\right)+C,$$\n\nand, for $|x|<a$,\n\n$$\\int\\frac{dx}{a^2-x^2}=\\frac1a\\tanh^{-1}\\left(\\frac xa\\right)+C.$$\n\nIf the quadratic is messy, complete the square first to expose the $a^2$. In the Maple terminal you write the answer with the functional name, never the reciprocal-power form: `arcsinh(x/a)`, not `sinh^(-1)`.",
    visualDirective:
      "Highlight the radical in the integrand. Watch the system match its $\\sqrt{x^2+a^2}$ structure to the catenary fingerprint and resolve the accumulation into the matching $\\operatorname{arcsinh}$ anchor-coordinate readout.",
    workedExampleTitle: "Complete the square into an inverse hyperbolic form",
    promptMarkdown:
      "Rewrite $\\int\\frac{dx}{\\sqrt{x^2-2x+10}}$ in inverse-hyperbolic form.",
    stepsMarkdown: [
      "Complete the square: $x^2-2x+10=(x-1)^2+3^2$.",
      "Set $u=x-1$.",
      "Use the $\\sinh^{-1}(u/a)$ integral."
    ],
    conclusionMarkdown:
      "$\\int\\frac{dx}{\\sqrt{x^2-2x+10}}=\\sinh^{-1}\\left(\\frac{x-1}{3}\\right)+C$."
  }),

  "C10.7-T#332": overlay({
    lessonTitle: "C10.7 Hyperbolic Formula Summary",
    lessonBodyLatex:
      "\\sinh x=\\frac{e^x-e^{-x}}2,\\quad \\cosh x=\\frac{e^x+e^{-x}}2,\\quad \\cosh^2x-\\sinh^2x=1",
    lessonBodyMarkdown:
      "You do not memorise a wall of hyperbolic formulas. You memorise the cable, and the rest is recovered from it.\n\nThe core card is short. Hold the definitions of $\\sinh$ and $\\cosh$ in terms of $e^x$, since every other fact unpacks from there. Hold their derivatives, $\\sinh'x=\\cosh x$ and $\\cosh'x=\\sinh x$, with no minus signs. Hold the master constraint $\\cosh^2x-\\sinh^2x=1$. Then add $\\tanh x=\\sinh x/\\cosh x$ with $d(\\tanh x)/dx=\\operatorname{sech}^2x$, and the anchor-reversing derivative $d(\\sinh^{-1}x)/dx=1/\\sqrt{1+x^2}$.\n\nEverything less central, the double-angle identities and the standard integrals, can be regenerated from those few facts or read off the table. In the Maple terminal the same short list maps to `sinh`, `cosh`, `tanh`, and the `arc`-prefixed inverses.",
    visualDirective:
      "Step through the formula card panel. Watch each derived identity visibly fold back into the catenary definition it came from, confirming the whole chapter rebuilds from $\\sinh$, $\\cosh$, and $\\cosh^2x-\\sinh^2x=1$.",
    workedExampleTitle: "Build a minimal formula card",
    promptMarkdown: "List the first three C10 formulas to memorise.",
    stepsMarkdown: [
      "Start with definitions of $\\sinh$ and $\\cosh$.",
      "Add $\\sinh' x=\\cosh x$ and $\\cosh' x=\\sinh x$.",
      "Add $\\cosh^2x-\\sinh^2x=1$."
    ],
    conclusionMarkdown:
      "Those formulas generate most C10 derivative, identity, and inverse calculations."
  }),

  "C10.8-A#333": overlay({
    lessonTitle: "C10.8 Catenary Application",
    lessonBodyLatex: "y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right)",
    lessonBodyMarkdown:
      "This is the payoff of the whole chapter: the real cable problem, written out in full. A suspended chain is modelled exactly by a hyperbolic cosine, and now you see precisely why.\n\nTwo physical numbers set the shape. The horizontal tension $H$ is how hard the anchors pull sideways. The weight per unit length $w$ is how heavy the cable is. With a sensible coordinate choice the cable settles into\n\n$$y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right).$$\n\nRead the structure. The vertical scale is $H/w$, so more tension lifts a flatter, shallower cable. The argument $wx/H$ sets how fast it curves. This same equation describes ship mooring lines and the main cables of a suspension bridge. In the Maple terminal you map and probe it with `cosh(w*x/H)`.",
    visualDirective:
      "Adjust the horizontal-tension dial $H$ and the cable-weight dial $w$. Watch the catenary flatten as tension rises and deepen as weight rises, the curve always locking onto $y=(H/w)\\cosh(wx/H)$.",
    workedExampleTitle: "Read the catenary equation",
    promptMarkdown: "State the catenary model from Theorem 10.8.1.",
    stepsMarkdown: [
      "Identify the constants $H$ and $w$.",
      "The argument of $\\cosh$ is $wx/H$.",
      "The vertical scale is $H/w$."
    ],
    conclusionMarkdown: "$y=\\frac Hw\\cosh(wx/H)$."
  }),

  "C10.8-H#334": overlay({
    lessonTitle: "C10.8 Catenary Supporting Lemmas",
    lessonBodyLatex:
      "\\ell'(x)=\\sqrt{1+(f'(x))^2},\\qquad f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}",
    lessonBodyMarkdown:
      "The catenary proof uses two supporting facts. The arc-length function satisfies\n\n$$\\ell'(x)=\\sqrt{1+(f'(x))^2}.$$\n\nForce balance gives $f'(x)=w\\ell(x)/H$, and differentiating this gives\n\n$$f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}.$$\n\nSolving this differential equation produces the hyperbolic-cosine curve.",
    workedExampleTitle: "Connect arc length to force balance",
    promptMarkdown: "Explain how the differential equation for the catenary begins.",
    stepsMarkdown: [
      "Use vertical force balance to get $T\\sin\\theta=w\\ell(x)$.",
      "Use horizontal force balance to get $T\\cos\\theta=H$.",
      "Divide to obtain $f'(x)=\\tan\\theta=w\\ell(x)/H$."
    ],
    conclusionMarkdown:
      "Differentiating and using $\\ell'(x)=\\sqrt{1+(f'(x))^2}$ gives the catenary equation."
  }),

  "C10.9-A#335": overlay({
    lessonTitle: "C10.9 Maple Hyperbolic Syntax",
    lessonBodyLatex:
      "\\texttt{sinh},\\ \\texttt{cosh},\\ \\texttt{tanh},\\ \\texttt{arcsinh},\\ \\texttt{arccosh},\\ \\texttt{arctanh}",
    lessonBodyMarkdown:
      "Maple is unforgiving with hyperbolic syntax. Two habits keep you from getting silently wrong answers.\n\nFirst, the forward functions are plain names: `sinh`, `cosh`, `tanh`, and the reciprocals `csch`, `sech`, `coth`. Second, and this is the one that breaks calculations, the inverses take the `arc` prefix: `arcsinh`, `arccosh`, `arctanh`, `arccsch`, `arcsech`, `arccoth`. Never write `sinh^(-1)`. The engine reads the $-1$ as a reciprocal power and silently corrupts the result.\n\nThe local sandbox teaches these names as course syntax, so nothing external is needed; the names match real Maple exactly.",
    visualDirective:
      "Use the interactive console macro chart below to verify your `arcsinh` syntax and your $\\cosh(x)$ derivative signs before deploying the final suspension geometry to the evaluator.",
    workedExampleTitle: "Name an inverse hyperbolic function in Maple style",
    promptMarkdown: "Give Maple-style syntax for $\\sinh^{-1}x$.",
    stepsMarkdown: [
      "Maple uses the `arc` prefix for inverse hyperbolic functions.",
      "The base function is `sinh`.",
      "Apply it to the argument `x`."
    ],
    conclusionMarkdown: "$\\texttt{arcsinh}(x)$ is the Maple-style syntax."
  }),

  "C10.P-Q#336": overlay({
    lessonTitle: "C10 Problems Hyperbolic Review",
    lessonBodyLatex:
      "\\text{definitions}\\to\\text{identities}\\to\\text{derivatives}\\to\\text{inverse forms}\\to\\text{integrals}",
    lessonBodyMarkdown:
      "This is the full chapter review. The Chapter 10 problem set ties everything together: definitions, identities, graphs, derivatives, integrals, inverse hyperbolic functions, the catenary, and Maple syntax.\n\nThree habits get you through cleanly. Map the catenary explicitly with `cosh`, never guessing the curve. Differentiate localised shear forces and trust the positive `sinh(x)` that `diff(cosh(x), x)` returns, with no phantom minus sign. And reverse-engineer anchor points with the `arc`-prefixed inverses, never the corrupting `sinh^(-1)` form.\n\nThe exam reflex underneath all of it is one reduction: collapse any question back to the $e^x$ definitions, the master constraint $\\cosh^2x-\\sinh^2x=1$, or the inverse-hyperbolic derivative table. Once a problem is in those terms it becomes a standard structural calculation.",
    visualDirective:
      "Use the interactive console macro chart below to classify each mixed problem as a forward catenary, a shear-force derivative, or an inverse anchor solve, then build the matching `sinh`/`cosh`/`arcsinh` command before running the final check.",
    workedExampleTitle: "Choose a C10 strategy",
    promptMarkdown: "Give a decision order for a mixed hyperbolic-functions question.",
    stepsMarkdown: [
      "Start from definitions if the expression involves $\\sinh$ or $\\cosh$ directly.",
      "Use identities for simplification and inverse compositions.",
      "Use derivative/integral tables for calculus questions."
    ],
    conclusionMarkdown:
      "Definitions plus the main identity are enough to reconstruct much of the chapter."
  })
};

export function c10QuestionScenario(entry, id, questionIndex, helpers) {
  const sectionScenarios =
    C10_QUESTION_SCENARIOS[entry.sectionCode] ?? C10_QUESTION_SCENARIOS["C10.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id, helpers);
}

const C10_QUESTION_SCENARIOS = {
  "C10.1": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\sinh x=\\frac{e^x-e^{-x}}2"],
        promptLatex: "\\sinh x",
        promptMarkdown: "Type the exponential definition of $\\sinh x$.",
        solutionLatex: "\\sinh x=\\frac{e^x-e^{-x}}2",
        solutionMarkdown: "Hyperbolic sine is the odd exponential combination."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\cosh0",
        promptMarkdown: "Enter $\\cosh0$.",
        solutionLatex: "1",
        solutionMarkdown: "$\\cosh0=(1+1)/2=1$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$\\sinh$ is odd and $\\cosh$ is even.",
        distractors: [
          "$\\sinh$ is even and $\\cosh$ is odd.",
          "Both $\\sinh$ and $\\cosh$ are periodic."
        ],
        promptLatex: "\\sinh,\\ \\cosh",
        promptMarkdown: "Choose the correct parity statement.",
        solutionLatex: "\\sinh(-x)=-\\sinh x,\\quad \\cosh(-x)=\\cosh x",
        solutionMarkdown: "This follows directly from the exponential definitions."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\cosh^2x-\\sinh^2x",
        promptMarkdown: "Fill the proof of the main hyperbolic identity.",
        steps: [
          {
            acceptedLatex: [
              "\\left(\\frac{e^x+e^{-x}}2\\right)^2-\\left(\\frac{e^x-e^{-x}}2\\right)^2"
            ],
            hintMarkdown: "Substitute the two definitions.",
            promptMarkdown: "Expression after substituting definitions."
          },
          {
            acceptedLatex: ["1"],
            hintMarkdown: "Use difference of squares and $e^xe^{-x}=1$.",
            promptMarkdown: "Simplified value."
          }
        ],
        solutionLatex: "\\cosh^2x-\\sinh^2x=1",
        solutionMarkdown:
          "This identity is the hyperbola analogue of $\\cos^2x+\\sin^2x=1$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x^2-y^2=1"],
        promptLatex: "x=\\cosh t,\\ y=\\sinh t",
        promptMarkdown: "Type the Cartesian equation for the parametrised hyperbola.",
        solutionLatex: "x^2-y^2=1",
        solutionMarkdown: "Use $\\cosh^2t-\\sinh^2t=1$."
      })
  ],
  "C10.2": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\tanh x=\\frac{\\sinh x}{\\cosh x}"],
        promptLatex: "\\tanh x",
        promptMarkdown: "Type the definition of $\\tanh x$.",
        solutionLatex: "\\tanh x=\\frac{\\sinh x}{\\cosh x}",
        solutionMarkdown: "This is the hyperbolic analogue of tangent."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0,
        promptLatex: "\\tanh0",
        promptMarkdown: "Enter $\\tanh0$.",
        solutionLatex: "0",
        solutionMarkdown: "$\\tanh0=\\sinh0/\\cosh0=0/1=0$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$\\tanh x\\to1$ as $x\\to\\infty$.",
        distractors: [
          "$\\tanh x\\to\\infty$ as $x\\to\\infty$.",
          "$\\tanh x$ is undefined at $x=0$."
        ],
        promptLatex: "\\tanh x",
        promptMarkdown: "Choose the correct graph feature.",
        solutionLatex: "\\lim_{x\\to\\infty}\\tanh x=1",
        solutionMarkdown: "The graph has horizontal asymptote $y=1$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\frac{d}{dx}\\tanh x",
        promptMarkdown: "Fill the derivative of $\\tanh x$.",
        steps: [
          {
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Apply the quotient rule to $\\sinh x/\\cosh x$.",
            promptMarkdown: "Derivative before using the identity."
          },
          {
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use $\\cosh^2x-\\sinh^2x=1$.",
            promptMarkdown: "Simplified derivative."
          }
        ],
        solutionLatex: "\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
        solutionMarkdown: "The derivative is always positive."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\operatorname{sech}x=\\frac1{\\cosh x}"],
        promptLatex: "\\operatorname{sech}x",
        promptMarkdown: "Type the definition of $\\operatorname{sech}x$.",
        solutionLatex: "\\operatorname{sech}x=\\frac1{\\cosh x}",
        solutionMarkdown: "This is the reciprocal hyperbolic cosine."
      })
  ],
  "C10.3": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["1-\\tanh^2x=\\operatorname{sech}^2x"],
        promptLatex: "\\tanh,\\operatorname{sech}",
        promptMarkdown: "Type the main $\\tanh$/$\\operatorname{sech}$ identity.",
        solutionLatex: "1-\\tanh^2x=\\operatorname{sech}^2x",
        solutionMarkdown: "Divide $\\cosh^2x-\\sinh^2x=1$ by $\\cosh^2x$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 19,
        promptLatex: "\\cosh(2\\sinh^{-1}3)",
        promptMarkdown: "Enter the value of $\\cosh(2\\sinh^{-1}3)$.",
        solutionLatex: "19",
        solutionMarkdown: "Use $\\cosh(2t)=1+2\\sinh^2t$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$\\cosh(x+y)=\\cosh x\\cosh y+\\sinh x\\sinh y$.",
        distractors: [
          "$\\cosh(x+y)=\\cosh x\\cosh y-\\sinh x\\sinh y$.",
          "$\\cosh(x+y)=\\sinh x\\cosh y+\\cosh x\\sinh y$."
        ],
        promptLatex: "\\cosh(x+y)",
        promptMarkdown: "Choose the hyperbolic addition formula.",
        solutionLatex: "\\cosh x\\cosh y+\\sinh x\\sinh y",
        solutionMarkdown: "The plus sign differs from the cosine addition formula."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "1-\\tanh^2x",
        promptMarkdown: "Fill the identity proof.",
        steps: [
          {
            acceptedLatex: ["1-\\frac{\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use the definition of $\\tanh$.",
            promptMarkdown: "Rewrite using $\\sinh$ and $\\cosh$."
          },
          {
            acceptedLatex: ["\\frac{\\cosh^2x-\\sinh^2x}{\\cosh^2x}"],
            hintMarkdown: "Use a common denominator.",
            promptMarkdown: "Single fraction."
          },
          {
            acceptedLatex: ["\\operatorname{sech}^2x"],
            hintMarkdown: "Use the main identity and reciprocal definition.",
            promptMarkdown: "Final identity."
          }
        ],
        solutionLatex: "1-\\tanh^2x=\\operatorname{sech}^2x",
        solutionMarkdown: "This identity is used constantly in C10."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\sinh(2x)=2\\sinh x\\cosh x"],
        promptLatex: "\\sinh(2x)",
        promptMarkdown: "Type the double-angle identity for $\\sinh(2x)$.",
        solutionLatex: "\\sinh(2x)=2\\sinh x\\cosh x",
        solutionMarkdown: "Set $y=x$ in the addition formula."
      })
  ],
  "C10.4": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x"],
        promptLatex: "\\tanh x",
        promptMarkdown: "Type the derivative of $\\tanh x$.",
        solutionLatex: "\\frac{d}{dx}\\tanh x=\\operatorname{sech}^2x",
        solutionMarkdown: "This is one of the core derivatives to remember."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.4,
        promptLatex: "\\int_0^{\\ln3/5}\\sinh(5x)\\,dx",
        promptMarkdown: "Enter $\\int_0^{\\ln3/5}\\sinh(5x)\\,dx$ as a decimal.",
        solutionLatex: "\\frac{2}{5}",
        solutionMarkdown: "Use $(1/5)\\cosh(5x)$ and $\\cosh(\\ln3)=5/3$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$\\frac{d}{dx}\\operatorname{sech}x=-\\operatorname{sech}x\\tanh x$.",
        distractors: [
          "$\\frac{d}{dx}\\operatorname{sech}x=\\operatorname{sech}^2x$.",
          "$\\frac{d}{dx}\\operatorname{sech}x=\\tanh x$."
        ],
        promptLatex: "\\operatorname{sech}x",
        promptMarkdown: "Choose the derivative of $\\operatorname{sech}x$.",
        solutionLatex: "-\\operatorname{sech}x\\tanh x",
        solutionMarkdown: "Differentiate $1/\\cosh x$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(x)=\\ln(\\operatorname{sech}(2x))",
        promptMarkdown: "Fill the derivative calculation.",
        steps: [
          {
            acceptedLatex: ["-2\\operatorname{sech}(2x)\\tanh(2x)"],
            hintMarkdown: "Differentiate $\\operatorname{sech}(2x)$.",
            promptMarkdown: "Derivative of the inside function."
          },
          {
            acceptedLatex: [
              "\\frac{-2\\operatorname{sech}(2x)\\tanh(2x)}{\\operatorname{sech}(2x)}"
            ],
            hintMarkdown: "Use $d(\\ln u)/dx=u'/u$.",
            promptMarkdown: "Log derivative before cancellation."
          },
          {
            acceptedLatex: ["-2\\tanh(2x)"],
            hintMarkdown: "Cancel $\\operatorname{sech}(2x)$.",
            promptMarkdown: "Final derivative."
          }
        ],
        solutionLatex: "f'(x)=-2\\tanh(2x)",
        solutionMarkdown: "This matches Example 10.4.1."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C"],
        promptLatex: "\\int\\sinh(5x)\\,dx",
        promptMarkdown: "Type the antiderivative.",
        solutionLatex: "\\int\\sinh(5x)\\,dx=\\frac15\\cosh(5x)+C",
        solutionMarkdown: "Reverse $d(\\cosh u)/du=\\sinh u$ and divide by $5$."
      })
  ],
  "C10.5": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})"],
        promptLatex: "\\sinh^{-1}x",
        promptMarkdown: "Type the logarithmic form of $\\sinh^{-1}x$.",
        solutionLatex: "\\sinh^{-1}x=\\ln(x+\\sqrt{x^2+1})",
        solutionMarkdown: "This comes from solving $\\sinh y=x$ for $y$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 7,
        promptLatex: "\\cosh^{-1}(\\cosh(-7))",
        promptMarkdown: "Enter $\\cosh^{-1}(\\cosh(-7))$.",
        solutionLatex: "7",
        solutionMarkdown:
          "$\\cosh^{-1}$ returns the non-negative restricted-domain value."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$\\cosh^{-1}$ is the inverse of $\\cosh$ restricted to $[0,\\infty)$.",
        distractors: [
          "$\\cosh^{-1}$ is the inverse of $\\cosh$ on all real numbers.",
          "$\\cosh^{-1}$ has domain $(-1,1)$."
        ],
        promptLatex: "\\cosh^{-1}",
        promptMarkdown: "Choose the correct restriction for inverse cosh.",
        solutionLatex: "\\cosh:[0,\\infty)\\to[1,\\infty)",
        solutionMarkdown: "Without this restriction, $\\cosh$ is not one-to-one."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "y=\\sinh^{-1}x",
        promptMarkdown: "Fill the derivative derivation.",
        steps: [
          {
            acceptedLatex: ["\\sinh y=x"],
            hintMarkdown: "Apply $\\sinh$ to both sides.",
            promptMarkdown: "Implicit equation."
          },
          {
            acceptedLatex: ["\\cosh y\\frac{dy}{dx}=1"],
            hintMarkdown: "Differentiate implicitly.",
            promptMarkdown: "Differentiated equation."
          },
          {
            acceptedLatex: ["\\frac1{\\sqrt{1+x^2}}"],
            hintMarkdown: "Use $\\cosh^2y=1+\\sinh^2y=1+x^2$.",
            promptMarkdown: "Derivative."
          }
        ],
        solutionLatex: "\\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}",
        solutionMarkdown: "The positive square root is used because $\\cosh y>0$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac{d}{dx}\\tanh^{-1}x=\\frac1{1-x^2}"],
        promptLatex: "\\tanh^{-1}x",
        promptMarkdown: "Type the derivative of $\\tanh^{-1}x$.",
        solutionLatex: "\\frac{d}{dx}\\tanh^{-1}x=\\frac1{1-x^2}",
        solutionMarkdown: "The domain is $-1<x<1$."
      })
  ],
  "C10.6": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C"
        ],
        promptLatex: "a>0",
        promptMarkdown: "Type the inverse-hyperbolic integral for $\\sqrt{x^2+a^2}$.",
        solutionLatex:
          "\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\left(\\frac xa\\right)+C",
        solutionMarkdown:
          "This is the general form of the $\\sinh^{-1}$ antiderivative."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 3,
        promptLatex: "x^2-2x+10=(x-1)^2+a^2",
        promptMarkdown: "Enter $a$ after completing the square.",
        solutionLatex: "3",
        solutionMarkdown: "$x^2-2x+10=(x-1)^2+9$, so $a=3$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$\\int dx/\\sqrt{x^2+a^2}$ leads to $\\sinh^{-1}(x/a)+C$.",
        distractors: [
          "$\\int dx/\\sqrt{x^2+a^2}$ leads to $\\cosh^{-1}(x/a)+C$.",
          "$\\int dx/\\sqrt{x^2+a^2}$ leads to $\\tanh^{-1}(x/a)+C$."
        ],
        promptLatex: "\\sqrt{x^2+a^2}",
        promptMarkdown: "Choose the matching inverse hyperbolic function.",
        solutionLatex: "\\sinh^{-1}\\left(\\frac xa\\right)+C",
        solutionMarkdown: "The plus sign inside the square root matches $\\sinh^{-1}$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int\\frac{dx}{\\sqrt{x^2-2x+10}}",
        promptMarkdown: "Fill the inverse-hyperbolic setup.",
        steps: [
          {
            acceptedLatex: ["(x-1)^2+3^2"],
            hintMarkdown: "Complete the square.",
            promptMarkdown: "Quadratic rewrite."
          },
          {
            acceptedLatex: ["u=x-1"],
            hintMarkdown: "Shift the variable.",
            promptMarkdown: "Substitution."
          },
          {
            acceptedLatex: ["\\sinh^{-1}\\left(\\frac{x-1}{3}\\right)+C"],
            hintMarkdown: "Use the $\\sqrt{u^2+a^2}$ formula with $a=3$.",
            promptMarkdown: "Final antiderivative."
          }
        ],
        solutionLatex: "\\sinh^{-1}\\left(\\frac{x-1}{3}\\right)+C",
        solutionMarkdown: "This is Example 10.6.1(b)."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac13\\sinh^{-1}(3x)+C"],
        promptLatex: "\\int\\frac{dx}{\\sqrt{1+9x^2}}",
        promptMarkdown: "Type the antiderivative from Example 10.6.1(a).",
        solutionLatex: "\\frac13\\sinh^{-1}(3x)+C",
        solutionMarkdown: "Factor the square root to match the standard form."
      })
  ],
  "C10.7": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\cosh^2x-\\sinh^2x=1"],
        promptLatex: "C10\\text{ summary}",
        promptMarkdown: "Type the most important hyperbolic identity.",
        solutionLatex: "\\cosh^2x-\\sinh^2x=1",
        solutionMarkdown:
          "This identity drives simplification and inverse calculations."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\frac{d}{dx}\\tanh x\\bigg|_{x=0}",
        promptMarkdown: "Enter the slope of $\\tanh x$ at $0$.",
        solutionLatex: "1",
        solutionMarkdown: "$\\tanh'0=\\operatorname{sech}^20=1$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Know $\\sinh$, $\\cosh$, their derivatives, $\\tanh$, and $\\cosh^2-\\sinh^2=1$ first.",
        distractors: [
          "Memorise only Maple syntax.",
          "Treat hyperbolic functions as periodic trig functions."
        ],
        promptLatex: "C10\\text{ formula priority}",
        promptMarkdown: "Choose the correct formula-priority habit.",
        solutionLatex: "\\sinh,\\cosh,\\tanh,\\cosh^2-\\sinh^2=1",
        solutionMarkdown: "The remaining formulas can often be reconstructed."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\sinh,\\cosh\\text{ formula card}",
        promptMarkdown: "Fill the core formula card.",
        steps: [
          {
            acceptedLatex: ["\\sinh x=\\frac{e^x-e^{-x}}2"],
            hintMarkdown: "Start with the definition of $\\sinh$.",
            promptMarkdown: "$\\sinh$ definition."
          },
          {
            acceptedLatex: ["\\cosh x=\\frac{e^x+e^{-x}}2"],
            hintMarkdown: "Then write the definition of $\\cosh$.",
            promptMarkdown: "$\\cosh$ definition."
          },
          {
            acceptedLatex: ["\\frac{d}{dx}\\sinh x=\\cosh x"],
            hintMarkdown: "Add the first derivative rule.",
            promptMarkdown: "$\\sinh$ derivative."
          }
        ],
        solutionLatex:
          "\\sinh x=\\frac{e^x-e^{-x}}2,\\quad \\cosh x=\\frac{e^x+e^{-x}}2",
        solutionMarkdown: "These two definitions are the safest starting point."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}"],
        promptLatex: "\\sinh^{-1}x",
        promptMarkdown: "Type the inverse-sinh derivative from the formula summary.",
        solutionLatex: "\\frac{d}{dx}\\sinh^{-1}x=\\frac1{\\sqrt{1+x^2}}",
        solutionMarkdown: "This formula also underlies a standard integral."
      })
  ],
  "C10.8": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right)"],
        promptLatex: "\\text{catenary}",
        promptMarkdown: "Type the catenary equation from Theorem 10.8.1.",
        solutionLatex: "y=\\frac Hw\\cosh\\left(\\frac{wx}{H}\\right)",
        solutionMarkdown:
          "A coordinate choice sets the vertex height to match this form."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\cosh0",
        promptMarkdown:
          "Enter the value of $\\cosh0$, which controls the catenary vertex scale.",
        solutionLatex: "1",
        solutionMarkdown:
          "At $x=0$, the catenary has height $H/w$ in the chosen coordinates."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The catenary proof uses arc length and force balance to produce a differential equation.",
        distractors: [
          "The catenary is assumed to be a parabola and then fitted to data.",
          "The catenary theorem is a Maple plotting convention."
        ],
        promptLatex: "f''(x)=\\frac wH\\sqrt{1+(f'(x))^2}",
        promptMarkdown: "Choose the correct role of the catenary appendix.",
        solutionLatex: "\\text{force balance and arc length}",
        solutionMarkdown: "The differential equation solves to a hyperbolic cosine."
      })
  ],
  "C10.9": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\texttt{arcsinh}(x)"],
        promptLatex: "\\sinh^{-1}x",
        promptMarkdown: "Type Maple-style syntax for $\\sinh^{-1}x$.",
        solutionLatex: "\\texttt{arcsinh}(x)",
        solutionMarkdown:
          "Maple uses the `arc` prefix for inverse hyperbolic functions."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 6,
        promptLatex:
          "\\texttt{sinh},\\texttt{cosh},\\texttt{tanh},\\texttt{csch},\\texttt{sech},\\texttt{coth}",
        promptMarkdown:
          "Enter the number of named hyperbolic functions listed in the Maple notes.",
        solutionLatex: "6",
        solutionMarkdown: "The notes list six direct hyperbolic function names."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$\\texttt{int}(\\texttt{sech}(x),x)$ returns $\\arctan(\\sinh x)$ in the notes.",
        distractors: [
          "$\\texttt{int}(\\texttt{sech}(x),x)$ returns $\\operatorname{sech}^2x$.",
          "$\\texttt{int}(\\texttt{sech}(x),x)$ is not recognised by Maple."
        ],
        promptLatex: "\\texttt{int(sech(x),x)}",
        promptMarkdown: "Choose the Maple-note warning about hyperbolic/trig analogy.",
        solutionLatex: "\\arctan(\\sinh x)",
        solutionMarkdown: "Not every hyperbolic result follows the naive trig analogy."
      })
  ],
  "C10.P": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\text{definitions}\\to\\text{identities}\\to\\text{calculus}\\to\\text{inverse forms}"
        ],
        promptLatex: "C10\\text{ checklist}",
        promptMarkdown: "Type the C10 mixed-problem checklist.",
        solutionLatex:
          "\\text{definitions}\\to\\text{identities}\\to\\text{calculus}\\to\\text{inverse forms}",
        solutionMarkdown:
          "This order handles graphs, proofs, derivatives, integrals, and inverse functions."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 19,
        promptLatex: "\\cosh(2\\sinh^{-1}3)",
        promptMarkdown: "As a C10 review, enter $\\cosh(2\\sinh^{-1}3)$.",
        solutionLatex: "19",
        solutionMarkdown: "Use $\\cosh(2t)=1+2\\sinh^2t$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "When unsure, rewrite $\\sinh$ and $\\cosh$ using exponentials.",
        distractors: [
          "When unsure, assume the exact trig identity with no sign changes.",
          "When unsure, ignore domains of inverse hyperbolic functions."
        ],
        promptLatex: "\\sinh x,\\ \\cosh x",
        promptMarkdown: "Choose the safest C10 exam habit.",
        solutionLatex: "\\frac{e^x-e^{-x}}2,\\ \\frac{e^x+e^{-x}}2",
        solutionMarkdown: "The definitions remove ambiguity."
      })
  ]
};
