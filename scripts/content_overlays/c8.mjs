import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("C8 manual authored exam-quality pass");

export const C8_AUTHORED_OVERLAYS = {
  "C8.1-D#272": overlay({
    lessonTitle: "C8.1 Riemann Integral Definitions",
    lessonBodyLatex: "s_P(f)\\le I\\le S_P(f),\\qquad \\int_a^b f(x)\\,dx=I",
    lessonBodyMarkdown:
      "A Riemann sum is just digital sampling. The real world is a smooth, continuous analog curve. Your computer cannot read that curve directly. It can only read discrete digital chunks, which are the rectangles.\n\nA partition $P=\\{a_0,a_1,\\ldots,a_n\\}$, with $a_0=a$ and $a_n=b$, is your list of cut points. It chops $[a,b]$ into subintervals, one rectangle per chunk. On each chunk the lower sum reads the smallest height and the upper sum reads the largest height, so the true area is squeezed between a pessimistic and an optimistic estimate.\n\nTake more, narrower samples and the staircase of rectangles converges onto the smooth curve. A bounded function is Riemann integrable when one unique number $I$ stays trapped between every lower and upper sum:\n\n$$s_P(f)\\le I\\le S_P(f).$$\n\nThat trapped number is the definite area, written as the definite integral $\\int_a^b f(x)\\,dx$. In the Maple terminal you will not type the sum by hand for long. You sample once to see the idea, then hand the whole accumulation to the `int` command.",
    visualDirective:
      "Slide the sampling-resolution throttle forward. Watch the jagged, low-resolution block estimation physically subdivide and smooth out until it perfectly matches the aerodynamic hull profile of the exact curve. Note the upper-sum and lower-sum readouts closing in on a single trapped value.",
    workedExampleTitle: "Recognise the Riemann integral",
    promptMarkdown:
      "Explain what it means for $I$ to be the Riemann integral of $f$ on $[a,b]$.",
    stepsMarkdown: [
      "Choose any partition $P$ of $[a,b]$.",
      "Compute or estimate the lower sum $s_P(f)$ and upper sum $S_P(f)$.",
      "The same number $I$ must lie between those sums for every partition."
    ],
    conclusionMarkdown:
      "The integral is the unique value forced by all possible lower and upper sums."
  }),

  "C8.1-T#273": overlay({
    lessonTitle: "C8.1 Area With Curved Boundaries",
    lessonBodyLatex: "A=\\int_a^b f(x)\\,dx",
    lessonBodyMarkdown:
      "For a non-negative function on $[a,b]$, the definite integral is the area under the graph. The notes build this by approximating the curved region with rectangles, then tightening the approximation until the lower and upper estimates force a single area. In exam work, identify the interval, the height function, and whether the question wants geometric area or signed area.",
    workedExampleTitle: "Area under $x^2$ on $[0,1]$",
    promptMarkdown:
      "Use the course result for $f(x)=x^2$ on $[0,1]$ to state the area.",
    stepsMarkdown: [
      "The lower sums tend to $1/3$.",
      "The upper sums also tend to $1/3$.",
      "The area is the only number trapped between them."
    ],
    conclusionMarkdown: "The area is $\\int_0^1 x^2\\,dx=1/3$."
  }),

  "C8.1-T#274": overlay({
    lessonTitle: "C8.1 Riemann Sum Approximation",
    lessonBodyLatex: "\\Delta x=\\frac{b-a}{n},\\qquad \\sum_{k=1}^n f(x_k^*)\\Delta x",
    lessonBodyMarkdown:
      "A Riemann sum approximates area by rectangles. For equal-width rectangles on $[a,b]$, the width is $\\Delta x=(b-a)/n$. The sample point $x_k^*$ can be left, right, midpoint, or any point in the subinterval. Increasing $n$ usually improves the approximation, but the formal integral is defined by what happens as all subinterval widths shrink.",
    workedExampleTitle: "Right-endpoint sum for $x^2$",
    promptMarkdown:
      "For $f(x)=x^2$ on $[0,1]$ with $n$ equal subintervals, write the right-endpoint sum.",
    stepsMarkdown: [
      "The width is $\\Delta x=1/n$.",
      "The right endpoint in the $k$th subinterval is $k/n$.",
      "Sum height times width over $k=1,\\ldots,n$."
    ],
    conclusionMarkdown: "The right sum is $\\sum_{k=1}^n (k/n)^2(1/n)$."
  }),

  "C8.1-T#275": overlay({
    lessonTitle: "C8.1 Integral Definition From Upper and Lower Sums",
    lessonBodyLatex: "S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k",
    lessonBodyMarkdown:
      "The upper sum is\n\n$$S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k,$$\n\nwhere $\\overline f_k$ is the supremum of $f$ on the $k$th subinterval. The lower sum uses $\\underline f_k$ instead. Integrability means all possible partitions agree on one trapped value. This definition is more robust than a picture because it works for functions that are not simply increasing or decreasing.",
    workedExampleTitle: "Write an upper sum",
    promptMarkdown: "State the upper sum for a partition $P=\\{a_0,\\ldots,a_n\\}$.",
    stepsMarkdown: [
      "Use each subinterval width $a_k-a_{k-1}$.",
      "Multiply by the largest value $\\overline f_k$ on that subinterval.",
      "Add the products over all subintervals."
    ],
    conclusionMarkdown: "$S_P(f)=\\sum_{k=1}^n (a_k-a_{k-1})\\overline f_k$."
  }),

  "C8.1-C#276": overlay({
    lessonTitle: "C8.1 Worked Rectangle Estimates",
    lessonBodyLatex:
      "\\frac13-\\frac{1}{2n}+\\frac{1}{6n^2}\\le A\\le \\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
    lessonBodyMarkdown:
      "For $f(x)=x^2$ on $[0,1]$, the notes compute lower and upper sums using the partition $\\{0,1/n,2/n,\\ldots,1\\}$. The lower sum is\n\n$$\\frac13-\\frac{1}{2n}+\\frac{1}{6n^2},$$\n\nand the upper sum is\n\n$$\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}.$$\n\nBoth tend to $1/3$, so the integral equals $1/3$.",
    workedExampleTitle: "Squeeze the area of $x^2$",
    promptMarkdown:
      "Use the lower and upper sums for $x^2$ on $[0,1]$ to find the integral.",
    stepsMarkdown: [
      "Record the lower sum $1/3-1/(2n)+1/(6n^2)$.",
      "Record the upper sum $1/3+1/(2n)+1/(6n^2)$.",
      "Let $n\\to\\infty$."
    ],
    conclusionMarkdown: "Both estimates tend to $1/3$, so $\\int_0^1x^2\\,dx=1/3$."
  }),

  "C8.2-H#277": overlay({
    lessonTitle: "C8.2 Piecewise Continuous Functions Are Integrable",
    lessonBodyLatex:
      "f\\text{ bounded and piecewise continuous on }[a,b]\\Rightarrow f\\text{ is integrable}",
    lessonBodyMarkdown:
      "Here is the permission slip for the whole chapter. The main theorem says every bounded piecewise continuous function on a closed interval is Riemann integrable.\n\nIn sampling terms, that means the digital staircase always converges. A few jumps or corners in the signal do not break the converter, as long as the function never spikes off to infinity on the interval.\n\nThis covers almost every function you meet in MATH1A: polynomials, trig functions, exponentials, and signals with finitely many clean jumps. So when you reach for `int` in the Maple terminal, this theorem is the quiet guarantee that the accumulation actually has a finite answer to find.",
    visualDirective:
      "Toggle a jump discontinuity into the otherwise smooth curve. Slide the sampling-resolution throttle forward and confirm the block estimation still converges to a single finite area despite the break in the signal.",
    workedExampleTitle: "Apply the integrability theorem",
    promptMarkdown:
      "Decide whether a bounded function with one jump discontinuity on $[0,1]$ is Riemann integrable.",
    stepsMarkdown: [
      "It is bounded on the closed interval.",
      "It is continuous except at finitely many points.",
      "Therefore it is piecewise continuous."
    ],
    conclusionMarkdown: "The theorem applies, so the function is Riemann integrable."
  }),

  "C8.2-C#278": overlay({
    lessonTitle: "C8.2 Integrals From Riemann Sum Limits",
    lessonBodyLatex:
      "\\int_a^b f(x)\\,dx=\\lim_{n\\to\\infty}\\sum_{k=1}^n f(x_k^*)\\Delta x",
    lessonBodyMarkdown:
      "A definite integral can be evaluated as a limit of Riemann sums. The exam move is to identify $\\Delta x$, express the sample point in terms of $k$, substitute into $f$, and use known summation formulae. For $x^2$ on $[0,1]$, the limit recovers $1/3$.",
    workedExampleTitle: "Evaluate a Riemann sum limit",
    promptMarkdown: "Evaluate $\\lim_{n\\to\\infty}\\sum_{k=1}^n (k/n)^2(1/n)$.",
    stepsMarkdown: [
      "Rewrite the sum as $n^{-3}\\sum_{k=1}^n k^2$.",
      "Use $\\sum k^2=n(n+1)(2n+1)/6$.",
      "Take the limit as $n\\to\\infty$."
    ],
    conclusionMarkdown: "The limit is $1/3$."
  }),

  "C8.3-D#279": overlay({
    lessonTitle: "C8.3 Signed Area",
    lessonBodyLatex:
      "\\int_a^b f(x)\\,dx=\\text{area above the axis}-\\text{area below the axis}",
    lessonBodyMarkdown:
      "Area in calculus is not just square footage. It is physical accumulation. If your integrand is a velocity and it dips below the $x$-axis, you are flying backward, eating away at the forward progress you already banked.\n\nSo a definite integral records signed area. A region above the $x$-axis is net forward travel and counts as positive. A region below the axis is net backward travel and counts as negative.\n\nIntegrating a velocity tracks where you end up, not how far you travelled: it records only your net displacement, so backward stretches cancel forward ones.\n\nTotal geometric distance is a different question. For that you ignore direction: integrate $|f(x)|$, or split the interval at every zero crossing and add the regions as positive areas. In the Maple terminal $\\texttt{int}(f(x),x=a..b)$ always returns the signed result, so if you actually want total distance you must wrap the integrand in `abs(...)` yourself.",
    visualDirective:
      "Watch the net-accumulator gauge on the HUD. Notice how it climbs steadily while the curve is positive, but instantly starts draining the moment the trajectory drops below the zero-line. Toggle the absolute-value switch to see the gauge stop draining and only ever climb.",
    workedExampleTitle: "Net area for an odd function",
    promptMarkdown: "Find the signed area $\\int_{-1}^1 x\\,dx$.",
    stepsMarkdown: [
      "$x$ is positive on $(0,1)$ and negative on $(-1,0)$.",
      "The two triangular regions have equal geometric area.",
      "Signed contributions cancel."
    ],
    conclusionMarkdown: "$\\int_{-1}^1x\\,dx=0$."
  }),

  "C8.3-C#280": overlay({
    lessonTitle: "C8.3 Net Versus Total Area",
    lessonBodyLatex: "\\text{total area}=\\int_a^b |f(x)|\\,dx",
    lessonBodyMarkdown:
      "When a graph crosses the $x$-axis, compute total area by splitting at the intercepts. The signed integral can be positive, negative, or zero even when the total area is large. The notes' quadratic example $f(x)=(x-2)(x-4)$ shows this distinction clearly: signed area keeps the below-axis part negative, while total area flips it positive.",
    workedExampleTitle: "Split at a zero",
    promptMarkdown:
      "Describe how to compute total area if $f$ changes sign at $c$ in $[a,b]$.",
    stepsMarkdown: [
      "Integrate on $[a,c]$ and $[c,b]$ separately.",
      "Decide the sign of $f$ on each interval.",
      "Add geometric areas, not signed contributions."
    ],
    conclusionMarkdown:
      "Use $\\int_a^b |f(x)|\\,dx$, or split and make each region positive."
  }),

  "C8.4-H#281": overlay({
    lessonTitle: "C8.4 Basic Properties Of The Definite Integral",
    lessonBodyLatex:
      "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g",
    lessonBodyMarkdown:
      "Before you accumulate anything, tidy the wiring. These properties let you reshape an integral so the Maple `int` command has the cleanest possible job.\n\nLinearity is the splitter panel: it pulls constants out front and breaks a sum into separate accumulator channels. Interval additivity is the relay junction. Two legs of a flight that meet at $c$ add up to the whole trip:\n\n$$\\int_a^b f=\\int_a^c f+\\int_c^b f.$$\n\nComparison is the bracketing gauge. If one signal sits below another, $f\\le g$, then its accumulated total sits below too, $\\int_a^b f\\le\\int_a^b g$. And if the signal is boxed between a floor and a ceiling, $m\\le f\\le M$, the accumulated area is boxed between two simple rectangles:\n\n$$m(b-a)\\le\\int_a^b f\\le M(b-a).$$",
    visualDirective:
      "Drag the split-point marker $c$ along the interval. Watch the single area panel cleave into two sub-panels whose accumulator readouts always sum back to the original total, no matter where $c$ lands.",
    workedExampleTitle: "Use interval additivity",
    promptMarkdown: "Rewrite $\\int_0^4 f(x)\\,dx$ by splitting at $2$.",
    stepsMarkdown: [
      "Use the additivity property with $a=0$, $c=2$, $b=4$.",
      "Keep the same integrand on both intervals.",
      "Add the two definite integrals."
    ],
    conclusionMarkdown: "$\\int_0^4 f(x)\\,dx=\\int_0^2 f(x)\\,dx+\\int_2^4 f(x)\\,dx$."
  }),

  "C8.4-C#282": overlay({
    lessonTitle: "C8.4 Simplifying With Integral Properties",
    lessonBodyLatex: "\\int_b^a f(x)\\,dx=-\\int_a^b f(x)\\,dx",
    lessonBodyMarkdown:
      "Reversed limits change the sign of a definite integral, and equal limits give zero. These conventions make interval additivity work even when the splitting point lies outside or the limits are written in the reverse order. A common exam trap is losing the minus sign when swapping limits.",
    workedExampleTitle: "Reverse limits",
    promptMarkdown: "Evaluate $\\int_2^0 3\\,dx$.",
    stepsMarkdown: [
      "Reverse the limits to compare with $\\int_0^2 3\\,dx$.",
      "Insert a minus sign.",
      "Compute the rectangle area $3\\cdot2$."
    ],
    conclusionMarkdown: "$\\int_2^0 3\\,dx=-6$."
  }),

  "C8.5-H#283": overlay({
    lessonTitle: "C8.5 First Fundamental Theorem Of Calculus",
    lessonBodyLatex: "F(x)=\\int_a^x f(t)\\,dt\\quad\\Rightarrow\\quad F'(x)=f(x)",
    lessonBodyMarkdown:
      "The Fundamental Theorem of Calculus is the master bridge. It proves the radar speed gun, the derivative, and the total-distance odometer, the integral, are perfect mechanical inverses.\n\nThe first half of that bridge looks at the odometer live. Let $f$ be continuous and run the accumulation function\n\n$$F(x)=\\int_a^x f(t)\\,dt.$$\n\nThis $F$ is the running odometer reading: total area banked from the start point $a$ up to the moving cursor $x$. The theorem says $F$ is differentiable and $F'(x)=f(x)$.\n\nRead that as plain mechanics. The instantaneous rate the odometer ticks over is exactly the speed on the gun right now. The letter $t$ inside the integral is just a dummy crank turning; the real driver of the derivative is the upper limit $x$.",
    visualDirective:
      "Toggle the FTC switch to link the upper derivative radar to the lower integral odometer. Watch how accelerating the speed on the top graph instantly fills the total-distance tank on the bottom graph in real-time. Drag the cursor $x$ and confirm the odometer's slope matches the radar reading exactly.",
    workedExampleTitle: "Differentiate an accumulation function",
    promptMarkdown: "Find $\\frac{d}{dx}\\int_0^x (t^2+1)\\,dt$.",
    stepsMarkdown: [
      "The integrand is continuous.",
      "The upper limit is exactly $x$.",
      "Apply the first fundamental theorem."
    ],
    conclusionMarkdown: "$\\frac{d}{dx}\\int_0^x(t^2+1)\\,dt=x^2+1$."
  }),

  "C8.5-C#284": overlay({
    lessonTitle: "C8.5 Differentiating Integral Functions",
    lessonBodyLatex: "\\frac{d}{dx}\\int_a^{g(x)} f(t)\\,dt=f(g(x))g'(x)",
    lessonBodyMarkdown:
      "When the upper limit is $g(x)$ rather than $x$, combine the first fundamental theorem with the chain rule. First view the integral as an accumulation function $F(g(x))$, where $F'(u)=f(u)$. Then differentiate to get $f(g(x))g'(x)$.",
    workedExampleTitle: "Use FTC I with the chain rule",
    promptMarkdown: "Differentiate $G(x)=\\int_1^{x^2}\\cos t\\,dt$.",
    stepsMarkdown: [
      "Let $F(u)=\\int_1^u\\cos t\\,dt$.",
      "Then $F'(u)=\\cos u$.",
      "Apply the chain rule to $F(x^2)$."
    ],
    conclusionMarkdown: "$G'(x)=2x\\cos(x^2)$."
  }),

  "C8.6-H#285": overlay({
    lessonTitle: "C8.6 Second Fundamental Theorem Of Calculus",
    lessonBodyLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)\\quad\\text{where }F'=f",
    lessonBodyMarkdown:
      "The second half of the bridge is the shortcut you will use constantly. It says you do not have to watch the odometer tick the whole way. You just read it at the start and at the end.\n\nThe second fundamental theorem, the evaluation theorem, says a definite integral of a continuous function is found with any antiderivative $F$:\n\n$$\\int_a^b f(t)\\,dt=F(b)-F(a).$$\n\nFind the master odometer formula $F$, photograph the dial at $b$, photograph it at $a$, subtract. Total distance, no live tracking needed.\n\nFor example, the total change of any quantity over an interval collapses to a single endpoint subtraction. In the Maple terminal the bounded form $\\texttt{int}(f(x),x=a..b)$ runs this whole evaluation for you and hands back a single number.",
    visualDirective:
      "Place the two endpoint markers $a$ and $b$ on the curve. Watch the system snapshot the odometer value at each marker and display $F(b)-F(a)$ as the shaded accumulated area, with no intermediate sampling drawn.",
    workedExampleTitle: "Evaluate with an antiderivative",
    promptMarkdown: "Evaluate $\\int_0^1 t^2\\,dt$.",
    stepsMarkdown: [
      "Choose the antiderivative $F(t)=t^3/3$.",
      "Compute $F(1)-F(0)$.",
      "Simplify."
    ],
    conclusionMarkdown: "$\\int_0^1t^2\\,dt=1/3$."
  }),

  "C8.6-H#286": overlay({
    lessonTitle: "C8.6 Integrating A Derivative",
    lessonBodyLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
    lessonBodyMarkdown:
      "A direct corollary of the second fundamental theorem is\n\n$$\\int_a^x f'(t)\\,dt=f(x)-f(a).$$\n\nIt says integration recovers net change. The constant $f(a)$ matters; antiderivatives are only determined up to a constant, while a definite integral fixes the constant through the lower limit.",
    workedExampleTitle: "Recover net change",
    promptMarkdown: "Simplify $\\int_2^x f'(t)\\,dt$ using the FTC corollary.",
    stepsMarkdown: [
      "The integrand is a derivative.",
      "The lower limit is $2$ and the upper limit is $x$.",
      "Use net change."
    ],
    conclusionMarkdown: "$\\int_2^x f'(t)\\,dt=f(x)-f(2)$."
  }),

  "C8.6-C#287": overlay({
    lessonTitle: "C8.6 Definite Integral Worked Examples",
    lessonBodyLatex: "\\int_0^4 (x-2)(x-4)\\,dx=\\frac{16}{3}",
    lessonBodyMarkdown:
      "When evaluating a definite integral, write an antiderivative, substitute the upper limit, then subtract the lower-limit value. For signed area problems, do not automatically take absolute values. In the notes' quadratic example, $\\int_0^4(x-2)(x-4)\\,dx=16/3$, while total area requires splitting at $x=2$ and $x=4$.",
    workedExampleTitle: "Evaluate a signed quadratic integral",
    promptMarkdown: "Evaluate the signed integral $\\int_0^4 (x-2)(x-4)\\,dx$.",
    stepsMarkdown: [
      "Expand to $x^2-6x+8$.",
      "Use antiderivative $x^3/3-3x^2+8x$.",
      "Compute upper minus lower."
    ],
    conclusionMarkdown: "The signed integral is $16/3$."
  }),

  "C8.7-D#288": overlay({
    lessonTitle: "C8.7 Indefinite Integrals",
    lessonBodyLatex: "\\int f(x)\\,dx=F(x)+C",
    lessonBodyMarkdown:
      "An indefinite integral gives you the master blueprint for your displacement, but without a starting line you have no idea which launchpad you actually took off from.\n\nThat is what the $+C$ is. If $F'(x)=f(x)$, the indefinite integral is the whole family of antiderivatives:\n\n$$\\int f(x)\\,dx=F(x)+C.$$\n\nEvery member of that family has the identical velocity blueprint $f$. They differ only by a constant vertical shift, the launchpad altitude. The $+C$ is not decoration; it is the missing initial coordinate, and you only pin it down once a problem hands you an initial value.\n\nThe Maple command is $\\texttt{int}(f(x),x)$ with no range. Crucial terminal warning: Maple returns just $F(x)$ and silently drops the $+C$. The engine does not know your launchpad, so in any initial-value problem you must write the $+C$ back in by hand and solve for it.",
    visualDirective:
      "Drag the constant-$C$ slider. Watch the entire stack of antiderivative curves glide vertically as one rigid family, every curve keeping the exact same slope profile at every $x$.",
    workedExampleTitle: "State an antiderivative family",
    promptMarkdown: "Find $\\int x^2\\,dx$.",
    stepsMarkdown: [
      "Increase the power by $1$.",
      "Divide by the new power.",
      "Add the constant of integration."
    ],
    conclusionMarkdown: "$\\int x^2\\,dx=x^3/3+C$."
  }),

  "C8.7-H#289": overlay({
    lessonTitle: "C8.7 Linearity Of Indefinite Integrals",
    lessonBodyLatex:
      "\\int(\\alpha f+\\beta g)\\,dx=\\alpha\\int f\\,dx+\\beta\\int g\\,dx",
    lessonBodyMarkdown:
      "Indefinite integrals are linear: constants can be pulled out and sums can be integrated term by term. After using linearity, apply the basic antiderivative table. The course table includes powers $x^r$ for $r\\ne-1$, $\\sin x$, $\\cos x$, exponentials, and the logarithmic form $\\int f'(x)/f(x)\\,dx=\\ln|f(x)|+C$.",
    workedExampleTitle: "Separate an indefinite integral",
    promptMarkdown: "Explain how to begin $\\int(10x^4+8\\sin x-9e^x)\\,dx$.",
    stepsMarkdown: [
      "Split the sum into three integrals.",
      "Pull out the constants $10$, $8$, and $-9$.",
      "Apply the basic antiderivative table."
    ],
    conclusionMarkdown:
      "Linearity reduces the expression to three standard antiderivatives."
  }),

  "C8.7-C#290": overlay({
    lessonTitle: "C8.7 Basic Antiderivative Rules",
    lessonBodyLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C",
    lessonBodyMarkdown:
      "The notes' model computation is\n\n$$\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C.$$\n\nDifferentiate your answer to check it. This is especially useful for signs: the antiderivative of $\\sin x$ is $-\\cos x$, while the antiderivative of $\\cos x$ is $\\sin x$.",
    workedExampleTitle: "Integrate term by term",
    promptMarkdown: "Find $\\int(10x^4+8\\sin x-9e^x)\\,dx$.",
    stepsMarkdown: [
      "$\\int10x^4\\,dx=2x^5$.",
      "$\\int8\\sin x\\,dx=-8\\cos x$.",
      "$\\int-9e^x\\,dx=-9e^x$."
    ],
    conclusionMarkdown: "$\\int(10x^4+8\\sin x-9e^x)\\,dx=2x^5-8\\cos x-9e^x+C$."
  }),

  "C8.8-H#291": overlay({
    lessonTitle: "C8.8 Substitution And Change Of Variables",
    lessonBodyLatex: "\\int f(g(x))g'(x)\\,dx=F(g(x))+C",
    lessonBodyMarkdown:
      "Substitution is the Chain Rule running in reverse. You are mathematically un-nesting a complex transmission gear system back into independent parts so you can read the load off easily.\n\nThe inner gear is $u=g(x)$. Its meshing teeth are $du=g'(x)\\,dx$. When you spot that exact $du$ already sitting in the integrand, you swap the whole nested mechanism out for a single clean `u` block:\n\n$$\\int f(g(x))g'(x)\\,dx\\;\\longrightarrow\\;\\int f(u)\\,du.$$\n\nFor a definite integral you must also re-gauge the dials. The old limits were $x$-readings, so convert them: the bounds become $g(a)$ and $g(b)$.\n\n$$\\int_a^b f(g(x))g'(x)\\,dx=\\int_{g(a)}^{g(b)}f(u)\\,du.$$\n\nWhen you type this into the Maple terminal, parenthesise the inner expression tightly, like `int(cos(x^2-3*x+4)*(2*x-3), x)`, so the engine groups the coupled terms before it integrates.",
    visualDirective:
      "Engage the u-substitution lock. Watch the messy, nested sub-system highlight and cleanly collapse into a single 'u' block, instantly simplifying the visual architecture of the equation. Drag the limit markers to see them re-gauge from $x$-values to $u$-values.",
    workedExampleTitle: "Use a direct substitution",
    promptMarkdown: "Evaluate $\\int(2x-3)\\cos(x^2-3x+4)\\,dx$.",
    stepsMarkdown: [
      "Let $u=x^2-3x+4$.",
      "Then $du=(2x-3)\\,dx$.",
      "Integrate $\\cos u$."
    ],
    conclusionMarkdown: "$\\int(2x-3)\\cos(x^2-3x+4)\\,dx=\\sin(x^2-3x+4)+C$."
  }),

  "C8.8-C#292": overlay({
    lessonTitle: "C8.8 Substitution Worked Examples",
    lessonBodyLatex: "\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx=\\frac{52}{3}",
    lessonBodyMarkdown:
      "For a definite substitution, change limits immediately. In the notes' example\n\n$$\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx,$$\n\nuse $u=1+x^3$. The limits become $u=1$ and $u=9$, so the integral is $\\int_1^9u^{1/2}\\,du=52/3$.",
    workedExampleTitle: "Change the limits",
    promptMarkdown: "Evaluate $\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx$ using $u=1+x^3$.",
    stepsMarkdown: [
      "Compute $du=3x^2\\,dx$.",
      "Change limits: $x=0$ gives $u=1$, and $x=2$ gives $u=9$.",
      "Integrate $u^{1/2}$ from $1$ to $9$."
    ],
    conclusionMarkdown: "The value is $52/3$."
  }),

  "C8.9-H#293": overlay({
    lessonTitle: "C8.9 Integration By Parts Formula",
    lessonBodyLatex: "\\int u\\,dv=uv-\\int v\\,du",
    lessonBodyMarkdown:
      "Integration by parts is for a product of two unrelated functions, like $xe^{2x}$. There is no inner function whose derivative also appears, so substitution does not help here.\n\nParts lets you untangle the coupled pair piece by piece. It comes straight from the product rule, written in differential notation:\n\n$$\\int u\\,dv=uv-\\int v\\,du.$$\n\nFor definite integrals you carry the endpoint term as well:\n\n$$\\int_a^b u(x)v'(x)\\,dx=[u(x)v(x)]_a^b-\\int_a^b v(x)u'(x)\\,dx.$$\n\nThe whole trick is the casting call. Pick $u$ to be the factor that gets simpler when differentiated, usually the polynomial, since repeated differentiation grinds it down toward a constant. Pick $dv$ to be the factor you can still integrate, usually the exponential or trig part. In the Maple terminal keep every coupled factor in its own parentheses, like `int(x*exp(2*x), x)`, so the engine never misreads the product.",
    visualDirective:
      "Engage the by-parts untangler. Watch the two coupled force-curves separate into a $u$ channel and a $dv$ channel, with the $uv$ boundary term peeling off and the leftover $\\int v\\,du$ shown visibly simpler than the original tangle.",
    workedExampleTitle: "Set up integration by parts",
    promptMarkdown: "For $\\int xe^{2x}\\,dx$, choose $u$ and $dv$.",
    stepsMarkdown: [
      "Choose $u=x$ so $du=dx$.",
      "Choose $dv=e^{2x}\\,dx$ so $v=e^{2x}/2$.",
      "Substitute into $\\int u\\,dv=uv-\\int v\\,du$."
    ],
    conclusionMarkdown:
      "This gives $\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac12\\int e^{2x}\\,dx$."
  }),

  "C8.9-C#294": overlay({
    lessonTitle: "C8.9 Parts Worked Examples",
    lessonBodyLatex: "\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C",
    lessonBodyMarkdown:
      "The notes' first by-parts example is\n\n$$\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C.$$\n\nThe check is quick: differentiate the answer. The derivative of the first term creates both $e^{2x}/2$ and $xe^{2x}$; the derivative of the second term cancels the extra $e^{2x}/2$.",
    workedExampleTitle: "Complete a by-parts integral",
    promptMarkdown: "Evaluate $\\int xe^{2x}\\,dx$.",
    stepsMarkdown: [
      "Let $u=x$ and $dv=e^{2x}\\,dx$.",
      "Then $du=dx$ and $v=e^{2x}/2$.",
      "Apply $uv-\\int v\\,du$."
    ],
    conclusionMarkdown: "$\\int xe^{2x}\\,dx=\\frac12xe^{2x}-\\frac14e^{2x}+C$."
  }),

  "C8.10-D#295": overlay({
    lessonTitle: "C8.10 Improper Integral Definitions",
    lessonBodyLatex:
      "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
    lessonBodyMarkdown:
      "An improper integral tests physical stability across an infinite time horizon. If a thruster fires forever but its output decays, does it burn an infinite amount of fuel, or does it permanently cap out at a safe, finite limit?\n\nYou cannot integrate all the way to infinity in one step, so you do it with a moving boundary. Put a finite wall at $R$, accumulate up to the wall, then push the wall outward and watch the total:\n\n$$\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx.$$\n\nA vertical blow-up inside the interval gets the same treatment: replace the bad point with a creeping one-sided limit instead.\n\nThe verdict is binary. If that limit settles on a finite real number, the integral converges and the system is stable. If it runs away to infinity, it diverges and the tank overflows. In the Maple terminal you do not move the wall yourself; you write the boundary literally as `int(f(x), x = a..infinity)`, using the exact strings `infinity` or `-infinity`.",
    visualDirective:
      "Push the evaluation boundary all the way to the infinity edge of the timeline. Watch the total-accumulation gauge: see if it blows past the redline into structural failure, or if it smoothly decelerates and locks onto a safe, permanent capacity.",
    workedExampleTitle: "Write the defining limit",
    promptMarkdown:
      "Rewrite $\\int_1^\\infty f(x)\\,dx$ as a limit over finite intervals.",
    stepsMarkdown: [
      "Replace the upper infinite endpoint by $R$.",
      "Integrate from $1$ to $R$.",
      "Let $R\\to\\infty$."
    ],
    conclusionMarkdown:
      "$\\int_1^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_1^R f(x)\\,dx$."
  }),

  "C8.10-H#296": overlay({
    lessonTitle: "C8.10 p-Integrals",
    lessonBodyLatex: "\\int_1^\\infty \\frac{1}{x^p}\\,dx\\text{ converges iff }p>1",
    lessonBodyMarkdown:
      "The standard comparison family is\n\n$$\\int_1^\\infty \\frac{1}{x^p}\\,dx.$$\n\nIt converges exactly when $p>1$ and diverges when $p\\le1$. This is a high-use result for comparison tests: match the long-run behaviour of the integrand to a power of $x$.",
    workedExampleTitle: "Classify a p-integral",
    promptMarkdown: "Decide whether $\\int_1^\\infty x^{-3/2}\\,dx$ converges.",
    stepsMarkdown: [
      "Rewrite the integrand as $1/x^{3/2}$.",
      "Here $p=3/2$.",
      "Since $p>1$, the p-integral converges."
    ],
    conclusionMarkdown: "$\\int_1^\\infty x^{-3/2}\\,dx$ converges."
  }),

  "C8.10-C#297": overlay({
    lessonTitle: "C8.10 Improper Integral Limit Calculations",
    lessonBodyLatex: "\\int_0^\\infty \\frac{1}{1+x^2}\\,dx=\\frac{\\pi}{2}",
    lessonBodyMarkdown:
      "To compute an improper integral directly, first integrate on a finite interval, then take the limiting endpoint. The notes use\n\n$$\\int_0^\\infty \\frac{1}{1+x^2}\\,dx=\\lim_{R\\to\\infty}\\tan^{-1}R=\\frac{\\pi}{2}.$$\n\nIf the limit is infinite or does not exist, the improper integral diverges.",
    workedExampleTitle: "Compute an arctangent improper integral",
    promptMarkdown: "Evaluate $\\int_0^\\infty \\frac{1}{1+x^2}\\,dx$.",
    stepsMarkdown: [
      "Use antiderivative $\\tan^{-1}x$.",
      "Evaluate $\\tan^{-1}R-\\tan^{-1}0$.",
      "Let $R\\to\\infty$."
    ],
    conclusionMarkdown: "The integral equals $\\pi/2$."
  }),

  "C8.11-H#298": overlay({
    lessonTitle: "C8.11 Comparison Tests",
    lessonBodyLatex:
      "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}",
    lessonBodyMarkdown:
      "Sometimes you cannot compute the infinite-horizon integral directly, but you can still rule on stability by comparing it to a thruster you already understand.\n\nThe comparison test works on non-negative signals. If your signal sits underneath a known-stable one, $0\\le f(x)\\le g(x)$ and $\\int_a^\\infty g$ converges, then $f$ is trapped under a finite ceiling and must converge too. Flip it: if your signal sits above a known runaway one and $\\int_a^\\infty f$ diverges, then the bigger $g$ overflows as well.\n\nLimit comparison is the cleaner tool when the inequality is fiddly. If the ratio $f/g$ tends to a finite non-zero number $L$, the two thrusters decay at the same rate, so they share the same fate: both converge or both diverge.\n\nIn short: match an awkward integrand against a simple reference whose convergence you already know, and let the reference settle the question.",
    visualDirective:
      "Overlay the unknown signal $f$ against a known reference $g$. Push the boundary toward infinity and watch $f$ stay pinned beneath the converging ceiling, its accumulation gauge locking onto a finite cap alongside the reference.",
    workedExampleTitle: "Compare to a p-integral",
    promptMarkdown: "Show why $\\int_1^\\infty\\frac{1}{x^3+1}\\,dx$ converges.",
    stepsMarkdown: [
      "For $x>1$, $x^3+1>x^3$.",
      "Therefore $0<1/(x^3+1)<1/x^3$.",
      "$\\int_1^\\infty1/x^3\\,dx$ converges."
    ],
    conclusionMarkdown:
      "The comparison test proves $\\int_1^\\infty1/(x^3+1)\\,dx$ converges."
  }),

  "C8.11-C#299": overlay({
    lessonTitle: "C8.11 Comparison Worked Examples",
    lessonBodyLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L,\\quad 0<L<\\infty",
    lessonBodyMarkdown:
      "For rational functions or roots of polynomials, limit comparison often avoids awkward inequality work. Choose $g$ from the dominant term. If\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L$$\n\nwith $0<L<\\infty$, then $f$ and $g$ have the same convergence behaviour. This is why $1/\\sqrt{1+x+x^2}$ behaves like $1/x$ and diverges.",
    workedExampleTitle: "Use limit comparison",
    promptMarkdown: "Classify $\\int_1^\\infty\\frac{1}{\\sqrt{1+x+x^2}}\\,dx$.",
    stepsMarkdown: [
      "Compare with $g(x)=1/x$.",
      "The ratio tends to $1$.",
      "$\\int_1^\\infty1/x\\,dx$ diverges."
    ],
    conclusionMarkdown: "By limit comparison, the given integral diverges."
  }),

  "C8.12-A#300": overlay({
    lessonTitle: "C8.12 Functions Defined By Integrals",
    lessonBodyLatex: "F(x)=\\int_a^x f(t)\\,dt",
    lessonBodyMarkdown:
      "Some functions have no tidy formula at all. They are defined purely as accumulators: the function value is whatever the odometer reads after integrating something up to $x$.\n\nIf $f$ is continuous, then $F(x)=\\int_a^x f(t)\\,dt$ is a perfectly legitimate function even when you cannot write $F$ in closed form. You still have full diagnostic access. FTC I gives you its derivative on demand, Riemann sums give you numeric values, symmetry tells you its shape, and improper integrals tell you what it does at infinity.\n\nThe headline example is the sine integral, built from $f(t)=\\sin t/t$ for $t\\ne0$, patched with $f(0)=1$ to keep the signal continuous. In the Maple terminal you study this kind of accumulator by handing the whole defining integral straight to `int`, then probing it with `evalf` for decimal readouts.",
    visualDirective:
      "Drag the cursor $x$ along the timeline. Watch the accumulation function $F(x)$ trace itself out point by point as the running odometer total of the integrand to the left of the cursor.",
    workedExampleTitle: "Find an initial value",
    promptMarkdown: "For $F(x)=\\int_0^x f(t)\\,dt$, find $F(0)$.",
    stepsMarkdown: [
      "The lower and upper limits are both $0$.",
      "A definite integral over a zero-width interval is $0$.",
      "No formula for $f$ is needed."
    ],
    conclusionMarkdown: "$F(0)=0$."
  }),

  "C8.12-C#301": overlay({
    lessonTitle: "C8.12 Accumulation Function Analysis",
    lessonBodyLatex:
      "G(x)=\\int_0^{x^2} f(t)\\,dt\\quad\\Rightarrow\\quad G'(x)=2x f(x^2)",
    lessonBodyMarkdown:
      "For an integral-defined function with a non-linear upper limit, use FTC I and the chain rule. In the notes, if $G(x)=\\int_0^{x^2}f(t)\\,dt$, then\n\n$$G'(x)=2xf(x^2).$$\n\nFor the sine-integral integrand, this becomes $2\\sin(x^2)/x$ when $x\\ne0$.",
    workedExampleTitle: "Differentiate a squared upper limit",
    promptMarkdown: "Differentiate $G(x)=\\int_0^{x^2}\\cos t\\,dt$.",
    stepsMarkdown: [
      "The outer accumulation derivative is $\\cos u$.",
      "The upper limit is $u=x^2$.",
      "Multiply by $du/dx=2x$."
    ],
    conclusionMarkdown: "$G'(x)=2x\\cos(x^2)$."
  }),

  "C8.13-A#302": overlay({
    lessonTitle: "C8.13 Maple Integration Commands",
    lessonBodyLatex: "\\texttt{int}(f(x),x),\\qquad \\texttt{int}(f(x),x=a..b)",
    lessonBodyMarkdown:
      "Real accumulation systems are too complex for pen and paper. You command the terminal instead. This is your master accumulation console, and three syntax habits make it run cleanly.\n\nFirst, an indefinite integral, the blueprint with no launchpad: $\\texttt{int}(f(x),x)$. Remember Maple drops the $+C$, so add it back yourself for initial-value work. Second, a definite integral, an exact bounded accumulation: include the range as $\\texttt{int}(f(x),x=a..b)$. Third, an infinite time-horizon: write the boundary with the literal string `infinity`, as in $\\texttt{int}(f(x),x=a..infinity)$.\n\nIf the engine returns an integral unevaluated, wrap it in $\\texttt{evalf}$ to force a decimal readout. In this app the Maple-style sandbox is local and math.js-backed, so the syntax is taught as course notation, not as an external program you must install.",
    visualDirective:
      "Use the interactive console macro chart below to build your definite integral bounds and test your `infinity` syntax before executing the final trajectory accumulation.",
    workedExampleTitle: "Write a Maple definite integral command",
    promptMarkdown:
      "Write the Maple-style command for $\\int_2^\\infty \\frac{1}{x(\\ln x)^2}\\,dx$.",
    stepsMarkdown: [
      "Use the command name $\\texttt{int}$.",
      "Put the integrand first.",
      "Use the range $x=2..infinity$ as the second argument."
    ],
    conclusionMarkdown:
      "$\\texttt{int}(1/(x*log(x)^2),x=2..infinity)$ is the Maple-style command."
  }),

  "C8.P-Q#303": overlay({
    lessonTitle: "C8 Problems Integration Review",
    lessonBodyLatex:
      "\\text{Riemann sums}\\to\\text{FTC}\\to\\text{technique}\\to\\text{improper/comparison}",
    lessonBodyMarkdown:
      "This is the full accumulation terminal, every C8 system wired into one console. The problem set mixes Riemann sums, signed area, integral properties, FTC I and II, indefinite integrals, substitution, integration by parts, improper integrals, comparison tests, integral-defined functions, and Maple notation.\n\nThe exam habit is to classify before you calculate. Ask first what the problem wants: an area, an exact value, a derivative of an accumulator, an antiderivative blueprint, or a convergence verdict. That single question tells you which instrument to reach for.\n\nThen run the console cleanly: evaluate definite bounds with $\\texttt{int}(f(x),x=a..b)$, test infinite time-horizons with the `infinity` string instead of crashing, and manually restore your $+C$ launch condition on every indefinite-integral and initial-value problem.",
    visualDirective:
      "Use the interactive console macro chart below to classify each mixed problem, then build the matching `int` command, switching between bounded ranges and `infinity` boundaries before executing the final accumulation.",
    workedExampleTitle: "Choose an integration strategy",
    promptMarkdown: "Give a decision order for a mixed Chapter 8 integration problem.",
    stepsMarkdown: [
      "First decide whether the problem asks for area, value, derivative, antiderivative, or convergence.",
      "Use FTC or basic properties before heavier techniques.",
      "For infinite intervals or singularities, set up the improper limit or comparison test."
    ],
    conclusionMarkdown:
      "Correct classification is the fastest path through the C8 problem set."
  })
};

