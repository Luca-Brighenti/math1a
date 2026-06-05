import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("C4 manual authored exam-quality pass");

export const C4_AUTHORED_OVERLAYS = {
  "C4.1-D#197": overlay({
    lessonTitle: "C4.1 Tangents, Difference Quotients, and Derivatives",
    lessonBodyLatex: "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
    lessonBodyMarkdown:
      "A derivative is not just a slope.\n\n" +
      "It is like a speedometer for a curve: it reads how fast the output is changing at one exact instant.\n\n" +
      "You build it by shrinking a secant line until it skims the curve at one point.\n\n" +
      "$$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}.$$\n\n" +
      "That limiting gradient is the tangent line — the speed read-out at that instant.\n\n" +
      "In a Maple-style terminal, fire the radar gun with `diff(f(x), x)`, where the second argument names the variable whose change you are tracking.\n\n" +
      "Engineers use these instantaneous rates to find velocities and how fast quantities are changing right now.",
    visualDirective:
      "Slide the tracking node along the roller-coaster curve. Watch how the laser tangent line perfectly skims the hull, then force the node over a sharp corner and watch the laser glitch out where the joint is not differentiable.",
    workedExampleTitle: "Compute a derivative from the definition",
    promptMarkdown: "Use the definition to find the derivative of $f(x)=x^2$.",
    stepsMarkdown: [
      "Start with $\\frac{f(x+h)-f(x)}{h}$.",
      "Substitute $f(x)=x^2$: $\\frac{(x+h)^2-x^2}{h}$.",
      "Simplify to $2x+h$, then let $h\\to0$."
    ],
    conclusionMarkdown: "The derivative is $f'(x)=2x$."
  }),

  "C4.1-C#198": overlay({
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

  "C4.2-H#199": overlay({
    lessonTitle: "C4.2 Differentiation Rules",
    lessonBodyLatex:
      "(fg)'=f'g+fg',\\qquad \\left(\\frac fg\\right)'=\\frac{f'g-fg'}{g^2},\\qquad (f\\circ g)'=f'(g)g'",
    lessonBodyMarkdown:
      "The differentiation rules replace slow first-principles work with fast machinery.\n\n" +
      "The star of the chapter is the chain rule, and it is just nested transmission gears.\n\n" +
      "If gear A turns 3 times as fast as gear B, and gear B turns 2 times as fast as gear C, then gear A turns 6 times as fast as gear C.\n\n" +
      "You simply multiply the independent gear ratios — the derivatives — together from the outside in.\n\n" +
      "$$(f\\circ g)'(x)=f'(g(x))\\,g'(x).$$\n\n" +
      "In a Maple-style terminal, nest every bracket carefully and put an explicit `*` between each derivative layer so the parser never mis-reads the chain.\n\n" +
      "The same multiply-the-rates idea works for any function built from layers of functions.",
    visualDirective:
      "Engage the multi-gear transmission slider. Watch how the large outer gear dictates the speed of the middle gear, which in turn drives the inner core. The final output velocity on the HUD is just the direct multiplication of these nested transfer rates.",
    workedExampleTitle: "Identify the correct rule",
    promptMarkdown: "Differentiate $y=(\\sin x+1)^7$.",
    stepsMarkdown: [
      "Use the chain rule with outside function $u^7$ and inside function $u=\\sin x+1$.",
      "Differentiate the outside to get $7u^6$.",
      "Multiply by the inside derivative $\\cos x$."
    ],
    conclusionMarkdown: "$y'=7(\\sin x+1)^6\\cos x$."
  }),

  "C4.2-C#200": overlay({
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

  "C4.3-P#201": overlay({
    lessonTitle: "C4.3 Proofs of Differentiation Rules",
    lessonBodyLatex: "\\frac{(fg)(x+h)-(fg)(x)}{h}",
    lessonBodyMarkdown:
      "The differentiation rules are not magic — each one is a certified gear ratio you can prove from the difference quotient.\n\n" +
      "The product-rule proof adds and subtracts the same middle term to split one tangled quotient into two clean ones.\n\n" +
      "The chain-rule proof shows that nested gears genuinely multiply their rates.\n\n" +
      "$$(f\\circ g)'(x)=f'(g(x))\\,g'(x).$$\n\n" +
      "Once a rule is proven, you can trust the gear ratio and stop returning to first principles every time.\n\n" +
      "In a Maple-style terminal, nest the brackets exactly and keep an explicit `*` between layers so a proof step never collapses on a parser error.\n\n" +
      "This is the same trust engineers place in a gearbox spec sheet once each stage has been bench-tested.",
    visualDirective:
      "Step through the product-rule proof on the deck. Watch the added-and-subtracted middle term split the single tangled gear train into two independently certified ratios.",
    workedExampleTitle: "Product-rule proof split",
    promptMarkdown: "What term is added and subtracted in the product-rule proof?",
    stepsMarkdown: [
      "Start from $f(x+h)g(x+h)-f(x)g(x)$.",
      "Insert a term that contains $f(x)$ and $g(x+h)$.",
      "This creates one difference in $f$ and one difference in $g$."
    ],
    conclusionMarkdown: "Add and subtract $f(x)g(x+h)$."
  }),

  "C4.3-H#202": overlay({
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

  "C4.4-T#203": overlay({
    lessonTitle: "C4.4 Implicit Differentiation",
    lessonBodyLatex: "\\frac{d}{dx}g(y)=g'(y)\\frac{dy}{dx}",
    lessonBodyMarkdown:
      "Sometimes you cannot cleanly isolate $y$ on one side of an equation.\n\n" +
      "The variables are welded together like an engine piston rod and a crankshaft.\n\n" +
      "Implicit differentiation lets you analyse the system while it is still locked together.\n\n" +
      "Push the $x$ variable and the $y$ variable is physically forced to react.\n\n" +
      "$$\\frac{d}{dx}g(y)=g'(y)\\,\\frac{dy}{dx}.$$\n\n" +
      "Every $y$-term picks up that extra $\\frac{dy}{dx}$ factor from the chain rule, then you collect and solve.\n\n" +
      "In a Maple-style terminal, write the dependent variable as `y(x)`, never bare `y`, so the engine knows it is a moving part and not a static constant.\n\n" +
      "This is exactly what you need for curves like circles and ellipses that you cannot rearrange into $y=\\dots$ form.",
    visualDirective:
      "Pull the horizontal 'x' slider on the locked mechanical linkage. Notice how the vertical 'y' node is physically forced to move in response to maintain the rigid structural equation of the rods.",
    workedExampleTitle: "Differentiate the unit circle implicitly",
    promptMarkdown: "Find $\\frac{dy}{dx}$ from $x^2+y^2=1$.",
    stepsMarkdown: [
      "Differentiate both sides with respect to $x$.",
      "Use $\\frac{d}{dx}(y^2)=2y\\frac{dy}{dx}$.",
      "Solve $2x+2y\\frac{dy}{dx}=0$."
    ],
    conclusionMarkdown: "$\\frac{dy}{dx}=-\\frac{x}{y}$."
  }),

  "C4.4-C#204": overlay({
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

  "C4.5-H#205": overlay({
    lessonTitle: "C4.5 Differentiability, Continuity, and Split Functions",
    lessonBodyLatex:
      "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a",
    lessonBodyMarkdown:
      "Differentiability is all about smoothness — a function has to be perfectly smooth at a point to be differentiable there.\n\n" +
      "The radar gun only works on a clean, flowing hull.\n\n" +
      "A sharp jagged corner or a sudden fracture instantly breaks the reading.\n\n" +
      "$$f\\text{ differentiable at }a\\ \\Rightarrow\\ f\\text{ continuous at }a.$$\n\n" +
      "So a break in the curve guarantees a break in the derivative — but a smooth-looking corner like the graph of the absolute value can still be non-differentiable.\n\n" +
      "In a Maple-style terminal, probe the joint with `diff(f(x), x)` and watch for an undefined crash at the corner.\n\n" +
      "So corners and jumps tell you exactly where a derivative is not allowed to exist.",
    visualDirective:
      "Drag the tracking node straight at a sharp corner on the curve. Watch the tangent laser swing violently and report an undefined crash the instant the joint stops being smooth.",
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

  "C4.5-C#206": overlay({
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

  "C4.6-T#207": overlay({
    lessonTitle: "C4.6 Linear Approximation",
    lessonBodyLatex: "f(x)\\approx f(a)+f'(a)(x-a)",
    lessonBodyMarkdown:
      "Linear approximation is just zooming in on a curved structural hull until it looks perfectly flat.\n\n" +
      "Once a tiny patch of curve looks like a straight line, you can run cheap, fast linear calculations instead of heavy calculus.\n\n" +
      "$$f(x)\\approx f(a)+f'(a)(x-a).$$\n\n" +
      "The tangent line at $a$ is that flat patch, accurate as long as $x$ stays close to $a$.\n\n" +
      "You only need one easy anchor point — $f(a)$ and $f'(a)$ — to estimate nearby values.\n\n" +
      "In a Maple-style terminal, get the slope of the flat patch with `diff(f(x), x)` evaluated at the anchor.\n\n" +
      "This is how calculators and quick mental estimates turn a hard function into one easy multiply-and-add.",
    visualDirective:
      "Activate the zoom-lens on the curve until the curved function and the linear tangent line become completely indistinguishable, proving the flat-patch approximation.",
    workedExampleTitle: "Build a tangent approximation",
    promptMarkdown: "Use a tangent line at $a=9$ to approximate $\\sqrt{9.001}$.",
    stepsMarkdown: [
      "For $f(x)=\\sqrt{x}$, $f(9)=3$.",
      "The derivative is $f'(x)=\\frac{1}{2\\sqrt{x}}$, so $f'(9)=\\frac16$.",
      "Use $f(x)\\approx3+\\frac16(x-9)$."
    ],
    conclusionMarkdown: "$\\sqrt{9.001}\\approx3+\\frac{1}{6000}$."
  }),

  "C4.6-C#208": overlay({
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

  "C4.7-A#209": overlay({
    lessonTitle: "C4.7 Derivatives as Rates of Change",
    lessonBodyLatex: "\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}",
    lessonBodyMarkdown:
      "A derivative taken with respect to time is a rate of change — how fast a quantity is moving right now.\n\n" +
      "Related-rates problems are locked mechanisms running in real time.\n\n" +
      "When one welded variable moves, the chain rule transmits its rate straight into the others.\n\n" +
      "$$\\frac{dV}{dt}=\\frac{dV}{dr}\\,\\frac{dr}{dt}.$$\n\n" +
      "The reliable setup is variables, known rates, target rate, relation equation, then differentiate with respect to time.\n\n" +
      "In a Maple-style terminal, declare every dependent quantity as a function like `r(t)` so the engine threads the time-rate through correctly.\n\n" +
      "Engineers run this to track fluid flooding into a conical tank reservoir and to follow the kinematics of a moving crankshaft.",
    visualDirective:
      "Drive the time slider forward and watch one rate feed the next: as the radius rate ticks up, the volume rate on the HUD climbs in locked proportion.",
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

  "C4.7-C#210": overlay({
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

  "C4.8-D#211": overlay({
    lessonTitle: "C4.8 Local Extrema and Stationary Points",
    lessonBodyLatex: "f'(c)=0",
    lessonBodyMarkdown:
      "A stationary point is an orbital apogee.\n\n" +
      "It is the exact microsecond a rocket hits its absolute peak altitude.\n\n" +
      "At that instant the vertical velocity registers as exactly zero, just before it begins to fall.\n\n" +
      "$$f'(c)=0.$$\n\n" +
      "A zero derivative marks every stationary point — though not every stationary point is a true maximum or minimum.\n\n" +
      "In a Maple-style terminal, find them by combining the solver and the derivative: `solve(diff(f(x), x) = 0, x)`.\n\n" +
      "These zero-slope points are where quantities reach their biggest or smallest values, which is the heart of every optimisation problem.",
    visualDirective:
      "Track the rocket trajectory up the curve and watch the velocity read-out fall to exactly 0.00 the instant it reaches the stationary apogee.",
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

  "C4.8-H#212": overlay({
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

  "C4.8-C#213": overlay({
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

  "C4.9-A#214": overlay({
    lessonTitle: "C4.9 Maple Derivative Syntax",
    lessonBodyLatex: "\\texttt{diff}(f(x),x),\\qquad \\texttt{diff}(f(x),x\\$2)",
    lessonBodyMarkdown:
      "Real velocity analysis demands absolute terminal precision.\n\n" +
      "The Maple engine is a master diagnostic console — it executes exactly what you type.\n\n" +
      "Every derivative command must name the variable whose change you are tracking.\n\n" +
      "$$\\texttt{diff}(f(x),\\ x)\\ \\Rightarrow\\ \\text{the rate of }f\\text{ in }x.$$\n\n" +
      "A second derivative just chains another call — `diff(f(x), x, x)`.\n\n" +
      "Declare dependent variables as `y(x)` so implicit links survive, and chain `diff` calls without dropping a bracket.\n\n" +
      "Set up the derivative rule by hand first, then let the console verify the result.\n\n" +
      "Setting up the rule by hand first, then checking with the console, is what keeps your work free of slips.",
    visualDirective:
      "Use the interactive console macro chart below to verify your diff syntax, ensuring you properly declare your tracking variables before pushing the final script to the evaluator.",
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

  "C4.P-Q#215": overlay({
    lessonTitle: "C4.P Chapter 4 Exam Practice Checklist",
    lessonBodyLatex:
      "\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}",
    lessonBodyMarkdown:
      "Real velocity analysis never tests one derivative in isolation.\n\n" +
      "Chapter 4 practice is the master diagnostic console for the whole system.\n\n" +
      "You chain `diff` commands, implicitly link welded variables, and solve for zero-velocity apogees in one flow.\n\n" +
      "$$\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}.$$\n\n" +
      "Use first principles when asked, otherwise pick the rule, read the result in context, and check continuity, domain, and units.\n\n" +
      "Keep terminal entries exact — `diff(f(x), x)`, dependent variables as `y(x)`, and stationary points from `solve(diff(f(x), x) = 0, x)`.\n\n" +
      "This is how an engineer signs off the full velocity and stability analysis of a design.",
    visualDirective:
      "Use the interactive console macro chart below to chain a diff command, an implicit link, and a stationary-point solve into one verified velocity-analysis script.",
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
