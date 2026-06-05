import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("A3 manual authored exam-quality pass");

export const A3_AUTHORED_OVERLAYS = {
  "A3.1-T#065": overlay({
    lessonTitle: "A3.1 Number Systems and Why Complex Numbers Are Needed",
    lessonBodyLatex:
      "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}",
    lessonBodyMarkdown:
      "The number systems grow when old systems cannot solve natural equations. The nesting is\n\n$$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}.$$\n\nComplex numbers extend real numbers so equations such as $x^2+1=0$ have solutions. In this chapter, the extension is not optional background: it lets algebra, geometry, trigonometry, and polynomials use one consistent number system.",
    workedExampleTitle: "Classify numbers by system",
    promptMarkdown:
      "Classify $-3$, $\\frac{2}{5}$, $\\sqrt{2}$, and $2+3i$ by the smallest usual number system containing each.",
    stepsMarkdown: [
      "$-3$ is an integer, so it is in $\\mathbb{Z}$.",
      "$\\frac{2}{5}$ is rational, so it is in $\\mathbb{Q}$.",
      "$\\sqrt2$ is real but not rational, so it is in $\\mathbb{R}$.",
      "$2+3i$ is complex and non-real, so it is in $\\mathbb{C}$."
    ],
    conclusionMarkdown:
      "The exam move is to identify the smallest useful system, then use the larger nesting only when needed."
  }),

  "A3.1-D#066": overlay({
    lessonTitle: "A3.1 Nested Number Systems and Closure",
    lessonBodyLatex: "i^2=-1",
    lessonBodyMarkdown:
      "A number system is useful when it is closed under the operations being used. Real numbers are not closed under solving every polynomial equation, because $x^2=-1$ has no real solution. Complex numbers repair this by introducing $i$ with\n\n$$i^2=-1.$$\n\nEvery real number is also complex, since $a=a+0i$.",
    workedExampleTitle: "Explain the closure motivation",
    promptMarkdown: "Why does $x^2+1=0$ motivate the complex numbers?",
    stepsMarkdown: [
      "Rewrite the equation as $x^2=-1$.",
      "No real number has square $-1$.",
      "Introduce $i$ with $i^2=-1$.",
      "Then $x=i$ and $x=-i$ solve the equation in $\\mathbb{C}$."
    ],
    conclusionMarkdown:
      "Complex numbers are introduced so algebraic equations that fail over $\\mathbb{R}$ can be solved."
  }),

  "A3.2-T#067": overlay({
    lessonTitle: "A3.2 The Imaginary Unit and Standard Form",
    lessonBodyLatex: "z=a+bi",
    lessonBodyMarkdown:
      "Forget the word 'imaginary' — there is nothing fake about these numbers.\n\n" +
      "A complex number is just a 2D coordinate on a radar screen.\n\n" +
      "The real part is your horizontal axis — straightforward forward progress.\n\n" +
      "The imaginary unit $i$ is not a math error; it is a strict 90-degree rotational command.\n\n" +
      "$$z=a+bi,\\qquad i^2=-1.$$\n\n" +
      "Multiplying by $i$ rotates a coordinate a perfect quarter-turn around the screen.\n\n" +
      "In a Maple-style terminal, the imaginary unit is a capital `I` — never lowercase `i` — and you read parts with `Re(z)` and `Im(z)`.\n\n" +
      "Engineers use exactly this idea to describe AC circuits, with one part for resistance and one for the phase.",
    visualDirective:
      "Drag the complex coordinate node around the radar grid, then multiply by i and watch the whole vector snap a clean 90 degrees counter-clockwise.",
    workedExampleTitle: "Read real and imaginary parts",
    promptMarkdown:
      "For $z=-4+7i$, identify $\\operatorname{Re}(z)$ and $\\operatorname{Im}(z)$.",
    stepsMarkdown: [
      "Compare $z=-4+7i$ with $a+bi$.",
      "The real part is $a=-4$.",
      "The imaginary part is $b=7$."
    ],
    conclusionMarkdown: "$\\operatorname{Im}(z)=7$, not $7i$."
  }),

  "A3.2-D#068": overlay({
    lessonTitle: "A3.2 Definitions of $i$ and $a+bi$",
    lessonBodyLatex: "i^2=-1",
    lessonBodyMarkdown:
      "The imaginary unit is defined by $i^2=-1$. Powers of $i$ repeat every four powers:\n\n$$i^0=1,\\quad i^1=i,\\quad i^2=-1,\\quad i^3=-i,\\quad i^4=1.$$\n\nThis cycle is the quickest way to simplify powers of $i$.",
    workedExampleTitle: "Simplify a power of $i$",
    promptMarkdown: "Simplify $i^{37}$.",
    stepsMarkdown: [
      "Powers of $i$ repeat modulo 4.",
      "Since $37=4\\cdot9+1$, $i^{37}=i^1$.",
      "Therefore $i^{37}=i$."
    ],
    conclusionMarkdown: "Reduce the exponent modulo 4 before simplifying."
  }),

  "A3.2-C#069": overlay({
    lessonTitle: "A3.2 Standard Form Computations",
    lessonBodyLatex: "i^4=1",
    lessonBodyMarkdown:
      "Introductory complex-number computations ask you to identify real and imaginary parts, rewrite powers of $i$, and express answers in $a+bi$ form. Always finish with real part first and imaginary coefficient second.",
    workedExampleTitle: "Rewrite in standard form",
    promptMarkdown: "Simplify $3i^2-2i^3+5$.",
    stepsMarkdown: [
      "Use $i^2=-1$ and $i^3=-i$.",
      "$3i^2-2i^3+5=3(-1)-2(-i)+5$.",
      "This becomes $2+2i$."
    ],
    conclusionMarkdown: "The final standard form is $2+2i$."
  }),

  "A3.3-T#070": overlay({
    lessonTitle: "A3.3 Complex Arithmetic Rules",
    lessonBodyLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
    lessonBodyMarkdown:
      "Add and subtract complex numbers by combining real parts and imaginary parts. Multiply by expanding and using $i^2=-1$:\n\n$$(a+bi)(c+di)=(ac-bd)+(ad+bc)i.$$\n\nDivision is handled by multiplying top and bottom by the conjugate of the denominator.",
    workedExampleTitle: "Multiply complex numbers",
    promptMarkdown: "Compute $(2+3i)(1-4i)$.",
    stepsMarkdown: [
      "Expand: $2-8i+3i-12i^2$.",
      "Use $i^2=-1$, so $-12i^2=12$.",
      "Combine real and imaginary parts to get $14-5i$."
    ],
    conclusionMarkdown: "The standard-form answer is $14-5i$."
  }),

  "A3.3-H#071": overlay({
    lessonTitle: "A3.3 Arithmetic Laws for Complex Numbers",
    lessonBodyLatex: "z+w=w+z",
    lessonBodyMarkdown:
      "Complex addition and multiplication follow the familiar field laws: commutativity, associativity, distributivity, additive inverses, and multiplicative inverses for non-zero numbers. These laws justify ordinary algebraic manipulation, provided $i^2=-1$ is used whenever powers of $i$ appear.",
    workedExampleTitle: "Use distributivity",
    promptMarkdown: "Explain why $z(w+u)=zw+zu$ can be used for complex numbers.",
    stepsMarkdown: [
      "Write $z$, $w$, and $u$ in standard form.",
      "Complex multiplication is defined by real arithmetic plus $i^2=-1$.",
      "Real-number distributivity applies to the expanded components.",
      "Therefore the complex distributive law holds."
    ],
    conclusionMarkdown:
      "The extension to complex numbers preserves the algebraic laws used in polynomial work."
  }),

  "A3.3-C#072": overlay({
    lessonTitle: "A3.3 Arithmetic and Division Examples",
    lessonBodyLatex: "\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}",
    lessonBodyMarkdown:
      "To divide by a complex number, multiply by the conjugate of the denominator:\n\n$$\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}.$$\n\nThis makes the denominator real because $(a+bi)(a-bi)=a^2+b^2$.",
    workedExampleTitle: "Divide complex numbers",
    promptMarkdown: "Write $\\frac{3+2i}{1-i}$ in standard form.",
    stepsMarkdown: [
      "Multiply numerator and denominator by $1+i$.",
      "$\\frac{3+2i}{1-i}=\\frac{(3+2i)(1+i)}{(1-i)(1+i)}$.",
      "The numerator is $1+5i$ and the denominator is $2$.",
      "So the answer is $\\frac12+\\frac52 i$."
    ],
    conclusionMarkdown: "Use the conjugate to force a real denominator."
  }),

  "A3.4-D#073": overlay({
    lessonTitle: "A3.4 Real Part, Imaginary Part, and Conjugate",
    lessonBodyLatex: "\\overline{a+bi}=a-bi",
    lessonBodyMarkdown:
      "A complex number is a 2D coordinate, and its conjugate is a physical mirror reflection.\n\n" +
      "The conjugate flips your vertical altitude upside down across the horizontal ground line.\n\n" +
      "Your forward progress — the real part — stays exactly the same.\n\n" +
      "$$\\overline{a+bi}=a-bi.$$\n\n" +
      "A number multiplied by its own conjugate always lands on a real, non-negative value, since $z\\overline{z}=|z|^2$.\n\n" +
      "In a Maple-style terminal, reflect a number with `conjugate(z)`, and split it with `Re(z)` and `Im(z)`.\n\n" +
      "Engineers rely on this mirror trick whenever they need to undo a phase shift in an AC circuit.",
    visualDirective:
      "Drag the complex coordinate node around the radar grid. Watch the shadow conjugate node perfectly mirror your movements across the horizontal real axis, tracking your exact inverse phase.",
    workedExampleTitle: "Compute a conjugate product",
    promptMarkdown: "For $z=3-4i$, find $\\overline{z}$ and $z\\overline{z}$.",
    stepsMarkdown: [
      "$\\overline{z}=3+4i$.",
      "$z\\overline{z}=(3-4i)(3+4i)$.",
      "This equals $3^2+4^2=25$."
    ],
    conclusionMarkdown: "Conjugate products are real and non-negative."
  }),

  "A3.4-H#074": overlay({
    lessonTitle: "A3.4 Equality by Real and Imaginary Parts",
    lessonBodyLatex: "a+bi=c+di\\iff a=c\\text{ and }b=d",
    lessonBodyMarkdown:
      "Two complex numbers are equal exactly when their real parts and imaginary parts match:\n\n$$a+bi=c+di\\iff a=c\\text{ and }b=d.$$\n\nThis turns complex equations into simultaneous real equations.",
    workedExampleTitle: "Solve using real and imaginary parts",
    promptMarkdown: "If $x+2i=3+yi$, find $x$ and $y$.",
    stepsMarkdown: [
      "Match real parts: $x=3$.",
      "Match imaginary parts: $2=y$.",
      "Therefore $x=3$ and $y=2$."
    ],
    conclusionMarkdown:
      "Matching components is the complex-number version of vector equality."
  }),

  "A3.4-C#075": overlay({
    lessonTitle: "A3.4 Conjugate Manipulation Examples",
    lessonBodyLatex: "\\overline{zw}=\\overline{z}\\,\\overline{w}",
    lessonBodyMarkdown:
      "Conjugate examples often use the identities\n\n$$\\overline{z+w}=\\overline{z}+\\overline{w},\\quad \\overline{zw}=\\overline{z}\\,\\overline{w},\\quad z\\overline{z}=|z|^2.$$\n\nThese identities simplify division, real-imaginary equations, and polynomial root arguments.",
    workedExampleTitle: "Use conjugates in an equation",
    promptMarkdown: "Solve $z+\\overline{z}=6$ for the real part of $z$.",
    stepsMarkdown: [
      "Let $z=a+bi$.",
      "Then $z+\\overline{z}=(a+bi)+(a-bi)=2a$.",
      "Set $2a=6$.",
      "Thus $a=3$."
    ],
    conclusionMarkdown:
      "The equation determines $\\operatorname{Re}(z)=3$ but leaves the imaginary part free."
  }),

  "A3.5-T#076": overlay({
    lessonTitle: "A3.5 Argand Diagram",
    lessonBodyLatex: "z=a+bi\\leftrightarrow(a,b)",
    lessonBodyMarkdown:
      "The Argand diagram is the radar screen itself.\n\n" +
      "Every complex number $z=a+bi$ is just the point $(a,b)$ on that screen.\n\n" +
      "The horizontal axis tracks the real part; the vertical axis tracks the imaginary part.\n\n" +
      "$$z=a+bi\\ \\leftrightarrow\\ (a,b).$$\n\n" +
      "Once a number is a point, complex arithmetic becomes physical movement — translation, reflection, scaling, and rotation.\n\n" +
      "In a Maple-style terminal, build the point with a capital `I`, as in `3 + 4*I`, and read its axes with `Re(z)` and `Im(z)`.\n\n" +
      "It is the same plane engineers use to plot AC signals.",
    visualDirective:
      "Drag the complex coordinate node around the radar grid and watch its real and imaginary axis read-outs update live as the point moves between the four quadrants.",
    workedExampleTitle: "Plot a complex number",
    promptMarkdown: "Describe where $-2+3i$ lies on the Argand diagram.",
    stepsMarkdown: [
      "The real part is $-2$, so move 2 units left.",
      "The imaginary part is $3$, so move 3 units up.",
      "The point is $(-2,3)$."
    ],
    conclusionMarkdown:
      "Argand coordinates are $(\\operatorname{Re}z,\\operatorname{Im}z)$."
  }),

  "A3.5-D#077": overlay({
    lessonTitle: "A3.5 Real and Imaginary Axes",
    lessonBodyLatex: "\\operatorname{Im}(z)=0",
    lessonBodyMarkdown:
      "The real axis consists of complex numbers with imaginary part 0. The imaginary axis consists of complex numbers with real part 0. On the Argand diagram, conjugation reflects a point across the real axis.",
    workedExampleTitle: "Recognise an axis",
    promptMarkdown: "Which axis contains $-5i$?",
    stepsMarkdown: [
      "$-5i=0-5i$.",
      "Its real part is 0.",
      "Therefore it lies on the imaginary axis."
    ],
    conclusionMarkdown: "Pure imaginary numbers lie on the imaginary axis."
  }),

  "A3.5-C#078": overlay({
    lessonTitle: "A3.5 Argand Diagram Computations",
    lessonBodyLatex: "z+w\\leftrightarrow(a+c,b+d)",
    lessonBodyMarkdown:
      "On the Argand diagram, addition acts like vector addition of points from the origin. If $z=a+bi$ and $w=c+di$, then\n\n$$z+w=(a+c)+(b+d)i.$$\n\nConjugation is reflection in the real axis, and multiplication by $i$ rotates by $90^\\circ$ anticlockwise.",
    workedExampleTitle: "Interpret multiplication by $i$",
    promptMarkdown: "Find $i(2+i)$ and describe the Argand movement.",
    stepsMarkdown: [
      "Compute $i(2+i)=2i+i^2$.",
      "Use $i^2=-1$ to get $-1+2i$.",
      "The point $(2,1)$ rotates to $(-1,2)$."
    ],
    conclusionMarkdown: "Multiplication by $i$ is a $90^\\circ$ anticlockwise rotation."
  }),

  "A3.6-D#079": overlay({
    lessonTitle: "A3.6 Modulus, Argument, and Polar Form",
    lessonBodyLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
    lessonBodyMarkdown:
      "Rectangular form tells you to walk 3 blocks east and 4 blocks north — a city-grid instruction.\n\n" +
      "Polar form drops you into a laser turret instead.\n\n" +
      "The argument is exactly what angle to aim; the modulus is exactly how far to fire.\n\n" +
      "$$z=r(\\cos\\theta+i\\sin\\theta),\\qquad r=|z|.$$\n\n" +
      "The modulus $r$ is the distance to the target, and $\\theta$ is the rotation off the positive real axis.\n\n" +
      "In a Maple-style terminal, measure the length with `abs(z)`, read the angle with `argument(z)`, and write exact angles using `Pi`.\n\n" +
      "It is the natural form for anything that rotates or repeats, like a turning arm or a wave.",
    visualDirective:
      "Toggle the console from Grid Mode to Turret Mode. Spin the argument wheel to aim the trajectory, and slide the modulus throttle to stretch the vector to its exact coordinate lock.",
    workedExampleTitle: "Convert to polar form",
    promptMarkdown: "Write $1+i$ in polar form.",
    stepsMarkdown: [
      "The modulus is $r=\\sqrt{1^2+1^2}=\\sqrt2$.",
      "The argument is $\\theta=\\frac{\\pi}{4}$.",
      "Thus $1+i=\\sqrt2\\left(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4}\\right)$."
    ],
    conclusionMarkdown: "Check the quadrant before choosing the argument."
  }),

  "A3.6-C#080": overlay({
    lessonTitle: "A3.6 Polar Conversion Examples",
    lessonBodyLatex: "\\tan\\theta=\\frac{b}{a}",
    lessonBodyMarkdown:
      "Polar conversion requires both a length and a quadrant. The equation $\\tan\\theta=\\frac{b}{a}$ gives a reference angle, but the signs of $a$ and $b$ determine the correct quadrant.",
    workedExampleTitle: "Handle a quadrant choice",
    promptMarkdown: "Find a polar form for $-1+i$.",
    stepsMarkdown: [
      "The modulus is $\\sqrt2$.",
      "The point $(-1,1)$ is in quadrant II.",
      "The argument is $\\frac{3\\pi}{4}$.",
      "So $-1+i=\\sqrt2\\left(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4}\\right)$."
    ],
    conclusionMarkdown:
      "The reference angle is $\\frac{\\pi}{4}$, but the quadrant changes the argument."
  }),

  "A3.7-H#081": overlay({
    lessonTitle: "A3.7 Polar Arithmetic, De Moivre, and Roots",
    lessonBodyLatex:
      "\\left(r(\\cos\\theta+i\\sin\\theta)\\right)^n=r^n(\\cos n\\theta+i\\sin n\\theta)",
    lessonBodyMarkdown:
      "In the laser turret, multiplication becomes beautifully simple.\n\n" +
      "To multiply two complex numbers, you add their aim angles and multiply their fire distances.\n\n" +
      "De Moivre's theorem is just that rule applied over and over to a power:\n\n" +
      "$$\\left(r(\\cos\\theta+i\\sin\\theta)\\right)^n=r^n(\\cos n\\theta+i\\sin n\\theta).$$\n\n" +
      "For an $n$th root, run it backwards — take the $n$th root of the modulus and divide every available argument by $n$.\n\n" +
      "In a Maple-style terminal, lean on `abs(z)`, `argument(z)`, and exact `Pi` angles so the rotations stay precise.\n\n" +
      "Engineers raise and rotate phasors exactly this way when stacking signal phase shifts.",
    visualDirective:
      "Spin the argument wheel and watch the modulus throttle: raising the vector to a power multiplies the fire distance and stacks the rotation angle every single step.",
    workedExampleTitle: "Use De Moivre's theorem",
    promptMarkdown: "Compute $(\\cos\\theta+i\\sin\\theta)^3$.",
    stepsMarkdown: [
      "Use De Moivre with $r=1$ and $n=3$.",
      "$(\\cos\\theta+i\\sin\\theta)^3=\\cos3\\theta+i\\sin3\\theta$."
    ],
    conclusionMarkdown:
      "Powers multiply arguments; roots split arguments into several possibilities."
  }),

  "A3.7-C#082": overlay({
    lessonTitle: "A3.7 Powers and Roots Examples",
    lessonBodyLatex:
      "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
    lessonBodyMarkdown:
      "The $n$th roots of $r(\\cos\\theta+i\\sin\\theta)$ are\n\n$$z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right),\\quad k=0,\\ldots,n-1.$$\n\nThis formula gives roots equally spaced around a circle.",
    workedExampleTitle: "Find cube roots of 1",
    promptMarkdown: "Find the cube roots of $1$.",
    stepsMarkdown: [
      "Write $1=\\cos0+i\\sin0$.",
      "The roots have arguments $\\frac{0+2\\pi k}{3}$ for $k=0,1,2$.",
      "The roots are $1$, $\\cos\\frac{2\\pi}{3}+i\\sin\\frac{2\\pi}{3}$, and $\\cos\\frac{4\\pi}{3}+i\\sin\\frac{4\\pi}{3}$."
    ],
    conclusionMarkdown: "Roots of unity are evenly spaced on the unit circle."
  }),

  "A3.8-A#083": overlay({
    lessonTitle: "A3.8 Trigonometric Identities from Complex Numbers",
    lessonBodyLatex: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta",
    lessonBodyMarkdown:
      "Complex polar form and Euler notation connect algebra to trigonometry:\n\n$$e^{i\\theta}=\\cos\\theta+i\\sin\\theta.$$\n\nExpanding powers such as $(\\cos\\theta+i\\sin\\theta)^n$ and comparing real and imaginary parts produces multiple-angle identities.",
    workedExampleTitle: "Recover a double-angle identity",
    promptMarkdown: "Use $(\\cos\\theta+i\\sin\\theta)^2$ to identify $\\cos2\\theta$.",
    stepsMarkdown: [
      "By De Moivre, $(\\cos\\theta+i\\sin\\theta)^2=\\cos2\\theta+i\\sin2\\theta$.",
      "Expanding gives $\\cos^2\\theta-\\sin^2\\theta+2i\\sin\\theta\\cos\\theta$.",
      "Compare real parts."
    ],
    conclusionMarkdown: "$\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$."
  }),

  "A3.8-C#084": overlay({
    lessonTitle: "A3.8 Trigonometric Computation Examples",
    lessonBodyLatex: "\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta",
    lessonBodyMarkdown:
      "Trigonometric applications usually ask you to expand a complex power and compare real or imaginary parts. The real part gives cosine identities; the imaginary part gives sine identities.",
    workedExampleTitle: "Find a triple-angle sine identity",
    promptMarkdown:
      "Use De Moivre to state $\\sin3\\theta$ in terms of $\\sin\\theta$.",
    stepsMarkdown: [
      "Expand $(\\cos\\theta+i\\sin\\theta)^3$.",
      "Compare the imaginary part with $\\sin3\\theta$.",
      "The identity is $\\sin3\\theta=3\\sin\\theta\\cos^2\\theta-\\sin^3\\theta$.",
      "Using $\\cos^2\\theta=1-\\sin^2\\theta$ gives $\\sin3\\theta=3\\sin\\theta-4\\sin^3\\theta$."
    ],
    conclusionMarkdown:
      "Complex-number expansions can generate standard trigonometric identities systematically."
  }),

  "A3.9-A#085": overlay({
    lessonTitle: "A3.9 Complex Loci and Geometric Operations",
    lessonBodyLatex: "|z-a|=r",
    lessonBodyMarkdown:
      "Complex loci translate algebraic conditions into regions on the Argand diagram. The condition\n\n$$|z-a|=r$$\n\nis the circle with centre $a$ and radius $r$. Argument conditions describe rays or sectors, and multiplication by a complex number scales and rotates.",
    workedExampleTitle: "Interpret a circular locus",
    promptMarkdown: "Describe the locus $|z-(1+i)|=2$.",
    stepsMarkdown: [
      "The expression $z-(1+i)$ measures distance from $1+i$.",
      "The modulus is fixed at 2.",
      "The locus is a circle centred at $(1,1)$ with radius 2."
    ],
    conclusionMarkdown: "Modulus-from-a-point equations are distance equations."
  }),

  "A3.9-C#086": overlay({
    lessonTitle: "A3.9 Loci and Rotation Examples",
    lessonBodyLatex: "\\arg(z-a)=\\theta",
    lessonBodyMarkdown:
      "A condition on $\\arg(z-a)$ describes the direction of the ray from the point $a$ to $z$. Inequalities in modulus describe inside or outside circles; inequalities in argument describe sectors. Multiplication by $re^{i\\theta}$ scales by $r$ and rotates by $\\theta$.",
    workedExampleTitle: "Interpret a ray",
    promptMarkdown: "Describe $\\arg(z-1)=\\frac{\\pi}{4}$.",
    stepsMarkdown: [
      "Subtracting 1 shifts the reference point to $1+0i$.",
      "Argument $\\frac{\\pi}{4}$ means direction $45^\\circ$ above the positive real axis.",
      "The locus is a ray starting at $1$ with angle $\\frac{\\pi}{4}$, excluding the starting point if argument is undefined there."
    ],
    conclusionMarkdown:
      "Always identify the reference point before sketching an argument locus."
  }),

  "A3.10-T#087": overlay({
    lessonTitle: "A3.10 Complex Polynomial Roots and Factors",
    lessonBodyLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\text{ is a factor of }p(z)",
    lessonBodyMarkdown:
      "Solving $z^n=1$ is not just an algebra problem.\n\n" +
      "It is dividing a full 360-degree mechanical rotation into exactly $n$ symmetrical anchor points.\n\n" +
      "The roots of unity space themselves into a perfectly even polygon around the unit circle.\n\n" +
      "$$z^n=1\\ \\Rightarrow\\ z=\\exp\\!\\left(\\frac{2\\pi i k}{n}\\right),\\quad k=0,1,\\ldots,n-1.$$\n\n" +
      "That even spacing is also what keeps a spinning wheel balanced.\n\n" +
      "In a Maple-style terminal, evaluate complex exponentials as `exp(I*theta)` and crack high-degree polynomials with `solve()`.\n\n" +
      "This even-spacing maths is the heart of the Fast Fourier Transform, which splits a messy audio signal into clean, evenly spaced frequencies.",
    visualDirective:
      "Increase the polynomial degree slider on the control deck. Watch the root nodes automatically spawn and slide along the unit circle, spacing themselves perfectly evenly to maintain absolute mechanical balance.",
    workedExampleTitle: "Use the factor theorem",
    promptMarkdown: "Show that $z=i$ is a root of $z^2+1$ and state a factor.",
    stepsMarkdown: [
      "Evaluate $p(i)=i^2+1=-1+1=0$.",
      "Therefore $i$ is a root.",
      "By the factor theorem, $z-i$ is a factor."
    ],
    conclusionMarkdown: "A root gives a linear factor over $\\mathbb{C}$."
  }),

  "A3.10-T#088": overlay({
    lessonTitle: "A3.10 Roots and Factors",
    lessonBodyLatex: "p(z)=(z-\\alpha)q(z)",
    lessonBodyMarkdown:
      "When $\\alpha$ is a root, polynomial division gives $p(z)=(z-\\alpha)q(z)$. This reduces factorisation one root at a time. The remainder theorem says the remainder on division by $z-\\alpha$ is $p(\\alpha)$.",
    workedExampleTitle: "Use a known root",
    promptMarkdown:
      "If $2$ is a root of $p(z)=z^3-3z^2+4$, what factor must divide $p(z)$?",
    stepsMarkdown: [
      "A root $\\alpha$ gives factor $z-\\alpha$.",
      "Here $\\alpha=2$.",
      "Therefore $z-2$ divides $p(z)$."
    ],
    conclusionMarkdown: "Known roots are usually used to begin factorisation."
  }),

  "A3.10-T#089": overlay({
    lessonTitle: "A3.10 Real-Coefficient Factorisation",
    lessonBodyLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
    lessonBodyMarkdown:
      "For polynomials with real coefficients, non-real roots occur in conjugate pairs:\n\n$$p(a+bi)=0\\Rightarrow p(a-bi)=0.$$\n\nThis is why real polynomials factor over $\\mathbb{R}$ into real linear factors and irreducible real quadratic factors.",
    workedExampleTitle: "Build a real quadratic from conjugate roots",
    promptMarkdown: "Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
    stepsMarkdown: [
      "Multiply $(z-(2+3i))(z-(2-3i))$.",
      "This is $((z-2)-3i)((z-2)+3i)$.",
      "Use difference of squares: $(z-2)^2+9$.",
      "Expand to $z^2-4z+13$."
    ],
    conclusionMarkdown: "Conjugate pairs combine to real quadratic factors."
  }),

  "A3.10-H#090": overlay({
    lessonTitle: "A3.10 Polynomial Theorem Family",
    lessonBodyLatex: "p(z)=a\\prod_{k=1}^n(z-\\alpha_k)",
    lessonBodyMarkdown:
      "The chapter's polynomial results include the remainder theorem, factor theorem, fundamental theorem of algebra, complex factorisation, conjugate-root theorem, and real factorisation into linear and quadratic factors. Over $\\mathbb{C}$,\n\n$$p(z)=a\\prod_{k=1}^n(z-\\alpha_k)$$\n\nwhen roots are counted with multiplicity.",
    workedExampleTitle: "Factor over $\\mathbb{C}$",
    promptMarkdown: "Factor $z^2+1$ over $\\mathbb{C}$.",
    stepsMarkdown: [
      "The roots are $i$ and $-i$.",
      "Use the factor theorem.",
      "$z^2+1=(z-i)(z+i)$."
    ],
    conclusionMarkdown:
      "Over $\\mathbb{C}$, quadratic irreducibility over $\\mathbb{R}$ no longer blocks factorisation."
  }),

  "A3.10-C#091": overlay({
    lessonTitle: "A3.10 Polynomial Computation Examples",
    lessonBodyLatex: "z^2-2\\operatorname{Re}(\\alpha)z+|\\alpha|^2",
    lessonBodyMarkdown:
      "For a real polynomial with non-real root $\\alpha$, the conjugate root $\\overline{\\alpha}$ gives the real quadratic factor\n\n$$z^2-2\\operatorname{Re}(\\alpha)z+|\\alpha|^2.$$\n\nThis is a fast way to build real factors from complex roots.",
    workedExampleTitle: "Use a conjugate-root pair",
    promptMarkdown:
      "A real polynomial has root $1-2i$. Give the corresponding real quadratic factor.",
    stepsMarkdown: [
      "The conjugate root is $1+2i$.",
      "The factor is $(z-(1-2i))(z-(1+2i))$.",
      "This is $(z-1)^2+4$.",
      "Expanded, the factor is $z^2-2z+5$."
    ],
    conclusionMarkdown:
      "A non-real root of a real polynomial always brings its conjugate."
  }),

  "A3.11-P#092": overlay({
    lessonTitle: "A3.11 Proof by Induction",
    lessonBodyLatex: "P(1)\\text{ and }P(k)\\Rightarrow P(k+1)",
    lessonBodyMarkdown:
      "Mathematical induction is a structural chain reaction.\n\n" +
      "First you prove the absolute bottom step can hold your weight — the base case.\n\n" +
      "Then you prove the engineering logic: if any given step is stable, the step immediately above it is structurally guaranteed to hold.\n\n" +
      "$$P(1)\\ \\text{and}\\ \\bigl(P(k)\\Rightarrow P(k+1)\\bigr).$$\n\n" +
      "Lock both rules and the entire infinite staircase is certified for use.\n\n" +
      "In a Maple-style terminal, expand the inductive step cleanly with `expand(...)` and nest every parenthesis precisely.\n\n" +
      "This is the same logic engineers use to verify recursive algorithms and to certify repeating loops on an automated assembly line.",
    visualDirective:
      "Knock over the base-case domino on the timeline. Watch the automated chain reaction seamlessly validate every subsequent integer state without requiring manual calculation.",
    workedExampleTitle: "Set up an induction proof",
    promptMarkdown:
      "State the induction structure for proving a formula for all positive integers $n$.",
    stepsMarkdown: [
      "Prove the base case, usually $n=1$.",
      "Assume the formula is true for $n=k$.",
      "Use that assumption to prove the formula for $n=k+1$.",
      "Conclude the formula holds for all positive integers."
    ],
    conclusionMarkdown: "The induction hypothesis must be used in the induction step."
  }),

  "A3.11-C#093": overlay({
    lessonTitle: "A3.11 Induction Examples",
    lessonBodyLatex: "\\sum_{r=1}^n r=\\frac{n(n+1)}{2}",
    lessonBodyMarkdown:
      "Induction examples reward a clear structure more than a clever shortcut. Write the statement $P(n)$, verify the base case, assume $P(k)$, and transform the $k+1$ case until the induction hypothesis can be inserted.",
    workedExampleTitle: "Prove a sum formula by induction",
    promptMarkdown: "Outline the induction step for $1+2+\\cdots+n=\\frac{n(n+1)}{2}$.",
    stepsMarkdown: [
      "Assume $1+2+\\cdots+k=\\frac{k(k+1)}{2}$.",
      "Then $1+2+\\cdots+k+(k+1)=\\frac{k(k+1)}{2}+(k+1)$.",
      "Factor to get $(k+1)\\left(\\frac{k}{2}+1\\right)$.",
      "This equals $\\frac{(k+1)(k+2)}{2}$."
    ],
    conclusionMarkdown: "That is the required formula with $n=k+1$."
  }),

  "A3.12-H#094": overlay({
    lessonTitle: "A3.12 Binomial Theorem",
    lessonBodyLatex: "(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r",
    lessonBodyMarkdown:
      "The binomial theorem is the certified blueprint for expanding any power of a sum.\n\n" +
      "It is proved by exactly the staircase logic of induction — base case, then each step guaranteeing the next.\n\n" +
      "$$(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r.$$\n\n" +
      "In complex work it lets you raise $(a+bi)$ to a power, then read off the real and imaginary parts separately.\n\n" +
      "Every coefficient is just one entry read straight off Pascal's triangle.\n\n" +
      "In a Maple-style terminal, expand a complex power cleanly with `expand(...)`, keeping each bracket precisely nested.\n\n" +
      "Engineers reach for this controlled expansion when verifying recursive formulas and structural loop counts.",
    visualDirective:
      "Step the binomial power slider upward and watch each new row of Pascal's triangle lock into place, every coefficient certified before the next row builds on it.",
    workedExampleTitle: "Expand a binomial",
    promptMarkdown: "Expand $(1+i)^3$ using the binomial theorem.",
    stepsMarkdown: [
      "$(1+i)^3=1+3i+3i^2+i^3$.",
      "Use $i^2=-1$ and $i^3=-i$.",
      "The result is $1+3i-3-i=-2+2i$."
    ],
    conclusionMarkdown:
      "The binomial theorem works with complex terms, then powers of $i$ simplify the result."
  }),

  "A3.12-C#095": overlay({
    lessonTitle: "A3.12 Binomial Computation Examples",
    lessonBodyLatex: "\\binom{n}{r}",
    lessonBodyMarkdown:
      "Binomial examples ask for expansions, coefficients, or complex-number simplifications. The coefficient of $a^{n-r}b^r$ in $(a+b)^n$ is $\\binom{n}{r}$. Keep track of powers of $i$ after expanding.",
    workedExampleTitle: "Find a coefficient",
    promptMarkdown: "Find the coefficient of $x^2y^3$ in $(x+y)^5$.",
    stepsMarkdown: [
      "Here $n=5$ and the power of $y$ is $r=3$.",
      "The coefficient is $\\binom{5}{3}$.",
      "$\\binom{5}{3}=10$."
    ],
    conclusionMarkdown: "Match the power of the second term to the binomial index $r$."
  }),

  "A3.13-A#096": overlay({
    lessonTitle: "A3.13 Maple-Style Complex Number Workflow",
    lessonBodyLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
    lessonBodyMarkdown:
      "The execution terminal does not understand context.\n\n" +
      "You must explicitly command it to separate the real resistance from the imaginary phase shift.\n\n" +
      "The imaginary unit is always a capital `I` — a lowercase `i` is just an undefined variable to the engine.\n\n" +
      "$$\\texttt{Re(z)},\\quad \\texttt{Im(z)},\\quad \\texttt{abs(z)},\\quad \\texttt{argument(z)}.$$\n\n" +
      "Format polar rotation angles with `Pi` so a precise quarter-turn never collapses into a rounding error.\n\n" +
      "Set up the complex form by hand first, then let the terminal verify the arithmetic.\n\n" +
      "This is the discipline that lets engineers script reliable phase and impedance calculations.",
    visualDirective:
      "Use the interactive console macro chart below to test your 'I' versus 'i' syntax before executing the final phase-rotation script.",
    workedExampleTitle: "Check a complex product with software",
    promptMarkdown: "Use a Maple-style workflow to check $(2+3i)(1-4i)$.",
    stepsMarkdown: [
      "Set up the product mathematically.",
      "Expand and simplify by hand to get $14-5i$.",
      "Use software to confirm the arithmetic, then interpret the result in standard form."
    ],
    conclusionMarkdown:
      "Software checks computation; it does not replace the choice of standard, polar, or geometric form."
  }),

  "A3.P-Q#097": overlay({
    lessonTitle: "A3 Practice Strategy",
    lessonBodyLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
    lessonBodyMarkdown:
      "Real complex-number engineering never tests one idea in isolation.\n\n" +
      "Chapter 3 practice is a capstone synthesis space.\n\n" +
      "Standard-form arithmetic, conjugate reflections, polar rotations, roots of unity, and induction proofs all collide here.\n\n" +
      "Pick the form for the job — standard form for arithmetic and conjugates, polar form for powers and roots, the Argand plane for geometry, and factor form for polynomials.\n\n" +
      "$$z=a+bi\\ \\longleftrightarrow\\ z=r(\\cos\\theta+i\\sin\\theta).$$\n\n" +
      "Keep terminal entries exact — capital `I`, `Re(z)`, `Im(z)`, `abs(z)`, `argument(z)`, and `Pi` for angles.\n\n" +
      "This is how an engineer runs a full phase-tracking analysis of a system before signing it off.",
    visualDirective:
      "Use the interactive console macro chart below to combine standard-form, polar, and root-of-unity operations into one verified phase-rotation script.",
    workedExampleTitle: "Choose the right A3 form",
    promptMarkdown:
      "A problem asks for all fourth roots of a complex number. Which form should you use?",
    stepsMarkdown: [
      "Convert the number to polar form.",
      "Take the fourth root of the modulus.",
      "Divide the arguments $\\theta+2\\pi k$ by 4 for $k=0,1,2,3$.",
      "Write the four roots in polar or standard form as requested."
    ],
    conclusionMarkdown:
      "Root problems are polar-form problems unless the number is already a simple root of unity."
  })
};
