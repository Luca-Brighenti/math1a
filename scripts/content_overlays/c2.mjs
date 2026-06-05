import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("C2 manual authored exam-quality pass");

export const C2_AUTHORED_OVERLAYS = {
  "C2.1-D#166": overlay({
    lessonTitle: "C2.1 Limits at Infinity and Large-x Behaviour",
    lessonBodyLatex: "\\lim_{x\\to\\infty}f(x)=L",
    lessonBodyMarkdown:
      "A limit at infinity is not about reaching a destination.\n\n" +
      "It is about finding a system's permanent steady state.\n\n" +
      "As the input $x$ grows large, the small, fast-changing parts of $f(x)$ fade out, and only the dominant term that controls its long-run value is left.\n\n" +
      "$$\\lim_{x\\to\\infty}f(x)=L$$\n\n" +
      "means the values of $f(x)$ settle as close as you like to the steady-state level $L$.\n\n" +
      "To evaluate an unbounded limit, type the target as `infinity` or `-infinity` with absolutely no spaces.\n\n" +
      "This is how engineers read the long-run behaviour of a system once its start-up transients have decayed away.",
    visualDirective:
      "Drag the tracking node far out along the horizontal timeline. Watch the HUD auto-scale, showing how the chaotic initial oscillations flatten out as the system locks onto its permanent steady-state cruise altitude.",
    workedExampleTitle: "Read a horizontal asymptote from a formula",
    promptMarkdown: "Find $\\lim_{x\\to\\infty}\\frac{3x+1}{x+5}$.",
    stepsMarkdown: [
      "For large $x$, the highest powers dominate the numerator and denominator.",
      "Divide top and bottom by $x$ to get $\\frac{3+1/x}{1+5/x}$.",
      "As $x\\to\\infty$, the terms $1/x$ and $5/x$ approach $0$."
    ],
    conclusionMarkdown:
      "The limit is $3$, so $y=3$ is the right-hand horizontal asymptote."
  }),

  "C2.1-T#167": overlay({
    lessonTitle: "C2.1 Basic Rules for Limits at Infinity",
    lessonBodyLatex:
      "\\lim_{x\\to\\infty}(f(x)+g(x))=\\lim_{x\\to\\infty}f(x)+\\lim_{x\\to\\infty}g(x)",
    lessonBodyMarkdown:
      "Limit laws at infinity let you combine already-known finite limits. If\n\n$$\\lim_{x\\to\\infty}f(x)=L\\qquad\\text{and}\\qquad\\lim_{x\\to\\infty}g(x)=M,$$\n\nthen sums, differences, scalar multiples, and products behave as expected. Quotients also work when the denominator limit is non-zero:\n\n$$\\lim_{x\\to\\infty}\\frac{f(x)}{g(x)}=\\frac{L}{M}\\quad(M\\ne0).$$\n\nThe trap is applying these rules before removing an indeterminate form.",
    workedExampleTitle: "Use finite limit laws",
    promptMarkdown:
      "Suppose $\\lim_{x\\to\\infty}f(x)=2$ and $\\lim_{x\\to\\infty}g(x)=-1$. Find $\\lim_{x\\to\\infty}(3f(x)-g(x))$.",
    stepsMarkdown: [
      "Use the scalar multiple rule on $3f(x)$.",
      "Use the difference rule for $3f(x)-g(x)$.",
      "Substitute the known limits: $3(2)-(-1)$."
    ],
    conclusionMarkdown: "The limit is $7$."
  }),

  "C2.1-T#168": overlay({
    lessonTitle: "C2.1 Pinching Theorem at Infinity",
    lessonBodyLatex:
      "g(x)\\le f(x)\\le h(x),\\quad \\lim_{x\\to\\infty}g(x)=\\lim_{x\\to\\infty}h(x)=L",
    lessonBodyMarkdown:
      "The pinching theorem is used when a function is hard to evaluate directly but can be trapped between two simpler functions. If eventually\n\n$$g(x)\\le f(x)\\le h(x)$$\n\nand\n\n$$\\lim_{x\\to\\infty}g(x)=\\lim_{x\\to\\infty}h(x)=L,$$\n\nthen $\\lim_{x\\to\\infty}f(x)=L$. The word eventually matters: the inequalities only need to hold for all sufficiently large $x$.",
    workedExampleTitle: "Pinch an oscillating expression",
    promptMarkdown: "Find $\\lim_{x\\to\\infty}\\frac{\\sin x}{x}$.",
    stepsMarkdown: [
      "Use $-1\\le\\sin x\\le1$.",
      "For $x>0$, divide by $x$ to get $-1/x\\le\\sin x/x\\le1/x$.",
      "Both bounding functions tend to $0$ as $x\\to\\infty$."
    ],
    conclusionMarkdown:
      "By the pinching theorem, $\\lim_{x\\to\\infty}\\frac{\\sin x}{x}=0$."
  }),

  "C2.1-T#169": overlay({
    lessonTitle: "C2.1 Rational Growth Comparisons",
    lessonBodyLatex: "\\lim_{x\\to\\infty}\\frac{a_nx^n+\\cdots}{b_mx^m+\\cdots}",
    lessonBodyMarkdown:
      "For rational functions at infinity, compare the highest powers of $x$. Divide numerator and denominator by the highest power in the denominator. If the numerator has lower degree, the limit is $0$. If the degrees are equal, the limit is the ratio of leading coefficients. If the numerator has higher degree, the function usually diverges instead of approaching a finite number.",
    workedExampleTitle: "Compare leading degrees",
    promptMarkdown: "Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2-x+1}{5x^2+3}$.",
    stepsMarkdown: [
      "The top and bottom both have degree $2$.",
      "Divide by $x^2$ to get $\\frac{2-1/x+1/x^2}{5+3/x^2}$.",
      "The lower-power terms vanish as $x\\to\\infty$."
    ],
    conclusionMarkdown: "The limit is $\\frac25$."
  }),

  "C2.1-T#170": overlay({
    lessonTitle: "C2.1 Difference Forms and Rationalisation",
    lessonBodyLatex: "\\sqrt{x^2+x}-x",
    lessonBodyMarkdown:
      "Differences such as $\\infty-\\infty$ are indeterminate. The usual C2 move is to transform the expression before taking the limit. For square-root differences, multiply by the conjugate:\n\n$$\\sqrt{x^2+x}-x=\\frac{(x^2+x)-x^2}{\\sqrt{x^2+x}+x}=\\frac{x}{\\sqrt{x^2+x}+x}.$$\n\nAfter the transformation, divide by the dominant power of $x$.",
    workedExampleTitle: "Rationalise a root difference",
    promptMarkdown: "Find $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
    stepsMarkdown: [
      "Multiply by the conjugate $\\sqrt{x^2+x}+x$.",
      "Simplify the numerator to $x$.",
      "Divide numerator and denominator by $x$."
    ],
    conclusionMarkdown:
      "The expression becomes $\\frac{1}{\\sqrt{1+1/x}+1}$, so the limit is $\\frac12$."
  }),

  "C2.1-T#171": overlay({
    lessonTitle: "C2.1 Indeterminate Forms",
    lessonBodyLatex:
      "\\frac{\\infty}{\\infty},\\quad \\infty-\\infty,\\quad \\frac{0}{0}",
    lessonBodyMarkdown:
      "An indeterminate form is a warning that the limit laws do not yet decide the answer. Common forms in C2 include\n\n$$\\frac{\\infty}{\\infty},\\qquad \\infty-\\infty,\\qquad \\frac00.$$\n\nThey do not all mean the same answer. They mean the expression must be simplified, compared, rationalised, factored, or squeezed before evaluation.",
    workedExampleTitle: "Recognise before evaluating",
    promptMarkdown:
      "Explain why $\\lim_{x\\to\\infty}\\left(\\sqrt{x^2+1}-x\\right)$ should not be evaluated by saying $\\infty-\\infty=0$.",
    stepsMarkdown: [
      "Both terms grow without bound.",
      "The displayed form is $\\infty-\\infty$, which is indeterminate.",
      "Rationalise before taking the limit."
    ],
    conclusionMarkdown:
      "The expression equals $\\frac{1}{\\sqrt{x^2+1}+x}$ and tends to $0$."
  }),

  "C2.1-H#172": overlay({
    lessonTitle: "C2.1 Theorem Family for Infinity Limits",
    lessonBodyLatex: "\\lim_{x\\to\\infty}f(x)=L,\\quad \\lim_{x\\to\\infty}g(x)=M",
    lessonBodyMarkdown:
      "The C2 theorem toolkit at infinity has two roles. Limit laws combine functions whose limits are already known. The pinching theorem proves a limit by trapping a function between two functions with the same limit. Indeterminate-form work sits before these theorems: transform the expression until the theorem hypotheses are actually available.",
    workedExampleTitle: "Choose the theorem before computing",
    promptMarkdown:
      "For $-1/x\\le f(x)\\le1/x$, identify the theorem and find $\\lim_{x\\to\\infty}f(x)$.",
    stepsMarkdown: [
      "The function is trapped between two bounding functions.",
      "Both $-1/x$ and $1/x$ tend to $0$.",
      "The relevant theorem is the pinching theorem."
    ],
    conclusionMarkdown: "The limit is $0$ by the pinching theorem."
  }),

  "C2.1-C#173": overlay({
    lessonTitle: "C2.1 Worked Limit Patterns at Infinity",
    lessonBodyLatex:
      "\\text{dominant terms}\\quad\\text{rationalisation}\\quad\\text{pinching}",
    lessonBodyMarkdown:
      "Most C2 infinity-limit computations fall into one of three exam patterns: compare dominant powers, rationalise a difference, or apply the pinching theorem. A clean solution names the pattern first, then performs the algebra that makes the limit law valid.",
    workedExampleTitle: "Pick the right infinity-limit method",
    promptMarkdown: "Evaluate $\\lim_{x\\to\\infty}\\frac{x\\cos x}{x^2+1}$.",
    stepsMarkdown: [
      "Since $-1\\le\\cos x\\le1$, multiply by $x/(x^2+1)$ for large positive $x$.",
      "This gives $-\\frac{x}{x^2+1}\\le\\frac{x\\cos x}{x^2+1}\\le\\frac{x}{x^2+1}$.",
      "Both bounds tend to $0$."
    ],
    conclusionMarkdown: "The limit is $0$ by pinching."
  }),

  "C2.2-D#174": overlay({
    lessonTitle: "C2.2 Epsilon-M Definition of a Limit at Infinity",
    lessonBodyLatex:
      "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
    lessonBodyMarkdown:
      "Formal limit proofs are just manufacturing tolerance contracts.\n\n" +
      "Epsilon is the strict error margin your customer demands on the final product.\n\n" +
      "The threshold $M$ is the input cut-off you calibrate to: pick it far enough out and every later input stays in spec.\n\n" +
      "Calibrate it correctly and the system can never breach the customer's accepted error threshold.\n\n" +
      "$$\\forall\\epsilon>0\\ \\exists M\\ \\text{such that}\\ x>M\\Rightarrow|f(x)-L|<\\epsilon.$$\n\n" +
      "The contract reads in that order — the customer names $\\epsilon$ first, then you find a threshold that honours it.\n\n" +
      "When you type the conditions, use the exact comparison operators `<`, `>`, `<=`, `>=`, and wrap distances in `abs(...)` for absolute-value boundaries.\n\n" +
      "This is the same discipline as holding a machined part inside its quality-control tolerance band.",
    visualDirective:
      "Adjust the epsilon error-margin slider on the vertical axis to shrink the target output band. Watch the delta safety-zone automatically tighten on the horizontal axis to guarantee the signal stays within specification.",
    workedExampleTitle: "Decode the quantifiers",
    promptMarkdown:
      "In the definition of $\\lim_{x\\to\\infty}f(x)=L$, what must be true after $x>M$?",
    stepsMarkdown: [
      "Start with an arbitrary tolerance $\\epsilon>0$.",
      "Choose a threshold $M$.",
      "For every $x>M$, the output must stay in the band around $L$."
    ],
    conclusionMarkdown: "The required inequality is $|f(x)-L|<\\epsilon$."
  }),

  "C2.2-C#175": overlay({
    lessonTitle: "C2.2 Geometric Meaning of Epsilon Bands",
    lessonBodyLatex: "L-\\epsilon<f(x)<L+\\epsilon",
    lessonBodyMarkdown:
      "The inequality\n\n$$|f(x)-L|<\\epsilon$$\n\nmeans the graph lies inside the horizontal strip\n\n$$L-\\epsilon<f(x)<L+\\epsilon.$$\n\nThe definition asks for a vertical strip target first, then a horizontal threshold $M$ that makes the right-hand tail of the graph stay inside that target.",
    workedExampleTitle: "Find a threshold for a strip",
    promptMarkdown:
      "For $f(x)=1/x$ and $L=0$, find a suitable $M$ when $\\epsilon=0.01$.",
    stepsMarkdown: [
      "The condition is $|1/x-0|<0.01$.",
      "For $x>0$, this is $1/x<0.01$.",
      "Solving gives $x>100$."
    ],
    conclusionMarkdown: "A valid threshold is $M=100$."
  }),

  "C2.3-P#176": overlay({
    lessonTitle: "C2.3 Proving Limits from the Definition",
    lessonBodyLatex: "|f(x)-L|<\\epsilon",
    lessonBodyMarkdown:
      "A limit proof is you signing the tolerance contract and proving you can meet it.\n\n" +
      "Epsilon is the error margin the customer hands you; you do not get to choose it.\n\n" +
      "Your job is to calibrate the input safety-zone — the threshold — that guarantees the output never breaches that margin.\n\n" +
      "$$|f(x)-L|<\\epsilon.$$\n\n" +
      "Work it backwards first: start from the demanded inequality and reduce it to a plain condition on the input.\n\n" +
      "Then present it forwards — let $\\epsilon>0$ be given, name the threshold, and show the margin always holds.\n\n" +
      "Type every comparison with the exact operators `<`, `>`, `<=`, `>=`, and format distance bounds as `abs(...)`.\n\n" +
      "That is precisely how an engineer certifies a process will stay inside spec for every part it produces.",
    visualDirective:
      "Adjust the epsilon error-margin slider on the vertical axis to shrink the target output band. Watch the delta safety-zone automatically tighten on the horizontal axis to guarantee the signal stays within specification.",
    workedExampleTitle: "Prove a reciprocal limit",
    promptMarkdown: "Prove $\\lim_{x\\to\\infty}\\frac1x=0$.",
    stepsMarkdown: [
      "We need $|1/x-0|<\\epsilon$.",
      "For $x>0$, this is $1/x<\\epsilon$.",
      "It is enough to require $x>1/\\epsilon$."
    ],
    conclusionMarkdown: "Choose $M=1/\\epsilon$. If $x>M$, then $|1/x-0|<\\epsilon$."
  }),

  "C2.3-C#177": overlay({
    lessonTitle: "C2.3 Constructing Epsilon-M Proofs",
    lessonBodyLatex: "M=\\max\\{1,1/\\epsilon\\}",
    lessonBodyMarkdown:
      "For rational or reciprocal functions, choose $M$ large enough to make every denominator estimate legal. It is common to use a maximum such as\n\n$$M=\\max\\{1,1/\\epsilon\\}$$\n\nso the proof can say both $x>1$ and $x>1/\\epsilon$ when needed.",
    workedExampleTitle: "Handle a denominator estimate",
    promptMarkdown: "Prove $\\lim_{x\\to\\infty}\\frac{2}{x+1}=0$.",
    stepsMarkdown: [
      "For $x>0$, $x+1>x$, so $0<\\frac{2}{x+1}<\\frac2x$.",
      "It is enough to force $2/x<\\epsilon$.",
      "Choose $M=2/\\epsilon$."
    ],
    conclusionMarkdown: "If $x>M$, then $\\left|\\frac{2}{x+1}-0\\right|<\\epsilon$."
  }),

  "C2.4-P#178": overlay({
    lessonTitle: "C2.4 Proofs of Basic Limit Laws",
    lessonBodyLatex: "\\frac{\\epsilon}{2}+\\frac{\\epsilon}{2}=\\epsilon",
    lessonBodyMarkdown:
      "Picture tracking a chaotic, highly erratic signal wave through a narrow canyon.\n\n" +
      "The squeeze theorem traps that unpredictable signal between two unyielding guide rails.\n\n" +
      "A rigid concrete ceiling function sits above it, and a solid floor function sits below it.\n\n" +
      "When those two outer boundaries compress together and pinch at a single doorway, the trapped signal has no structural choice.\n\n" +
      "It is forced through that exact same coordinate gate.\n\n" +
      "$$g(x)\\le f(x)\\le h(x),\\quad \\lim g=\\lim h=L\\ \\Rightarrow\\ \\lim f=L.$$\n\n" +
      "When you type a squeezed expression, keep the algebra parser-safe — use an explicit `*` for every multiplication and write square roots as `sqrt(...)`.\n\n" +
      "Format the bounding constraints cleanly with `<=` and `>=` so the inequality chain reads correctly.\n\n" +
      "This trapping idea is useful whenever a quantity is hard to compute directly but easy to bound above and below by two simpler quantities that meet at the same value.",
    visualDirective:
      "Drag the domain selector forward along the timeline. Watch how the golden ceiling function and the dark blue floor function aggressively pinch inward. See how the chaotic, oscillating wave is completely starved of space until it is physically crushed into the target coordinate gate.",
    workedExampleTitle: "Prove the sum law structure",
    promptMarkdown:
      "If $f(x)\\to L$ and $g(x)\\to M$ as $x\\to\\infty$, outline why $f(x)+g(x)\\to L+M$.",
    stepsMarkdown: [
      "Use the triangle inequality to split the error.",
      "Make $|f(x)-L|<\\epsilon/2$ and $|g(x)-M|<\\epsilon/2$.",
      "Take the larger of the two required thresholds."
    ],
    conclusionMarkdown:
      "The total error is less than $\\epsilon/2+\\epsilon/2=\\epsilon$."
  }),

  "C2.4-H#179": overlay({
    lessonTitle: "C2.4 Algebraic Limit Laws and Order Law",
    lessonBodyLatex:
      "\\lim(f\\pm g)=L\\pm M,\\quad \\lim(fg)=LM,\\quad \\lim\\frac fg=\\frac LM",
    lessonBodyMarkdown:
      "The theorem family includes sum, difference, scalar multiple, product, quotient, and order-preserving laws. The quotient law requires the denominator limit to be non-zero. The order law says that if $f(x)\\le g(x)$ eventually and both limits exist, then the limiting values keep the same order.",
    workedExampleTitle: "Check a quotient-law hypothesis",
    promptMarkdown:
      "If $f(x)\\to3$ and $g(x)\\to0$, can the quotient law alone find $\\lim f(x)/g(x)$?",
    stepsMarkdown: [
      "The quotient law requires the denominator limit to be non-zero.",
      "Here the denominator limit is $0$.",
      "The theorem does not apply."
    ],
    conclusionMarkdown: "More information is needed; the quotient law alone is invalid."
  }),

  "C2.5-D#180": overlay({
    lessonTitle: "C2.5 One-Sided, Two-Sided, and Continuity Limits",
    lessonBodyLatex:
      "\\lim_{x\\to a}f(x)=L\\iff \\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)",
    lessonBodyMarkdown:
      "An indeterminate form like 0/0 is an unresolved drag race.\n\n" +
      "The numerator is trying to collapse the system to zero while the denominator is trying to blow it wide open.\n\n" +
      "To resolve it, you inspect the bridge joints of the function.\n\n" +
      "The path approaching from the left hemisphere and the path approaching from the right hemisphere must target the exact same height.\n\n" +
      "$$\\lim_{x\\to a}f(x)=L\\iff \\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x).$$\n\n" +
      "If the two approaches miss each other, the bridge snaps — a step-discontinuity opens at the joint.\n\n" +
      "Declare the directional approach explicitly, and output the raw word `undefined` when the left and right trajectories fail to match.\n\n" +
      "This is exactly how engineers test a structural joint or a switching circuit for a clean, continuous connection.",
    visualDirective:
      "Activate the left-hand and right-hand approach sliders independently. Notice how the left track and the right track target completely mismatched coordinate heights at the joint boundary, causing the structural connection to fail.",
    workedExampleTitle: "Compare one-sided limits",
    promptMarkdown:
      "For $f(x)=\\begin{cases}1,&x<0\\\\2,&x\\ge0\\end{cases}$, decide whether $\\lim_{x\\to0}f(x)$ exists.",
    stepsMarkdown: [
      "The left-hand limit is $1$.",
      "The right-hand limit is $2$.",
      "The one-sided limits are not equal."
    ],
    conclusionMarkdown: "The two-sided limit does not exist."
  }),

  "C2.5-T#181": overlay({
    lessonTitle: "C2.5 Left-Hand, Right-Hand, and Two-Sided Limits",
    lessonBodyLatex: "\\lim_{x\\to a^-}f(x),\\quad \\lim_{x\\to a^+}f(x)",
    lessonBodyMarkdown:
      "One-sided notation records the direction of approach. The symbol $x\\to a^-$ means values less than $a$ approach $a$; $x\\to a^+$ means values greater than $a$ approach $a$. A two-sided limit can only be claimed after both sides have been checked.",
    workedExampleTitle: "Use direction of approach",
    promptMarkdown: "Find the one-sided limits of $f(x)=|x|/x$ at $0$.",
    stepsMarkdown: [
      "For $x>0$, $|x|/x=1$.",
      "For $x<0$, $|x|/x=-1$.",
      "The two one-sided limits differ."
    ],
    conclusionMarkdown:
      "$\\lim_{x\\to0^+}|x|/x=1$, $\\lim_{x\\to0^-}|x|/x=-1$, so the two-sided limit does not exist."
  }),

  "C2.5-T#182": overlay({
    lessonTitle: "C2.5 Limits and Continuous Functions",
    lessonBodyLatex: "\\lim_{x\\to a}f(x)=f(a)",
    lessonBodyMarkdown:
      "For a continuous function, limits can be evaluated by substitution:\n\n$$\\lim_{x\\to a}f(x)=f(a).$$\n\nPolynomials are continuous everywhere, and rational functions are continuous where their denominators are non-zero. This rule is powerful only after the function is known to be continuous at the point.",
    workedExampleTitle: "Use continuity by substitution",
    promptMarkdown: "Find $\\lim_{x\\to2}(x^2+3x)$.",
    stepsMarkdown: [
      "The function is a polynomial, so it is continuous everywhere.",
      "Substitute $x=2$.",
      "Compute $2^2+3(2)$."
    ],
    conclusionMarkdown: "The limit is $10$."
  }),

  "C2.5-T#183": overlay({
    lessonTitle: "C2.5 Rules for Limits at a Point",
    lessonBodyLatex:
      "\\lim_{x\\to a}(f(x)g(x))=\\left(\\lim_{x\\to a}f(x)\\right)\\left(\\lim_{x\\to a}g(x)\\right)",
    lessonBodyMarkdown:
      "Pointwise limit laws mirror the rules at infinity. Once $f(x)\\to L$ and $g(x)\\to M$ as $x\\to a$, you can combine them using sums, differences, scalar multiples, products, and quotients when $M\\ne0$. The main exam trap is using the quotient rule when the denominator limit is zero.",
    workedExampleTitle: "Apply pointwise laws",
    promptMarkdown:
      "If $\\lim_{x\\to a}f(x)=4$ and $\\lim_{x\\to a}g(x)=2$, find $\\lim_{x\\to a}\\frac{f(x)-g(x)}{g(x)}$.",
    stepsMarkdown: [
      "Use the difference law in the numerator.",
      "Check the denominator limit is $2\\ne0$.",
      "Apply the quotient law."
    ],
    conclusionMarkdown: "The limit is $\\frac{4-2}{2}=1$."
  }),

  "C2.5-H#184": overlay({
    lessonTitle: "C2.5 Composition, Substitution, and Pinching at a Point",
    lessonBodyLatex:
      "g(x)\\le f(x)\\le h(x),\\quad \\lim_{x\\to a}g(x)=\\lim_{x\\to a}h(x)=L",
    lessonBodyMarkdown:
      "The pointwise theorem family includes algebraic limit laws, continuous-function substitution, continuous composition, and the pinching theorem. Composition needs the outside function to be continuous at the limiting value. Pinching works near $a$ when the inequalities hold for $x$ sufficiently close to $a$.",
    workedExampleTitle: "Pinch near a point",
    promptMarkdown: "Use pinching to find $\\lim_{x\\to0}x\\sin(1/x)$.",
    stepsMarkdown: [
      "Use $-1\\le\\sin(1/x)\\le1$.",
      "Multiply by $|x|$ in the equivalent bound $-|x|\\le x\\sin(1/x)\\le |x|$.",
      "Both $-|x|$ and $|x|$ tend to $0$ as $x\\to0$."
    ],
    conclusionMarkdown: "The limit is $0$ by the pinching theorem."
  }),

  "C2.5-C#185": overlay({
    lessonTitle: "C2.5 Worked Point-Limit Examples",
    lessonBodyLatex: "\\frac{x^2-1}{x-1}=x+1\\quad(x\\ne1)",
    lessonBodyMarkdown:
      "Point-limit examples often involve substitution, one-sided comparison, cancellation of a removable factor, or pinching. When a formula is undefined at the target point, simplify only for nearby $x$, keep the excluded point in mind, and then take the limit.",
    workedExampleTitle: "Remove a factor before the limit",
    promptMarkdown: "Find $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
    stepsMarkdown: [
      "Factor $x^2-1=(x-1)(x+1)$.",
      "For $x\\ne1$, cancel the common factor.",
      "The nearby expression is $x+1$."
    ],
    conclusionMarkdown:
      "The limit is $2$, even though the original expression is undefined at $x=1$."
  }),

  "C2.6-A#186": overlay({
    lessonTitle: "C2.6 Maple Syntax for Limit Exploration",
    lessonBodyLatex: "\\texttt{limit}(f(x),x=a)",
    lessonBodyMarkdown:
      "The Maple limit engine is a rigid execution terminal.\n\n" +
      "It does not guess your intent.\n\n" +
      "You must explicitly tell the engine which variable is moving.\n\n" +
      "You must state where that variable is targeting.\n\n" +
      "And you must say whether the approach is restricted to one directional hemisphere.\n\n" +
      "$$\\texttt{limit}(f(x),x=a)\\quad\\text{and}\\quad \\texttt{limit}(f(x),x=a,\\texttt{left}).$$\n\n" +
      "Type the target as `infinity` for an unbounded limit, and add `left` or `right` to lock the approach to one side.\n\n" +
      "This is the same precision that lets engineers automate limit and stability checks inside symbolic scripting tools.",
    visualDirective:
      "Review the syntax macro chart below. Practice formatting directional limits and indeterminate fractions inside the interactive code console before pushing the script to the evaluator.",
    workedExampleTitle: "Pair software output with reasoning",
    promptMarkdown:
      "What should you check after software reports a two-sided limit for a piecewise expression?",
    stepsMarkdown: [
      "Check the left-hand and right-hand rules near the joining point.",
      "Confirm the function is defined where continuity is being claimed.",
      "Use the software output as a check, not as the proof."
    ],
    conclusionMarkdown:
      "For C2, software is useful only when paired with one-sided and domain reasoning."
  }),

  "C2.P-Q#187": overlay({
    lessonTitle: "C2.P Chapter 2 Exam Practice Checklist",
    lessonBodyLatex:
      "\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}",
    lessonBodyMarkdown:
      "Real engineering limits do not happen in isolation.\n\n" +
      "Chapter 2 practice is a capstone synthesis space.\n\n" +
      "Steady-state asymptotes, structural tolerance proofs, and piecewise bridge joints all collide here.\n\n" +
      "Together they evaluate the absolute stability of a complex system.\n\n" +
      "$$\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}.$$\n\n" +
      "Name the form first — infinity limit, point limit, one-sided limit, indeterminate form, or proof — then pick the matching method.\n\n" +
      "Keep your terminal entries exact: `infinity` with no spaces, `abs(...)` for distances, `<=` and `>=` for bounds, and `undefined` when a limit genuinely breaks.\n\n" +
      "This is how an engineer maps the full operational envelope of a system before signing off on it.",
    visualDirective:
      "Utilize the master telemetry canvas below to cross-examine how the limits at infinity and the local point discontinuities interact to map the entire operational envelope of the function.",
    workedExampleTitle: "Classify a mixed limit problem",
    promptMarkdown:
      "Describe the method for $\\lim_{x\\to\\infty}\\left(\\sqrt{x^2+x}-x\\right)$.",
    stepsMarkdown: [
      "The expression has the form $\\infty-\\infty$.",
      "Choose rationalisation using the conjugate.",
      "After rationalising, divide by the dominant power of $x$."
    ],
    conclusionMarkdown: "The limit is $\\frac12$, and the method is rationalisation."
  })
};