export function c8QuestionScenario(entry, id, questionIndex, helpers) {
  const sectionScenarios =
    C8_QUESTION_SCENARIOS[entry.sectionCode] ?? C8_QUESTION_SCENARIOS["C8.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id, helpers);
}

const C8_QUESTION_SCENARIOS = {
  "C8.1": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int_a^b f(x)\\,dx"],
        promptLatex: "f\\text{ integrable on }[a,b]",
        promptMarkdown: "Type the definite integral notation for $f$ on $[a,b]$.",
        solutionLatex: "\\int_a^b f(x)\\,dx",
        solutionMarkdown:
          "The integral is the unique number trapped by all lower and upper sums."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.333333,
        promptLatex: "\\int_0^1 x^2\\,dx",
        promptMarkdown: "Enter $\\int_0^1x^2\\,dx$ as a decimal approximation.",
        solutionLatex: "\\frac13",
        solutionMarkdown: "The lower and upper sums both tend to $1/3$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "A partition is an ordered finite list $a=a_0<a_1<\\cdots<a_n=b$.",
        distractors: [
          "A partition is a single sample point chosen inside $[a,b]$.",
          "A partition is the antiderivative used to evaluate the integral."
        ],
        promptLatex: "P=\\{a_0,\\ldots,a_n\\}",
        promptMarkdown: "Choose the correct meaning of a partition.",
        solutionLatex: "a=a_0<a_1<\\cdots<a_n=b",
        solutionMarkdown:
          "Partitions cut the interval into subintervals for lower and upper sums."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(x)=x^2,\\quad [0,1],\\quad P_n=\\{0,1/n,\\ldots,1\\}",
        promptMarkdown: "Fill the right-endpoint upper-sum setup for $x^2$ on $[0,1]$.",
        steps: [
          {
            acceptedLatex: ["\\frac1n", "1/n"],
            hintMarkdown:
              "There are $n$ equal subintervals in an interval of length $1$.",
            promptMarkdown: "Rectangle width."
          },
          {
            acceptedLatex: ["\\left(\\frac{k}{n}\\right)^2", "(k/n)^2"],
            hintMarkdown: "Use the right endpoint $k/n$ in $f(x)=x^2$.",
            promptMarkdown: "Height in the $k$th rectangle."
          },
          {
            acceptedLatex: [
              "\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
              "1/3+1/(2n)+1/(6n^2)"
            ],
            hintMarkdown: "Use the notes' simplification of the upper sum.",
            promptMarkdown: "Simplified upper sum."
          }
        ],
        solutionLatex: "S_{P_n}(f)=\\frac13+\\frac{1}{2n}+\\frac{1}{6n^2}",
        solutionMarkdown: "Letting $n\\to\\infty$ gives area $1/3$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["s_P(f)\\le I\\le S_P(f)"],
        promptLatex: "I=\\int_a^b f",
        promptMarkdown:
          "Type the lower/upper sum trapping condition for the Riemann integral.",
        solutionLatex: "s_P(f)\\le I\\le S_P(f)",
        solutionMarkdown: "This must hold for every partition $P$."
      })
  ],
  "C8.2": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}"
        ],
        promptLatex: "[a,b]",
        promptMarkdown: "Type the C8.2 integrability theorem in compact LaTeX form.",
        solutionLatex:
          "f\\text{ bounded and piecewise continuous}\\Rightarrow f\\text{ integrable}",
        solutionMarkdown:
          "Bounded piecewise continuous functions on closed intervals are Riemann integrable."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.333333,
        promptLatex:
          "\\lim_{n\\to\\infty}\\sum_{k=1}^n\\left(\\frac{k}{n}\\right)^2\\frac1n",
        promptMarkdown: "Evaluate the Riemann sum limit as a decimal.",
        solutionLatex: "\\frac13",
        solutionMarkdown: "This is the standard Riemann sum for $\\int_0^1x^2\\,dx$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The rational/irrational example is not Riemann integrable because upper and lower sums stay apart.",
        distractors: [
          "It is not integrable only because it has no antiderivative.",
          "It is integrable because every bounded function is integrable."
        ],
        promptLatex: "f(x)=2\\text{ on }\\mathbb Q,\\quad f(x)=1\\text{ otherwise}",
        promptMarkdown: "Choose why the notes' rational/irrational function fails.",
        solutionLatex: "S_P(f)=2(b-a),\\quad s_P(f)=1(b-a)",
        solutionMarkdown:
          "Every interval contains rational and irrational numbers, so the sums cannot squeeze together."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int_0^1x^2\\,dx",
        promptMarkdown: "Fill the Riemann-sum limit calculation for $x^2$ on $[0,1]$.",
        steps: [
          {
            acceptedLatex: ["\\frac{1}{n^3}\\sum_{k=1}^n k^2"],
            hintMarkdown: "Pull $1/n^3$ outside the sum.",
            promptMarkdown: "Sum rewritten before using the square-sum formula."
          },
          {
            acceptedLatex: ["\\frac{n(n+1)(2n+1)}{6}"],
            hintMarkdown: "Use the standard formula for $\\sum k^2$.",
            promptMarkdown: "Formula for $\\sum_{k=1}^n k^2$."
          },
          {
            acceptedLatex: ["\\frac13", "1/3"],
            hintMarkdown: "Keep only the leading-order term as $n\\to\\infty$.",
            promptMarkdown: "Limit."
          }
        ],
        solutionLatex: "\\int_0^1x^2\\,dx=\\frac13",
        solutionMarkdown: "The Riemann sum converges to $1/3$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["C(b-a)"],
        promptLatex: "\\int_a^b C\\,dx",
        promptMarkdown: "Type the value of $\\int_a^b C\\,dx$.",
        solutionLatex: "C(b-a)",
        solutionMarkdown: "The graph is a rectangle of height $C$ and width $b-a$."
      })
  ],
  "C8.3": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\text{area above}-\\text{area below}", "\\int_a^b f(x)\\,dx"],
        promptLatex: "\\text{signed area}",
        promptMarkdown: "Type the signed-area interpretation in compact form.",
        solutionLatex: "\\text{area above}-\\text{area below}",
        solutionMarkdown:
          "Positive regions above the axis and negative regions below the axis are counted with signs."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0,
        promptLatex: "\\int_{-1}^1 x\\,dx",
        promptMarkdown: "Enter the signed area $\\int_{-1}^1x\\,dx$.",
        solutionLatex: "0",
        solutionMarkdown: "The integrand is odd and the interval is symmetric."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "Total geometric area is $\\int_a^b |f(x)|\\,dx$.",
        distractors: [
          "Total geometric area is always the same as $\\int_a^b f(x)\\,dx$.",
          "Total geometric area is found by ignoring intervals where $f<0$."
        ],
        promptLatex: "f\\text{ changes sign}",
        promptMarkdown: "Choose the correct total-area method.",
        solutionLatex: "\\int_a^b |f(x)|\\,dx",
        solutionMarkdown: "Absolute value flips below-axis regions positive."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f\\ge0\\text{ on }[a,c],\\quad f\\le0\\text{ on }[c,b]",
        promptMarkdown: "Fill the split formula for total area.",
        steps: [
          {
            acceptedLatex: ["\\int_a^c f(x)\\,dx"],
            hintMarkdown: "The first region is already above the axis.",
            promptMarkdown: "Positive-region contribution."
          },
          {
            acceptedLatex: ["-\\int_c^b f(x)\\,dx"],
            hintMarkdown: "The signed integral on $[c,b]$ is negative, so flip it.",
            promptMarkdown: "Below-axis contribution as a positive area."
          }
        ],
        solutionLatex: "\\text{area}=\\int_a^c f(x)\\,dx-\\int_c^b f(x)\\,dx",
        solutionMarkdown: "The split keeps both geometric areas positive."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int_a^b |f(x)|\\,dx"],
        promptLatex: "\\text{total area}",
        promptMarkdown: "Type the integral that gives total geometric area.",
        solutionLatex: "\\int_a^b |f(x)|\\,dx",
        solutionMarkdown: "Use absolute value when the graph can lie below the axis."
      })
  ],
  "C8.4": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g"
        ],
        promptLatex: "\\alpha f+\\beta g",
        promptMarkdown: "Type the linearity rule for definite integrals.",
        solutionLatex:
          "\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g",
        solutionMarkdown:
          "Linearity lets constants and sums be handled before evaluating."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: -6,
        promptLatex: "\\int_2^0 3\\,dx",
        promptMarkdown: "Evaluate $\\int_2^0 3\\,dx$.",
        solutionLatex: "-6",
        solutionMarkdown: "Reversing limits gives $-\\int_0^2 3\\,dx=-6$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "If $f\\le g$ on $[a,b]$, then $\\int_a^b f\\le\\int_a^b g$.",
        distractors: [
          "If $f\\le g$, then $\\int_a^b f\\ge\\int_a^b g$.",
          "Comparison only works when both functions are constant."
        ],
        promptLatex: "f\\le g",
        promptMarkdown: "Choose the correct comparison property.",
        solutionLatex: "\\int_a^b f\\le\\int_a^b g",
        solutionMarkdown: "The integral preserves order over the same interval."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "m\\le f(x)\\le M\\quad(a\\le x\\le b)",
        promptMarkdown: "Fill the integral bounds forced by $m\\le f\\le M$.",
        steps: [
          {
            acceptedLatex: ["\\int_a^b m\\,dx"],
            hintMarkdown: "Integrate the lower constant bound.",
            promptMarkdown: "Lower comparison integral."
          },
          {
            acceptedLatex: ["\\int_a^b M\\,dx"],
            hintMarkdown: "Integrate the upper constant bound.",
            promptMarkdown: "Upper comparison integral."
          },
          {
            acceptedLatex: ["m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)"],
            hintMarkdown: "Evaluate the constant integrals.",
            promptMarkdown: "Final bound."
          }
        ],
        solutionLatex: "m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)",
        solutionMarkdown: "This is the bounding property from Proposition 8.4.1."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int_a^b f=\\int_a^c f+\\int_c^b f"],
        promptLatex: "a,c,b",
        promptMarkdown: "Type the interval-additivity rule.",
        solutionLatex: "\\int_a^b f=\\int_a^c f+\\int_c^b f",
        solutionMarkdown:
          "The rule holds with the sign conventions for reversed limits."
      })
  ],
  "C8.5": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)"],
        promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
        promptMarkdown: "Type the first fundamental theorem derivative formula.",
        solutionLatex: "\\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)",
        solutionMarkdown: "Continuity of $f$ gives $F'(x)=f(x)$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 5,
        promptLatex: "F(x)=\\int_0^x(t^2+1)\\,dt",
        promptMarkdown: "Enter $F'(2)$.",
        solutionLatex: "5",
        solutionMarkdown: "FTC I gives $F'(x)=x^2+1$, so $F'(2)=5$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The integration variable inside $\\int_a^x f(t)\\,dt$ is a dummy variable.",
        distractors: [
          "The dummy variable must always match the upper limit.",
          "Changing $t$ to another dummy variable changes the function."
        ],
        promptLatex: "\\int_a^x f(t)\\,dt",
        promptMarkdown: "Choose the correct dummy-variable statement.",
        solutionLatex: "\\text{dummy variable}",
        solutionMarkdown:
          "The upper limit is the active variable; $t$ is local to the integral."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt",
        promptMarkdown: "Fill the FTC I differentiation.",
        steps: [
          {
            acceptedLatex: ["f(t)=\\cos t"],
            hintMarkdown: "Identify the integrand.",
            promptMarkdown: "Integrand."
          },
          {
            acceptedLatex: ["x"],
            hintMarkdown: "The upper limit is exactly the outer variable.",
            promptMarkdown: "Upper limit."
          },
          {
            acceptedLatex: ["\\cos x"],
            hintMarkdown: "Substitute the upper limit into the integrand.",
            promptMarkdown: "Derivative."
          }
        ],
        solutionLatex: "\\frac{d}{dx}\\int_0^x\\cos t\\,dt=\\cos x",
        solutionMarkdown: "No antiderivative needs to be written."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["F(x)=\\int_a^x f(t)\\,dt"],
        promptLatex: "\\text{area function}",
        promptMarkdown: "Type the standard area-function definition.",
        solutionLatex: "F(x)=\\int_a^x f(t)\\,dt",
        solutionMarkdown: "This is the accumulation function used in FTC I."
      })
  ],
  "C8.6": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int_a^b f(t)\\,dt=F(b)-F(a)"],
        promptLatex: "F'=f",
        promptMarkdown: "Type the second fundamental theorem formula.",
        solutionLatex: "\\int_a^b f(t)\\,dt=F(b)-F(a)",
        solutionMarkdown: "Use any antiderivative $F$ of $f$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.333333,
        promptLatex: "\\int_0^1 x^2\\,dx",
        promptMarkdown: "Evaluate $\\int_0^1x^2\\,dx$ as a decimal.",
        solutionLatex: "\\frac13",
        solutionMarkdown: "Use $F(x)=x^3/3$ and compute $F(1)-F(0)$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The definite integral gives signed area unless the problem asks for total geometric area.",
        distractors: [
          "The evaluation theorem automatically gives total geometric area.",
          "Signed area and total area are always the same."
        ],
        promptLatex: "\\int_a^b f(x)\\,dx",
        promptMarkdown: "Choose the correct FTC II area warning.",
        solutionLatex: "\\text{signed area}",
        solutionMarkdown: "Split and use absolute values for total area."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int_0^2 x\\,dx",
        promptMarkdown: "Fill the FTC II evaluation.",
        steps: [
          {
            acceptedLatex: ["\\frac{x^2}{2}"],
            hintMarkdown: "Find an antiderivative of $x$.",
            promptMarkdown: "Antiderivative."
          },
          {
            acceptedLatex: ["\\frac{2^2}{2}-\\frac{0^2}{2}"],
            hintMarkdown: "Substitute upper and lower limits.",
            promptMarkdown: "Endpoint subtraction."
          },
          {
            acceptedLatex: ["2"],
            hintMarkdown: "Simplify.",
            promptMarkdown: "Integral value."
          }
        ],
        solutionLatex: "\\int_0^2x\\,dx=2",
        solutionMarkdown: "The endpoint computation gives $2$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int_a^x f'(t)\\,dt=f(x)-f(a)"],
        promptLatex: "\\int_a^x f'(t)\\,dt",
        promptMarkdown: "Type the FTC corollary for integrating a derivative.",
        solutionLatex: "\\int_a^x f'(t)\\,dt=f(x)-f(a)",
        solutionMarkdown: "The integral records net change in $f$."
      })
  ],
  "C8.7": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int f(x)\\,dx=F(x)+C"],
        promptLatex: "F'=f",
        promptMarkdown: "Type the indefinite integral family notation.",
        solutionLatex: "\\int f(x)\\,dx=F(x)+C",
        solutionMarkdown: "The $+C$ records all antiderivatives."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 2,
        promptLatex: "\\int10x^4\\,dx",
        promptMarkdown: "Enter the coefficient of $x^5$ in $\\int10x^4\\,dx$.",
        solutionLatex: "2",
        solutionMarkdown: "$10x^5/5=2x^5$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "An indefinite integral needs the constant $+C$.",
        distractors: [
          "The constant is only needed for definite integrals.",
          "The constant can be ignored because it changes the derivative."
        ],
        promptLatex: "\\int f(x)\\,dx",
        promptMarkdown: "Choose the correct constant-of-integration statement.",
        solutionLatex: "+C",
        solutionMarkdown: "All antiderivatives differ by a constant."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
        promptMarkdown: "Fill the term-by-term antiderivative.",
        steps: [
          {
            acceptedLatex: ["2x^5"],
            hintMarkdown: "Use the power rule in reverse.",
            promptMarkdown: "Antiderivative of $10x^4$."
          },
          {
            acceptedLatex: ["-8\\cos x"],
            hintMarkdown: "Differentiate $-\\cos x$ to get $\\sin x$.",
            promptMarkdown: "Antiderivative of $8\\sin x$."
          },
          {
            acceptedLatex: ["-9e^x"],
            hintMarkdown: "The derivative of $e^x$ is itself.",
            promptMarkdown: "Antiderivative of $-9e^x$."
          }
        ],
        solutionLatex: "2x^5-8\\cos x-9e^x+C",
        solutionMarkdown: "Add $C$ after integrating all terms."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["2x^5-8\\cos x-9e^x+C"],
        promptLatex: "\\int(10x^4+8\\sin x-9e^x)\\,dx",
        promptMarkdown: "Type the full antiderivative.",
        solutionLatex: "2x^5-8\\cos x-9e^x+C",
        solutionMarkdown: "Differentiate to check all signs."
      })
  ],
  "C8.8": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int f(g(x))g'(x)\\,dx=F(g(x))+C"],
        promptLatex: "F'=f",
        promptMarkdown: "Type the substitution rule for indefinite integrals.",
        solutionLatex: "\\int f(g(x))g'(x)\\,dx=F(g(x))+C",
        solutionMarkdown: "This is the reverse chain rule."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 17.333333,
        promptLatex: "\\int_0^2 3x^2\\sqrt{1+x^3}\\,dx",
        promptMarkdown: "Evaluate the substituted integral as a decimal.",
        solutionLatex: "\\frac{52}{3}",
        solutionMarkdown: "With $u=1+x^3$, the limits are $1$ and $9$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "For a definite substitution, change the limits or substitute back before evaluating.",
        distractors: [
          "For a definite substitution, keep the old $x$-limits with the new $u$ integrand.",
          "Definite substitutions never require changing limits."
        ],
        promptLatex: "u=g(x)",
        promptMarkdown: "Choose the correct definite-substitution habit.",
        solutionLatex: "x=a,b\\Rightarrow u=g(a),g(b)",
        solutionMarkdown: "Changing limits prevents mixing variables."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int(2x-3)\\cos(x^2-3x+4)\\,dx",
        promptMarkdown: "Fill the substitution.",
        steps: [
          {
            acceptedLatex: ["u=x^2-3x+4"],
            hintMarkdown: "Choose the expression inside cosine.",
            promptMarkdown: "Substitution."
          },
          {
            acceptedLatex: ["du=(2x-3)\\,dx"],
            hintMarkdown: "Differentiate $u$.",
            promptMarkdown: "Differential."
          },
          {
            acceptedLatex: ["\\sin(x^2-3x+4)+C"],
            hintMarkdown: "Integrate $\\cos u$ and substitute back.",
            promptMarkdown: "Final answer."
          }
        ],
        solutionLatex: "\\sin(x^2-3x+4)+C",
        solutionMarkdown: "The derivative of the inside is exactly present."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int_{-a}^a f(x)\\,dx=0"],
        promptLatex: "f\\text{ odd}",
        promptMarkdown: "Type the symmetry result for an odd function on $[-a,a]$.",
        solutionLatex: "\\int_{-a}^a f(x)\\,dx=0",
        solutionMarkdown: "Positive and negative signed areas cancel."
      })
  ],
  "C8.9": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\int u\\,dv=uv-\\int v\\,du"],
        promptLatex: "\\text{parts}",
        promptMarkdown: "Type the integration-by-parts formula.",
        solutionLatex: "\\int u\\,dv=uv-\\int v\\,du",
        solutionMarkdown: "The formula comes from the product rule."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.5,
        promptLatex: "\\int xe^{2x}\\,dx",
        promptMarkdown: "Enter the coefficient of $xe^{2x}$ in the by-parts result.",
        solutionLatex: "\\frac12",
        solutionMarkdown: "The result begins $\\frac12xe^{2x}$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "Choose $u=x$ and $dv=e^{2x}\\,dx$.",
        distractors: [
          "Choose $u=e^{2x}$ and $dv=x\\,dx$ because exponentials always go in $u$.",
          "Choose $u=xe^{2x}$ and $dv=dx$ to avoid differentiating anything."
        ],
        promptLatex: "\\int xe^{2x}\\,dx",
        promptMarkdown: "Choose the standard by-parts setup.",
        solutionLatex: "u=x,\\quad dv=e^{2x}\\,dx",
        solutionMarkdown: "Differentiating $x$ simplifies the problem."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int xe^{2x}\\,dx",
        promptMarkdown: "Fill the by-parts computation.",
        steps: [
          {
            acceptedLatex: ["u=x,\\ dv=e^{2x}\\,dx"],
            hintMarkdown: "Differentiate the polynomial and integrate the exponential.",
            promptMarkdown: "Choice of $u$ and $dv$."
          },
          {
            acceptedLatex: ["v=\\frac12e^{2x}"],
            hintMarkdown: "Integrate $e^{2x}$.",
            promptMarkdown: "Antiderivative $v$."
          },
          {
            acceptedLatex: [
              "\\frac12xe^{2x}-\\frac14e^{2x}+C",
              "\\frac{1}{2}xe^{2x}-\\frac{1}{4}e^{2x}+C"
            ],
            hintMarkdown: "Apply $uv-\\int v\\,du$.",
            promptMarkdown: "Final antiderivative."
          }
        ],
        solutionLatex: "\\frac12xe^{2x}-\\frac14e^{2x}+C",
        solutionMarkdown: "Differentiate the answer to confirm it returns $xe^{2x}$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac12xe^{2x}-\\frac14e^{2x}+C"],
        promptLatex: "\\int xe^{2x}\\,dx",
        promptMarkdown: "Type the completed by-parts result.",
        solutionLatex: "\\frac12xe^{2x}-\\frac14e^{2x}+C",
        solutionMarkdown: "This is the notes' model example."
      })
  ],
  "C8.10": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx"
        ],
        promptLatex: "\\int_a^\\infty f(x)\\,dx",
        promptMarkdown:
          "Type the definition of an improper integral over $[a,\\infty)$.",
        solutionLatex:
          "\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx",
        solutionMarkdown: "Convergence means this limit exists as a finite number."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1.570796,
        promptLatex: "\\int_0^\\infty\\frac{1}{1+x^2}\\,dx",
        promptMarkdown: "Evaluate $\\int_0^\\infty\\frac{1}{1+x^2}\\,dx$ as a decimal.",
        solutionLatex: "\\frac{\\pi}{2}",
        solutionMarkdown: "The antiderivative is $\\tan^{-1}x$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p>1$.",
        distractors: [
          "$\\int_1^\\infty 1/x^p\\,dx$ converges exactly when $p<1$.",
          "$\\int_1^\\infty 1/x^p\\,dx$ converges for every positive $p$."
        ],
        promptLatex: "\\int_1^\\infty \\frac1{x^p}\\,dx",
        promptMarkdown: "Choose the p-integral convergence rule.",
        solutionLatex: "p>1",
        solutionMarkdown: "The case $p=1$ is the divergent logarithmic case."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx",
        promptMarkdown: "Fill the improper-integral calculation.",
        steps: [
          {
            acceptedLatex: ["\\lim_{R\\to\\infty}\\int_1^R\\frac1{x^2}\\,dx"],
            hintMarkdown: "Replace $\\infty$ by $R$.",
            promptMarkdown: "Defining limit."
          },
          {
            acceptedLatex: ["\\left[-\\frac1x\\right]_1^R"],
            hintMarkdown: "An antiderivative of $x^{-2}$ is $-x^{-1}$.",
            promptMarkdown: "Endpoint expression."
          },
          {
            acceptedLatex: ["1"],
            hintMarkdown: "$-1/R\\to0$ as $R\\to\\infty$.",
            promptMarkdown: "Integral value."
          }
        ],
        solutionLatex: "\\int_1^\\infty\\frac1{x^2}\\,dx=1",
        solutionMarkdown: "The finite limit means the improper integral converges."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["p>1"],
        promptLatex: "\\int_1^\\infty\\frac1{x^p}\\,dx",
        promptMarkdown: "Type the condition on $p$ for convergence.",
        solutionLatex: "p>1",
        solutionMarkdown: "It diverges when $p\\le1$."
      })
  ],
  "C8.11": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}"
        ],
        promptLatex: "0\\le f\\le g",
        promptMarkdown: "Type the convergence direction of the comparison test.",
        solutionLatex:
          "0\\le f\\le g,\\ \\int_a^\\infty g\\text{ converges}\\Rightarrow\\int_a^\\infty f\\text{ converges}",
        solutionMarkdown:
          "A smaller non-negative area is finite if the larger comparison area is finite."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\int_1^\\infty\\frac{1}{x^2+x}\\,dx",
        promptMarkdown:
          "Enter $1$ if comparison with $1/x^2$ proves convergence, and $0$ otherwise.",
        solutionLatex: "1",
        solutionMarkdown:
          "For $x\\ge1$, $1/(x^2+x)\\le1/x^2$, and $\\int_1^\\infty1/x^2\\,dx$ converges."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "If $\\lim_{x\\to\\infty}f(x)/g(x)=L$ with $0<L<\\infty$, the two integrals share convergence behaviour.",
        distractors: [
          "Limit comparison works only when the limit is $0$.",
          "Limit comparison proves every rational integral converges."
        ],
        promptLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L",
        promptMarkdown: "Choose the limit-comparison condition.",
        solutionLatex: "0<L<\\infty",
        solutionMarkdown:
          "A positive finite limit means the functions have the same long-run size."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int_1^\\infty\\frac{1}{x^3+1}\\,dx",
        promptMarkdown: "Fill the direct comparison proof of convergence.",
        steps: [
          {
            acceptedLatex: ["x^3+1>x^3"],
            hintMarkdown: "Compare denominators for $x>1$.",
            promptMarkdown: "Denominator inequality."
          },
          {
            acceptedLatex: ["\\frac{1}{x^3+1}<\\frac1{x^3}"],
            hintMarkdown: "Larger positive denominator gives smaller reciprocal.",
            promptMarkdown: "Integrand inequality."
          },
          {
            acceptedLatex: ["\\text{converges}"],
            hintMarkdown: "$\\int_1^\\infty1/x^3\\,dx$ is a convergent p-integral.",
            promptMarkdown: "Conclusion."
          }
        ],
        solutionLatex: "\\int_1^\\infty\\frac{1}{x^3+1}\\,dx\\text{ converges}",
        solutionMarkdown: "Comparison with $1/x^3$ proves convergence."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["0<L<\\infty"],
        promptLatex: "\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=L",
        promptMarkdown:
          "Type the positive finite limit condition for limit comparison.",
        solutionLatex: "0<L<\\infty",
        solutionMarkdown:
          "This is the hypothesis that gives matching convergence behaviour."
      })
  ],
  "C8.12": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["F'(x)=f(x)"],
        promptLatex: "F(x)=\\int_a^x f(t)\\,dt",
        promptMarkdown: "Type the derivative of an accumulation function.",
        solutionLatex: "F'(x)=f(x)",
        solutionMarkdown: "This is FTC I applied to an integral-defined function."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 2,
        promptLatex: "G(x)=\\int_0^{x^2}t^3\\,dt",
        promptMarkdown: "Enter $G'(1)$.",
        solutionLatex: "2",
        solutionMarkdown: "$G'(x)=(x^2)^3(2x)=2x^7$, so $G'(1)=2$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Use FTC I, then multiply by the derivative of the upper limit.",
        distractors: [
          "Ignore the derivative of the upper limit.",
          "Differentiate the dummy variable $t$ with respect to $x$."
        ],
        promptLatex: "\\int_0^{g(x)} f(t)\\,dt",
        promptMarkdown: "Choose the correct variable-limit derivative method.",
        solutionLatex: "f(g(x))g'(x)",
        solutionMarkdown: "This is the chain rule after FTC I."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\frac{d}{dx}\\int_1^{x^2}\\cos t\\,dt",
        promptMarkdown: "Fill the variable-limit derivative.",
        steps: [
          {
            acceptedLatex: ["\\cos(x^2)"],
            hintMarkdown: "Substitute the upper limit into the integrand.",
            promptMarkdown: "FTC I part."
          },
          {
            acceptedLatex: ["2x"],
            hintMarkdown: "Differentiate $x^2$.",
            promptMarkdown: "Chain-rule factor."
          },
          {
            acceptedLatex: ["2x\\cos(x^2)"],
            hintMarkdown: "Multiply the two factors.",
            promptMarkdown: "Derivative."
          }
        ],
        solutionLatex: "2x\\cos(x^2)",
        solutionMarkdown: "The lower limit is constant, so it contributes no term."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["2x\\cos(x^2)"],
        promptLatex: "\\frac{d}{dx}\\int_1^{x^2}\\cos t\\,dt",
        promptMarkdown: "Type the derivative.",
        solutionLatex: "2x\\cos(x^2)",
        solutionMarkdown: "Use FTC I with the chain rule."
      })
  ],
  "C8.13": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\texttt{int}(x^2,x)"],
        promptLatex: "\\int x^2\\,dx",
        promptMarkdown:
          "Type the Maple-style command for the indefinite integral of $x^2$.",
        solutionLatex: "\\texttt{int}(x^2,x)",
        solutionMarkdown: "Maple uses $\\texttt{int}(f(x),x)$ for indefinite integrals."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "\\texttt{evalf}",
        promptMarkdown:
          "Enter $1$ if $\\texttt{evalf}$ is used for a decimal approximation in the notes.",
        solutionLatex: "1",
        solutionMarkdown:
          "The notes use $\\texttt{evalf}$ after Maple leaves an integral unevaluated."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$\\texttt{int}(f(x),x=a..b)$ is the Maple-style command for a definite integral.",
        distractors: [
          "$\\texttt{int}(f(x),a,b)$ is the syntax used in the notes.",
          "$\\texttt{evalf}(f,x)$ is the syntax for exact definite integration."
        ],
        promptLatex: "\\int_a^b f(x)\\,dx",
        promptMarkdown: "Choose the Maple-style definite-integral command.",
        solutionLatex: "\\texttt{int}(f(x),x=a..b)",
        solutionMarkdown: "The variable range is written as $x=a..b$."
      })
  ],
  "C8.P": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\text{classify}\\to\\text{setup}\\to\\text{evaluate}\\to\\text{check}"
        ],
        promptLatex: "C8\\text{ checklist}",
        promptMarkdown: "Type the C8 mixed-integration checklist.",
        solutionLatex:
          "\\text{classify}\\to\\text{setup}\\to\\text{evaluate}\\to\\text{check}",
        solutionMarkdown:
          "Classify the task before choosing FTC, substitution, parts, or a convergence test."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.333333,
        promptLatex: "\\int_0^1x^2\\,dx",
        promptMarkdown: "As a C8 review, enter $\\int_0^1x^2\\,dx$ as a decimal.",
        solutionLatex: "\\frac13",
        solutionMarkdown:
          "This appears both as a Riemann-sum result and an FTC II computation."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "First decide whether the task asks for area, a derivative, an antiderivative, a value, or convergence.",
        distractors: [
          "Always start with integration by parts.",
          "Always convert every problem into a Riemann sum."
        ],
        promptLatex: "\\text{Chapter 8 strategy}",
        promptMarkdown: "Choose the safest mixed-problem habit.",
        solutionLatex: "\\text{classify first}",
        solutionMarkdown: "The problem type determines the correct integration tool."
      })
  ]
};
