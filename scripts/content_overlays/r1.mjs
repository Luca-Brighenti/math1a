import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("R1 manual authored exam-quality pass");

export const R1_AUTHORED_OVERLAYS = {
  "R1-Q#337": overlay({
    lessonTitle: "R1 Inequalities And Absolute Values",
    lessonBodyLatex: "|x-a|<\\delta\\iff a-\\delta<x<a+\\delta",
    priorKnowledgeMarkdown:
      "Before you tackle inequalities, the following four ideas need to be solid. They are not new content — this page is just a checklist so you can spot which prior idea a question is leaning on.\n\n" +
      "The real number line. Every real number is a point on a horizontal axis with $0$ in the middle, positive numbers to the right, negative to the left. \"$x<y$\" means $x$ is to the left of $y$ on this line. \"$x>y$\" means $x$ is to the right. The four inequality symbols are $<$ (strictly less), $\\le$ (less than or equal), $>$ (strictly greater), and $\\ge$ (greater than or equal). The strict symbols exclude equality; the non-strict ones include it. This single distinction controls almost every endpoint decision later.\n\n" +
      "Interval notation. A solution to an inequality is usually a stretch of the number line, written as an interval. Round brackets mark *open* endpoints (the endpoint is not part of the set): $(a,b)$ means \"all $x$ with $a<x<b$\". Square brackets mark *closed* endpoints (the endpoint is included): $[a,b]$ means \"$a\\le x\\le b$\". Mixed brackets like $[a,b)$ are allowed. Infinity is *always* paired with a round bracket because $\\infty$ is a direction, not a number: $(-\\infty,3]$ means \"every $x$ with $x\\le 3$\". The union symbol $\\cup$ glues separate intervals together — e.g. $(-\\infty,0)\\cup(1,\\infty)$ means \"$x<0$ or $x>1$\".\n\n" +
      "Domain and range. The **domain** of a function $f$ is the set of inputs $x$ for which $f(x)$ is defined. Three of the most common gates: $\\sqrt{u}$ requires $u\\ge 0$, $1/u$ requires $u\\ne 0$, $\\ln u$ requires $u>0$. Each of these gates is an inequality you have to solve — so domain work *is* inequality work. The **range** of $f$ is the set of values $f(x)$ actually outputs as $x$ runs over the domain. You read it off the height of the graph rather than the horizontal extent. The lessons that follow will repeatedly turn domain conditions into intervals using the procedure you are about to learn.\n\n" +
      "Absolute value. The symbol $|x|$ means the size of $x$ ignoring sign — geometrically the distance from $x$ to $0$ on the number line. So $|3|=3$, $|-3|=3$, $|0|=0$. More generally $|x-a|$ is the distance from $x$ to $a$. This single fact is enough to unfold every absolute-value inequality in R1.1 — you will see why on the next page."
    ,
    lessonBodyMarkdown:
      "Start with the number line. An inequality is not asking for one exact value; it is asking which values of $x$ make a statement true. For example, $x<3$ means every point to the left of $3$. The answer is a region of the number line, so we usually write it as an interval such as $(-\\infty,3)$.\n\n" +
      "Equations and inequalities feel different. An equation like $x=3$ pins $x$ to one point. An inequality like $x<3$ leaves many possible values. When you solve an inequality, your job is to find all of those allowed values and describe them clearly.\n\n" +
      "The main method is a sign chart. Use a sign chart whenever a polynomial or rational expression is being compared with zero. The loop is: find boundary points, split the number line, test one value in each interval, then keep the intervals that satisfy the inequality.\n\n" +
      "Boundary points are the only places where the answer can change. For a product such as $x(x-1)$, the sign can change only when one factor becomes zero. That happens at $x=0$ and $x=1$. These points split the number line into three intervals: $(-\\infty,0)$, $(0,1)$, and $(1,\\infty)$.\n\n" +
      "Work through $x(x-1)>0$ slowly. Test $x=-1$ in the first interval: $(-1)(-2)=+2$, so the product is positive. Test $x=\\tfrac12$ in the middle interval: $(\\tfrac12)(-\\tfrac12)=-\\tfrac14$, so the product is negative. Test $x=2$ in the last interval: $(2)(1)=+2$, so the product is positive.\n\n" +
      "Because the question asks for greater than zero, keep the positive intervals: $(-\\infty,0)$ and $(1,\\infty)$. The answer is $(-\\infty,0)\\cup(1,\\infty)$. The endpoints $0$ and $1$ are not included because the symbol is strict $>$, and at those points the product equals zero, not something greater than zero.\n\n" +
      "Endpoint brackets matter. Use round brackets for values that are not included, such as strict endpoints and denominator zeros. Use square brackets for numerator zeros that are included by $\\le$ or $\\ge$. Infinity always gets a round bracket because it is a direction, not a number.\n\n" +
      "Absolute value means distance. The expression $|x-a|$ means the distance between $x$ and $a$ on the number line. The inequality $|x-a|<\\delta$ says that $x$ is less than $\\delta$ units away from $a$, so the solution is the middle interval $a-\\delta<x<a+\\delta$.\n\n" +
      "For example, $|x+1|<3$ is the same as $|x-(-1)|<3$. It says that $x$ is within distance $3$ of $-1$. Move $3$ steps left and right from $-1$ to get $-4<x<2$.\n\n" +
      "Rational inequalities use the same sign-chart idea, but with one extra rule. Do not multiply by a denominator such as $x+1$ unless you already know its sign. If the denominator is negative, multiplying by it reverses the inequality. The safe method is to move everything to one side, combine into one fraction, and build a sign chart from the numerator zeros and denominator zeros.\n\n" +
      "Denominator zeros are never included. At a denominator zero the expression is undefined, so it cannot be part of the answer even when the inequality uses $\\le$ or $\\ge$. Numerator zeros are included only for non-strict inequalities. After you decide which endpoints are open or closed, join the intervals that passed the test with $\\cup$.",
    visualDirective:
      "The simulator below has three modes that cover all three R1.1 cases. Start with **Absolute value**: drag the anchor $a$ and the radius $\\delta$, and watch the safe-zone interval expand symmetrically around $a$ — it grows by the same amount to the left and to the right, because distance has no direction. Toggle between $<,\\le,>,\\ge$ to see how the bracket type at each endpoint changes (open for strict, closed for non-strict) and how the solution set flips between the interior of the interval and its two exterior tails. Drop the test point anywhere and the simulator confirms whether your chosen $x$ satisfies the inequality.\n\n" +
      "Switch to **Polynomial sign chart** to see the universal procedure in action. Pick one of the preset polynomials, set the operator, and the simulator marks the boundary points, lays out the intervals, computes the sign of each factor at a test value inside every interval, multiplies them together, and shades only the intervals where the product satisfies the inequality. Watch what happens with a repeated factor like $x^2(x-3)$: the $x^2$ factor stays non-negative, so the sign does *not* flip across $x=0$ — that case is invisible to the \"alternate the signs\" shortcut, which is exactly why the sign-chart procedure is safer.\n\n" +
      "Switch to **Rational sign chart** to see the domain-exclusion rule. The simulator separates numerator zeros (open or closed based on the operator) from denominator zeros (always open). The same factor-sign multiplication produces the answer — and you can confirm directly that multiplying through by the denominator would have given the wrong direction in any region where the denominator is negative.",
    workedExampleTitle: "Solve a polynomial inequality with a sign chart",
    promptMarkdown:
      "Solve $x(x-1)>0$ and write the answer in interval notation.",
    stepsMarkdown: [
      "Step 1 — Get one side equal to zero. The inequality is already in the form (expression) $>0$, so no rearrangement is needed. If it had been $x^2>x$, the first move would be to subtract $x$ to get $x^2-x>0$, then factor as $x(x-1)>0$. Whenever the right-hand side is not already zero, move everything to one side first — this is what makes the sign chart work.",
      "Step 2 — Find the boundary points. Solve the equation $x(x-1)=0$. A product is zero exactly when one of its factors is zero, so $x=0$ or $x=1$. These two values are the only places where the expression $x(x-1)$ can switch sign, because polynomials are continuous and change sign only by passing through zero.",
      "Step 3 — Split the number line into intervals. The two boundary points cut the line into three pieces: $(-\\infty,0)$, $(0,1)$, and $(1,\\infty)$. Inside each piece the sign of $x(x-1)$ is constant — that is the whole reason we only need one test value per interval.",
      "Step 4 — Test one value from each interval. Pick any convenient number inside each interval. For $(-\\infty,0)$ try $x=-1$: $(-1)(-1-1)=(-1)(-2)=+2$, positive. For $(0,1)$ try $x=\\tfrac12$: $(\\tfrac12)(\\tfrac12-1)=(\\tfrac12)(-\\tfrac12)=-\\tfrac14$, negative. For $(1,\\infty)$ try $x=2$: $(2)(2-1)=(2)(1)=+2$, positive.",
      "Step 5 — Build the sign chart and keep the intervals that match. Reading left to right the signs of $x(x-1)$ are $+,-,+$. We want the product strictly greater than zero, so we keep the intervals with a $+$ sign: $(-\\infty,0)$ and $(1,\\infty)$. Discard $(0,1)$.",
      "Step 6 — Decide whether to include the boundary points. The inequality is strict ($>$, not $\\ge$), so the boundary points $x=0$ and $x=1$ are excluded — at those values the expression equals zero, which does not satisfy $>0$. We use round brackets (open intervals) at $0$ and $1$. If the inequality had been $\\ge 0$, we would have used square brackets and included both points.",
      "Step 7 — Write the answer as a union of intervals. Combine the kept intervals with the union symbol: $(-\\infty,0)\\cup(1,\\infty)$. Read this aloud as \"$x$ is less than zero, or $x$ is greater than one\".",
      "Step 8 — Sanity-check. Pick one value from inside the solution and one from outside, and verify by substitution. $x=3$ is inside: $(3)(2)=6>0$ ✓. $x=\\tfrac12$ is outside: $(\\tfrac12)(-\\tfrac12)=-\\tfrac14<0$ ✓. The answer behaves as the inequality demands."
    ],
    conclusionMarkdown: "The solution is $x\\in(-\\infty,0)\\cup(1,\\infty)$, equivalently $x<0$ or $x>1$."
  }),

  "R2-Q#338": overlay({
    lessonTitle: "R2 Trigonometry Revision",
    lessonBodyLatex:
      "\\cos\\frac{\\pi}{12}=\\frac{\\sqrt6+\\sqrt2}{4},\\qquad a\\sin x+b\\cos x=R\\sin(x+\\alpha)",
    priorKnowledgeMarkdown:
      "Before tackling identities, these basics need to be in place. None of them are new content — this page is just the checklist.\n\n" +
      "Right-triangle ratios (SOH-CAH-TOA). In a right triangle with angle $\\theta$, the side opposite $\\theta$ is called the *opposite*, the side beside $\\theta$ (touching it, not the hypotenuse) is the *adjacent*, and the longest side is the *hypotenuse*. The three primary ratios are $\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}$, $\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}$, and $\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}$. Whenever a question gives you a trig ratio (e.g. $\\sin A=\\tfrac35$), you can draw the corresponding right triangle and recover the other two ratios with Pythagoras.\n\n" +
      "Radians and degrees. Angles in calculus are measured in radians, defined so that $\\pi$ radians equals $180^\\circ$. Convert by multiplying: $\\theta_{\\text{rad}} = \\theta_{\\text{deg}}\\cdot\\dfrac{\\pi}{180}$, and $\\theta_{\\text{deg}} = \\theta_{\\text{rad}}\\cdot\\dfrac{180}{\\pi}$. Memorise the common conversions: $30^\\circ = \\pi/6$, $45^\\circ = \\pi/4$, $60^\\circ = \\pi/3$, $90^\\circ = \\pi/2$, $180^\\circ = \\pi$, $360^\\circ = 2\\pi$. A full revolution is $2\\pi$ radians, which is why periodic functions have period $2\\pi/|B|$ when the angle inside is $Bx$.\n\n" +
      "The unit circle. The clean definition of sine and cosine that extends past acute angles is geometric: place a point on the unit circle (radius $1$, centred at the origin) starting at $(1,0)$ and rotate it counter-clockwise by angle $\\theta$. The point lands at $(\\cos\\theta,\\sin\\theta)$ — cosine is the $x$-coordinate, sine is the $y$-coordinate. This definition works for any real $\\theta$ (negative, large, irrational), and it agrees with the SOH-CAH-TOA ratios when $\\theta$ is acute.\n\n" +
      "Pythagorean identity. Because $(\\cos\\theta,\\sin\\theta)$ lies on the unit circle, its coordinates satisfy $x^2+y^2=1$. Therefore $\\sin^2\\theta+\\cos^2\\theta=1$ for every $\\theta$. This single identity is the source of the two alternate forms of the double-angle cosine and every \"simplify using $1-\\sin^2$\" step you will see.\n\n" +
      "Quadrants and signs. The plane is split into four quadrants by the axes. In quadrant I (top-right, $0<\\theta<\\pi/2$) both $\\sin\\theta$ and $\\cos\\theta$ are positive. In quadrant II (top-left), $\\sin>0$ but $\\cos<0$. In quadrant III (bottom-left), both are negative. In quadrant IV (bottom-right), $\\sin<0$ but $\\cos>0$. The mnemonic *All-Sin-Tan-Cos* (ASTC) tracks which ratio is positive in each quadrant. Whenever a question says \"$A$ acute\", that means quadrant I and all ratios are positive — no sign worries."
    ,
    lessonBodyMarkdown:
      "Trigonometry is the language of circular motion and waves. Its two main characters, sine and cosine, are defined as coordinates on the unit circle — a circle of radius $1$ centred at the origin. Starting from the point $(1,0)$, if you travel an angle $\\theta$ counter-clockwise around the circle you land at the point $(\\cos\\theta,\\sin\\theta)$. Cosine is the $x$-coordinate and sine is the $y$-coordinate. Every identity in this section is just a relationship between those coordinates.\n\n" +
      "Exact values from reference triangles. You will never memorise sine and cosine of every angle — and you do not need to. Three triangles cover everything. The $45$-$45$-$90$ triangle (legs $1,1$, hypotenuse $\\sqrt2$) gives $\\sin(45^\\circ)=\\cos(45^\\circ)=\\tfrac{\\sqrt2}{2}$. The $30$-$60$-$90$ triangle (sides $1,\\sqrt3,2$) gives $\\sin(30^\\circ)=\\tfrac12$, $\\cos(30^\\circ)=\\tfrac{\\sqrt3}{2}$, $\\sin(60^\\circ)=\\tfrac{\\sqrt3}{2}$, $\\cos(60^\\circ)=\\tfrac12$. When a problem gives you a ratio like $\\sin A=\\tfrac35$ with $A$ acute, draw the $3$-$4$-$5$ right triangle (opposite $3$, adjacent $4$, hypotenuse $5$) and every ratio for $A$ falls out: $\\cos A=\\tfrac45$, $\\tan A=\\tfrac34$. The triangle resolves all unknowns at once.\n\n" +
      "Compound-angle formulas. When you need the sine or cosine of a sum or difference of two angles, do not split it into individual sines or cosines — there is no such rule. Use the compound-angle identities:\n\n" +
      "$$\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B,\\qquad \\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B.$$\n\n" +
      "Notice the sign flip on the cosine identity — when the angles are added, the formula subtracts. This lets you compute exact values for angles built out of the reference angles: for instance $\\cos(\\pi/12) = \\cos(45^\\circ-30^\\circ) = \\cos45^\\circ\\cos30^\\circ+\\sin45^\\circ\\sin30^\\circ = \\tfrac{\\sqrt6+\\sqrt2}{4}$. No decimal approximation; the answer is exact.\n\n" +
      "Double-angle formulas are the same identities with $B=A$:\n\n" +
      "$$\\sin(2A)=2\\sin A\\cos A,\\qquad \\cos(2A)=\\cos^2A-\\sin^2A=1-2\\sin^2A=2\\cos^2A-1.$$\n\n" +
      "The three equivalent forms of $\\cos(2A)$ all come from the Pythagorean identity $\\sin^2A+\\cos^2A=1$. The form to pick depends on the question: if you only know $\\sin A$, use $1-2\\sin^2A$; if you only know $\\cos A$, use $2\\cos^2A-1$.\n\n" +
      "Amplitude and period. A wave of the form $y=A\\sin(B(x-C))+D$ is a sine wave stretched vertically by $|A|$, horizontally compressed by $1/|B|$, shifted right by $C$ and up by $D$. The **amplitude** is $|A|$ — the vertical reach above and below the centre line $y=D$. The **period** is $2\\pi/|B|$ — the horizontal distance the wave takes to complete one full cycle. Note that the period depends only on the coefficient of $x$ inside the function, *not* on the amplitude or vertical shift. For $y=3\\sin(2x-\\pi/4)$, the amplitude is $3$ and the period is $2\\pi/2=\\pi$.\n\n" +
      "Single-sine form. Any sum of a sine and cosine of the same angle, $a\\sin x+b\\cos x$, is itself a single sine wave with a phase shift:\n\n" +
      "$$a\\sin x+b\\cos x=R\\sin(x+\\alpha),\\qquad R=\\sqrt{a^2+b^2},\\qquad \\tan\\alpha=\\tfrac{b}{a}.$$\n\n" +
      "$R$ is the combined amplitude (Pythagoras on the right triangle with legs $a$ and $b$) and $\\alpha$ is the phase shift. This is the workhorse identity behind signal processing — every audio waveform and AC voltage is built by adding sine and cosine components, then collapsed back to a single $R\\sin(x+\\alpha)$ phasor.",
    visualDirective:
      "The simulator below has four modes that cover the four pillars of R1.2. **Unit Circle** lets you drag an angle around the circle and watch sine and cosine read off as the $y$- and $x$-coordinates of the moving point; at the special angles ($30^\\circ$, $45^\\circ$, $60^\\circ$, ...) the exact-value labels appear so you can lock the reference triangles into memory.\n\n" +
      "**Compound Angles** lets you choose two angles $A$ and $B$ and watch the formula $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$ assemble term by term. You can see the four ingredients computed from the unit circle, multiplied, and added — and compare the result against the direct unit-circle reading of $\\sin(A+B)$.\n\n" +
      "**Amplitude & Period** plots $y=A\\sin(B(x-C))+D$ and lets you change each of the four parameters one at a time. The amplitude shows up as the vertical reach of the wave; the period appears as the horizontal cycle length, measured as $2\\pi/|B|$ regardless of what the other parameters do.\n\n" +
      "**Single-Sine Form** overlays three waves: $a\\sin x$, $b\\cos x$, and their sum $a\\sin x+b\\cos x$. On top of the sum, a dashed curve traces $R\\sin(x+\\alpha)$ with $R=\\sqrt{a^2+b^2}$ and $\\tan\\alpha=b/a$ — the two curves coincide exactly, confirming that the sum really is a single sine wave.",
    workedExampleTitle: "Compute sin(A+B) from given trig ratios",
    promptMarkdown:
      "If $\\sin A=\\tfrac35$ and $\\tan B=\\tfrac{12}{5}$ with $A$ and $B$ both acute, find $\\sin(A+B)$ exactly.",
    stepsMarkdown: [
      "Step 1 — Decide which formula you need and what pieces it requires. The target is $\\sin(A+B)$, so the right identity is the compound-angle sine sum: $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$. To use it you need four exact values: $\\sin A$, $\\cos A$, $\\sin B$, and $\\cos B$. You are given $\\sin A$ and $\\tan B$, so you must recover $\\cos A$ from triangle $A$ and recover both $\\sin B$ and $\\cos B$ from triangle $B$.",
      "Step 2 — Build the reference triangle for $A$. The ratio $\\sin A=\\tfrac35$ means opposite-over-hypotenuse $=\\tfrac35$, so draw a right triangle with opposite side $3$ and hypotenuse $5$. By Pythagoras the adjacent side is $\\sqrt{5^2-3^2}=\\sqrt{16}=4$. This is the classic $3$-$4$-$5$ triangle. So $\\cos A=\\tfrac{\\text{adjacent}}{\\text{hypotenuse}}=\\tfrac45$. Because $A$ is acute, every ratio is positive — no quadrant sign work needed.",
      "Step 3 — Build the reference triangle for $B$. The ratio $\\tan B=\\tfrac{12}{5}$ means opposite-over-adjacent $=\\tfrac{12}{5}$, so draw the right triangle with opposite $12$ and adjacent $5$. By Pythagoras the hypotenuse is $\\sqrt{12^2+5^2}=\\sqrt{169}=13$. This is the $5$-$12$-$13$ triangle. So $\\sin B=\\tfrac{12}{13}$ and $\\cos B=\\tfrac{5}{13}$, again all positive because $B$ is acute.",
      "Step 4 — Write the compound-angle formula explicitly before substituting. $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$. Writing the rule out *before* plugging numbers in is a small habit that prevents the most common slip: confusing the $\\sin$ sum with the $\\cos$ sum, or accidentally writing $-$ instead of $+$.",
      "Step 5 — Substitute the four exact values. $\\sin(A+B)=\\tfrac35\\cdot\\tfrac{5}{13}+\\tfrac45\\cdot\\tfrac{12}{13}$.",
      "Step 6 — Multiply each pair. $\\tfrac35\\cdot\\tfrac{5}{13}=\\tfrac{15}{65}$ and $\\tfrac45\\cdot\\tfrac{12}{13}=\\tfrac{48}{65}$. The common denominator $65$ falls out automatically because the two original hypotenuses were $5$ and $13$.",
      "Step 7 — Add the fractions. $\\tfrac{15}{65}+\\tfrac{48}{65}=\\tfrac{63}{65}$. This is the exact answer; no decimal approximation is needed because the question asked for an exact value.",
      "Step 8 — Sanity check. Both $A$ and $B$ are acute, so $A+B$ lies somewhere between $0$ and $\\pi$, which means $\\sin(A+B)$ should be positive and at most $1$. Here $\\tfrac{63}{65}\\approx 0.969$, positive and just under $1$ ✓. A quick numeric check: $A\\approx\\arcsin(0.6)\\approx 36.87^\\circ$, $B\\approx\\arctan(2.4)\\approx 67.38^\\circ$, $A+B\\approx 104.25^\\circ$, and $\\sin(104.25^\\circ)\\approx 0.969$ ✓ — the exact value matches the numeric estimate."
    ],
    conclusionMarkdown: "$\\sin(A+B)=\\dfrac{63}{65}$."
  }),

  "R3-Q#339": overlay({
    lessonTitle: "R3 Functions Revision",
    lessonBodyLatex: "(g\\circ f)(x)=g(f(x))=(x+5)^2-3=x^2+10x+22",
    priorKnowledgeMarkdown:
      "These four ideas need to be solid before composition and domain work make sense. None is new — this page is the checklist.\n\n" +
      "What a function is. A function $f$ is a rule that takes each input from a starting set (the **domain**) and produces exactly one output. We write $f:A\\to B$, meaning $f$ maps inputs from $A$ to outputs in $B$. The **range** of $f$ is the subset of $B$ that $f$ actually hits — not every element of $B$ has to be an output. \"Function\" is a strict word: one input must give exactly one output (no \"or\" allowed), which is why $y=\\pm\\sqrt{x}$ is not a function but $y=\\sqrt{x}$ is.\n\n" +
      "Intervals (review from R1.1). The domain of a function is almost always written as an interval or a union of intervals on the real line. Reminder: $(a,b)$ excludes the endpoints, $[a,b]$ includes them, $(-\\infty,c]$ has a closed right endpoint at $c$, the union symbol $\\cup$ glues intervals together (e.g. $(-\\infty,-2]\\cup[2,\\infty)$). Infinity is always paired with a round bracket because it is a direction, not a number.\n\n" +
      "The three common domain gates. Three expressions impose restrictions that almost every domain question in R1.3 hinges on. (i) A square root $\\sqrt{u}$ requires $u\\ge 0$ — the principal square root is only defined for non-negative inputs. (ii) A fraction $1/u$ requires $u\\ne 0$ — division by zero is undefined. (iii) A logarithm $\\ln u$ requires $u>0$ — log is only defined for strictly positive inputs. Each restriction is an *inequality* in $x$, so solving for a domain is exactly the procedure you learned in R1.1: sign chart of the gating expression. When a function has several gates at once (e.g. $\\sqrt{u}/v$), the domain is the *intersection* of the individual conditions.\n\n" +
      "Composition order. The notation $g\\circ f$ means \"apply $f$ first, then apply $g$ to the result\": $(g\\circ f)(x)=g(f(x))$. The outer function operates on whatever the inner function produced — *not* on $x$ directly. Common slip: confusing $g(f(x))$ with $f(g(x))$. They are different functions in general — composition is not commutative. To find the *domain* of $g\\circ f$, you need every $x$ that survives both gates: $x$ must be in the domain of $f$, and $f(x)$ must be in the domain of $g$."
    ,
    lessonBodyMarkdown:
      "A function is a deterministic rule: feed it one input from its domain, and it returns one output. The domain is the set of inputs the rule will accept; the range is the set of outputs it actually produces as the input varies over the domain. \"Domain\" answers the question *what can I feed in*, \"range\" answers *what comes out*.\n\n" +
      "Domain comes first. Almost every R1.3 question begins with a domain decision because the same algebraic formula can describe different functions on different domains. Three restrictions cover the overwhelming majority of cases: a square root $\\sqrt{u}$ demands $u\\ge 0$, a fraction $1/u$ demands $u\\ne 0$, a logarithm $\\ln u$ demands $u>0$. When the function combines several of these (a square root *over* a denominator, say), the domain is the *intersection* of the individual conditions: every restriction has to be satisfied at once. Translating each restriction into an inequality and solving the inequality (using the R1.1 sign-chart procedure) is the entire domain-finding workflow.\n\n" +
      "Range is read off the graph or, when no graph is handy, from the structure of the formula. The principal square root $\\sqrt{u}$ is always non-negative, so any $\\sqrt{\\text{stuff}}$ has range contained in $[0,\\infty)$. A polynomial of even degree with a positive leading coefficient has a global minimum, so its range is $[\\min, \\infty)$. Range work in R1.3 is mostly recognising these structural facts — full \"find every $y$-value attained\" questions show up later in the course (see R1.7 on stationary points).\n\n" +
      "Composition feeds one function into another. The expression $g(f(x))$ — also written $(g\\circ f)(x)$ — means *apply $f$ first*, then apply $g$ to the result. Concretely, for $f(x)=x+5$ and $g(x)=x^2-3$:\n\n" +
      "$$g(f(x)) = g(x+5) = (x+5)^2 - 3 = x^2+10x+25-3 = x^2+10x+22.$$\n\n" +
      "Two warnings. First, *substitute the whole output of $f$* into the input slot of $g$ — common mistake is to substitute only part of it (writing $x^2+5-3$ instead of $(x+5)^2-3$). Second, composition is *not* commutative: $f(g(x))$ is a different function from $g(f(x))$. Here $f(g(x))=g(x)+5=x^2+2$, which is not the same as $x^2+10x+22$.\n\n" +
      "The domain of $g\\circ f$ is every $x$ that survives both gates. The input $x$ must be in the domain of $f$ (otherwise $f(x)$ is not defined and the chain breaks), and the output $f(x)$ must be in the domain of $g$ (otherwise $g$ refuses it). In the example above both $f$ and $g$ are polynomials with domain $\\mathbb{R}$, so the composition is also defined for every real $x$. But for $f(x)=x-1$ and $g(x)=\\sqrt{x}$, the composition $g(f(x))=\\sqrt{x-1}$ requires $x-1\\ge 0$, i.e. $x\\ge 1$ — the inner function happily produces negative values, but the outer function rejects them.\n\n" +
      "Piecewise (split) functions define different formulas on different pieces of the domain. A standard example is $|x|$, which equals $-x$ on $(-\\infty,0)$ and $x$ on $[0,\\infty)$. To evaluate a piecewise function at a point, first decide *which branch* applies (which interval the input falls into), then plug into that branch's formula. To check continuity at a join, evaluate the formulas on both sides at the boundary and see whether they agree."
    ,
    visualDirective:
      "The simulator below has three modes covering the three R1.3 concepts. **Domain & Range** lets you pick a preset function and read its domain off the green-shaded portion of the $x$-axis; the blue-shaded portion of the $y$-axis shows the range numerically sampled from the graph. Try $\\sqrt{25-x^2}$ to see a closed-interval domain $[-5,5]$ with a half-disk range $[0,5]$.\n\n" +
      "**Composition** lets you pick $f$ and $g$ from a list of presets and drag an input $x$ along the number line. Three boxes update live: the input $x$, the intermediate value $f(x)$, and the final value $g(f(x))$. The symbolic expansion of $(g\\circ f)(x)$ is shown below the pipeline so you can compare the live numeric trace against the algebra.\n\n" +
      "**Piecewise function** plots a split function with each branch drawn in a different colour; an input slider highlights which branch is active at the current $x$ and reports the value. Watch the closed/open circles at the branch boundaries — they tell you which branch owns each boundary point."
    ,
    workedExampleTitle: "Compose two polynomial functions and find the result",
    promptMarkdown:
      "Given $f(x)=x+5$ and $g(x)=x^2-3$, find $g(f(x))$ as a fully expanded polynomial in $x$.",
    stepsMarkdown: [
      "Step 1 — Identify the inner and outer functions. The notation $g(f(x))$ reads \"apply $f$ first, then apply $g$ to the result\". So $f$ is the **inner** function ($f(x)=x+5$) and $g$ is the **outer** function ($g(x)=x^2-3$, or written with a placeholder $g(u)=u^2-3$).",
      "Step 2 — Substitute the *entire* output of $f$ into the input slot of $g$. Treat $g(u)=u^2-3$ as a template: wherever you see $u$, write what $f(x)$ produced — which is $x+5$. Use brackets around the whole expression to keep it intact: $g(f(x)) = (x+5)^2 - 3$. The brackets matter because the *whole thing* will be squared in the next step.",
      "Step 3 — Do not simplify before the substitution is structurally correct. The most common slip here is writing $x^2 + 5 - 3$ instead of $(x+5)^2 - 3$ — only the variable $x$ would have been squared, not the full output $x+5$. Keep the brackets visible until the substitution is done.",
      "Step 4 — Expand the binomial square. Using $(a+b)^2 = a^2 + 2ab + b^2$ with $a=x$ and $b=5$: $(x+5)^2 = x^2 + 2(x)(5) + 5^2 = x^2 + 10x + 25$. Be deliberate with the middle term $2\\cdot x\\cdot 5 = 10x$; missing the factor of $2$ is the other classic mistake.",
      "Step 5 — Combine with the outer function's constant. The full composition now reads $g(f(x)) = (x^2 + 10x + 25) - 3$. The $-3$ comes from the $-3$ in the outer function $g(u)=u^2-3$; nothing more clever happens at this step.",
      "Step 6 — Collect the constants. $25 - 3 = 22$, so $g(f(x)) = x^2 + 10x + 22$. This is the final expanded form.",
      "Step 7 — Sanity check with a single value. Pick an easy input, say $x=0$. Direct: $f(0) = 0+5 = 5$, then $g(5) = 5^2 - 3 = 22$. Expanded form: $g(f(0)) = 0^2 + 10(0) + 22 = 22$ ✓. Both forms agree, so the composition is correct.",
      "Step 8 — Confirm the domain. Both $f$ and $g$ are polynomials with domain $\\mathbb{R}$, so the composition is also defined for every real $x$ — no extra restrictions. If $g$ had been $\\sqrt{x}$ instead, the domain of $g\\circ f$ would have required $f(x) \\ge 0$, i.e. $x \\ge -5$. Always check the gates at the end."
    ],
    conclusionMarkdown:
      "$(g\\circ f)(x) = g(f(x)) = x^2 + 10x + 22$, defined for every real $x$."
  }),

  "R4-Q#340": overlay({
    lessonTitle: "R4 Rational Function Limits",
    lessonBodyLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}=\\lim_{x\\to2}\\frac{1}{x-3}=-1",
    priorKnowledgeMarkdown:
      "These four ideas need to be solid before rational-function limits make sense.\n\n" +
      "What \"$x\\to a$\" means. The expression $\\lim_{x\\to a} f(x) = L$ says that as $x$ gets arbitrarily close to $a$ from either side (but $x\\ne a$), $f(x)$ gets arbitrarily close to the single number $L$. The limit does *not* require $f(a)$ to be defined — and even when it is defined, the limit can disagree with $f(a)$. The limit cares about the trend near $a$, not the value at $a$.\n\n" +
      "Direct substitution for nice functions. For polynomials, exponentials, logarithms on their domain, sines, and cosines — and any rational function $p(x)/q(x)$ with $q(a)\\ne 0$ — the limit at $a$ is simply $f(a)$. These are continuous functions, and continuity is exactly the property \"limit equals value\". So *always try direct substitution first*. It only fails when you hit a denominator of zero.\n\n" +
      "Indeterminate forms. When direct substitution gives $0/0$, that result is *not* an answer. It is a flag that more work is needed — the actual limit could be any real number, $\\pm\\infty$, or nonexistent. $0/0$ is called an *indeterminate* form because zero divided by zero doesn't determine a value on its own. Contrast this with $k/0$ for a nonzero constant $k$: that is determinate, and tells you the function blows up (limit is $\\pm\\infty$, or the two-sided limit doesn't exist).\n\n" +
      "Factoring quadratics. Most of the cancellation work in R1.4 is finding common factors $(x-a)$. To factor $x^2 + bx + c$ you need two numbers that *multiply* to $c$ and *add* to $b$. For example, $x^2-5x+6$: two numbers multiplying to $6$ and adding to $-5$ — those are $-2$ and $-3$, so $x^2-5x+6=(x-2)(x-3)$. For $2x^2-3x-2$, multiply the leading coefficient and the constant: $2\\cdot(-2)=-4$. Two numbers multiplying to $-4$ and adding to $-3$: $-4$ and $1$. Split the middle term: $2x^2-4x+x-2 = 2x(x-2)+1(x-2)=(2x+1)(x-2)$."
    ,
    lessonBodyMarkdown:
      "A limit $\\lim_{x\\to a} f(x)$ asks where the function is *heading* as $x$ approaches $a$ — not where the function actually is at $x=a$. The two can disagree, or the function might not even be defined at $a$, and the limit still exists. The limit cares only about behaviour on both sides of $a$, not at $a$ itself.\n\n" +
      "For a rational function $f(x) = p(x)/q(x)$ where $p$ and $q$ are polynomials, the strategy depends on what direct substitution gives. There are three cases.\n\n" +
      "Case 1 — Direct substitution works. If $q(a)\\ne 0$, then $f$ is continuous at $a$ and $\\lim_{x\\to a} f(x) = f(a) = p(a)/q(a)$. Plug in and you are done. Always try this first — most rational-function limits at a finite point will not even need any algebra.\n\n" +
      "Case 2 — Removable hole ($0/0$). If direct substitution gives $0/0$, both $p(a)=0$ and $q(a)=0$. By the factor theorem, $(x-a)$ divides both $p(x)$ and $q(x)$, so we can write $p(x)=(x-a)P(x)$ and $q(x)=(x-a)Q(x)$. For $x\\ne a$ the common $(x-a)$ factor cancels:\n\n" +
      "$$\\frac{p(x)}{q(x)} = \\frac{(x-a)P(x)}{(x-a)Q(x)} = \\frac{P(x)}{Q(x)},\\qquad x\\ne a.$$\n\n" +
      "The cancellation is valid for the limit because the limit only inspects $x\\ne a$. Now compute $\\lim_{x\\to a} P(x)/Q(x)$ — if that limit is just direct substitution again, you are done. (If you still get $0/0$, repeat: there is a higher-multiplicity factor $(x-a)^2$, and you cancel again.) Concretely, $\\lim_{x\\to 2} \\dfrac{x-2}{x^2-5x+6}$: substituting gives $0/0$, so factor the denominator as $(x-2)(x-3)$, cancel the shared $(x-2)$ to get $\\dfrac{1}{x-3}$, then substitute $x=2$: $\\dfrac{1}{2-3}=-1$.\n\n" +
      "Case 3 — Vertical asymptote ($k/0$ with $k\\ne 0$). If $p(a)\\ne 0$ but $q(a)=0$, the function blows up near $a$. The two-sided limit does not exist as a finite number; depending on signs the function may approach $+\\infty$, $-\\infty$, or have different one-sided behaviours. This is a *determinate* divergent case, not an indeterminate one — no cancellation is possible.\n\n" +
      "Limits at infinity work differently — degree comparison instead of factoring. For $\\lim_{x\\to\\infty} p(x)/q(x)$, only the highest-power term in $p$ and the highest-power term in $q$ matter when $x$ is huge; the lower-order terms become relatively negligible. Three sub-cases:\n\n" +
      "$$\\text{If } \\deg p < \\deg q : \\quad \\lim_{x\\to\\infty} \\frac{p(x)}{q(x)} = 0.$$\n\n" +
      "$$\\text{If } \\deg p = \\deg q : \\quad \\lim_{x\\to\\infty} \\frac{p(x)}{q(x)} = \\frac{\\text{leading coefficient of } p}{\\text{leading coefficient of } q}.$$\n\n" +
      "$$\\text{If } \\deg p > \\deg q : \\quad \\lim_{x\\to\\infty} \\frac{p(x)}{q(x)} = \\pm\\infty \\;(\\text{no finite limit}).$$\n\n" +
      "Concretely, $\\lim_{x\\to\\infty}\\dfrac{2x^2-3x+7}{3x^2+x-1}$ has equal degrees, so the limit is the ratio of leading coefficients $2/3$. The $-3x+7$ in the numerator and the $+x-1$ in the denominator vanish in importance as $x$ grows because the squared terms dominate."
    ,
    visualDirective:
      "The simulator below has three modes that match the three rational-limit cases. **Removable hole** plots a rational expression with a single missing point at the target $x=a$; the simplified-after-cancellation form is overlaid as a dashed curve, and you can slide $x$ toward $a$ from both sides and watch the function values converge on the same height.\n\n" +
      "**Vertical asymptote** plots a function with $k/0$ at the target. The vertical asymptote line is drawn, and one-sided readouts show how the function blows up to $+\\infty$ on one side and possibly $-\\infty$ on the other — making explicit that the two-sided limit does not exist.\n\n" +
      "**Limit at infinity** plots a rational function on a wide $x$-range with the horizontal asymptote (if any) drawn as a dashed line. The simulator also displays the degree comparison and the rule that applies — leading-coefficient ratio for equal degrees, zero for top-lighter, divergence for top-heavier."
    ,
    workedExampleTitle: "Compute a removable-hole rational limit",
    promptMarkdown:
      "Evaluate $\\displaystyle\\lim_{x\\to 2}\\frac{x-2}{x^2-5x+6}$.",
    stepsMarkdown: [
      "Step 1 — Try direct substitution first. Substitute $x=2$ into the original expression: numerator is $2-2=0$, denominator is $4-10+6=0$. The result $0/0$ is an *indeterminate form* — it does not mean the limit is zero or that the limit fails to exist; it just means more work is needed.",
      "Step 2 — Recognise $0/0$ as a removable-hole signal. Both numerator and denominator vanish at $x=2$, so by the factor theorem $(x-2)$ divides both. The plan is to find that shared factor explicitly and cancel it for the limit calculation.",
      "Step 3 — Factor the numerator. The numerator $x-2$ is already in factored form — no work needed there.",
      "Step 4 — Factor the denominator. To factor $x^2-5x+6$, find two numbers that multiply to $6$ and add to $-5$. Those are $-2$ and $-3$, so $x^2-5x+6=(x-2)(x-3)$. The factor $(x-2)$ is the shared piece we expected.",
      "Step 5 — Cancel the shared factor for the limit calculation. The cancellation is valid for the *limit* because the limit only considers $x\\ne 2$, and for any such $x$ the factor $(x-2)$ in numerator and denominator divides cleanly: $\\dfrac{x-2}{(x-2)(x-3)} = \\dfrac{1}{x-3}$ for $x\\ne 2$.",
      "Step 6 — Recompute the limit on the simplified expression. The limit problem is now $\\lim_{x\\to 2}\\dfrac{1}{x-3}$. The simplified expression $\\dfrac{1}{x-3}$ is continuous at $x=2$ (denominator $2-3=-1\\ne 0$), so direct substitution finishes the job.",
      "Step 7 — Substitute $x=2$ into the simplified form: $\\dfrac{1}{2-3}=\\dfrac{1}{-1}=-1$. That is the limit value.",
      "Step 8 — Note the distinction between limit and value. At $x=2$, the *original* function $\\dfrac{x-2}{x^2-5x+6}$ is *undefined* — substituting gives $0/0$, an undefined expression. But the *limit* as $x\\to 2$ is $-1$. The graph has a single missing pixel at the height $-1$, with the curve approaching that pixel from both sides. This is the meaning of \"removable hole\": you could *redefine* $f(2)=-1$ and the function would become continuous there."
    ],
    conclusionMarkdown: "$\\displaystyle\\lim_{x\\to 2}\\frac{x-2}{x^2-5x+6} = -1$, even though the function itself is undefined at $x=2$."
  }),

  "R5-Q#341": overlay({
    lessonTitle: "R5 Simple Differentiation Revision",
    lessonBodyLatex: "\\frac{d}{dx}(x\\ln x)=\\ln x + 1",
    priorKnowledgeMarkdown:
      "Differentiation rests on a handful of facts that must be at your fingertips.\n\n" +
      "Function notation. The expression $f(x)$ names the *rule* and $f(2)$ names the *value* of the rule at $x=2$. The derivative is written $f'(x)$ or $\\dfrac{df}{dx}$, and it is itself a function — $f'(2)$ is the *instantaneous rate of change* of $f$ at the point $x=2$. Confusing $f(2)$ with $f'(2)$ is the most common first-time mistake.\n\n" +
      "Limits (review from R1.4). The derivative is defined as a limit: $f'(x)=\\lim_{h\\to 0}\\dfrac{f(x+h)-f(x)}{h}$. The numerator is the change in $f$ across a small step $h$, the denominator is the step length, and the limit shrinks $h$ to zero. Direct substitution gives $0/0$ — the indeterminate form is exactly why differentiation rules exist: they evaluate that limit symbolically without your having to do it from scratch.\n\n" +
      "Common derivatives (memorise these). Power rule: $\\dfrac{d}{dx}(x^n) = n\\,x^{n-1}$ for any real $n$. Trig: $\\dfrac{d}{dx}(\\sin x)=\\cos x$, $\\dfrac{d}{dx}(\\cos x)=-\\sin x$. Exponential and log: $\\dfrac{d}{dx}(e^x)=e^x$, $\\dfrac{d}{dx}(\\ln x)=\\dfrac{1}{x}$ (for $x>0$). Constant: $\\dfrac{d}{dx}(c)=0$ for any constant $c$. Two operators that commute with differentiation: a constant multiple $\\dfrac{d}{dx}(cf(x))=c f'(x)$, and a sum $\\dfrac{d}{dx}(f+g)=f'+g'$.\n\n" +
      "Algebraic rewriting before differentiation. Sometimes the cleanest derivative comes after a rewrite. $\\dfrac{1}{x^3}=x^{-3}$ so the power rule applies. $\\sqrt{x}=x^{1/2}$, ditto. $\\dfrac{x^2+3}{x}=x+3/x = x+3x^{-1}$ becomes a simple sum. Rewriting first lets you avoid the quotient rule when a fraction is really a sum in disguise."
    ,
    lessonBodyMarkdown:
      "The derivative $f'(x)$ measures the *instantaneous rate of change* of $f$ at the point $x$. Geometrically it is the slope of the tangent line to the graph of $f$ at $(x, f(x))$. Defined as a limit of average slopes — average change in $f$ across a small interval, taken in the limit as the interval shrinks to zero:\n\n" +
      "$$f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}.$$\n\n" +
      "Computing every derivative from this limit would be punishing, so the course gives you a handful of rules that let you evaluate the limit symbolically. The skill is rule *selection*: recognise the structure of the expression before you reach for any rule. Five structures cover almost every R1.5 problem.\n\n" +
      "1. Basic / power-rule case. An expression like $x^n$, $\\sqrt{x}$, $e^x$, $\\ln x$, $\\sin x$, $\\cos x$ has a memorised derivative. Combine with a constant multiple ($\\tfrac{d}{dx}(cf(x))=cf'(x)$) and a sum ($\\tfrac{d}{dx}(f+g)=f'+g'$): both rules let you differentiate term by term.\n\n" +
      "2. Product rule. When the expression is two things *multiplied*: $\\dfrac{d}{dx}(uv) = u'v + uv'$. Each factor takes a turn being differentiated while the other is held fixed, then the two contributions are added. For example, $\\dfrac{d}{dx}(x\\ln x)$: let $u=x$, $v=\\ln x$, so $u'=1$, $v'=1/x$, giving $1\\cdot \\ln x + x\\cdot \\tfrac1x = \\ln x + 1$.\n\n" +
      "3. Quotient rule. When the expression is one thing *divided* by another and neither side simplifies: $\\dfrac{d}{dx}\\!\\left(\\dfrac{u}{v}\\right) = \\dfrac{u'v - uv'}{v^2}$. Sign of the middle matters — $u'v$ minus $uv'$, not the other way around. Many quotients can be rewritten as a product or a sum to avoid this rule entirely (e.g. $\\dfrac{1}{x^3}=x^{-3}$, $\\dfrac{x^2+3}{x}=x+3x^{-1}$).\n\n" +
      "4. Chain rule. When the expression is one function *inside* another — a *composite* $f(g(x))$ — the rates multiply like meshing gears: $\\dfrac{d}{dx} f(g(x)) = f'(g(x))\\cdot g'(x)$. The classic example is $\\dfrac{d}{dx}\\!\\big(e^{-x^2/2}\\big)$: the outer function is $e^u$ with $u=-x^2/2$, so the outer derivative at $u$ is $e^u = e^{-x^2/2}$, and the inner derivative is $-x$. Product: $-xe^{-x^2/2}$. The dropped factor of $g'(x)$ is the most common chain-rule error.\n\n" +
      "5. Mixed. When the structure has more than one of the above — e.g. $x\\cos(2x)$ is a *product* whose second factor $\\cos(2x)$ is itself a *composite* — you stack the rules. Treat the outer structure first (product), then drill into each factor with whatever rule its structure needs (chain for $\\cos(2x)$). For $\\dfrac{d}{dx}\\!\\big(x\\cos 2x\\big)$: product rule gives $1\\cdot \\cos 2x + x\\cdot (-2\\sin 2x) = \\cos 2x - 2x\\sin 2x$, where the factor $-2$ in the second term came from the chain rule applied to $\\cos 2x$.\n\n" +
      "Before differentiating, write the rule name beside the expression. \"$x\\cos 2x$ — product + chain.\" \"$(2x+5)^3$ — chain on a power.\" \"$\\dfrac{1}{x^3}$ — rewrite as $x^{-3}$, power rule.\" This classification habit prevents the two errors that wreck R1.5 quick checks: using the wrong rule, and forgetting the inner derivative on a composite."
    ,
    visualDirective:
      "The simulator below has three modes. **Secant → tangent** plots a function with a secant line through two nearby points and a tangent line at one of them; as you shrink the step $h$ toward zero, the secant slope visibly converges on the derivative, showing the limit-definition idea live.\n\n" +
      "**Rule selector** lets you pick an expression from a preset list and see how the simulator decomposes it (product? composite? quotient?). The matching derivative rule is shown with the inputs $u$, $v$, $u'$, $v'$ already filled in, and the final derivative is displayed in factored form so you can see the chain-rule factor that gets dropped.\n\n" +
      "**Tangent explorer** lets you drag a point along a chosen curve. The tangent line at that point is drawn, the slope is displayed live, and the value is compared against the analytic derivative — confirming that the derivative *is* the tangent slope at every point."
    ,
    workedExampleTitle: "Differentiate x ln x using the product rule",
    promptMarkdown:
      "Differentiate $h(x) = x\\ln x$. Use the product rule and simplify your answer.",
    stepsMarkdown: [
      "Step 1 — Classify the expression. The expression $x\\ln x$ is two things *multiplied*: the simple function $x$ and the function $\\ln x$. Neither factor simplifies into the other, so the right rule is the **product rule**: $\\dfrac{d}{dx}(uv) = u'v + uv'$.",
      "Step 2 — Label the two factors. Let $u = x$ and $v = \\ln x$. (Either labelling order works; pick the order that makes the derivatives easiest to remember.)",
      "Step 3 — Differentiate each factor separately. $u = x$ has derivative $u' = 1$ (power rule, $n=1$). $v = \\ln x$ has derivative $v' = \\dfrac{1}{x}$ (memorised derivative of the natural log). Note both derivatives are valid on the domain $x>0$ — the domain of $\\ln x$.",
      "Step 4 — Write the product-rule formula explicitly before substituting. $h'(x) = u'v + uv'$. Writing the rule before plugging anything in is what prevents the most common product-rule slip: writing $u'v'$ instead of $u'v + uv'$ (the product of derivatives is *not* the derivative of the product).",
      "Step 5 — Substitute the four pieces. $h'(x) = (1)(\\ln x) + (x)\\!\\left(\\dfrac{1}{x}\\right)$.",
      "Step 6 — Simplify each term. The first term is $\\ln x$ (no work to do). The second term is $x \\cdot \\dfrac{1}{x} = 1$ for any $x\\ne 0$, and since $x>0$ on the domain that simplification is safe.",
      "Step 7 — Add the simplified terms. $h'(x) = \\ln x + 1$, defined for $x>0$ (the domain inherited from $\\ln x$).",
      "Step 8 — Sanity check at a specific point. At $x=1$, the derivative is $\\ln 1 + 1 = 0 + 1 = 1$. Geometrically, the graph of $x\\ln x$ has slope $1$ at $x=1$. As $x\\to 0^+$, $\\ln x \\to -\\infty$, so the slope is very negative there — consistent with the function diving steeply downward. As $x$ grows, $\\ln x$ grows slowly, so the slope grows slowly too. The formula passes both checks."
    ],
    conclusionMarkdown:
      "$\\dfrac{d}{dx}(x\\ln x) = \\ln x + 1$, valid for $x>0$."
  }),

  "R6-Q#342": overlay({
    lessonTitle: "R6 Tangents And Normals",
    lessonBodyLatex: "m_T = f'(a),\\qquad m_N = -\\dfrac{1}{m_T}",
    priorKnowledgeMarkdown:
      "Three ideas from earlier sections need to be solid before tangent/normal questions go smoothly.\n\n" +
      "Equations of lines. A line is determined by a *point* and a *slope*. Three equivalent forms appear in this section. **Point-slope form**: $y - y_0 = m(x - x_0)$ — uses the slope $m$ and a known point $(x_0, y_0)$. This is the most natural form when the derivative gives you the slope at a specific point. **Slope-intercept form**: $y = mx + c$ — expands the point-slope by solving for $y$; the $c$ is the $y$-intercept. **Standard form**: $Ax + By = C$ — useful when you want integer coefficients, as in $x + 3y = 16$. All three forms describe the same line; converting between them is just algebra.\n\n" +
      "Perpendicular slopes. Two nonzero slopes $m_1$ and $m_2$ are perpendicular *if and only if* $m_1 \\cdot m_2 = -1$. Equivalently, $m_2 = -\\dfrac{1}{m_1}$ — the **negative reciprocal** of $m_1$. The minus sign matters: $\\dfrac{1}{m_1}$ alone (the reciprocal) is not perpendicular. Two special cases: a horizontal line ($m=0$) is perpendicular to a vertical line (slope undefined), and vice versa.\n\n" +
      "Derivative as slope (review from R1.5). For a curve $y = f(x)$, the derivative $f'(a)$ is exactly the slope of the tangent line at the point $(a, f(a))$. So the tangent's slope $m_T$ is simply $f'(a)$ — no separate computation. Once you have $m_T$ you also have $m_N$ by the negative-reciprocal rule. The whole tangent/normal procedure is therefore: differentiate, evaluate at the contact $x$-value, take negative reciprocal for the normal, and substitute into point-slope form."
    ,
    lessonBodyMarkdown:
      "A *tangent* line at a point on a curve has the same slope as the curve at that point — it is the straight line that best matches the curve right there. A *normal* line at the same point is perpendicular to the tangent. Together, the tangent and the normal frame the point of contact, and both are determined as soon as the derivative at that point is known.\n\n" +
      "The procedure is short. Given a curve $y = f(x)$ and a contact point at $x = a$:\n\n" +
      "**Step 1 — Find the contact point's $y$-value.** Compute $f(a)$. The point of contact is $(a, f(a))$.\n\n" +
      "**Step 2 — Compute the tangent slope.** Differentiate to get $f'(x)$, then evaluate at $x=a$. The tangent slope is $m_T = f'(a)$.\n\n" +
      "**Step 3 — Compute the normal slope.** The normal is perpendicular to the tangent, so $m_N = -\\dfrac{1}{m_T}$ (whenever $m_T \\ne 0$). If $m_T = 0$ the tangent is horizontal and the normal is vertical — a vertical line $x = a$, not in slope form.\n\n" +
      "**Step 4 — Write both lines in point-slope form** through the contact point $(a, f(a))$: tangent is $y - f(a) = m_T(x - a)$, normal is $y - f(a) = m_N(x - a)$. Rearrange to slope-intercept or standard form if the question asks for one.\n\n" +
      "Concretely, take $y = 4x + \\dfrac{1}{x}$ at the point $(1, 5)$. The derivative is $y' = 4 - \\dfrac{1}{x^2}$, so at $x = 1$ the tangent slope is $m_T = 4 - 1 = 3$. The normal slope is $m_N = -\\dfrac{1}{3}$. Point-slope: tangent $y - 5 = 3(x - 1)$, which simplifies to $y = 3x + 2$. Normal $y - 5 = -\\dfrac{1}{3}(x - 1)$, which rearranges (multiply by $3$) to $3y - 15 = -(x - 1)$, then $x + 3y = 16$.\n\n" +
      "The most common mistake is using the curve's $y$-value as the slope, or differentiating once and reusing the slope at every point instead of evaluating $f'$ at the specific contact $x$. The derivative is the slope *function*; you need to plug in $a$ to get the specific tangent slope at $(a, f(a))$. A second classic slip is forgetting the minus sign on the normal's negative reciprocal, ending up with a slope that is parallel to the tangent rather than perpendicular.\n\n" +
      "Tangent/normal lines are the geometric language behind a lot of later topics — Newton's method approximates roots by following tangent lines, optimisation finds turning points where the tangent is horizontal, and curve sketching uses tangent slopes to decide concavity. They also show up in physics: a particle moving along a curved path would, if released, fly off along the tangent direction, while the normal direction stores the centripetal force."
    ,
    visualDirective:
      "The simulator below has two modes. **Tangent + normal** lets you pick a curve from a list of presets and drag the contact point along it. The tangent line is drawn in green, the normal line in red, and both equations are displayed live in point-slope form. The two lines meet exactly at the contact point and stay perpendicular as you slide.\n\n" +
      "**Perpendicularity** focuses on the slope relationship $m_T \\cdot m_N = -1$. A slider sets the tangent slope and the simulator draws both lines through the origin, with the right-angle marker between them. Sweeping the slider from horizontal to vertical shows the normal slope flipping in sign and going through infinity at the moment the tangent passes through zero."
    ,
    workedExampleTitle: "Find the tangent and normal to a curve",
    promptMarkdown:
      "Find the tangent and normal lines to $y = 4x + \\dfrac{1}{x}$ at the point $(1, 5)$. Give both in standard form.",
    stepsMarkdown: [
      "Step 1 — Confirm that the point lies on the curve. Substitute $x = 1$ into $y = 4x + 1/x$: $4(1) + 1/1 = 5$. So $(1, 5)$ is indeed on the curve, and we will use it as the point of contact.",
      "Step 2 — Differentiate $y = 4x + \\dfrac{1}{x}$. Rewrite the second term as $x^{-1}$ to apply the power rule: $\\dfrac{d}{dx}(x^{-1}) = -x^{-2} = -\\dfrac{1}{x^2}$. The derivative of $4x$ is $4$. So $y' = 4 - \\dfrac{1}{x^2}$.",
      "Step 3 — Evaluate the derivative at the contact point. At $x = 1$: $y'(1) = 4 - \\dfrac{1}{1^2} = 4 - 1 = 3$. The tangent slope is $m_T = 3$.",
      "Step 4 — Compute the normal slope. The normal is perpendicular to the tangent, so $m_N = -\\dfrac{1}{m_T} = -\\dfrac{1}{3}$. The minus sign matters — without it the \"normal\" would be parallel to the tangent, not perpendicular.",
      "Step 5 — Write the tangent in point-slope form through $(1, 5)$ with slope $3$: $y - 5 = 3(x - 1)$. Expand: $y - 5 = 3x - 3$, so $y = 3x + 2$ in slope-intercept form. Rearranging to standard form: $3x - y = -2$, or equivalently $3x - y + 2 = 0$.",
      "Step 6 — Write the normal in point-slope form through $(1, 5)$ with slope $-\\dfrac{1}{3}$: $y - 5 = -\\dfrac{1}{3}(x - 1)$.",
      "Step 7 — Clear the fraction in the normal equation. Multiply both sides by $3$: $3(y - 5) = -(x - 1)$, so $3y - 15 = -x + 1$. Move everything to one side: $x + 3y = 16$. This is the standard form of the normal line.",
      "Step 8 — Sanity check. The tangent's slope is $3$; the normal's slope is $-1/3$. Their product is $3 \\cdot (-1/3) = -1$ ✓ — confirming perpendicularity. Both lines should pass through $(1, 5)$: tangent $y = 3(1) + 2 = 5$ ✓, normal $1 + 3(5) = 16$ ✓. Both checks pass."
    ],
    conclusionMarkdown:
      "Tangent line: $y = 3x + 2$ (or $3x - y + 2 = 0$). Normal line: $x + 3y = 16$."
  }),

  "R7-Q#343": overlay({
    lessonTitle: "R7 Stationary Points",
    lessonBodyLatex: "f'(x)=0,\\quad \\text{then sign chart of } f' \\text{ classifies each root}",
    priorKnowledgeMarkdown:
      "Three ideas from earlier sections power the whole procedure.\n\n" +
      "Derivative as slope (review from R1.5). The derivative $f'(x)$ is the slope of the tangent line to $y=f(x)$ at the point $x$. A point on the curve where the tangent is *horizontal* is called a **stationary point** — it is exactly a solution of the equation $f'(x)=0$. So stationary points are roots of the derivative.\n\n" +
      "Sign chart of a factored expression (review from R1.1). Once $f'(x)$ is factored, the roots split the number line into intervals, and inside each interval the sign of $f'$ is constant. You only need one test value per interval to learn the sign there. The signs of factors at a test value multiply together, just like in R1.1's inequality sign chart.\n\n" +
      "Multiplicity of a root and sign changes. A factor like $(x-a)$ changes sign as $x$ crosses $a$ (negative just below, positive just above). A factor like $(x-a)^2$ does *not* change sign — it stays $\\ge 0$ on both sides because squaring kills the sign. In general, an *odd-multiplicity* factor $(x-a)^{2k+1}$ flips sign at $a$, while an *even-multiplicity* factor $(x-a)^{2k}$ leaves the sign alone. This is the single fact that decides whether each stationary point is a turning point or a stationary inflection."
    ,
    lessonBodyMarkdown:
      "A **stationary point** of $f$ is a point where the tangent line is horizontal — equivalently, where $f'(x)=0$. Three kinds exist:\n\n" +
      "- **Local maximum**: the graph turns around from increasing to decreasing. $f'$ goes from $+$ to $-$ at that $x$.\n" +
      "- **Local minimum**: the graph turns around from decreasing to increasing. $f'$ goes from $-$ to $+$.\n" +
      "- **Stationary inflection**: the graph levels off momentarily but does not turn — both sides of the point continue in the same direction. $f'$ does not change sign.\n\n" +
      "The classification is decided entirely by the sign of $f'$ on either side of the stationary point. The standard procedure has four steps.\n\n" +
      "**Step 1 — Differentiate $f$ and *factor* the derivative.** Factoring is the most important step: a factored $f'(x)$ exposes its roots and lets you read off signs at a glance. For $y = 2x^3 - 9x^2 + 12x - 3$, the derivative is $y' = 6x^2 - 18x + 12 = 6(x^2-3x+2) = 6(x-1)(x-2)$.\n\n" +
      "**Step 2 — Solve $f'(x)=0$.** The stationary points' $x$-coordinates are the roots of the factored derivative. For the cubic above, $6(x-1)(x-2)=0$ gives $x=1$ and $x=2$.\n\n" +
      "**Step 3 — Build a sign chart for $f'$.** Place the roots on a number line, pick a test value in each interval, and multiply the factor signs. For $6(x-1)(x-2)$: at $x=0$, $(0-1)(0-2)=(-)(-) = +$; at $x=1.5$, $(0.5)(-0.5)=-$; at $x=3$, $(2)(1)=+$. So $f'$ goes $+,-,+$ across the roots $1,2$.\n\n" +
      "**Step 4 — Classify each root from the sign change.** At $x=1$: $f'$ changes $+\\to -$, so this is a **local maximum**. The $y$-coordinate is $f(1) = 2-9+12-3 = 2$, so the local max is at $(1,2)$. At $x=2$: $f'$ changes $-\\to +$, so this is a **local minimum**, at $f(2) = 16-36+24-3 = 1$, i.e. $(2,1)$.\n\n" +
      "Repeated factors and stationary inflections. When $f'(x)$ has an even-multiplicity factor like $x^2$ or $(x-a)^4$, that factor does *not* flip sign as $x$ crosses the root, so the sign of $f'$ is unchanged. That root is a **stationary inflection** — the curve flattens momentarily and continues in the same direction. For example, $f'(x) = x^2(2x-1)(x-1)$ has roots $0$ (double, even), $1/2$, $1$. The $x^2$ factor stays $\\ge 0$ on both sides of $0$, so the sign of $f'$ does not flip — $x=0$ is a stationary inflection. The other two roots $1/2$ and $1$ come from odd-multiplicity factors, so $f'$ does flip; sign-chart analysis classifies them as a maximum and a minimum.\n\n" +
      "The classification is what makes stationary-point work *optimisation*. To find the global maximum of $f$ on a closed interval, list every stationary point in the interval, evaluate $f$ at each one and at the two endpoints, and pick the largest value. Without the sign-chart classification you cannot tell which stationary point is actually the maximum — but the procedure above handles every case, including the cubic-like \"two turning points\" pattern and the more exotic stationary-inflection case."
    ,
    visualDirective:
      "The simulator below has two modes. **Curve & classification** lets you pick a preset function and see its graph with every stationary point highlighted. The tangent line at the moving point flattens whenever you cross a stationary point, and the classification (max / min / inflection) appears live in the readout. Try the cubic to see two turning points; try $y=x^3$ to see a stationary inflection where the curve flattens but does not turn.\n\n" +
      "**Sign-chart trainer** focuses on the algorithmic side. Pick a factored derivative from the preset list and the simulator lays out the number line with the stationary points marked, the factor signs computed at one test value per interval, and the resulting classification of each root. The trainer makes visible *why* a double factor like $x^2$ produces a stationary inflection rather than a turning point."
    ,
    workedExampleTitle: "Find and classify the stationary points of a cubic",
    promptMarkdown:
      "Find and classify all stationary points of $y = 2x^3 - 9x^2 + 12x - 3$.",
    stepsMarkdown: [
      "Step 1 — Differentiate. Term by term: $\\dfrac{d}{dx}(2x^3) = 6x^2$, $\\dfrac{d}{dx}(-9x^2) = -18x$, $\\dfrac{d}{dx}(12x) = 12$, and the constant $-3$ vanishes. So $y' = 6x^2 - 18x + 12$.",
      "Step 2 — Factor the derivative. Pull out the common factor $6$: $y' = 6(x^2 - 3x + 2)$. Inside the bracket, two numbers multiplying to $2$ and adding to $-3$ are $-1$ and $-2$, so $x^2 - 3x + 2 = (x-1)(x-2)$. The fully factored form is $y' = 6(x-1)(x-2)$.",
      "Step 3 — Solve $y' = 0$. A product is zero exactly when one of its factors is zero, so the stationary points are at $x = 1$ and $x = 2$.",
      "Step 4 — Compute the corresponding $y$-coordinates. $y(1) = 2(1) - 9(1) + 12(1) - 3 = 2 - 9 + 12 - 3 = 2$. $y(2) = 2(8) - 9(4) + 12(2) - 3 = 16 - 36 + 24 - 3 = 1$. The two stationary points are $(1, 2)$ and $(2, 1)$.",
      "Step 5 — Build a sign chart for $y'$. The two roots split the number line into three intervals: $(-\\infty, 1)$, $(1, 2)$, $(2, \\infty)$. Test one value per interval. At $x = 0$: $6(0-1)(0-2) = 6(-1)(-2) = +12$, positive. At $x = 1.5$: $6(0.5)(-0.5) = -1.5$, negative. At $x = 3$: $6(2)(1) = +12$, positive. So $y'$ has signs $+, -, +$ across the intervals.",
      "Step 6 — Classify $x = 1$. At $x = 1$, the sign of $y'$ changes from $+$ (just below) to $-$ (just above). The function is increasing just left of $1$ and decreasing just right of it — a peak. So $(1, 2)$ is a **local maximum**.",
      "Step 7 — Classify $x = 2$. At $x = 2$, the sign of $y'$ changes from $-$ to $+$. The function is decreasing just left of $2$ and increasing just right — a trough. So $(2, 1)$ is a **local minimum**.",
      "Step 8 — Sanity check the values. The local max at $y = 2$ should sit *higher* on the curve than the local min at $y = 1$. Visually that confirms the classification: between two turning points on a continuous curve, the max-then-min pattern is the only one consistent with the sign chart $+, -, +$."
    ],
    conclusionMarkdown:
      "Local maximum at $(1, 2)$; local minimum at $(2, 1)$. (No stationary inflections — both factors were odd-multiplicity.)"
  }),

  "R8-Q#344": overlay({
    lessonTitle: "R8 Integration Revision",
    lessonBodyLatex: "\\int f'(x)\\,dx = f(x) + C",
    priorKnowledgeMarkdown:
      "Three ideas from earlier sections make integration much more navigable.\n\n" +
      "Differentiation rules (review from R1.5). Integration is *reverse differentiation* — every integration formula is a derivative formula read right-to-left. The power rule $\\dfrac{d}{dx}(x^n) = n x^{n-1}$ becomes $\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1}$ (for $n\\ne -1$); $\\dfrac{d}{dx}(\\sin x) = \\cos x$ becomes $\\int \\cos x\\,dx = \\sin x$; $\\dfrac{d}{dx}(e^x) = e^x$ becomes $\\int e^x\\,dx = e^x$; $\\dfrac{d}{dx}(\\ln|x|) = \\dfrac{1}{x}$ becomes $\\int \\dfrac{1}{x}\\,dx = \\ln|x|$. Memorise these in *both* directions.\n\n" +
      "Indefinite vs. definite integral. The **indefinite integral** $\\int f(x)\\,dx$ is a function — the *family* of all antiderivatives of $f$. It always carries a $+C$ at the end, because every constant disappears when differentiated. The **definite integral** $\\int_a^b f(x)\\,dx$ is a number — the difference $F(b)-F(a)$ where $F$ is any antiderivative of $f$. No $+C$ on a definite integral (the constant cancels in the subtraction).\n\n" +
      "Substitution and a starting condition. Integration alone gives a whole family of antiderivatives; one additional piece of information — usually a known value $f(x_0) = y_0$ — pins down the specific member of the family. The procedure is mechanical: integrate to get $f(x) = F(x) + C$, substitute $x=x_0$ and $f(x_0)=y_0$, solve for $C$. This is exactly how physics recovers position from velocity (you need the starting position) and velocity from acceleration (you need the starting velocity)."
    ,
    lessonBodyMarkdown:
      "Integration is the reverse operation of differentiation. Where the derivative asks \"what is the instantaneous rate?\", the integral asks \"given the rate, what function has it?\". A function $F$ is called an **antiderivative** (or **primitive**) of $f$ if $F'(x) = f(x)$. The indefinite integral $\\displaystyle\\int f(x)\\,dx$ is the *family* of all antiderivatives of $f$ — and because every constant differentiates to zero, every antiderivative differs from another by an additive constant. That is what $+C$ records.\n\n" +
      "$$\\int f'(x)\\,dx = f(x) + C.$$\n\n" +
      "The mechanical workhorse for polynomial integration is the **reverse power rule**: $\\displaystyle\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$ for any $n\\ne -1$. Add one to the exponent, divide by the new exponent. (The case $n=-1$ is special: $\\displaystyle\\int x^{-1}\\,dx = \\ln|x|+C$, not a power.) Integration is linear, so a sum integrates term by term and a constant multiplier comes out: $\\displaystyle\\int (3x^2-2x+1)\\,dx = x^3 - x^2 + x + C$. The fastest self-check is to differentiate your answer — it should give back the integrand.\n\n" +
      "A known value pins down $C$. Many problems give you $f'(x)$ and a single value $f(x_0) = y_0$ and ask you to recover $f(x)$ completely. The procedure is straightforward.\n\n" +
      "**Step 1 — Integrate $f'(x)$** term by term to get the general antiderivative $f(x) = F(x) + C$.\n\n" +
      "**Step 2 — Substitute the known point.** Plug in $x = x_0$: $f(x_0) = F(x_0) + C$. The left side is the given value $y_0$, so $C = y_0 - F(x_0)$.\n\n" +
      "**Step 3 — Write the final answer** with that specific $C$ substituted back.\n\n" +
      "For example, if $f'(x) = 3x^2 - 2x + 1$ and $f(2) = 3$: integrating gives $f(x) = x^3 - x^2 + x + C$. Substituting $x=2$: $8 - 4 + 2 + C = 6 + C = 3$, so $C = -3$. Therefore $f(x) = x^3 - x^2 + x - 3$.\n\n" +
      "A definite integral $\\displaystyle\\int_a^b f(x)\\,dx$ is a single number, not a function. The fundamental rule, often written as the **fundamental theorem of calculus**, is $\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$, where $F$ is *any* antiderivative of $f$. The constant of integration is irrelevant because it cancels in the subtraction. For example $\\displaystyle\\int_0^1 e^{3x}\\,dx = \\big[\\tfrac{e^{3x}}{3}\\big]_0^1 = \\tfrac{e^3-1}{3}$. Geometrically the value is the signed area between the curve and the $x$-axis on the interval $[a,b]$.\n\n" +
      "A few non-power integrands worth remembering: $\\displaystyle\\int \\dfrac{1}{ax+b}\\,dx = \\dfrac{1}{a}\\ln|ax+b| + C$, which follows from the chain rule in reverse; $\\displaystyle\\int e^{ax}\\,dx = \\dfrac{e^{ax}}{a} + C$; $\\displaystyle\\int \\sin(ax)\\,dx = -\\dfrac{\\cos(ax)}{a} + C$. The pattern in all three is the same: integrate as you would for $x$ alone, then divide by the constant that multiplies $x$ inside the function. Forgetting that division is the most common error."
    ,
    visualDirective:
      "The simulator below has three modes. **Antiderivative family** shows that $\\int f'(x)\\,dx$ is a whole family of vertical shifts of one base curve. Slide the constant $C$ to pick a member of the family; the slider's range covers every possible vertical placement.\n\n" +
      "**Anchor with a known value** lets you pick a target point $(x_0, y_0)$ and watch the family's *unique* member that passes through that point. Sliding $C$ until the curve hits the target is exactly the algebraic act of solving $F(x_0)+C = y_0$ for $C$.\n\n" +
      "**Definite integral as area** plots the curve $y=f(x)$ and a draggable interval $[a, b]$. The signed area between the curve and the $x$-axis on that interval is shaded; the readout shows both the geometric value and the analytic computation $F(b)-F(a)$."
    ,
    workedExampleTitle: "Recover a function from its derivative and an initial condition",
    promptMarkdown:
      "Given $f'(x) = 3x^2 - 2x + 1$ and $f(2) = 3$, find $f(x)$ explicitly.",
    stepsMarkdown: [
      "Step 1 — Integrate $f'$ term by term to get the general antiderivative. Apply the reverse power rule to each term: $\\int 3x^2\\,dx = x^3$, $\\int -2x\\,dx = -x^2$, $\\int 1\\,dx = x$. Each constant of integration would just collect into one $C$, so write only one at the end.",
      "Step 2 — Write the general antiderivative with $+C$: $f(x) = x^3 - x^2 + x + C$. This is the *family* of all functions whose derivative is $3x^2 - 2x + 1$.",
      "Step 3 — Verify by differentiating mentally. $\\dfrac{d}{dx}(x^3 - x^2 + x + C) = 3x^2 - 2x + 1 + 0 = 3x^2 - 2x + 1$ ✓. The general antiderivative checks out before we touch the initial condition.",
      "Step 4 — Use the initial condition to pin down $C$. We are told $f(2) = 3$. Substitute $x = 2$ into the general antiderivative: $f(2) = 2^3 - 2^2 + 2 + C = 8 - 4 + 2 + C = 6 + C$. This must equal $3$.",
      "Step 5 — Solve for $C$. From $6 + C = 3$ we get $C = 3 - 6 = -3$.",
      "Step 6 — Substitute the specific $C$ back into the general antiderivative: $f(x) = x^3 - x^2 + x - 3$. This is the unique member of the family that passes through $(2, 3)$.",
      "Step 7 — Sanity check the initial condition. $f(2) = 8 - 4 + 2 - 3 = 3$ ✓. The recovered function passes through the given point.",
      "Step 8 — Sanity check the derivative. $f'(x) = 3x^2 - 2x + 1 + 0 = 3x^2 - 2x + 1$ ✓. Both the derivative *and* the anchor point are satisfied, so the answer is correct."
    ],
    conclusionMarkdown: "$f(x) = x^3 - x^2 + x - 3$, the unique antiderivative of $3x^2-2x+1$ passing through $(2, 3)$."
  }),

  "R9-Q#345": overlay({
    lessonTitle: "R9 Integration By Substitution",
    lessonBodyLatex: "u=x^3+1\\Rightarrow du=3x^2\\,dx",
    lessonBodyMarkdown:
      "Substitution is changing into more comfortable clothes.\n\n" +
      "A tangled integral in $x$ is re-dressed in a new variable $u$.\n\n" +
      "You pick $u$ so the whole thing becomes a plain, standard form you already know.\n\n" +
      "It is the chain rule run in reverse.\n\n" +
      "$$du=g'(x)\\,dx.$$\n\n" +
      "That $du$ step is the bookkeeping that converts the measuring tape, not just the variable name.\n\n" +
      "Rewrite every $x$-piece in terms of $u$, integrate, and substitute back.\n\n" +
      "For a definite integral, convert the limits to $u$-values instead.\n\n" +
      "Substitution is the workhorse behind real engineering integrals — changing variables in probability, switching to polar coordinates, and separating differential equations.",
    visualDirective:
      "Watch the cluttered $x$-integral below collapse into a clean power of $u$ the moment the substitution and its differential are applied.",
    workedExampleTitle: "Use a suggested substitution",
    promptMarkdown: "Evaluate $\\int x^2(x^3+1)^5\\,dx$ using $u=x^3+1$.",
    stepsMarkdown: [
      "Compute $du=3x^2\\,dx$.",
      "Rewrite the integral as $\\frac13\\int u^5\\,du$.",
      "Integrate and substitute back."
    ],
    conclusionMarkdown: "$\\int x^2(x^3+1)^5\\,dx=\\frac1{18}(x^3+1)^6+C$."
  }),

  "R10-Q#346": overlay({
    lessonTitle: "R10 Area And Volume Revision",
    lessonBodyLatex: "A = \\int_a^b |f(x)|\\,dx, \\qquad V = \\pi\\int_a^b f(x)^2\\,dx",
    priorKnowledgeMarkdown:
      "Three ideas from R1.8 carry directly into area-and-volume work.\n\n" +
      "Definite integral as signed area (review from R1.8). The integral $\\int_a^b f(x)\\,dx$ equals $F(b) - F(a)$ where $F$ is any antiderivative of $f$ — and *geometrically* it is the **signed** area between the curve and the $x$-axis on $[a,b]$. \"Signed\" means parts of the region below the $x$-axis contribute *negatively*. So a signed integral can be smaller than the actual geometric area if the curve dips below the axis.\n\n" +
      "Computing definite integrals. The mechanical procedure is the same as R1.8: find an antiderivative $F(x)$, evaluate at the limits, subtract: $F(b) - F(a)$. The constant of integration cancels. Use the reverse power rule, the chain-rule corrections for $e^{ax}$ and $\\ln|ax+b|$, and standard trig antiderivatives.\n\n" +
      "Volume of a stack of thin discs. A solid of revolution is built by rotating a region around an axis. Slicing it perpendicular to the axis produces a stack of thin circular discs. Each disc at position $x$ has radius equal to the function value $|f(x)|$, so its area is $\\pi f(x)^2$ and its volume is $\\pi f(x)^2 \\cdot dx$ — a thin disc of thickness $dx$. Summing (integrating) over all discs from $x=a$ to $x=b$ gives the total volume."
    ,
    lessonBodyMarkdown:
      "Area-and-volume problems all reduce to *integrate the cross-section*. Decide what kind of cross-section the region or solid has, write its area as a function of position, then integrate that area along the relevant axis.\n\n" +
      "Area under a curve. For a region between a curve $y = f(x)$ and the $x$-axis on $[a, b]$, the *signed* area is $\\int_a^b f(x)\\,dx$. If you want the actual *geometric* area (always non-negative), and the curve dips below the $x$-axis somewhere on $[a,b]$, you have to split the interval at every zero of $f$ and integrate the absolute value on each piece:\n\n" +
      "$$A = \\int_a^b |f(x)|\\,dx.$$\n\n" +
      "Always check the sign of $f$ on the interval before reporting a signed integral as an area. If $f$ is positive throughout (the simplest and most common case), the signed integral equals the geometric area directly. For $f(x) = 2x^2 - 1$ on $[1, 2]$: at $x=1$ the value is $1$, at $x=2$ it is $7$, and $f$ is continuous and increasing on the interval, so $f > 0$ throughout. The area is $\\int_1^2 (2x^2-1)\\,dx = \\big[\\tfrac{2x^3}{3} - x\\big]_1^2 = (\\tfrac{16}{3} - 2) - (\\tfrac{2}{3} - 1) = \\tfrac{10}{3} + \\tfrac{1}{3} = \\tfrac{11}{3}$.\n\n" +
      "Area between two curves. For a region between two curves $y = f(x)$ (the upper) and $y = g(x)$ (the lower) on $[a, b]$, the cross-sectional height of a vertical strip at $x$ is $f(x) - g(x)$, so the area is $\\int_a^b [f(x) - g(x)]\\,dx$. Be careful: if the two curves cross within $[a, b]$, you must split the interval at the intersection points so that you always integrate (upper − lower), never (lower − upper).\n\n" +
      "Volume of revolution (disc method) about the $x$-axis. Rotate the region between $y = f(x)$ and the $x$-axis on $[a, b]$ around the $x$-axis. The resulting solid is a stack of circular discs. The disc at position $x$ has radius $|f(x)|$, so its area is $\\pi f(x)^2$. Integrating over the stack gives the total volume:\n\n" +
      "$$V = \\pi \\int_a^b f(x)^2\\,dx.$$\n\n" +
      "Note the *square*: even when $f(x)$ is negative, $f(x)^2$ is positive, so the volume formula doesn't need an absolute value the way the area formula does. The radius is always the geometric quantity $|f(x)|$, but squared it becomes $f(x)^2$ either way.\n\n" +
      "Concretely, $V = \\pi\\int_0^1 (x^2+1)^2\\,dx$ for the region under $y = x^2 + 1$ on $[0, 1]$ rotated about the $x$-axis. Expand the integrand: $(x^2+1)^2 = x^4 + 2x^2 + 1$. Integrate: $\\pi\\big[\\tfrac{x^5}{5} + \\tfrac{2x^3}{3} + x\\big]_0^1 = \\pi\\big(\\tfrac{1}{5} + \\tfrac{2}{3} + 1\\big)$. Combine over the common denominator $15$: $\\tfrac{3}{15} + \\tfrac{10}{15} + \\tfrac{15}{15} = \\tfrac{28}{15}$, so $V = \\tfrac{28\\pi}{15} \\approx 5.864$.\n\n" +
      "Whether the question asks for area or volume, the pattern is the same: identify the cross-section, write its area as a function of position, integrate. Real-world applications include the volume of machined parts, fuel-tank capacity, centroids of laminae, and work done by a variable force — every one of these is an integral of a cross-section."
    ,
    visualDirective:
      "The simulator below has three modes. **Riemann strips** approximates the area under a curve by stacked rectangles whose total height matches $f$. Increase the strip count and watch the staircase smooth into the exact integral value — that convergence is the limit definition of the definite integral.\n\n" +
      "**Area between curves** lets you pick an upper and lower function and see the region between them shaded; the readout shows the analytic value of $\\int_a^b [f(x)-g(x)]\\,dx$.\n\n" +
      "**Volume of revolution** shows the region rotated about the $x$-axis and the resulting solid's cross-sections rendered as a disc stack. The disc-method integral $\\pi\\int_a^b f(x)^2\\,dx$ is computed live."
    ,
    workedExampleTitle: "Find the area under a positive curve",
    promptMarkdown:
      "Find the area of the region between $y = 2x^2 - 1$ and the $x$-axis on the interval $[1, 2]$.",
    stepsMarkdown: [
      "Step 1 — Check the sign of $f$ on the interval. At $x = 1$, $f(1) = 2 - 1 = 1 > 0$. At $x = 2$, $f(2) = 8 - 1 = 7 > 0$. The function is continuous and increasing on $[1, 2]$, so $f(x) > 0$ throughout. The signed integral therefore equals the geometric area directly — no absolute value or interval splitting needed.",
      "Step 2 — Set up the area integral. Because $f > 0$ on $[1, 2]$, the area is $A = \\int_1^2 (2x^2 - 1)\\,dx$.",
      "Step 3 — Find an antiderivative term by term. $\\int 2x^2\\,dx = \\dfrac{2x^3}{3}$, $\\int -1\\,dx = -x$. Combined: $F(x) = \\dfrac{2x^3}{3} - x$. No $+C$ is needed for a definite integral — the constant cancels in the subtraction.",
      "Step 4 — Evaluate the antiderivative at the upper limit $x = 2$. $F(2) = \\dfrac{2(8)}{3} - 2 = \\dfrac{16}{3} - 2 = \\dfrac{16 - 6}{3} = \\dfrac{10}{3}$.",
      "Step 5 — Evaluate the antiderivative at the lower limit $x = 1$. $F(1) = \\dfrac{2(1)}{3} - 1 = \\dfrac{2}{3} - 1 = \\dfrac{2 - 3}{3} = -\\dfrac{1}{3}$.",
      "Step 6 — Subtract to get the definite integral. $A = F(2) - F(1) = \\dfrac{10}{3} - \\left(-\\dfrac{1}{3}\\right) = \\dfrac{10 + 1}{3} = \\dfrac{11}{3}$.",
      "Step 7 — Sanity check. The function value ranges from $1$ to $7$ on $[1, 2]$, so the average value is roughly $4$, and the area should be approximately (average) × (width) $\\approx 4 \\cdot 1 = 4$. Our exact answer $11/3 \\approx 3.67$ is in the right ballpark — slightly less than $4$ because the function grows from $1$ to $7$ (it's not flat at the average).",
      "Step 8 — Confirm the units and sign. Area is always positive; our answer $11/3 \\approx 3.67$ is positive ✓. Since we verified at Step 1 that the curve stays above the $x$-axis, the signed integral equals the geometric area with no sign correction needed."
    ],
    conclusionMarkdown:
      "The area is $A = \\dfrac{11}{3} \\approx 3.67$ square units."
  }),

  "R11-Q#347": overlay({
    lessonTitle: "R11 Logarithms Revision",
    lessonBodyLatex: "\\log_b N = p \\iff b^p = N",
    priorKnowledgeMarkdown:
      "These three ideas are the foundation of logarithm work.\n\n" +
      "Exponentials. $b^p$ means \"multiply $b$ by itself $p$ times\" when $p$ is a positive integer. The rules extend smoothly to all real exponents: $b^0 = 1$, $b^{-p} = 1/b^p$, $b^{1/n} = \\sqrt[n]{b}$. The exponent laws — $b^p \\cdot b^q = b^{p+q}$, $(b^p)^q = b^{pq}$, $b^p / b^q = b^{p-q}$ — are the source of every log law. The natural base $e \\approx 2.71828$ is special because $e^x$ is its own derivative; the natural logarithm $\\ln x$ is the inverse of $e^x$.\n\n" +
      "Inverse functions (review from R1.3). Two functions $f$ and $g$ are inverses if $f(g(x)) = x$ and $g(f(x)) = x$ wherever both compositions are defined. Their graphs are mirror images across the line $y = x$. The exponential $y = b^x$ and the logarithm $y = \\log_b x$ are inverses by definition: $b^{\\log_b x} = x$ for $x>0$, and $\\log_b(b^x) = x$ for any $x$.\n\n" +
      "Domain restrictions (review from R1.3). The logarithm $\\log_b x$ is only defined for $x > 0$ — a positive base $b > 0, b \\ne 1$ and a strictly positive argument. This is a hard domain gate, the same kind as the $\\sqrt{u}$ and $1/u$ gates from R1.3. When solving log equations, *every* candidate solution must be checked against the original equation's log domain before being accepted."
    ,
    lessonBodyMarkdown:
      "A logarithm answers a single question: *what exponent?* The expression $\\log_b N$ is defined as the unique number $p$ such that $b^p = N$. The base $b$ must be positive and not equal to $1$; the argument $N$ must be positive. So the two equations\n\n" +
      "$$\\log_b N = p \\quad \\Longleftrightarrow \\quad b^p = N$$\n\n" +
      "say *exactly the same thing*. The first puts $p$ as the unknown; the second puts $N$ as the unknown. Rewriting between log form and exponential form is the safest first move on any logarithm problem.\n\n" +
      "Three logarithm laws come from the three exponent laws, with all of them stated for the same base $b$ (and $M, N > 0$):\n\n" +
      "$$\\log_b(MN) = \\log_b M + \\log_b N, \\qquad \\log_b\\!\\left(\\dfrac{M}{N}\\right) = \\log_b M - \\log_b N, \\qquad \\log_b(M^p) = p \\log_b M.$$\n\n" +
      "The product law turns multiplication into addition, the quotient law turns division into subtraction, and the power law moves an exponent in front as a coefficient. Together they let you fold a complicated logarithmic expression into a single $\\log$, or expand a single $\\log$ into a sum and difference of simpler ones. The product law is the historical reason logarithms exist: before electronic calculators, multiplying huge numbers (like the orbital calculations in astronomy) was reduced to looking up two logs and adding them.\n\n" +
      "Solving a logarithmic equation usually goes: combine all logs on one side into a single logarithm using the laws, then peel off the logs using the **one-to-one property** $\\log_b M = \\log_b N \\Leftrightarrow M = N$ (valid because $\\log_b$ is a strictly increasing function on its domain).\n\n" +
      "Concrete example: $\\ln x = 3\\ln 2 + 2\\ln 3$. Use the power law in reverse on the right: $3\\ln 2 = \\ln(2^3) = \\ln 8$ and $2\\ln 3 = \\ln(3^2) = \\ln 9$. Now the right is $\\ln 8 + \\ln 9$, which by the product law equals $\\ln(8 \\cdot 9) = \\ln 72$. So $\\ln x = \\ln 72$, and the one-to-one property gives $x = 72$.\n\n" +
      "Solving an exponential equation typically goes the other way: take logs of both sides to bring the variable down from the exponent. For instance, $5^x = 17$ becomes $x\\ln 5 = \\ln 17$ (after taking $\\ln$ of both sides and applying the power law), so $x = \\ln 17 / \\ln 5$. The **change-of-base** formula $\\log_b N = \\dfrac{\\ln N}{\\ln b}$ is the same operation written compactly — it lets you compute any logarithm from natural logarithms (which are what your calculator gives).\n\n" +
      "When the exponent appears more than once, try a substitution. Take $2^{2x+1} - 17 \\cdot 2^x + 8 = 0$. The term $2^{2x+1}$ rewrites as $2 \\cdot (2^x)^2$, so letting $u = 2^x$ converts the equation to $2u^2 - 17u + 8 = 0$ — a familiar quadratic. Solve it the usual way to get $u = 8$ or $u = 1/2$, then go back: $2^x = 8 \\Rightarrow x = 3$, $2^x = 1/2 \\Rightarrow x = -1$. Both are valid because $2^x > 0$ for every $x$ — but always check that each candidate keeps every $\\log$ in the original equation positive.\n\n" +
      "Logarithmic scales appear wherever the quantity being measured spans many orders of magnitude. Decibels measure sound intensity, the Richter scale measures earthquake energy, pH measures hydrogen-ion concentration — all are logs. And in computer science, a binary search runs in $\\log n$ time because each comparison halves the search space, which is the same gearbox-ratio idea that makes the product law useful."
    ,
    visualDirective:
      "The simulator below has two modes. **Log laws explorer** lets you choose values of $M$, $N$, and $p$ from preset options and watch the three log laws applied — both sides of each identity are computed numerically so you can confirm they agree. Pay attention to how the product law turns a multiplication into an addition: $\\log(8\\cdot 9) = \\log 8 + \\log 9$, not $\\log 8 \\cdot \\log 9$.\n\n" +
      "**Inverse graphs** plots $y = b^x$ and $y = \\log_b x$ on the same axes, along with the line $y = x$. The two curves are mirror images across that line — that geometric reflection is exactly what \"inverse functions\" means. Slide the base $b$ to see how the steepness of $b^x$ changes the shape of the corresponding log."
    ,
    workedExampleTitle: "Solve a logarithmic equation using log laws",
    promptMarkdown:
      "Solve $\\ln x = 3\\ln 2 + 2\\ln 3$ for $x$.",
    stepsMarkdown: [
      "Step 1 — Recognise the structure. The right-hand side is a sum of *coefficient × log* terms. The standard approach is to (a) use the power law to absorb each coefficient back into the log, then (b) use the product law to combine all the logs into one, then (c) use the one-to-one property to drop the matching logs.",
      "Step 2 — Apply the power law in reverse on $3\\ln 2$. The power law says $p\\ln M = \\ln(M^p)$ — moving a coefficient *in* as an exponent. So $3\\ln 2 = \\ln(2^3) = \\ln 8$.",
      "Step 3 — Apply the power law on $2\\ln 3$. By the same rule, $2\\ln 3 = \\ln(3^2) = \\ln 9$. The equation now reads $\\ln x = \\ln 8 + \\ln 9$.",
      "Step 4 — Apply the product law to combine the two logs on the right. The product law: $\\ln M + \\ln N = \\ln(MN)$. So $\\ln 8 + \\ln 9 = \\ln(8 \\cdot 9) = \\ln 72$. The equation is now $\\ln x = \\ln 72$.",
      "Step 5 — Use the one-to-one property to drop the $\\ln$ on both sides. Because $\\ln$ is one-to-one on $(0, \\infty)$, $\\ln A = \\ln B$ forces $A = B$ (when both $A, B > 0$). So $x = 72$.",
      "Step 6 — Check the domain. The original equation contains $\\ln x$, which requires $x > 0$. Our candidate $x = 72$ is positive, so it's valid. (Always make this check — a candidate that satisfies the algebra but violates a $\\log$ domain must be rejected.)",
      "Step 7 — Sanity check numerically. $\\ln 72 \\approx 4.277$. And $3\\ln 2 + 2\\ln 3 \\approx 3(0.693) + 2(1.099) = 2.079 + 2.197 = 4.276$ ✓ (small rounding). The two sides agree, confirming the solution.",
      "Step 8 — Note the pattern. The whole procedure was: power law in reverse to absorb coefficients → product law to merge logs → one-to-one to drop the matching logs → domain check. This four-step pattern handles essentially every \"solve $\\ln$-equation\" problem on the revision sheet."
    ],
    conclusionMarkdown: "$x = 72$, valid because it's in the domain of $\\ln$."
  }),

  "R12-Q#348": overlay({
    lessonTitle: "R12 Remainder Theorem",
    lessonBodyLatex: "p(x) = (x - a)\\,q(x) + r \\;\\Longrightarrow\\; r = p(a)",
    priorKnowledgeMarkdown:
      "Three ideas underpin the remainder and factor theorems.\n\n" +
      "Polynomials. A *polynomial* in $x$ is a sum of terms of the form (constant) × $x^n$ where $n$ is a non-negative integer — e.g. $p(x) = x^3 - 5x^2 + 10x - 6$. The highest power of $x$ is the **degree**; the constant in front of the highest-power term is the **leading coefficient**. The constant term is the value at $x = 0$.\n\n" +
      "Integer division as analogue. For integers, the division algorithm says: for any pair $N$ and $d$ with $d > 0$, there exist unique $q$ and $r$ such that $N = d \\cdot q + r$ where $0 \\le r < d$. E.g. dividing $17$ by $5$ gives $17 = 5 \\cdot 3 + 2$ — quotient $3$, remainder $2$. The same picture applies to polynomials: dividing $p(x)$ by $d(x)$ produces a quotient $q(x)$ and a remainder $r(x)$ whose degree is *less than* the degree of the divisor.\n\n" +
      "Function evaluation. \"Evaluating\" $p$ at $x = a$ just means substituting the number $a$ everywhere $x$ appears and computing the result. $p(a)$ is a single number, not a function. For example, $p(x) = x^3 - 5x^2 + 10x - 6$ evaluated at $x = 2$ is $p(2) = 8 - 20 + 20 - 6 = 2$. The remainder theorem says this single number is *exactly* the remainder when $p(x)$ is divided by $x - 2$ — a clean shortcut that bypasses the long-division procedure entirely."
    ,
    lessonBodyMarkdown:
      "Polynomial long division is the same procedure you learned for integer long division, but with algebraic terms as the \"digits\". The procedure produces a quotient $q(x)$ and a remainder $r(x)$ satisfying the **division algorithm for polynomials**:\n\n" +
      "$$p(x) = d(x) \\cdot q(x) + r(x), \\qquad \\deg r < \\deg d.$$\n\n" +
      "When the divisor $d(x)$ is linear — that is, $d(x) = x - a$ for some constant $a$ — the remainder has degree less than $1$, so it must be a *constant*. Call it $r$. The identity becomes\n\n" +
      "$$p(x) = (x - a)\\,q(x) + r.$$\n\n" +
      "Now substitute $x = a$ into both sides. The factor $(x - a)$ becomes $(a - a) = 0$, so the entire $(x-a)\\,q(x)$ term collapses to zero. What remains is just $r$. So\n\n" +
      "$$p(a) = 0 \\cdot q(a) + r = r.$$\n\n" +
      "That is the **remainder theorem**: the remainder when $p(x)$ is divided by $x - a$ is simply $p(a)$. You do not need to run the long division at all — you just evaluate $p$ at $a$. For $p(x) = x^3 - 5x^2 + 10x - 6$ divided by $x - 2$: $p(2) = 8 - 20 + 20 - 6 = 2$. Remainder is $2$, full stop.\n\n" +
      "Special case: the **factor theorem**. When the remainder is zero — i.e. $p(a) = 0$ — the division algorithm gives $p(x) = (x - a)\\,q(x)$, meaning $(x - a)$ divides $p(x)$ evenly. So $(x - a)$ is a **factor** of $p(x)$ if and only if $p(a) = 0$. This is the standard way to find roots of polynomials of degree $\\ge 3$: try small integer values of $a$ until $p(a) = 0$ hits, then divide out the corresponding factor and solve the lower-degree quotient.\n\n" +
      "Polynomial long division is still the right tool when the divisor is not linear (e.g. dividing by $x^2 + 1$), when you need the quotient $q(x)$ explicitly (not just the remainder), or when an exam question asks you to perform the division step by step. The procedure: align powers of $x$ in descending order, divide the leading term of the current dividend by the leading term of the divisor, multiply the divisor by that result and subtract, then repeat with the new lower-degree dividend until the degree drops below the divisor's. The result you read off is the quotient (the running tally of leading-term divisions) and the final leftover is the remainder.\n\n" +
      "Polynomial remainders are not just an exam exercise: cyclic redundancy checks (CRCs) — the error-detection codes that protect every network packet, every disk write, and every storage block — are computed as exactly this remainder. The dividend is the data, the divisor is a fixed polynomial, and the remainder gets appended as a checksum. If a single bit flips in transit, the recomputed remainder no longer matches, and the receiver knows the packet is corrupt."
    ,
    visualDirective:
      "The simulator below has two modes. **Remainder theorem shortcut** lets you pick a polynomial $p(x)$ and a value $a$, computing $p(a)$ live; this is the remainder when $p(x)$ is divided by $x - a$. The simulator immediately reports whether $(x - a)$ is a factor (when $p(a) = 0$) or not. Try setting $a = 1, 2, 3, …$ to scan for integer roots of the polynomial.\n\n" +
      "**Polynomial long division** walks through the long-division tableau step by step for $p(x) \\div (x - a)$. Each row shows the current leading-term match, the subtraction, and the new lower-degree dividend. The final value at the bottom is the remainder — and (since the divisor is $x - a$) it matches $p(a)$, demonstrating the remainder theorem in action."
    ,
    workedExampleTitle: "Find a remainder using the remainder theorem",
    promptMarkdown:
      "For $p(x) = x^3 - 5x^2 + 10x - 6$, find the remainder when $p(x)$ is divided by $x - 2$. Use the remainder theorem (don't run long division).",
    stepsMarkdown: [
      "Step 1 — Identify the form of the divisor. The divisor is $x - 2$, which fits the pattern $x - a$ with $a = 2$. This is exactly the case where the remainder theorem applies: the remainder is just $p(a)$, no division required.",
      "Step 2 — State the remainder theorem to confirm the setup. The theorem says: if $p(x)$ is divided by $x - a$, the remainder $r$ equals $p(a)$. So our target is $p(2)$, which we compute by substitution.",
      "Step 3 — Substitute $x = 2$ into $p(x)$. Replace every $x$ in $p(x) = x^3 - 5x^2 + 10x - 6$ with $2$: $p(2) = 2^3 - 5(2)^2 + 10(2) - 6$.",
      "Step 4 — Evaluate each power. $2^3 = 8$ and $2^2 = 4$. Substituting: $p(2) = 8 - 5(4) + 10(2) - 6$.",
      "Step 5 — Multiply through the coefficients. $5 \\cdot 4 = 20$ and $10 \\cdot 2 = 20$. The expression becomes $p(2) = 8 - 20 + 20 - 6$.",
      "Step 6 — Add and subtract left to right. $8 - 20 = -12$; $-12 + 20 = 8$; $8 - 6 = 2$. So $p(2) = 2$.",
      "Step 7 — Read off the remainder. By the remainder theorem, the remainder when $p(x)$ is divided by $x - 2$ is $p(2) = 2$. Because the remainder is *not* zero, $(x - 2)$ is *not* a factor of $p(x)$.",
      "Step 8 — Sanity check by long division (optional). Running $p(x) \\div (x - 2)$ gives quotient $x^2 - 3x + 4$ and remainder $2$. Reassembling: $(x - 2)(x^2 - 3x + 4) + 2 = x^3 - 3x^2 + 4x - 2x^2 + 6x - 8 + 2 = x^3 - 5x^2 + 10x - 6$ ✓ — confirming both the quotient and the remainder."
    ],
    conclusionMarkdown:
      "The remainder is $r = p(2) = 2$. Since $p(2) \\ne 0$, $(x - 2)$ is not a factor of $p(x)$."
  }),

  "R13-Q#349": overlay({
    lessonTitle: "R13 Binomial Theorem",
    lessonBodyLatex: "(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k}",
    priorKnowledgeMarkdown:
      "Three ideas underpin the binomial theorem.\n\n" +
      "Exponent laws (review from R1.11). The expansion $(a+b)^n$ is just $n$ copies of $(a+b)$ multiplied together. When you redistribute the multiplication, every term ends up as a power of $a$ multiplied by a power of $b$. Reminder: $a^p \\cdot a^q = a^{p+q}$, $(a^p)^q = a^{pq}$.\n\n" +
      "Binomial coefficients (combinations). The symbol $\\binom{n}{k}$ — read \"$n$ choose $k$\" — counts the number of ways to pick $k$ items from $n$ when order doesn't matter. The closed-form is $\\binom{n}{k} = \\dfrac{n!}{k!(n-k)!}$, where $n!$ is the factorial $n \\cdot (n-1) \\cdots 1$. Useful values: $\\binom{n}{0} = \\binom{n}{n} = 1$, $\\binom{n}{1} = \\binom{n}{n-1} = n$. Symmetry: $\\binom{n}{k} = \\binom{n}{n-k}$.\n\n" +
      "Pascal's triangle. Each entry is the sum of the two directly above it. Row $n$ (starting at row $0$) contains $\\binom{n}{0}, \\binom{n}{1}, \\ldots, \\binom{n}{n}$ — exactly the binomial coefficients for $(a+b)^n$. The triangle grows: $1$; $1, 1$; $1, 2, 1$; $1, 3, 3, 1$; $1, 4, 6, 4, 1$; $1, 5, 10, 10, 5, 1$; … . For small $n$ this is the fastest way to read off the coefficients without computing factorials."
    ,
    lessonBodyMarkdown:
      "The binomial theorem expands any non-negative integer power of a two-term sum as a structured sum of $n+1$ terms:\n\n" +
      "$$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k} = a^n + \\binom{n}{1} a^{n-1} b + \\binom{n}{2} a^{n-2} b^{2} + \\cdots + \\binom{n}{n-1} a b^{n-1} + b^n.$$\n\n" +
      "Three patterns to internalise. (1) **Total terms**: a $(a+b)^n$ expansion has exactly $n+1$ terms. (2) **Power balance**: in every term, the exponents of $a$ and $b$ add up to $n$. (3) **The power of $a$ falls from $n$ to $0$ while the power of $b$ rises from $0$ to $n$** — they march in opposite directions through the row.\n\n" +
      "Why the coefficients are binomial. When you redistribute $(a+b)(a+b)\\cdots(a+b)$ ($n$ copies), each term is formed by choosing either $a$ or $b$ from each factor. The general term $a^{n-k}b^k$ corresponds to choosing $b$ from exactly $k$ of the $n$ factors (and $a$ from the rest). The number of ways to make that choice is $\\binom{n}{k}$, so that's its coefficient in the expansion. The binomial coefficient is a combinatorial count, not a coincidence.\n\n" +
      "Concrete example: $(x + y)^5$. The Pascal row at $n = 5$ is $1, 5, 10, 10, 5, 1$. Pair each coefficient with the matching power split $5\\to 0$ for $x$ and $0\\to 5$ for $y$:\n\n" +
      "$$(x + y)^5 = x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5.$$\n\n" +
      "When the binomial isn't just $(x + y)$ — say it's $(2x^3 - 3)^7$ — the same expansion works but with $a = 2x^3$ and $b = -3$. The general term is $\\binom{7}{k} (2x^3)^{7-k} (-3)^k = \\binom{7}{k} \\cdot 2^{7-k} \\cdot (-3)^k \\cdot x^{3(7-k)}$. To find the coefficient of a specific power of $x$, set the exponent of $x$ equal to the target and solve for $k$. For example, the coefficient of $x^{12}$ requires $3(7-k) = 12$, so $k = 3$: coefficient is $\\binom{7}{3} \\cdot 2^{4} \\cdot (-3)^{3} = 35 \\cdot 16 \\cdot (-27) = -15120$.\n\n" +
      "Two recurring exam patterns. First, *find the coefficient of $x^m$ in $(\\text{some binomial})^n$*: set up the general term, equate the exponent of $x$ to $m$, solve for $k$, plug back in. Second, *expand $(a+b)^n$ fully for small $n$*: just read Pascal's row off and pair with the descending/ascending powers.\n\n" +
      "Beyond pure expansion, the same coefficients appear all over the place. The binomial *probability distribution* — the probability of exactly $k$ successes in $n$ independent trials with success probability $p$ — is $\\binom{n}{k} p^k (1-p)^{n-k}$. The *small-$x$ approximation* $(1 + x)^n \\approx 1 + nx$ is the first two terms of the binomial expansion, used by engineers and physicists to linearise small effects (relativistic corrections, error propagation, perturbation theory). And in algorithms, $\\binom{n}{k}$ counts subsets, paths in grids, and matchings."
    ,
    visualDirective:
      "The simulator below has two modes. **Pascal's triangle** builds the triangle row by row up to your chosen $n$, with the selected row highlighted. The chosen row is then translated into the full expansion of $(a + b)^n$ with the alternating powers of $a$ and $b$ filled in.\n\n" +
      "**Specific term finder** lets you pick a non-trivial binomial like $(2x^3 - 3)^7$ and slide a $k$ index to inspect each term of the expansion individually. The simulator shows the general formula, plugs in the coefficient, the power of $a$, the power of $b$, and the resulting power of $x$ — making the *find the coefficient of $x^m$* exam pattern visible at a glance."
    ,
    workedExampleTitle: "Expand a binomial power using Pascal's triangle",
    promptMarkdown:
      "Expand $(x + y)^5$ as a polynomial in $x$ and $y$.",
    stepsMarkdown: [
      "Step 1 — Identify $n$ and the two terms. We have $(a + b)^n$ with $a = x$, $b = y$, $n = 5$. So we will use the binomial theorem $(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k}$.",
      "Step 2 — Look up Pascal's row at $n = 5$. Starting from row $0$ ($1$) and building each row as sums of adjacent pairs: row $1$ is $1, 1$; row $2$ is $1, 2, 1$; row $3$ is $1, 3, 3, 1$; row $4$ is $1, 4, 6, 4, 1$; row $5$ is $1, 5, 10, 10, 5, 1$. So the six coefficients we need are $1, 5, 10, 10, 5, 1$.",
      "Step 3 — Lay out the power split. Each term has the form $\\binom{5}{k} x^{5-k} y^{k}$ for $k = 0, 1, 2, 3, 4, 5$. So the powers of $x$ fall from $5$ to $0$ and the powers of $y$ rise from $0$ to $5$. The sum of the two exponents is always $5$ — a quick check that we haven't dropped a term.",
      "Step 4 — Write each term in order. Pairing each Pascal coefficient with the matching power split: term $k=0$ is $1 \\cdot x^5 \\cdot y^0 = x^5$; term $k=1$ is $5 \\cdot x^4 \\cdot y^1 = 5x^4 y$; term $k=2$ is $10 \\cdot x^3 \\cdot y^2 = 10 x^3 y^2$.",
      "Step 5 — Continue the second half. Term $k=3$ is $10 \\cdot x^2 \\cdot y^3 = 10 x^2 y^3$; term $k=4$ is $5 \\cdot x^1 \\cdot y^4 = 5 x y^4$; term $k=5$ is $1 \\cdot x^0 \\cdot y^5 = y^5$.",
      "Step 6 — Assemble the full expansion. Adding the six terms together: $(x + y)^5 = x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5$.",
      "Step 7 — Sanity check the structure. Count the terms: six (matches $n + 1 = 6$) ✓. Check the exponent sums: $5{+}0 = 4{+}1 = 3{+}2 = 2{+}3 = 1{+}4 = 0{+}5 = 5$ ✓. Coefficient symmetry: $1, 5, 10, 10, 5, 1$ — palindrome, as Pascal's triangle always is ✓.",
      "Step 8 — Sanity check numerically. Substitute $x = y = 1$: the expansion gives $1 + 5 + 10 + 10 + 5 + 1 = 32$, and $(1 + 1)^5 = 2^5 = 32$ ✓. Substitute $x = 1, y = -1$: $1 - 5 + 10 - 10 + 5 - 1 = 0$, and $(1 - 1)^5 = 0$ ✓. Both checks pass — the expansion is correct."
    ],
    conclusionMarkdown:
      "$(x + y)^5 = x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5$."
  }),

  "R14-C#350": overlay({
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
        promptMarkdown: "Solve $x(x-1)>0$ and write the answer in interval notation.",
        solutionLatex: "(-\\infty,0)\\cup(1,\\infty)",
        solutionMarkdown:
          "Boundary points are $x=0$ and $x=1$. Testing $-1$, $\\tfrac12$, $2$ gives signs $+,-,+$. Keep the positive intervals; exclude the boundaries because the inequality is strict.",
        hints: [
          "The boundary points are the $x$-values where $x(x-1)=0$. Find them first.",
          "Those boundary points split the number line into three intervals — test one value in each interval and record the sign of the product.",
          "Keep the intervals where the product is positive. Use round brackets at each boundary because the inequality is strict ($>$, not $\\ge$)."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 4,
        promptLatex: "0\\le y\\le2x,\\quad0\\le x\\le2",
        promptMarkdown:
          "Sketch the region in the $xy$-plane defined by $0\\le y\\le 2x$ and $0\\le x\\le 2$. The region is a triangle. Enter the area of that triangle as a single number.",
        solutionLatex: "4",
        solutionMarkdown:
          "The boundaries $y=0$, $y=2x$, and $x=2$ meet at the vertices $(0,0)$, $(2,0)$, and $(2,4)$. The triangle has base $2$ along the $x$-axis and height $4$, so its area is $\\tfrac12\\cdot2\\cdot4=4$.",
        hints: [
          "Find the three boundary lines from the inequalities: the $x$-axis $y=0$, the line $y=2x$, and the vertical line $x=2$.",
          "Find where these boundary lines meet: those intersection points are the vertices of the triangle. Compute each one.",
          "With the three vertices known, identify the base and the perpendicular height of the triangle, then use $\\tfrac12\\,\\text{base}\\times\\text{height}$."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Move everything to one side, combine into a single fraction, then mark numerator zeros (included only for $\\le$ or $\\ge$) and denominator zeros (always excluded) on a sign chart.",
        distractors: [
          "Multiply both sides by $x+1$ to clear the fraction, then solve the resulting linear inequality.",
          "Cancel any common factor between numerator and denominator before drawing the sign chart, and ignore the cancelled value."
        ],
        promptLatex: "\\frac{x-1}{x+1}<1",
        promptMarkdown:
          "Which procedure correctly solves the rational inequality $\\dfrac{x-1}{x+1}<1$?",
        solutionLatex: "\\text{sign chart with denominator excluded}",
        solutionMarkdown:
          "Multiplying both sides by $x+1$ is unsafe because $x+1$ can be negative, which would silently flip the inequality. Cancelling a factor hides the value where the original expression is undefined. The sign-chart procedure with numerator and denominator boundaries handled separately is the only method that stays correct in every region.",
        hints: [
          "When you multiply an inequality by a quantity, the inequality direction flips if that quantity is negative. Can you guarantee $x+1>0$ here?",
          "If you cancel a factor between numerator and denominator, the new expression no longer equals the original at the cancelled $x$-value — so the domain of the original inequality is lost.",
          "The safe move is the same sign-chart procedure as for polynomials, but with two kinds of boundary points: where the expression is zero (numerator) and where it is undefined (denominator)."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "|x+1|<3",
        promptMarkdown:
          "Solve $|x+1|<3$ by treating absolute value as distance. Fill each step in turn.",
        steps: [
          {
            acceptedLatex: ["-3<x+1<3"],
            hintMarkdown:
              "$|u|<a$ means the distance from $u$ to $0$ is less than $a$, which unfolds into the compound inequality $-a<u<a$. Apply this with $u=x+1$ and $a=3$.",
            promptMarkdown:
              "Unfold the absolute value into a compound inequality (no $x$ isolation yet)."
          },
          {
            acceptedLatex: ["-4<x<2"],
            hintMarkdown:
              "Subtract $1$ from all three parts of the compound inequality simultaneously. The inequality directions do not change because you are subtracting a constant, not multiplying.",
            promptMarkdown: "Isolate $x$ to get the final solution interval."
          }
        ],
        solutionLatex: "-4<x<2",
        solutionMarkdown:
          "Reading $|x+1|<3$ as $|x-(-1)|<3$, the inequality says $x$ is within distance $3$ of the anchor $-1$, which is the open interval from $-1-3=-4$ to $-1+3=2$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["-1<x<1"],
        promptLatex: "\\frac1{1-x}>\\frac12",
        promptMarkdown:
          "Solve $\\dfrac1{1-x}>\\dfrac12$. Write your answer as a compound inequality in $x$ (for example, $-1<x<1$).",
        solutionLatex: "-1<x<1",
        solutionMarkdown:
          "Bring to one side: $\\dfrac1{1-x}-\\dfrac12 = \\dfrac{2-(1-x)}{2(1-x)}=\\dfrac{x+1}{2(1-x)}>0$. Boundaries are $x=-1$ (numerator zero, excluded because strict) and $x=1$ (denominator zero, excluded always). Sign test on $(-\\infty,-1)$, $(-1,1)$, $(1,\\infty)$ gives $-,+,-$. The positive interval is $(-1,1)$.",
        hints: [
          "Do not multiply both sides by $1-x$ — its sign depends on $x$, so the inequality direction is not safe. Instead, subtract $\\tfrac12$ from both sides and combine into a single fraction.",
          "Once you have a single fraction $>0$, the boundary points are the numerator zero (giving equality, excluded here because the inequality is strict) and the denominator zero (giving an undefined value, always excluded).",
          "Build a sign chart with those two boundary points and test one value in each of the three resulting intervals. Keep only the interval where the combined fraction is positive."
        ]
      })
  ],
  "R2-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac{\\sqrt6+\\sqrt2}{4}"],
        promptLatex: "\\cos\\frac{\\pi}{12}",
        promptMarkdown:
          "Find the exact value of $\\cos(\\pi/12)$. Use the compound-angle formula on $\\pi/12 = \\pi/4 - \\pi/6$ and keep the answer in surd form.",
        solutionLatex: "\\frac{\\sqrt6+\\sqrt2}{4}",
        solutionMarkdown:
          "Write $\\pi/12 = \\pi/4 - \\pi/6$. The cosine difference formula gives $\\cos(\\pi/4)\\cos(\\pi/6) + \\sin(\\pi/4)\\sin(\\pi/6) = \\tfrac{\\sqrt2}{2}\\cdot\\tfrac{\\sqrt3}{2} + \\tfrac{\\sqrt2}{2}\\cdot\\tfrac12 = \\tfrac{\\sqrt6+\\sqrt2}{4}$.",
        hints: [
          "$15^\\circ$ is awkward on its own, but $15^\\circ = 45^\\circ - 30^\\circ$ (equivalently $\\pi/12 = \\pi/4 - \\pi/6$). Write $\\pi/12$ as that difference so a compound-angle formula applies.",
          "The cosine difference identity is $\\cos(A-B) = \\cos A\\cos B + \\sin A\\sin B$. Substitute $A=\\pi/4$ and $B=\\pi/6$ — the exact values you need are $\\cos(\\pi/4)=\\sin(\\pi/4)=\\tfrac{\\sqrt2}{2}$, $\\cos(\\pi/6)=\\tfrac{\\sqrt3}{2}$, $\\sin(\\pi/6)=\\tfrac12$.",
          "After multiplying you get $\\tfrac{\\sqrt6}{4}+\\tfrac{\\sqrt2}{4}$; combine over the common denominator $4$. Do not convert to decimals — the question asks for an exact value."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 3,
        promptLatex: "y=3\\sin\\!\\left(2x-\\tfrac{\\pi}{4}\\right)",
        promptMarkdown:
          "What is the amplitude of $y = 3\\sin(2x - \\pi/4)$? Enter a single number.",
        solutionLatex: "3",
        solutionMarkdown:
          "For $y = A\\sin(B(x-C)) + D$, the amplitude is $|A|$. Here $A = 3$, so the amplitude is $3$. The factor $B=2$ inside the sine controls the period (not the amplitude); $-\\pi/4$ inside controls the phase shift; no $D$ term means the centre line is $y=0$.",
        hints: [
          "Amplitude is the vertical reach of the wave above and below its centre line — it is determined entirely by the coefficient in *front* of the sine, not by anything inside the sine.",
          "Identify the coefficient $A$ in the form $y = A\\sin(\\text{something}) + D$. The $2$ and $-\\pi/4$ live *inside* the sine and do not affect amplitude.",
          "Amplitude is $|A|$. Here $A=3$, which is positive."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$R = \\sqrt{a^2 + b^2}$ and $\\alpha$ is the acute angle with $\\tan\\alpha = b/a$ (signs of $a$ and $b$ choose the quadrant).",
        distractors: [
          "$R = a + b$ and $\\alpha$ is the average of the two coefficients.",
          "$R = ab$ and $\\alpha = \\pi/4$ for every choice of $a$ and $b$."
        ],
        promptLatex: "a\\sin x + b\\cos x = R\\sin(x+\\alpha)",
        promptMarkdown:
          "Which choice of $R$ and $\\alpha$ correctly rewrites $a\\sin x + b\\cos x$ in the single-sine form $R\\sin(x+\\alpha)$?",
        solutionLatex: "R=\\sqrt{a^2+b^2},\\ \\tan\\alpha=b/a",
        solutionMarkdown:
          "Expand $R\\sin(x+\\alpha) = R\\cos\\alpha\\sin x + R\\sin\\alpha\\cos x$. Matching coefficients: $R\\cos\\alpha = a$ and $R\\sin\\alpha = b$. Squaring and adding gives $R^2 = a^2 + b^2$, so $R = \\sqrt{a^2+b^2}$. Dividing gives $\\tan\\alpha = b/a$.",
        hints: [
          "Expand $R\\sin(x+\\alpha)$ with the sine addition formula: it becomes $R\\cos\\alpha\\sin x + R\\sin\\alpha\\cos x$. Match the coefficient of $\\sin x$ to $a$ and the coefficient of $\\cos x$ to $b$.",
          "From $R\\cos\\alpha = a$ and $R\\sin\\alpha = b$, square both equations and add. The Pythagorean identity collapses $R^2\\cos^2\\alpha + R^2\\sin^2\\alpha$ into $R^2$.",
          "Geometrically, $R$ is the hypotenuse of the right triangle with legs $a$ and $b$ — that is exactly $\\sqrt{a^2+b^2}$. A linear formula like $R = a+b$ would overcount whenever $a$ and $b$ are both nonzero."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\sin A=\\tfrac35,\\quad \\tan B=\\tfrac{12}{5},\\quad A,B \\text{ acute}",
        promptMarkdown:
          "Given $\\sin A = \\tfrac35$ and $\\tan B = \\tfrac{12}{5}$ with $A$ and $B$ both acute, find $\\sin(A+B)$ in three steps.",
        steps: [
          {
            acceptedLatex: ["\\cos A=\\frac45", "\\frac45"],
            hintMarkdown:
              "Draw the right triangle for $A$ with opposite $3$ and hypotenuse $5$. Pythagoras gives the adjacent side $\\sqrt{5^2-3^2}=4$, so $\\cos A = \\text{adjacent}/\\text{hypotenuse} = 4/5$. (This is the 3-4-5 triangle.)",
            promptMarkdown:
              "From $\\sin A = 3/5$ with $A$ acute, find $\\cos A$ using a reference triangle."
          },
          {
            acceptedLatex: [
              "\\sin B=\\frac{12}{13},\\ \\cos B=\\frac5{13}",
              "\\sin B=\\frac{12}{13},\\cos B=\\frac{5}{13}",
              "\\sin B=12/13,\\ \\cos B=5/13"
            ],
            hintMarkdown:
              "Draw the right triangle for $B$ with opposite $12$ and adjacent $5$. Pythagoras gives the hypotenuse $\\sqrt{12^2+5^2}=13$, so $\\sin B = 12/13$ and $\\cos B = 5/13$. (This is the 5-12-13 triangle.)",
            promptMarkdown:
              "From $\\tan B = 12/5$ with $B$ acute, find both $\\sin B$ and $\\cos B$. Write your answer as a pair."
          },
          {
            acceptedLatex: ["\\frac{63}{65}", "63/65"],
            hintMarkdown:
              "Use $\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B = \\tfrac35\\cdot\\tfrac5{13} + \\tfrac45\\cdot\\tfrac{12}{13} = \\tfrac{15}{65}+\\tfrac{48}{65} = \\tfrac{63}{65}$.",
            promptMarkdown:
              "Combine using $\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B$ and simplify to a single fraction."
          }
        ],
        solutionLatex: "\\sin(A+B)=\\frac{63}{65}",
        solutionMarkdown:
          "$\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B = \\tfrac35\\cdot\\tfrac5{13} + \\tfrac45\\cdot\\tfrac{12}{13} = \\tfrac{15+48}{65} = \\tfrac{63}{65}$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["6\\pi"],
        promptLatex: "y=-2\\cos\\!\\left(\\tfrac{x}{3}+\\tfrac{\\pi}{2}\\right)",
        promptMarkdown:
          "What is the period of $y = -2\\cos(x/3 + \\pi/2)$? Type your answer in exact form (use `pi` or `\\pi` for $\\pi$).",
        solutionLatex: "6\\pi",
        solutionMarkdown:
          "For $y = A\\cos(Bx + C) + D$, the period is $2\\pi/|B|$. The coefficient of $x$ inside the cosine is $1/3$, so the period is $2\\pi / (1/3) = 6\\pi$. The amplitude $|A|=2$, the phase shift $\\pi/2$, and the negative sign in front do not affect the period.",
        hints: [
          "Identify the coefficient of $x$ inside the cosine — that is the $B$ in the formula $y = A\\cos(Bx+C)+D$. Here it is $1/3$.",
          "Period of $\\cos(Bx)$ is $2\\pi/|B|$, because cosine itself has period $2\\pi$ and the $B$ inside compresses (or stretches) one cycle by a factor of $1/|B|$.",
          "Compute $2\\pi \\div (1/3) = 2\\pi \\cdot 3 = 6\\pi$. The minus sign in front of the $-2$ and the inner phase shift $\\pi/2$ both leave the period unchanged."
        ]
      })
  ],
  "R3-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["[-5,5]"],
        promptLatex: "f(x)=\\sqrt{25-x^2}",
        promptMarkdown:
          "What is the maximal domain of $f(x)=\\sqrt{25-x^2}$? Write your answer in interval notation.",
        solutionLatex: "[-5,5]",
        solutionMarkdown:
          "A square root requires its argument to be non-negative, so $25-x^2 \\ge 0$ ⟺ $x^2 \\le 25$ ⟺ $-5 \\le x \\le 5$. In interval notation that is $[-5,5]$, with closed endpoints because the inequality is non-strict.",
        hints: [
          "A square root is the gate: $\\sqrt{u}$ is defined exactly when $u\\ge 0$. Translate that into a quadratic inequality in $x$.",
          "Solve $25-x^2\\ge 0$ by rewriting as $x^2\\le 25$. Taking square roots of both sides (keeping in mind $|x|\\le 5$) gives the interval.",
          "The boundary points $x=\\pm 5$ are numerator zeros where the expression equals zero — and the inequality is non-strict, so they are included. Use square brackets at both endpoints."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 22,
        promptLatex: "f(x)=x+5,\\quad g(x)=x^2-3",
        promptMarkdown:
          "Let $f(x)=x+5$ and $g(x)=x^2-3$. Evaluate the composition $g(f(0))$ — that is, apply $f$ to $0$ first, then apply $g$ to the result. Enter the final number.",
        solutionLatex: "22",
        solutionMarkdown:
          "First $f(0) = 0+5 = 5$. Then $g(5) = 5^2 - 3 = 25 - 3 = 22$. The composition is evaluated inside-out: $f$ first, then $g$.",
        hints: [
          "Read $g(f(0))$ inside-out: the inner function $f$ acts on $0$ first; whatever $f(0)$ produces is then the input to $g$.",
          "Compute $f(0)$ using the rule $f(x)=x+5$: substitute $x=0$ to get $f(0)=5$.",
          "Now plug that $5$ into $g$: $g(5) = 5^2 - 3 = 25 - 3 = 22$. Notice the *whole* output of $f$ is squared, not just part of it."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Identify every domain restriction first (square roots non-negative, denominators non-zero, logs positive) and solve those inequalities before simplifying or composing — the original expression owns the domain.",
        distractors: [
          "Simplify the formula first; the resulting expression's natural domain is the function's domain.",
          "The domain of $g\\circ f$ is always the same as the domain of the outer function $g$ alone."
        ],
        promptLatex: "g(f(x))",
        promptMarkdown:
          "When working with a composite function $g(f(x))$, which approach to finding the domain is safe in every case?",
        solutionLatex: "\\text{check both gates before simplifying}",
        solutionMarkdown:
          "Simplifying first can silently drop restrictions: for example $f(x)=\\sqrt{x}^2$ algebraically simplifies to $x$, but the original domain $x\\ge 0$ is lost. Likewise, the domain of $g\\circ f$ must satisfy *both* $f$'s domain restriction and $g$'s domain applied to $f(x)$ — using only the outer function's domain misses cases where $f$ itself is undefined.",
        hints: [
          "Algebraic simplification can hide restrictions: $\\dfrac{x^2-1}{x-1}$ simplifies to $x+1$, but the original expression is undefined at $x=1$. Which option respects that?",
          "For $g\\circ f$, the input $x$ must survive $f$'s gate AND $f(x)$ must survive $g$'s gate. Is the outer function's domain alone enough?",
          "The safe habit is to read every restriction off the *original* expression — every $\\sqrt{\\,}$, $1/\\,$, and $\\ln$ — and intersect those conditions before any simplification."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f(x)=x+5,\\quad g(x)=x^2-3",
        promptMarkdown:
          "Let $f(x)=x+5$ and $g(x)=x^2-3$. Build $g(f(x))$ in two steps: first the unexpanded composition, then the fully expanded polynomial.",
        steps: [
          {
            acceptedLatex: ["(x+5)^2-3"],
            hintMarkdown:
              "Treat $g(u)=u^2-3$ as a template. Wherever you see $u$ inside $g$, write the whole expression that $f$ produces — that is $x+5$. Use brackets to keep $(x+5)$ intact before squaring.",
            promptMarkdown:
              "Substitute $f(x)$ into $g$ and stop. Write the composition with brackets, do not expand yet."
          },
          {
            acceptedLatex: ["x^2+10x+22"],
            hintMarkdown:
              "Expand the square using $(a+b)^2 = a^2 + 2ab + b^2$ with $a=x$ and $b=5$: $(x+5)^2 = x^2 + 10x + 25$. Then combine with the $-3$ from the outer function: $25 - 3 = 22$.",
            promptMarkdown:
              "Expand the binomial and combine constants to get a polynomial in $x$."
          }
        ],
        solutionLatex: "g(f(x))=x^2+10x+22",
        solutionMarkdown:
          "$(x+5)^2 - 3 = x^2 + 10x + 25 - 3 = x^2 + 10x + 22$. Sanity check: at $x=0$, both the unexpanded form $5^2-3=22$ and the expanded form $0+0+22=22$ agree."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["y\\ge0", "[0,\\infty)"],
        promptLatex: "f(x)=\\sqrt{x^2-5}",
        promptMarkdown:
          "What is the range of $f(x)=\\sqrt{x^2-5}$? Write your answer either as an inequality in $y$ (e.g. $y \\ge 0$) or as an interval (e.g. $[0,\\infty)$).",
        solutionLatex: "y\\ge 0",
        solutionMarkdown:
          "The principal square root is always non-negative, so $f(x)\\ge 0$ for every $x$ in the domain. The domain is $x^2-5\\ge 0$ i.e. $|x|\\ge \\sqrt{5}$, and on that domain $f$ runs from $0$ (achieved at $x=\\pm\\sqrt{5}$) upward without bound. Range: $y \\ge 0$, equivalently $[0,\\infty)$.",
        hints: [
          "The output of a principal square root $\\sqrt{u}$ is by definition non-negative — it is the positive root, not the $\\pm$ root. That single fact bounds the range from below at $0$.",
          "Find the minimum value of $f$: it occurs when the argument of the square root is as small as possible (i.e. $0$), giving $f=0$. So $0$ is actually attained, meaning the boundary is *included*.",
          "As $|x|\\to\\infty$, $x^2-5\\to\\infty$ and so $\\sqrt{x^2-5}\\to\\infty$. So $f$ takes every value in $[0,\\infty)$."
        ]
      })
  ],
  "R4-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["-1"],
        promptLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}",
        promptMarkdown:
          "Evaluate $\\displaystyle\\lim_{x\\to 2}\\frac{x-2}{x^2-5x+6}$. Type the limit value (a single number).",
        solutionLatex: "-1",
        solutionMarkdown:
          "Direct substitution gives $0/0$. Factor the denominator $x^2-5x+6=(x-2)(x-3)$ and cancel the shared $(x-2)$ to get $\\dfrac{1}{x-3}$. Now substitute: $\\dfrac{1}{2-3}=-1$.",
        hints: [
          "Try direct substitution first. Substituting $x=2$ into the numerator and denominator gives $0/0$ — that is *indeterminate* (not zero, not undefined as a limit), so factor and look for a common $(x-2)$ piece to cancel.",
          "Factor the denominator. To factor $x^2-5x+6$, find two numbers that multiply to $6$ and add to $-5$: $-2$ and $-3$, giving $(x-2)(x-3)$. The $(x-2)$ matches the numerator.",
          "Cancel $(x-2)$ for the limit calculation (it is valid because the limit only considers $x\\ne 2$). The expression simplifies to $\\dfrac{1}{x-3}$. Substitute $x=2$: the answer is $\\dfrac{1}{-1}=-1$."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: -0.2,
        promptLatex: "\\lim_{x\\to2}\\frac{x^2-5x+6}{2x^2-3x-2}",
        promptMarkdown:
          "Evaluate $\\displaystyle\\lim_{x\\to 2}\\frac{x^2-5x+6}{2x^2-3x-2}$. Enter your answer as a decimal (e.g. $-0.2$ for $-1/5$).",
        solutionLatex: "-0.2",
        solutionMarkdown:
          "Direct substitution gives $0/0$. Factor: numerator $x^2-5x+6=(x-2)(x-3)$; denominator $2x^2-3x-2=(2x+1)(x-2)$. Cancel the common $(x-2)$: the expression becomes $\\dfrac{x-3}{2x+1}$. At $x=2$ that is $\\dfrac{-1}{5} = -0.2$.",
        hints: [
          "Direct substitution at $x=2$ gives $\\dfrac{0}{0}$ again — both numerator and denominator vanish, so $(x-2)$ is a common factor. Factor each separately to find it.",
          "Numerator: $x^2-5x+6 = (x-2)(x-3)$. Denominator: to factor $2x^2-3x-2$, split the middle: $2x^2-4x+x-2 = 2x(x-2)+1(x-2)=(2x+1)(x-2)$.",
          "Cancel the shared $(x-2)$ to get $\\dfrac{x-3}{2x+1}$, then substitute $x=2$: numerator $-1$, denominator $5$, so $-1/5 = -0.2$."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Identify the degrees of the numerator and denominator; both are $2$, so the limit is the ratio of leading coefficients: $\\dfrac{2}{3}$.",
        distractors: [
          "Substitute $x=\\infty$ into every term separately and add: $\\infty - \\infty + 7$ divided by $\\infty + \\infty - 1$, which simplifies to $1$.",
          "When both numerator and denominator have the same highest power, the limit is always $0$ because the lower-order terms cancel."
        ],
        promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}",
        promptMarkdown:
          "Which approach correctly evaluates $\\displaystyle\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}$?",
        solutionLatex: "\\frac{2}{3}",
        solutionMarkdown:
          "For $\\lim_{x\\to\\infty} p(x)/q(x)$: when $\\deg p < \\deg q$ the limit is $0$; when $\\deg p = \\deg q$ it is the ratio of leading coefficients; when $\\deg p > \\deg q$ the limit diverges. Here both have degree $2$, so the answer is $2/3$.",
        hints: [
          "Substituting $\\infty$ directly into a polynomial does not behave like a number — the lower-order terms become *relatively* negligible compared to the leading term, but you cannot just \"plug in\". Use a structural rule instead.",
          "For a rational limit at infinity, only the highest-power terms matter. Find the degree of the numerator and the degree of the denominator and compare them.",
          "When the degrees match (both $2$ here), divide numerator and denominator by the highest power $x^2$. Every lower-order term becomes a $\\dfrac{\\text{const}}{x^k}\\to 0$ term, leaving the ratio of leading coefficients $\\dfrac{2}{3}$."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}",
        promptMarkdown:
          "Compute $\\displaystyle\\lim_{x\\to 2}\\frac{x-2}{x^2-5x+6}$ in three steps.",
        steps: [
          {
            acceptedLatex: ["(x-2)(x-3)"],
            hintMarkdown:
              "Find two numbers that multiply to $6$ and add to $-5$ — those are $-2$ and $-3$, so $x^2-5x+6 = (x-2)(x-3)$.",
            promptMarkdown:
              "Factor the denominator $x^2-5x+6$ as a product of two linear factors."
          },
          {
            acceptedLatex: ["\\frac1{x-3}", "\\frac{1}{x-3}", "1/(x-3)"],
            hintMarkdown:
              "Write the original expression with the factored denominator, then cancel the common $(x-2)$ between numerator and denominator. The cancellation is valid for the limit because we only need $x\\ne 2$.",
            promptMarkdown:
              "Cancel the common factor $(x-2)$ and write the simplified expression."
          },
          {
            acceptedLatex: ["-1"],
            hintMarkdown:
              "Substitute $x=2$ into the simplified expression $\\dfrac{1}{x-3}$ to get $\\dfrac{1}{2-3}=\\dfrac{1}{-1}=-1$.",
            promptMarkdown:
              "Substitute $x=2$ into the simplified expression to evaluate the limit."
          }
        ],
        solutionLatex: "-1",
        solutionMarkdown:
          "The original function has a removable hole at $x=2$ (it is undefined there) but the limit as $x\\to 2$ exists and equals $-1$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac23", "\\frac{2}{3}", "2/3"],
        promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}",
        promptMarkdown:
          "Evaluate $\\displaystyle\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}$. Write your answer as an exact fraction (e.g. $2/3$).",
        solutionLatex: "\\frac23",
        solutionMarkdown:
          "Both numerator and denominator have degree $2$. For equal degrees, the limit at infinity is the ratio of leading coefficients: $\\dfrac{2}{3}$. (Divide every term by $x^2$ to see why: $\\dfrac{2 - 3/x + 7/x^2}{3 + 1/x - 1/x^2}\\to \\dfrac{2}{3}$ as $x\\to\\infty$.)",
        hints: [
          "Compare the degrees of numerator and denominator. Both are $2$ here, so the rule is: limit equals the ratio of leading coefficients.",
          "Leading coefficient of $2x^2-3x+7$ is $2$; leading coefficient of $3x^2+x-1$ is $3$.",
          "A clean way to see it: divide every term in numerator and denominator by $x^2$. Each lower-order term becomes $\\text{const}/x^k$, which vanishes as $x\\to\\infty$, leaving $2/3$."
        ]
      })
  ],
  "R5-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["1+\\ln x", "\\ln x + 1", "\\ln(x) + 1"],
        promptLatex: "h(x)=x\\ln x",
        promptMarkdown:
          "Differentiate $h(x) = x\\ln x$ using the product rule. Simplify your answer.",
        solutionLatex: "\\ln x + 1",
        solutionMarkdown:
          "Product rule with $u=x$, $v=\\ln x$: $u'=1$, $v'=1/x$, so $h'(x) = 1\\cdot\\ln x + x\\cdot\\dfrac{1}{x} = \\ln x + 1$.",
        hints: [
          "The expression $x\\ln x$ is two functions *multiplied*, so the right tool is the product rule: $(uv)' = u'v + uv'$. Identify $u$ and $v$.",
          "Pick $u=x$ and $v=\\ln x$. From the basic-derivative table: $u'=1$ (power rule with $n=1$), and $v' = \\dfrac{1}{x}$ (the standard derivative of $\\ln x$).",
          "Substitute into the rule: $h'(x) = 1\\cdot\\ln x + x \\cdot \\dfrac{1}{x}$. The second term simplifies to $1$, giving $\\ln x + 1$."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 150,
        promptLatex: "f(x)=(2x+5)^3",
        promptMarkdown:
          "Let $f(x) = (2x+5)^3$. Find $f'(0)$ — the derivative evaluated at $x=0$. Enter a single number.",
        solutionLatex: "150",
        solutionMarkdown:
          "Use the chain rule on the cube: $f'(x) = 3(2x+5)^2 \\cdot 2 = 6(2x+5)^2$. At $x=0$, $f'(0) = 6\\cdot 5^2 = 6\\cdot 25 = 150$.",
        hints: [
          "$(2x+5)^3$ is a *composite* — a power applied to a linear function. Use the chain rule: differentiate the outer power, then multiply by the derivative of the inside.",
          "Outer: $\\dfrac{d}{du}(u^3) = 3u^2$ where $u = 2x+5$. Inner: $\\dfrac{d}{dx}(2x+5) = 2$. Multiply: $f'(x) = 3(2x+5)^2 \\cdot 2 = 6(2x+5)^2$.",
          "Now plug in $x=0$: $f'(0) = 6\\cdot(2(0)+5)^2 = 6 \\cdot 25 = 150$."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Product rule on the two factors $x$ and $\\cos 2x$, with the chain rule used *inside* to differentiate $\\cos 2x$ (because $2x$ is a composite argument).",
        distractors: [
          "Power rule alone — differentiate $x$ to $1$ and $\\cos 2x$ stays the same, so the derivative is $\\cos 2x$.",
          "Quotient rule, because the expression has two parts that need to be separated."
        ],
        promptLatex: "\\frac{d}{dx}(x\\cos 2x)",
        promptMarkdown:
          "Which combination of differentiation rules is needed to compute $\\dfrac{d}{dx}(x\\cos 2x)$?",
        solutionLatex: "\\text{product + chain}",
        solutionMarkdown:
          "$x\\cos 2x$ is a product of two factors, so the product rule applies at the outer level. The second factor $\\cos 2x$ is itself a composite (cosine of $2x$), so differentiating it requires the chain rule with inner derivative $2$. The correct combination is product *and* chain.",
        hints: [
          "Identify the outermost structure first. $x \\cdot \\cos(2x)$ has a multiplication as its outer operation, so the outer rule must be the product rule.",
          "Now look inside the second factor: $\\cos(2x)$ is cosine *of* $2x$ — a function inside a function. That triggers the chain rule.",
          "So you stack both rules: product rule at the outer level, chain rule applied to the $\\cos(2x)$ factor when you compute its derivative."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\frac{d}{dx}(x\\cos 2x)",
        promptMarkdown:
          "Compute $\\dfrac{d}{dx}(x\\cos 2x)$ in three steps using the product rule and the chain rule.",
        steps: [
          {
            acceptedLatex: ["\\cos 2x", "\\cos(2x)"],
            hintMarkdown:
              "The first term of the product rule is $u'v$. With $u=x$, the derivative $u'=1$. Multiplying by $v=\\cos 2x$ leaves $\\cos 2x$ unchanged.",
            promptMarkdown:
              "Write the first product-rule term $u'v$ where $u=x$ and $v=\\cos 2x$."
          },
          {
            acceptedLatex: ["-2x\\sin 2x", "-2x\\sin(2x)"],
            hintMarkdown:
              "The second product-rule term is $uv'$. Differentiate $v = \\cos 2x$ using the chain rule: derivative of $\\cos$ is $-\\sin$, multiplied by the inner derivative $2$, giving $v' = -2\\sin 2x$. Multiply by $u=x$.",
            promptMarkdown:
              "Write the second product-rule term $uv'$. Don't forget the chain-rule factor when differentiating $\\cos 2x$."
          },
          {
            acceptedLatex: [
              "\\cos 2x - 2x\\sin 2x",
              "\\cos(2x) - 2x\\sin(2x)"
            ],
            hintMarkdown:
              "Add the two terms from the product rule: $\\cos 2x + (-2x\\sin 2x) = \\cos 2x - 2x\\sin 2x$.",
            promptMarkdown:
              "Add the two terms to write the final derivative."
          }
        ],
        solutionLatex: "\\cos 2x - 2x\\sin 2x",
        solutionMarkdown:
          "Product rule gives $1\\cdot \\cos 2x + x\\cdot (-2\\sin 2x)$. The $-2$ in the second term comes from the chain rule applied to $\\cos 2x$, where the inner derivative is $\\dfrac{d}{dx}(2x)=2$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "-xe^{-x^2/2}",
          "-x e^{-x^2/2}",
          "-xe^{-\\frac{x^2}{2}}"
        ],
        promptLatex: "\\frac{d}{dx}e^{-x^2/2}",
        promptMarkdown:
          "Differentiate $e^{-x^2/2}$. Use the chain rule on the exponent and leave your answer in unexpanded form.",
        solutionLatex: "-xe^{-x^2/2}",
        solutionMarkdown:
          "Let the outer function be $e^u$ with $u = -x^2/2$. The outer derivative at $u$ is $e^u = e^{-x^2/2}$ (unchanged — the exponential is its own derivative). The inner derivative is $u' = -x$. Multiply: $\\dfrac{d}{dx}e^{-x^2/2} = e^{-x^2/2} \\cdot (-x) = -xe^{-x^2/2}$.",
        hints: [
          "Identify the composite structure: $e^{-x^2/2}$ is $e^u$ with $u = -x^2/2$. The chain rule applies.",
          "Outer derivative: $\\dfrac{d}{du}(e^u) = e^u$ — the exponential is the rare function whose derivative is itself. So the outer factor is $e^{-x^2/2}$, unchanged.",
          "Inner derivative: $\\dfrac{d}{dx}\\!\\left(-\\dfrac{x^2}{2}\\right) = -\\dfrac{2x}{2} = -x$. Multiply: $e^{-x^2/2}\\cdot(-x) = -xe^{-x^2/2}$."
        ]
      })
  ],
  "R6-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["y=3x+2"],
        promptLatex: "y=4x+\\frac{1}{x},\\ \\text{at}\\ (1,5)",
        promptMarkdown:
          "Find the equation of the tangent line to the curve $y = 4x + \\dfrac{1}{x}$ at the point $(1, 5)$. Write your answer in the form $y = mx + c$.",
        solutionLatex: "y=3x+2",
        solutionMarkdown:
          "Differentiate: $y' = 4 - 1/x^2$. At $x = 1$, $y'(1) = 4 - 1 = 3$, so $m_T = 3$. Point-slope through $(1,5)$: $y - 5 = 3(x - 1)$, which simplifies to $y = 3x + 2$.",
        hints: [
          "The tangent slope at a point is the derivative evaluated at that point. Differentiate $y = 4x + 1/x$ — rewrite $1/x$ as $x^{-1}$ first so the power rule applies cleanly.",
          "The derivative is $y' = 4 - 1/x^2$. Evaluate at $x = 1$: $4 - 1 = 3$. So the tangent slope at $(1,5)$ is $m_T = 3$.",
          "Use point-slope form $y - y_0 = m(x - x_0)$ with $(x_0, y_0) = (1, 5)$ and $m = 3$: $y - 5 = 3(x - 1)$. Expanding and solving for $y$ gives $y = 3x + 2$."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 3,
        promptLatex: "y=4x+\\frac{1}{x},\\ \\text{at}\\ x=1",
        promptMarkdown:
          "What is the slope of the tangent line to $y = 4x + \\dfrac{1}{x}$ at $x = 1$? Enter a single number.",
        solutionLatex: "3",
        solutionMarkdown:
          "The tangent slope at a point is the value of the derivative there. $y' = 4 - 1/x^2$, and at $x = 1$, $y'(1) = 4 - 1 = 3$.",
        hints: [
          "Tangent slope = derivative evaluated at the point. Find $y'$ first.",
          "Rewrite $1/x$ as $x^{-1}$, then apply the power rule: $\\dfrac{d}{dx}(x^{-1}) = -x^{-2}$. Combined with the derivative of $4x$: $y' = 4 - \\dfrac{1}{x^2}$.",
          "Substitute $x = 1$: $y'(1) = 4 - 1/1 = 3$."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$m_N = -\\dfrac{1}{m_T} = -\\dfrac{1}{3}$. The normal is perpendicular to the tangent, so their slopes multiply to $-1$.",
        distractors: [
          "$m_N = m_T = 3$. The normal is parallel to the tangent so they share the same slope.",
          "$m_N = \\dfrac{1}{m_T} = \\dfrac{1}{3}$. Take the reciprocal of the tangent slope but keep the same sign."
        ],
        promptLatex: "m_T = 3",
        promptMarkdown:
          "A curve has tangent slope $m_T = 3$ at a point. What is the slope $m_N$ of the normal line at that same point?",
        solutionLatex: "m_N = -\\frac{1}{3}",
        solutionMarkdown:
          "Two perpendicular lines have slopes that multiply to $-1$ (when both are nonzero). So $m_N = -\\dfrac{1}{m_T} = -\\dfrac{1}{3}$. Check: $3 \\cdot (-1/3) = -1$ ✓.",
        hints: [
          "The normal line is *perpendicular* to the tangent. What relationship do perpendicular slopes satisfy?",
          "For two nonzero slopes $m_1, m_2$ to be perpendicular, $m_1 m_2 = -1$. Rearranged: $m_2 = -1/m_1$ — the *negative* reciprocal.",
          "With $m_T = 3$, the negative reciprocal is $-1/3$. The minus sign is essential — without it the line would be parallel, not perpendicular."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "y=4x+\\frac{1}{x},\\ \\text{at}\\ (1,5)",
        promptMarkdown:
          "Find the normal line to $y = 4x + \\dfrac{1}{x}$ at $(1, 5)$ in three steps. (Recall the tangent slope there is $m_T = 3$.)",
        steps: [
          {
            acceptedLatex: ["-\\frac13", "-\\frac{1}{3}", "-1/3"],
            hintMarkdown:
              "The normal is perpendicular to the tangent, so $m_N = -\\dfrac{1}{m_T}$. With $m_T = 3$, the normal slope is $-1/3$.",
            promptMarkdown:
              "Find the normal slope $m_N$ from the tangent slope $m_T = 3$."
          },
          {
            acceptedLatex: [
              "y-5=-\\frac13(x-1)",
              "y-5=-\\frac{1}{3}(x-1)"
            ],
            hintMarkdown:
              "Point-slope form: $y - y_0 = m(x - x_0)$. Substitute $(x_0, y_0) = (1, 5)$ and $m = -1/3$ to get $y - 5 = -\\dfrac{1}{3}(x - 1)$.",
            promptMarkdown:
              "Write the normal line in point-slope form through $(1, 5)$."
          },
          {
            acceptedLatex: ["x+3y=16"],
            hintMarkdown:
              "Multiply both sides by $3$ to clear the fraction: $3(y - 5) = -(x - 1)$, so $3y - 15 = -x + 1$. Move $x$ to the left and the constant to the right: $x + 3y = 16$.",
            promptMarkdown:
              "Rearrange to standard form $Ax + By = C$ with integer coefficients."
          }
        ],
        solutionLatex: "x+3y=16",
        solutionMarkdown:
          "Normal slope $-1/3$, point-slope $y - 5 = -\\dfrac{1}{3}(x - 1)$, standard form $x + 3y = 16$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x+3y=16"],
        promptLatex: "y=4x+\\frac{1}{x},\\ \\text{at}\\ (1,5)",
        promptMarkdown:
          "Find the equation of the normal line to $y = 4x + \\dfrac{1}{x}$ at $(1, 5)$. Write your answer in the standard form $Ax + By = C$ with integer coefficients.",
        solutionLatex: "x+3y=16",
        solutionMarkdown:
          "Tangent slope $m_T = 3$ (from $y' = 4 - 1/x^2$ at $x=1$). Normal slope $m_N = -1/3$. Point-slope through $(1, 5)$: $y - 5 = -\\dfrac{1}{3}(x - 1)$. Multiplying through by $3$ and rearranging: $x + 3y = 16$.",
        hints: [
          "Start with the tangent slope at $x=1$: $y' = 4 - 1/x^2$, so $m_T = 3$. Take the negative reciprocal to find the normal slope.",
          "Normal slope: $m_N = -1/3$. Substitute into point-slope form through $(1, 5)$: $y - 5 = -\\dfrac{1}{3}(x - 1)$.",
          "Clear the fraction (multiply by $3$) and rearrange to $Ax + By = C$ form: $3y - 15 = -(x - 1) = -x + 1$, so $x + 3y = 16$."
        ]
      })
  ],
  "R7-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "(1,2)\\text{ max},\\ (2,1)\\text{ min}",
          "(1,2)\\text{ max}, (2,1)\\text{ min}"
        ],
        promptLatex: "y = 2x^3 - 9x^2 + 12x - 3",
        promptMarkdown:
          "Find and classify all stationary points of $y = 2x^3 - 9x^2 + 12x - 3$. Write each as $(x, y)$ with its classification, e.g. $(1, 2)$ max, $(2, 1)$ min.",
        solutionLatex: "(1,2)\\text{ max},\\ (2,1)\\text{ min}",
        solutionMarkdown:
          "Differentiate: $y' = 6x^2 - 18x + 12 = 6(x-1)(x-2)$. Roots at $x=1, 2$. Sign chart: $y'$ is $+, -, +$ across the intervals, so $x=1$ is a max ($y=2$) and $x=2$ is a min ($y=1$).",
        hints: [
          "Differentiate $y = 2x^3 - 9x^2 + 12x - 3$ term by term, then factor the result. A clean factored form will expose the stationary $x$-values immediately.",
          "$y' = 6x^2 - 18x + 12 = 6(x-1)(x-2)$, so $y' = 0$ at $x = 1$ and $x = 2$. Compute the $y$-coordinates by plugging back into the original cubic.",
          "Build a sign chart of $y'$ across the two roots. The signs are $+, -, +$, so $x=1$ is a max and $x=2$ is a min."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 0.5,
        promptLatex: "y = e^{2x}(1 - x)",
        promptMarkdown:
          "Let $y = e^{2x}(1 - x)$. Find the $x$-coordinate of its local maximum. Enter a number (decimal or fraction).",
        solutionLatex: "\\frac{1}{2}",
        solutionMarkdown:
          "Product rule: $y' = 2e^{2x}(1-x) + e^{2x}(-1) = e^{2x}(2 - 2x - 1) = e^{2x}(1 - 2x)$. Setting $y' = 0$: $e^{2x}$ is never zero, so $1 - 2x = 0$, giving $x = 1/2$. Sign of $y'$ flips from $+$ (just below $1/2$) to $-$ (just above), confirming a local max.",
        hints: [
          "Use the product rule on $y = e^{2x}(1-x)$: $u = e^{2x}$, $v = 1-x$, so $u' = 2e^{2x}$, $v' = -1$. Combine into $u'v + uv'$.",
          "$y' = 2e^{2x}(1-x) + e^{2x}(-1) = e^{2x}\\big(2(1-x) - 1\\big) = e^{2x}(1 - 2x)$.",
          "$e^{2x}$ is always positive, so $y' = 0$ exactly when $1 - 2x = 0$, i.e. $x = 1/2$. Verify it's a max by checking that $1 - 2x$ goes from positive to negative as $x$ crosses $1/2$."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "If $f'$ changes from positive (just below $x=a$) to negative (just above), then $x=a$ is a *local maximum* of $f$.",
        distractors: [
          "If $f'$ changes from positive to negative at $x=a$, then $x=a$ is a *local minimum* of $f$.",
          "Every root of $f'$ is automatically a local maximum — the function is always at a peak when its derivative vanishes."
        ],
        promptLatex: "f'(x_0)=0,\\ \\ f'(x_0^-)>0,\\ f'(x_0^+)<0",
        promptMarkdown:
          "Suppose $f'(x_0) = 0$ and the sign of $f'$ changes from positive (just below $x_0$) to negative (just above). What kind of stationary point is at $x_0$?",
        solutionLatex: "\\text{local maximum}",
        solutionMarkdown:
          "Positive $f'$ means the function is increasing; negative $f'$ means decreasing. Going from increasing to decreasing as $x$ passes through $x_0$ is the definition of a local maximum — the function reaches a peak at $x_0$.",
        hints: [
          "Recall what the sign of $f'$ tells you about the function's behaviour. $f' > 0$ means the function is increasing; $f' < 0$ means it is decreasing.",
          "If $f$ goes from *increasing* to *decreasing* as $x$ passes through $x_0$, then the graph rose, levelled off at $x_0$ (where $f' = 0$), and then fell. That is the shape of a peak.",
          "So a $+\\to -$ sign change in $f'$ is the first-derivative test signature of a local *maximum*. The opposite pattern $-\\to +$ would be a local minimum, and no sign change at all would be a stationary inflection."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f'(x) = x^2(2x - 1)(x - 1)",
        promptMarkdown:
          "A function has derivative $f'(x) = x^2(2x - 1)(x - 1)$. Classify each stationary point in three steps.",
        steps: [
          {
            acceptedLatex: [
              "x=0,\\frac12,1",
              "x=0,\\ \\frac12,\\ 1",
              "0,\\frac12,1",
              "0, \\frac12, 1"
            ],
            hintMarkdown:
              "A product is zero exactly when one factor is zero. Set each factor of $f'(x) = x^2(2x-1)(x-1)$ to zero: $x^2 = 0$ gives $x = 0$ (double root), $2x-1 = 0$ gives $x = 1/2$, and $x-1 = 0$ gives $x = 1$.",
            promptMarkdown:
              "List the $x$-values where $f'(x) = 0$ (separate by commas)."
          },
          {
            acceptedLatex: [
              "x=0\\text{ inflection}",
              "x=0\\ \\text{inflection}",
              "x = 0\\text{ inflection}"
            ],
            hintMarkdown:
              "The factor $x^2$ is *squared* — even multiplicity. As $x$ crosses $0$, $x^2$ stays non-negative on both sides, so the overall sign of $f'$ does not flip there. No sign change at a stationary point means a stationary inflection.",
            promptMarkdown:
              "Classify the stationary point at $x = 0$. (Hint: notice the multiplicity of the factor $x^2$.)"
          },
          {
            acceptedLatex: [
              "x=\\frac12\\text{ max},\\ x=1\\text{ min}",
              "x=\\frac{1}{2}\\text{ max},\\ x=1\\text{ min}",
              "x=\\frac12\\text{ max}, x=1\\text{ min}"
            ],
            hintMarkdown:
              "Test $f'$ at a value in each interval after the $x^2$ factor: at $x=0.25$, $(0.0625)(-0.5)(-0.75) = +$; at $x=0.75$, $(0.5625)(0.5)(-0.25) = -$; at $x=2$, $(4)(3)(1) = +$. So $f'$ goes $+, -, +$ across $0.5$ and $1$: max at $1/2$, min at $1$.",
            promptMarkdown:
              "Classify the stationary points at $x = 1/2$ and $x = 1$."
          }
        ],
        solutionLatex:
          "x=0\\text{ inflection},\\ x=\\frac12\\text{ max},\\ x=1\\text{ min}",
        solutionMarkdown:
          "The squared factor $x^2$ doesn't flip sign, so $x=0$ is a stationary inflection. The other two factors are odd-multiplicity and produce sign flips: $f'$ goes $+ \\to -$ at $1/2$ (max) and $- \\to +$ at $1$ (min)."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x=2", "x = 2", "2"],
        promptLatex: "f'(x) = 3(x-1)^2(x-2)^3(x-3)^4(x-4)",
        promptMarkdown:
          "Given $f'(x) = 3(x-1)^2(x-2)^3(x-3)^4(x-4)$, identify the $x$-value of the (unique) local maximum of $f$. Type your answer as $x = \\text{value}$ or just the number.",
        solutionLatex: "x = 2",
        solutionMarkdown:
          "Look at each factor's multiplicity: $(x-1)^2$ even (no sign change), $(x-2)^3$ odd (sign change), $(x-3)^4$ even (no sign change), $(x-4)^1$ odd (sign change). Sign chart across the four roots: $+, +, -, -, +$. Sign changes only at $x=2$ ($+\\to -$, max) and $x=4$ ($-\\to +$, min). So the local maximum is at $x = 2$.",
        hints: [
          "First identify the roots of $f'$ — they are the candidate stationary $x$-values: $x = 1, 2, 3, 4$.",
          "For each root, check the *multiplicity* of its factor. Even multiplicity (like $(x-1)^2$ or $(x-3)^4$) doesn't flip sign as $x$ crosses the root, so those roots are stationary inflections. Odd multiplicity (like $(x-2)^3$ or $(x-4)$) flips sign.",
          "Build the sign chart by testing one value per interval. You'll find $f'$ goes $+, +, -, -, +$. The only $+ \\to -$ change is at $x = 2$, so that is the unique local maximum."
        ]
      })
  ],
  "R8-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "x\\ln x-x+C",
          "x\\ln(x)-x+C",
          "x\\ln x - x + C"
        ],
        promptLatex: "\\int \\ln x\\,dx",
        promptMarkdown:
          "Find $\\displaystyle\\int \\ln x\\,dx$. (Hint: differentiate $x\\ln x$ to see most of the answer fall out.) Include the constant of integration.",
        solutionLatex: "x\\ln x - x + C",
        solutionMarkdown:
          "Notice that $\\dfrac{d}{dx}(x\\ln x) = \\ln x + 1$. Rearranging, $\\ln x = \\dfrac{d}{dx}(x\\ln x) - 1$, so $\\int \\ln x\\,dx = x\\ln x - x + C$. (You can also derive this from integration by parts with $u = \\ln x$, $dv = dx$.)",
        hints: [
          "Try the product-rule trick. Differentiate $x\\ln x$ using the product rule. The derivative is $\\ln x + 1$, so $\\ln x$ is *almost* the derivative of $x\\ln x$ — off by a constant.",
          "From $\\dfrac{d}{dx}(x\\ln x) = \\ln x + 1$, you get $\\ln x = \\dfrac{d}{dx}(x\\ln x) - 1$. Integrating both sides: $\\int \\ln x\\,dx = x\\ln x - x + C$.",
          "Self-check by differentiating the answer. $\\dfrac{d}{dx}(x\\ln x - x + C) = (\\ln x + 1) - 1 + 0 = \\ln x$ ✓ — recovers the integrand."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 6.361846,
        promptLatex: "\\int_0^1 e^{3x}\\,dx",
        promptMarkdown:
          "Evaluate the definite integral $\\displaystyle\\int_0^1 e^{3x}\\,dx$. Enter your answer as a decimal to at least 3 decimal places (e.g. $6.362$).",
        solutionLatex: "\\frac{e^3 - 1}{3} \\approx 6.362",
        solutionMarkdown:
          "Antiderivative: $\\int e^{3x}\\,dx = \\dfrac{e^{3x}}{3} + C$ (divide by the inner coefficient $3$). Evaluate at the limits: $F(1) - F(0) = \\dfrac{e^3}{3} - \\dfrac{e^0}{3} = \\dfrac{e^3 - 1}{3} \\approx \\dfrac{20.0855 - 1}{3} \\approx 6.362$.",
        hints: [
          "Antiderivative of $e^{3x}$. The chain rule gives $\\dfrac{d}{dx}(e^{3x}) = 3e^{3x}$, so to undo it you divide by $3$: $\\int e^{3x}\\,dx = \\dfrac{e^{3x}}{3} + C$.",
          "Apply the fundamental theorem of calculus: $\\int_0^1 e^{3x}\\,dx = \\big[\\dfrac{e^{3x}}{3}\\big]_0^1 = \\dfrac{e^3}{3} - \\dfrac{e^0}{3} = \\dfrac{e^3 - 1}{3}$.",
          "Convert to decimal: $e^3 \\approx 20.0855$, so $(20.0855 - 1)/3 \\approx 19.0855/3 \\approx 6.362$."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "An *indefinite* integral $\\int f(x)\\,dx$ produces a *family* of antiderivatives, so the constant $+C$ is required. A *definite* integral $\\int_a^b f(x)\\,dx$ produces a single number — the constant cancels in $F(b) - F(a)$, so $+C$ is *not* written.",
        distractors: [
          "A definite integral $\\int_a^b f(x)\\,dx$ must include $+C$ in its answer, because every integral represents a family of antiderivatives.",
          "Neither indefinite nor definite integrals should include $+C$ — the constant is a notational quirk that disappears in any final answer."
        ],
        promptLatex: "\\int f(x)\\,dx \\quad \\text{vs.} \\quad \\int_a^b f(x)\\,dx",
        promptMarkdown:
          "When should the constant of integration $+C$ appear in your final answer?",
        solutionLatex: "+C \\text{ for indefinite only}",
        solutionMarkdown:
          "Indefinite integrals always need $+C$ — they denote the family of all antiderivatives, and every choice of $C$ gives a valid one. Definite integrals are evaluated as $F(b) - F(a)$, where the unknown $C$ cancels: $(F(b) + C) - (F(a) + C) = F(b) - F(a)$.",
        hints: [
          "Indefinite integrals are *functions* (or rather, families of functions). Definite integrals are *numbers*. Which one of these requires a free parameter to describe a whole family?",
          "If $F$ is one antiderivative of $f$, then $F + C$ is another for every constant $C$. So the indefinite integral is the family $\\{F + C : C \\in \\mathbb{R}\\}$ — the $+C$ records the freedom.",
          "For a definite integral, compute $(F(b) + C) - (F(a) + C) = F(b) - F(a)$. The $C$ subtracts out, so it never appears in a definite-integral answer."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "f'(x) = 3x^2 - 2x + 1,\\ \\ f(2) = 3",
        promptMarkdown:
          "Given $f'(x) = 3x^2 - 2x + 1$ and $f(2) = 3$, recover $f(x)$ in three steps.",
        steps: [
          {
            acceptedLatex: [
              "x^3-x^2+x+C",
              "x^3 - x^2 + x + C"
            ],
            hintMarkdown:
              "Integrate term by term using the reverse power rule: $\\int 3x^2\\,dx = x^3$, $\\int -2x\\,dx = -x^2$, $\\int 1\\,dx = x$. Combine all constants of integration into a single $+C$.",
            promptMarkdown:
              "Integrate $f'(x) = 3x^2 - 2x + 1$ to get the general antiderivative $f(x) = ? + C$."
          },
          {
            acceptedLatex: ["-3", "C=-3", "C = -3"],
            hintMarkdown:
              "Substitute $x = 2$ into the general antiderivative: $f(2) = 8 - 4 + 2 + C = 6 + C$. Set this equal to the given value $f(2) = 3$ and solve: $C = 3 - 6 = -3$.",
            promptMarkdown:
              "Use the condition $f(2) = 3$ to solve for $C$. Enter just the value of $C$."
          },
          {
            acceptedLatex: [
              "x^3-x^2+x-3",
              "x^3 - x^2 + x - 3"
            ],
            hintMarkdown:
              "Substitute $C = -3$ back into the general antiderivative $f(x) = x^3 - x^2 + x + C$.",
            promptMarkdown:
              "Write the final $f(x)$ with the specific $C$ value substituted in."
          }
        ],
        solutionLatex: "f(x) = x^3 - x^2 + x - 3",
        solutionMarkdown:
          "General antiderivative: $x^3 - x^2 + x + C$. Plugging in $x=2$ gives $6 + C = 3$, so $C = -3$. Final: $f(x) = x^3 - x^2 + x - 3$. Verify: $f(2) = 8 - 4 + 2 - 3 = 3$ ✓ and $f'(x) = 3x^2 - 2x + 1$ ✓."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\frac13\\ln|3x+1|+C",
          "\\frac{1}{3}\\ln|3x+1|+C",
          "\\frac{1}{3}\\ln(|3x+1|)+C"
        ],
        promptLatex: "\\int \\frac{dx}{3x+1}",
        promptMarkdown:
          "Find $\\displaystyle\\int \\frac{dx}{3x+1}$. Use the rule $\\displaystyle\\int \\frac{1}{ax+b}\\,dx = \\frac{1}{a}\\ln|ax+b| + C$ and include the constant of integration.",
        solutionLatex: "\\frac{1}{3}\\ln|3x+1| + C",
        solutionMarkdown:
          "Pattern: $\\int \\dfrac{1}{ax+b}\\,dx = \\dfrac{1}{a}\\ln|ax+b| + C$. Here $a = 3$ and $b = 1$, so the antiderivative is $\\dfrac{1}{3}\\ln|3x+1| + C$. The $|\\cdot|$ on the logarithm argument is essential because $\\ln$ is only defined for positive arguments — using absolute value lets the formula apply even where $3x+1$ is negative.",
        hints: [
          "$\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$. To handle $\\dfrac{1}{3x+1}$, you need the chain-rule correction: $\\dfrac{d}{dx}\\big(\\ln|3x+1|\\big) = \\dfrac{3}{3x+1}$.",
          "From the chain rule above, to undo the extra factor of $3$, divide by $3$ in the antiderivative: $\\int \\dfrac{1}{3x+1}\\,dx = \\dfrac{1}{3}\\ln|3x+1| + C$.",
          "Always write $\\ln|\\cdot|$ (absolute value) in the antiderivative — the formula is valid for both positive and negative $3x+1$, not just positive."
        ]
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
        acceptedLatex: ["\\frac{11}{3}", "\\frac{11}3", "11/3"],
        promptLatex: "\\int_1^2 (2x^2 - 1)\\,dx",
        promptMarkdown:
          "Find the area of the region between $y = 2x^2 - 1$ and the $x$-axis on the interval $[1, 2]$. Write your answer as an exact fraction.",
        solutionLatex: "\\frac{11}{3}",
        solutionMarkdown:
          "Check the sign: at $x=1$, $f=1>0$; at $x=2$, $f=7>0$ — the curve is above the $x$-axis throughout, so the signed integral equals the geometric area. Antiderivative: $\\frac{2x^3}{3}-x$. Evaluated from $1$ to $2$: $\\big(\\tfrac{16}{3}-2\\big) - \\big(\\tfrac{2}{3}-1\\big) = \\tfrac{10}{3}+\\tfrac{1}{3} = \\tfrac{11}{3}$.",
        hints: [
          "First check that $f(x) = 2x^2 - 1$ stays positive on $[1, 2]$. If so, the area is simply $\\int_1^2 (2x^2-1)\\,dx$ — no absolute value needed.",
          "Find an antiderivative term by term using the reverse power rule: $\\int 2x^2\\,dx = \\tfrac{2x^3}{3}$ and $\\int -1\\,dx = -x$. So $F(x) = \\tfrac{2x^3}{3} - x$.",
          "Evaluate $F(2) - F(1)$: $F(2) = \\tfrac{16}{3} - 2 = \\tfrac{10}{3}$ and $F(1) = \\tfrac{2}{3} - 1 = -\\tfrac{1}{3}$. Subtract: $\\tfrac{10}{3} - (-\\tfrac{1}{3}) = \\tfrac{11}{3}$."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 5.864306,
        promptLatex: "y = x^2 + 1,\\ \\text{from}\\ 0\\ \\text{to}\\ 1,\\ \\text{rotated about the } x\\text{-axis}",
        promptMarkdown:
          "Find the volume of the solid formed by rotating the region between $y = x^2 + 1$ and the $x$-axis on $[0, 1]$ about the $x$-axis. Enter your answer as a decimal to 3 decimal places.",
        solutionLatex: "\\frac{28\\pi}{15} \\approx 5.864",
        solutionMarkdown:
          "Disc method: $V = \\pi \\int_0^1 (x^2+1)^2\\,dx$. Expand: $(x^2+1)^2 = x^4 + 2x^2 + 1$. Integrate: $\\pi\\big[\\tfrac{x^5}{5} + \\tfrac{2x^3}{3} + x\\big]_0^1 = \\pi(\\tfrac{1}{5} + \\tfrac{2}{3} + 1) = \\pi \\cdot \\tfrac{28}{15} \\approx 5.864$.",
        hints: [
          "Use the disc method: $V = \\pi \\int_a^b f(x)^2\\,dx$. Here $f(x) = x^2+1$, $a=0$, $b=1$.",
          "Expand the squared integrand before integrating: $(x^2+1)^2 = x^4 + 2x^2 + 1$. The integral becomes $\\pi\\int_0^1 (x^4 + 2x^2 + 1)\\,dx$.",
          "Antiderivative: $\\tfrac{x^5}{5} + \\tfrac{2x^3}{3} + x$. At $x=1$ this gives $\\tfrac{1}{5} + \\tfrac{2}{3} + 1 = \\tfrac{3+10+15}{15} = \\tfrac{28}{15}$. At $x=0$ it gives $0$. So $V = \\tfrac{28\\pi}{15} \\approx 5.864$."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$V = \\pi\\displaystyle\\int_a^b f(x)^2\\,dx$ — each disc at position $x$ has radius $|f(x)|$, so its area is $\\pi f(x)^2$, and integrating sums the disc volumes.",
        distractors: [
          "$V = \\displaystyle\\int_a^b f(x)\\,dx$ — the signed area between the curve and the $x$-axis is the volume.",
          "$V = 2\\pi\\displaystyle\\int_a^b f(x)\\,dx$ — circumference of a thin ring at height $f(x)$ summed across the interval."
        ],
        promptLatex: "V = ?",
        promptMarkdown:
          "Which formula gives the volume of the solid obtained by rotating the region between $y = f(x)$ and the $x$-axis on $[a, b]$ about the $x$-axis (disc method)?",
        solutionLatex: "V = \\pi\\int_a^b f(x)^2\\,dx",
        solutionMarkdown:
          "Slice the solid perpendicular to the $x$-axis. Each slice is a thin disc of radius $|f(x)|$, area $\\pi f(x)^2$, thickness $dx$. The volume of one disc is $\\pi f(x)^2\\,dx$; integrating from $a$ to $b$ adds them all up.",
        hints: [
          "When the region rotates about the $x$-axis, each cross-section perpendicular to that axis is a circle. What is the radius of the circle at position $x$?",
          "The radius is $|f(x)|$ — the distance from the axis to the curve. So the disc's area is $\\pi \\cdot (\\text{radius})^2 = \\pi f(x)^2$.",
          "Multiply the disc area by the thin thickness $dx$ to get a small volume, then integrate from $a$ to $b$: $V = \\pi\\int_a^b f(x)^2\\,dx$. The other options are confused with the area or circumference formulas."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\int_0^3 e^{-x/3}\\,dx",
        promptMarkdown:
          "Evaluate $\\displaystyle\\int_0^3 e^{-x/3}\\,dx$ in three steps. (This is the area under $y = e^{-x/3}$ from $x = 0$ to $x = 3$ — the curve stays positive throughout, so the integral equals the geometric area.)",
        steps: [
          {
            acceptedLatex: [
              "-3e^{-x/3}",
              "-3e^{-\\frac{x}{3}}"
            ],
            hintMarkdown:
              "$\\int e^{ax}\\,dx = \\dfrac{e^{ax}}{a} + C$. Here the inner coefficient is $a = -1/3$, so divide by $-1/3$ (equivalently, multiply by $-3$): $\\int e^{-x/3}\\,dx = -3 e^{-x/3} + C$.",
            promptMarkdown:
              "Find an antiderivative of $e^{-x/3}$ (the constant of integration cancels in the next step, so don't bother with $+C$)."
          },
          {
            acceptedLatex: [
              "-3e^{-1}+3",
              "3-3e^{-1}",
              "3-\\frac{3}{e}",
              "-3e^{-1} + 3"
            ],
            hintMarkdown:
              "Evaluate $F(x) = -3e^{-x/3}$ at the limits: $F(3) = -3e^{-1}$ and $F(0) = -3e^0 = -3$. Subtract: $F(3) - F(0) = -3e^{-1} - (-3) = 3 - 3e^{-1}$.",
            promptMarkdown:
              "Evaluate the antiderivative at $x = 3$ and $x = 0$, then subtract."
          },
          {
            acceptedLatex: [
              "3-\\frac{3}{e}",
              "3-\\frac3e"
            ],
            hintMarkdown:
              "$e^{-1} = \\dfrac{1}{e}$, so $3e^{-1} = \\dfrac{3}{e}$. Substituting: $3 - 3e^{-1} = 3 - \\dfrac{3}{e}$.",
            promptMarkdown:
              "Rewrite the answer using $e$ in the denominator instead of $e^{-1}$."
          }
        ],
        solutionLatex: "3 - \\frac{3}{e}",
        solutionMarkdown:
          "Antiderivative $-3e^{-x/3}$ (divide by inner coefficient $-1/3$ → multiply by $-3$). Endpoints: $-3e^{-1} - (-3) = 3 - 3e^{-1}$. Final form: $3 - \\dfrac{3}{e} \\approx 3 - 1.104 \\approx 1.896$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 8.377580,
        promptLatex: "y = x,\\ \\text{from } 0 \\text{ to } 2,\\ \\text{rotated about the } x\\text{-axis}",
        promptMarkdown:
          "Find the volume of the cone formed by rotating the region between $y = x$ and the $x$-axis on $[0, 2]$ about the $x$-axis. Enter your answer as a decimal to 3 decimal places.",
        solutionLatex: "\\frac{8\\pi}{3} \\approx 8.378",
        solutionMarkdown:
          "Disc method: $V = \\pi\\int_0^2 x^2\\,dx = \\pi\\big[\\tfrac{x^3}{3}\\big]_0^2 = \\pi \\cdot \\tfrac{8}{3} = \\tfrac{8\\pi}{3} \\approx 8.378$. Geometric check: this is the cone with base radius $2$ and height $2$, volume $\\tfrac{1}{3}\\pi r^2 h = \\tfrac{1}{3}\\pi \\cdot 4 \\cdot 2 = \\tfrac{8\\pi}{3}$ ✓.",
        hints: [
          "Use the disc method $V = \\pi\\int_a^b f(x)^2\\,dx$ with $f(x) = x$, $a = 0$, $b = 2$. The integrand becomes $x^2$.",
          "Integrate $\\pi\\int_0^2 x^2\\,dx$: antiderivative is $\\tfrac{x^3}{3}$. Evaluate at the limits.",
          "$\\pi\\big[\\tfrac{x^3}{3}\\big]_0^2 = \\pi(\\tfrac{8}{3} - 0) = \\tfrac{8\\pi}{3} \\approx 8.378$. Sanity check using the cone formula $\\tfrac{1}{3}\\pi r^2 h$ with $r = 2$, $h = 2$ gives the same answer."
        ]
      })
  ],
  "R11-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["1"],
        promptLatex: "\\log_4 12 - \\log_4 3",
        promptMarkdown:
          "Simplify $\\log_4 12 - \\log_4 3$ to a single number. Enter the value (you do not need to write a fraction).",
        solutionLatex: "1",
        solutionMarkdown:
          "Apply the quotient law: $\\log_4 12 - \\log_4 3 = \\log_4(12/3) = \\log_4 4$. And $\\log_4 4 = 1$ because $4^1 = 4$.",
        hints: [
          "The two terms have the same base ($\\log_4$). Which log law combines $\\log M - \\log N$ into a single logarithm?",
          "Quotient law: $\\log_b M - \\log_b N = \\log_b(M/N)$. Apply it: $\\log_4 12 - \\log_4 3 = \\log_4(12/3) = \\log_4 4$.",
          "$\\log_4 4 = 1$ because $4^1 = 4$ — the exponent that gives $4$ from base $4$ is just $1$."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 72,
        promptLatex: "\\ln x = 3\\ln 2 + 2\\ln 3",
        promptMarkdown:
          "Solve $\\ln x = 3\\ln 2 + 2\\ln 3$ for $x$. Enter $x$ as a single integer.",
        solutionLatex: "72",
        solutionMarkdown:
          "Apply the power law in reverse: $3\\ln 2 = \\ln 8$ and $2\\ln 3 = \\ln 9$. Combine with the product law: $\\ln 8 + \\ln 9 = \\ln 72$. So $\\ln x = \\ln 72$, and by the one-to-one property $x = 72$ (positive, so it's in the log's domain).",
        hints: [
          "The right-hand side has *coefficients × log* terms. Use the power law in reverse to absorb each coefficient as an exponent inside its log: $3\\ln 2 = \\ln(2^3)$, $2\\ln 3 = \\ln(3^2)$.",
          "Combine the two resulting logs using the product law: $\\ln(2^3) + \\ln(3^2) = \\ln(2^3 \\cdot 3^2) = \\ln(8 \\cdot 9) = \\ln 72$.",
          "The equation becomes $\\ln x = \\ln 72$. By the one-to-one property of $\\ln$, $x = 72$. Check the domain: $72 > 0$ ✓."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Use the power law to absorb coefficients into logs, then the product/quotient laws to combine multiple logs into a single $\\ln(\\text{something})$. Finally, apply the one-to-one property: $\\ln A = \\ln B \\Rightarrow A = B$.",
        distractors: [
          "Divide both sides by $\\ln$ to cancel it — $\\ln$ is a function, so it can be cleared algebraically like a common factor.",
          "Drop the $\\ln$ on both sides immediately, before combining any logs, because $\\ln$ is one-to-one."
        ],
        promptLatex: "\\ln x = 3\\ln 2 + 2\\ln 3",
        promptMarkdown:
          "What is the safe procedure for solving $\\ln x = 3\\ln 2 + 2\\ln 3$?",
        solutionLatex: "\\text{combine, then drop } \\ln",
        solutionMarkdown:
          "$\\ln$ is a function, not a multiplicative factor, so you cannot \"divide by $\\ln$\". The correct procedure is to use log laws to combine the right side into a single logarithm, *then* apply the one-to-one property to remove the matching $\\ln$ on each side.",
        hints: [
          "$\\ln$ is a function applied to its argument; it is not a coefficient you can divide both sides by. Which option respects this?",
          "The one-to-one property says $\\ln A = \\ln B \\Rightarrow A = B$. But this only works when each side is a *single* logarithm — you can't drop the logs while the right side is still a sum of three terms.",
          "So the safe procedure is: combine right side using power and product laws → one single $\\ln(\\cdot)$ on each side → then drop logs and equate the arguments."
        ]
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "2^{2x+1} - 17 \\cdot 2^x + 8 = 0",
        promptMarkdown:
          "Solve $2^{2x+1} - 17 \\cdot 2^x + 8 = 0$ in three steps using the substitution $u = 2^x$.",
        steps: [
          {
            acceptedLatex: [
              "2u^2-17u+8=0",
              "2u^2 - 17u + 8 = 0"
            ],
            hintMarkdown:
              "Rewrite $2^{2x+1} = 2 \\cdot 2^{2x} = 2(2^x)^2$. With $u = 2^x$, this is $2u^2$. The middle term $17 \\cdot 2^x$ becomes $17u$. So the equation in $u$ is $2u^2 - 17u + 8 = 0$.",
            promptMarkdown:
              "Substitute $u = 2^x$ and rewrite the equation as a quadratic in $u$."
          },
          {
            acceptedLatex: [
              "u=8,\\frac12",
              "u=8,\\ \\frac{1}{2}",
              "u=\\frac12,8"
            ],
            hintMarkdown:
              "Use the quadratic formula or factor: $2u^2 - 17u + 8 = (2u - 1)(u - 8)$. So $u = 1/2$ or $u = 8$.",
            promptMarkdown:
              "Solve the quadratic $2u^2 - 17u + 8 = 0$ for $u$. Give both roots."
          },
          {
            acceptedLatex: [
              "x=-1,3",
              "x=3,-1",
              "x=-1,\\ 3"
            ],
            hintMarkdown:
              "Reverse the substitution: $2^x = 8 \\Rightarrow x = 3$ (since $2^3 = 8$), and $2^x = 1/2 \\Rightarrow x = -1$ (since $2^{-1} = 1/2$). Both are valid because $2^x > 0$ holds for every real $x$.",
            promptMarkdown:
              "Convert back from $u$ to $x$ using $2^x = u$. Give both solutions."
          }
        ],
        solutionLatex: "x = -1, 3",
        solutionMarkdown:
          "Substitution $u = 2^x$ gives $2u^2 - 17u + 8 = 0$, which factors as $(2u-1)(u-8) = 0$, so $u = 1/2$ or $u = 8$. Back-substitute: $2^x = 1/2 \\Rightarrow x = -1$, $2^x = 8 \\Rightarrow x = 3$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\frac15",
          "\\frac{1}{5}",
          "1/5",
          "0.2"
        ],
        promptLatex: "\\log_x 125 = -3",
        promptMarkdown:
          "Solve $\\log_x 125 = -3$ for $x$. Write your answer as a fraction (e.g. $1/5$).",
        solutionLatex: "x = \\frac{1}{5}",
        solutionMarkdown:
          "Convert log form to exponential form: $\\log_x 125 = -3$ means $x^{-3} = 125$. So $\\dfrac{1}{x^3} = 125$, i.e. $x^3 = \\dfrac{1}{125}$. Take the cube root: $x = \\dfrac{1}{5}$. (Valid base: $1/5 > 0$ and $\\ne 1$ ✓.)",
        hints: [
          "Rewrite the log equation in exponential form. $\\log_x 125 = -3$ says: the base $x$ raised to the power $-3$ equals $125$. So $x^{-3} = 125$.",
          "$x^{-3} = \\dfrac{1}{x^3}$, so $\\dfrac{1}{x^3} = 125$, equivalently $x^3 = \\dfrac{1}{125}$.",
          "Take the cube root: $x = \\sqrt[3]{1/125} = 1/5$. Check the base requirements: $x > 0$ and $x \\ne 1$ — both satisfied by $1/5$."
        ]
      })
  ],
  "R12-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["p(a)", "p(a) "],
        promptLatex: "p(x) \\div (x - a) \\;\\Longrightarrow\\; \\text{remainder} = ?",
        promptMarkdown:
          "By the remainder theorem, what is the remainder when a polynomial $p(x)$ is divided by $x - a$? Express your answer in terms of $p$ and $a$ (e.g. $p(a)$).",
        solutionLatex: "p(a)",
        solutionMarkdown:
          "The division algorithm gives $p(x) = (x - a)\\,q(x) + r$ for some constant $r$. Substituting $x = a$ kills the $(x - a)$ factor and leaves $p(a) = r$. So the remainder equals $p(a)$.",
        hints: [
          "Start from the polynomial division identity: $p(x) = (x - a)\\,q(x) + r$, where $r$ is a constant (because the divisor $x - a$ has degree $1$).",
          "Substitute $x = a$ into both sides. The factor $(x - a)$ becomes $(a - a) = 0$, so the whole $(x-a)\\,q(x)$ term collapses to zero.",
          "What survives on the right side is just $r$ — the remainder. So $p(a) = r$, i.e. the remainder *is* $p(a)$."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 2,
        promptLatex: "p(x) = x^3 - 5x^2 + 10x - 6,\\ \\text{divided by } x - 2",
        promptMarkdown:
          "Find the remainder when $p(x) = x^3 - 5x^2 + 10x - 6$ is divided by $x - 2$. Enter a single number.",
        solutionLatex: "2",
        solutionMarkdown:
          "By the remainder theorem, the remainder is $p(2) = 2^3 - 5(2)^2 + 10(2) - 6 = 8 - 20 + 20 - 6 = 2$.",
        hints: [
          "The divisor is $x - 2$, so by the remainder theorem the remainder equals $p(2)$. No long division needed — just evaluate $p$ at $2$.",
          "Substitute $x = 2$ into $p(x) = x^3 - 5x^2 + 10x - 6$: $p(2) = 2^3 - 5 \\cdot 2^2 + 10 \\cdot 2 - 6$.",
          "Compute: $2^3 = 8$, $5 \\cdot 4 = 20$, $10 \\cdot 2 = 20$. So $p(2) = 8 - 20 + 20 - 6 = 2$. The remainder is $2$."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "$(x - a)$ is a factor of $p(x)$ if and only if $p(a) = 0$. (The factor theorem — a special case of the remainder theorem where the remainder is zero.)",
        distractors: [
          "$(x - a)$ is a factor of $p(x)$ if and only if $p(a) = 1$ — every polynomial divides cleanly when the function value is $1$.",
          "The remainder theorem and factor theorem apply only to quadratic polynomials; for cubics and higher you must use long division."
        ],
        promptLatex: "(x - a) \\mid p(x)?",
        promptMarkdown:
          "Which statement correctly tests whether $(x - a)$ is a factor of a polynomial $p(x)$?",
        solutionLatex: "p(a) = 0",
        solutionMarkdown:
          "The remainder theorem says the remainder on dividing $p(x)$ by $x - a$ is $p(a)$. A divisor is a *factor* exactly when the remainder is zero, so the factor test reduces to checking $p(a) = 0$. This works for polynomials of any degree.",
        hints: [
          "A divisor goes evenly into a dividend when the remainder is zero. The remainder theorem tells you exactly what that remainder is for the divisor $x - a$.",
          "Remainder when dividing by $x - a$ is $p(a)$. So $(x - a)$ divides evenly iff $p(a) = 0$.",
          "The remainder/factor theorems apply to polynomials of *any* degree — not just quadratics. They are the standard way to find rational roots of cubics and higher."
        ]
      })
  ],
  "R13-Q": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "x^5+5x^4y+10x^3y^2+10x^2y^3+5xy^4+y^5",
          "x^5 + 5x^4y + 10x^3y^2 + 10x^2y^3 + 5xy^4 + y^5"
        ],
        promptLatex: "(x + y)^5",
        promptMarkdown:
          "Expand $(x + y)^5$ in full as a polynomial in $x$ and $y$. Write the six terms in descending powers of $x$, separated by $+$ signs.",
        solutionLatex: "x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5",
        solutionMarkdown:
          "Pascal's row at $n = 5$ is $1, 5, 10, 10, 5, 1$. Pair each coefficient with descending powers of $x$ (from $5$ to $0$) and ascending powers of $y$ (from $0$ to $5$): $x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5$.",
        hints: [
          "Use the binomial theorem $(a + b)^n = \\sum_{k=0}^n \\binom{n}{k} a^{n-k} b^k$ with $a = x$, $b = y$, $n = 5$. The expansion has $n + 1 = 6$ terms.",
          "Pascal's row at $n = 5$ is $1, 5, 10, 10, 5, 1$. Build it by adding adjacent entries from row $4 = 1, 4, 6, 4, 1$.",
          "Pair each coefficient with the matching $(x, y)$ powers. The powers of $x$ fall $5, 4, 3, 2, 1, 0$; the powers of $y$ rise $0, 1, 2, 3, 4, 5$; the sum of the two exponents is always $5$."
        ]
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: -15120,
        promptLatex: "(2x^3 - 3)^7",
        promptMarkdown:
          "Find the coefficient of $x^{12}$ in the expansion of $(2x^3 - 3)^7$. Enter a single number (it may be negative).",
        solutionLatex: "-15120",
        solutionMarkdown:
          "General term: $\\binom{7}{k}(2x^3)^{7-k}(-3)^k = \\binom{7}{k} \\cdot 2^{7-k} \\cdot (-3)^k \\cdot x^{3(7-k)}$. To get $x^{12}$ we need $3(7-k) = 12$, so $k = 3$. Coefficient: $\\binom{7}{3} \\cdot 2^4 \\cdot (-3)^3 = 35 \\cdot 16 \\cdot (-27) = -15120$.",
        hints: [
          "Write the general term of $(2x^3 - 3)^7$ using the binomial theorem with $a = 2x^3$, $b = -3$, $n = 7$. The general term is $\\binom{7}{k}(2x^3)^{7-k}(-3)^k$, and the power of $x$ in it is $3(7-k)$.",
          "Set the power of $x$ equal to the target: $3(7-k) = 12$, which gives $7 - k = 4$, so $k = 3$. That is the only term contributing to $x^{12}$.",
          "Compute the coefficient at $k = 3$: $\\binom{7}{3} \\cdot 2^{7-3} \\cdot (-3)^3 = 35 \\cdot 16 \\cdot (-27) = -15120$. The negative sign comes from the odd power of $-3$."
        ]
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "The general term is $\\binom{n}{k} a^{n-k} b^{k}$: the binomial coefficient $\\binom{n}{k}$, the power of $a$ falls from $n$ down to $0$, and the power of $b$ rises from $0$ up to $n$. The exponents always sum to $n$.",
        distractors: [
          "Every term in $(a + b)^n$ has coefficient $1$, and only the powers of $a$ and $b$ change — Pascal's triangle is unrelated to the binomial expansion.",
          "The general term is $\\binom{n}{k} a^{k} b^{k}$ — the powers of $a$ and $b$ both run from $0$ to $n$ in parallel, and the binomial coefficient sits in front."
        ],
        promptLatex: "(a + b)^n = ?",
        promptMarkdown:
          "Which formula correctly describes the general $k$-th term in the binomial expansion of $(a + b)^n$?",
        solutionLatex: "\\binom{n}{k} a^{n-k} b^{k}",
        solutionMarkdown:
          "Combinatorially, the $k$-th term is formed by picking $b$ from exactly $k$ of the $n$ factors of $(a+b)$ and $a$ from the rest. The number of ways to do that is $\\binom{n}{k}$ (the binomial coefficient), which is exactly the coefficient. Powers: the chosen $b$ contributes $b^k$, the remaining $n-k$ factors contribute $a^{n-k}$.",
        hints: [
          "Combinatorial reasoning: each of the $n$ factors of $(a + b)$ contributes either an $a$ or a $b$. If $k$ of them contribute $b$ (and the rest contribute $a$), what powers do you end up with, and how many ways can you make that choice?",
          "Choosing $k$ factors out of $n$ to provide $b$ can be done in $\\binom{n}{k}$ ways. Each such choice contributes $a^{n-k} b^k$ — note the *opposite* exponents.",
          "Sanity check via the exponent sum: the powers of $a$ and $b$ in any term must add up to $n$ (you have exactly $n$ factors). Options with parallel-rising exponents would give $a^k b^k$ and break that sum."
        ]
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
