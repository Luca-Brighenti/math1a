// AUTHORED ELI5 GUIDES for Algebra/Calculus sub-lessons (Phase 2b).
// Generated from a multi-agent authoring + math-verification pass.
// Keyed by sub-lesson sectionCode (e.g. "A1.1"). Consumed by
// generate_full_course_catalog.mjs to inject lessonBlock.eli5Markdown.
// Each guide renders through BigIdeaStep's 6-section splitter, which shows the
// "What this means" and "Why this matters" sections of the ELI5 view.

export const ELI5_GUIDES = {
  "A1.1": {
    "what": "Imagine giving someone directions. \"Walk 5 metres\" only tells them how far, but \"walk 5 metres east\" also tells them which way. A vector $\\mathbf{a}$ is that full arrow: a size AND a direction together. The plain number $\\|\\mathbf{a}\\|$ is just its length, so \"5 metres east\" and \"5 metres north\" have the same $\\|\\mathbf{a}\\|$ but are different vectors. And an arrow can slide anywhere without changing — what matters is its length and tilt, not where it starts.",
    "why": "Separating the arrow from its length lets you describe any push, pull, or movement precisely, which is the starting point for everything else with vectors."
  },
  "A1.2": {
    "what": "Instead of drawing arrows, you write a vector as a short list of numbers, one per direction: $(u_1,\\ldots,u_n)$ lives in $\\mathbb{R}^n$. To add two vectors, just add the matching numbers, like adding two shopping lists item by item: $$\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n).$$ To stretch a vector, multiply every number by the same factor $\\lambda$ — this keeps its direction but changes its length.",
    "why": "Turning arrows into number-lists means you can add and scale them with plain arithmetic, even in dimensions you can't draw."
  },
  "A1.3": {
    "what": "Once points are just lists of coordinates, geometry becomes arithmetic. To get the arrow that goes from point $P$ to point $Q$, you subtract their coordinates: $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$. It's like working out a road trip's displacement by subtracting your start address from your finish address. The leftover numbers tell you which way to head and how far.",
    "why": "This is the bridge that lets you answer shape-and-distance questions (where things are, how to get between them) using only coordinates and subtraction."
  },
  "A1.4": {
    "what": "Think of a toy train on a straight, endless rail. To describe every spot on that rail you need two things: one point you know is on it, $\\mathbf{a}$ (where the train starts), and a direction it travels, $\\mathbf{d}$. A slider $t$ then drives you anywhere along the rail: $$\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}.$$ Pick $t=0$ and you're at the start; bigger $t$ slides you forward, negative $t$ slides you back.",
    "why": "This way of writing a line works in any dimension, not just flat graphs, so you can describe a straight path through 3D space."
  },
  "A1.5": {
    "what": "Picture a flat tabletop held up by one rod poking straight out of it. The rod is the normal vector $\\mathbf{n}$, and the tabletop is the plane. A point $\\mathbf{x}$ sits on the table exactly when the arrow from a known point $\\mathbf{a}$ to $\\mathbf{x}$ makes a perfect right angle with the rod: $$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$ Tilt the rod and the whole tabletop tilts with it.",
    "why": "A single perpendicular rod pins down an entire flat surface, which is exactly how you describe walls, floors, and any flat boundary in 3D."
  },
  "A1.6": {
    "what": "Maple is a calculator-on-steroids program: you type the vectors in, and it does the arithmetic for you so you can check your hand work. The trick is typing it in the exact format it expects. You build a column vector with angle brackets, like $\\texttt{<1,2,3>}$, and Maple will then add, scale, or subtract them on command (for example $\\mathbf{u}+\\mathbf{v}$). One typo and it won't understand — the machine never guesses.",
    "why": "Letting the computer crunch the numbers frees you to focus on setting the problem up correctly and catches silly arithmetic slips."
  },
  "A1.P": {
    "what": "This is a mixed practice set, like a sports match that uses every skill from training instead of one drill at a time. Points, lines, planes, and Maple all show up together. Your first move on any question is to name the object: a line needs one direction, $\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}$, while a plane needs two, $\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}$. Once you've spotted which it is, the right method follows.",
    "why": "Real problems don't tell you which tool to grab, so practising the \"what kind of object is this?\" reflex is what makes the chapter stick."
  },
  "A2.1": {
    "what": "The length of a vector is just measuring an arrow with a tape measure. In 3D it's the diagonal across a box, so you use Pythagoras on all three coordinates: $$\\|\\mathbf{u}\\|=\\sqrt{u_1^2+u_2^2+u_3^2}.$$ For example, $(2,3,6)$ has length $\\sqrt{4+9+36}=\\sqrt{49}=7$. The distance between two points is just the length of the arrow joining them. In Maple you'd type $\\texttt{norm(v)}$.",
    "why": "Length gives you a single number for \"how big\" or \"how far apart,\" which you need for distances, sizes, and comparing vectors."
  },
  "A2.2": {
    "what": "Imagine pushing a shopping trolley. If you push straight ahead, all your effort moves it forward; if you push sideways, almost none does. The dot product of two vectors $\\mathbf{u}$ and $\\mathbf{v}$ is one number that measures how much they point the same way. You can get it two ways that always agree: multiply matching components and add them up, or use $$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\cos\\theta.$$ When the two vectors are at a right angle, the answer is exactly $0$.",
    "why": "It is the quickest way to find the angle between two vectors and to test whether they are perpendicular, and it powers the projection idea next."
  },
  "A2.3": {
    "what": "Picture a leaning stick with the sun straight overhead. The shadow it casts on the flat ground is the projection: the part of one vector that lies along a chosen direction $\\mathbf{b}$. The formula $$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\,\\mathbf{b}$$ rescales $\\mathbf{b}$ so it reaches exactly to the end of that shadow. If $\\mathbf{a}$ points straight up, it casts no shadow at all, meaning $\\mathbf{a}\\cdot\\mathbf{b}=0$ and the two are orthogonal (perpendicular).",
    "why": "It lets you split any vector into a part along a chosen direction plus a leftover at right angles, which is how you find shortest distances and resolve forces."
  },
  "A2.4": {
    "what": "Lay two pencils flat on a table. The cross product $\\mathbf{u}\\times\\mathbf{v}$ gives you a brand-new vector that stands straight up out of the table, perpendicular to both pencils at once (it only exists in 3D). Its length isn't random: $$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\,\\|\\mathbf{v}\\|\\sin\\theta,$$ which equals the area of the parallelogram the two pencils sketch out. Unlike the dot product, the result is a vector, not a single number.",
    "why": "It hands you a perpendicular direction whenever you need one, such as the normal to a plane, and measures areas in space."
  },
  "A2.5": {
    "what": "Think of a leaning cardboard box built from three edge-vectors $\\mathbf{a}$, $\\mathbf{b}$, $\\mathbf{c}$ meeting at one corner. The scalar triple product $$[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$$ is a single number whose size is the box's volume. If that number is $0$, the box is squashed flat: all three vectors lie in the same plane (they are coplanar).",
    "why": "One number both measures a 3D volume and tests whether three vectors are flattened into a plane, which is a fast linear-dependence check."
  },
  "A2.6": {
    "what": "A plane is a perfectly flat, endless sheet, like a tabletop. To pin down its tilt you only need one stick poking straight out of it, the normal vector $\\mathbf{n}$. A point $\\mathbf{x}$ is on the plane exactly when the step from a known point $\\mathbf{a}$ to $\\mathbf{x}$ runs along the sheet, at a right angle to that stick: $$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$ Tilt the stick and the whole sheet tilts with it.",
    "why": "A single normal vector captures a whole flat surface in one tidy equation, and the cross product is how you find that normal from two directions lying in the plane."
  },
  "A2.7": {
    "what": "This lesson is about letting Maple (a computer-algebra program) do the vector arithmetic so you don't make slips by hand. You set up the geometry yourself, then type the operation and read off the answer. The three workhorses are $$\\texttt{dot(u,v)},\\quad \\texttt{cross(u,v)},\\quad \\texttt{norm(v)}.$$ Write 3D vectors with angle brackets like $\\texttt{<1,2,3>}$, and nest carefully so a triple product reads $\\texttt{dot(u, cross(v, w))}$.",
    "why": "It turns the chapter's formulas into quick, reliable button-presses, so you can check answers and handle messy numbers without errors."
  },
  "A2.P": {
    "what": "This is a mixed grab-bag of exam-style questions covering all of Chapter 2 at once, with no labels telling you which tool to grab. The trick is to first ask what the question wants. Want an angle or a projection, reach for the dot product; want a perpendicular vector or an area, reach for the cross product; want a volume or a coplanar check, use the scalar triple product; describing a flat surface, use a normal vector and $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$.",
    "why": "Practising method-selection across the whole chapter is what real problems demand, since they never tell you which formula to use."
  },
  "A3.1": {
    "what": "Think of number systems as boxes that fit inside bigger boxes. Counting numbers ($\\mathbb{N}$) sit inside the whole numbers with negatives ($\\mathbb{Z}$), which sit inside fractions ($\\mathbb{Q}$), inside all decimals on the line ($\\mathbb{R}$), inside the complex numbers ($\\mathbb{C}$): $$\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}.$$ Each bigger box is invented because the smaller one can't solve some equation, like how $x^2+1=0$ has no real answer but does in $\\mathbb{C}$.",
    "why": "It shows why we need complex numbers and gives one consistent number system so every later topic in the chapter has solutions to work with."
  },
  "A3.2": {
    "what": "Think of a radar screen. A complex number is just a point on it, written $z = a + bi$: the real part $a$ is how far you go right, and $b$ tells you how far up. The letter $i$ is not a mistake or something fake; it is the special quarter-turn unit defined by $i^2 = -1$. So multiplying by $i$ spins a point a clean 90 degrees around the screen.",
    "why": "This gives equations like $x^2 + 1 = 0$ real answers and is exactly how engineers describe AC circuits, with one part for resistance and one for phase."
  },
  "A3.3": {
    "what": "Treat $a + bi$ like the pair (dollars, cents): you only ever combine like with like. To add or subtract, add the real parts together and the imaginary parts together. To multiply, expand the brackets like normal and then swap any $i^2$ for $-1$: $$(a+bi)(c+di) = (ac-bd) + (ad+bc)i.$$ For example $(1+2i)(3+4i) = -5 + 10i$.",
    "why": "These four rules let you do all complex algebra; dividing is just multiplying top and bottom by the conjugate to clear $i$ from the bottom."
  },
  "A3.4": {
    "what": "Picture the number as a point above (or below) a flat floor line. The conjugate is its mirror image flipped across that floor: the sideways part stays, the up-down part flips sign, so $\\overline{a+bi} = a - bi$. The neat payoff: multiply a number by its own conjugate and the $i$ vanishes, always leaving a plain non-negative real number, since $z\\overline{z} = |z|^2$ (e.g. $z=3+4i$ gives $25$).",
    "why": "That trick is the key to dividing complex numbers cleanly, because the conjugate turns any denominator into a simple real number."
  },
  "A3.5": {
    "what": "The Argand diagram is the actual map for complex numbers. Each number $z = a + bi$ becomes the dot at coordinates $(a, b)$: the across-axis shows the real part, the up-axis shows the imaginary part. $$z = a + bi \\;\\leftrightarrow\\; (a, b).$$ Once every number is a dot, arithmetic turns into pictures you can see: shifting, flipping, stretching, and spinning.",
    "why": "Seeing numbers as points means you can solve geometry questions by drawing, and it sets up polar form, where angle and distance take over."
  },
  "A3.6": {
    "what": "Instead of saying go 3 right and 4 up, give a distance and a direction, like aiming a spotlight. The modulus $r = |z|$ is how far the point sits from the centre, and the argument $\\theta$ is the angle turned from the rightward (positive real) direction. $$z = r(\\cos\\theta + i\\sin\\theta).$$ For $z = 3 + 4i$ the distance is $r = 5$.",
    "why": "Distance-and-angle form makes multiplying, powering, and rooting complex numbers far easier, and it is the natural language for rotations and wave phase."
  },
  "A3.7": {
    "what": "In angle-and-distance form, multiplying is delightfully simple: add the two angles and multiply the two distances. Repeat that for a power and you get De Moivre's rule: $$\\big(r(\\cos\\theta + i\\sin\\theta)\\big)^n = r^n(\\cos n\\theta + i\\sin n\\theta).$$ For example $(1+i)^2$: distance $\\sqrt2$ becomes $2$ and angle $45^\\circ$ becomes $90^\\circ$, giving $2i$. For an $n$th root, run it backwards: take the $n$th root of the distance and divide the angle by $n$.",
    "why": "This turns brutal powers and roots into quick angle arithmetic, and it is how engineers stack signal phase shifts when combining waves."
  },
  "A3.8": {
    "what": "Euler's formula is a neat shortcut: a point at angle $\\theta$ on the unit circle is just $$e^{i\\theta} = \\cos\\theta + i\\sin\\theta.$$ Because raising this to a power only multiplies the angle, you can square $(\\cos\\theta + i\\sin\\theta)$, then match up the real and imaginary parts on both sides. Squaring, for instance, hands you $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$ and $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ for free.",
    "why": "It is a machine for generating double- and multiple-angle trig identities without memorising them, all from one clean rotation."
  },
  "A3.9": {
    "what": "Here the radar map flips around: instead of plotting one number, you describe a whole shape by a rule. The rule $$|z - a| = r$$ says stay exactly distance $r$ from the fixed point $a$, which traces a circle of radius $r$ centred at $a$. Fixing the angle instead gives a straight ray fanning out from a point.",
    "why": "This lets you turn algebra statements into circles, rays, and regions you can draw, and shows that multiplying by a complex number just scales and rotates a whole picture."
  },
  "A3.10": {
    "what": "Imagine pinning evenly spaced seats around a circular table so it stays balanced when it spins. Solving $z^n=1$ does exactly that: the answers (the 'roots of unity') sit at $n$ equally spaced points around the unit circle. For example $z^3=1$ gives three points at $0^\\circ$, $120^\\circ$, and $240^\\circ$. More generally, a number $\\alpha$ is a root of a polynomial exactly when $(z-\\alpha)$ divides it cleanly.",
    "why": "It turns hard equations into a tidy pattern of evenly placed points, which is what keeps spinning machinery balanced and powers fast signal-processing tools like the FFT."
  },
  "A3.11": {
    "what": "Think of an infinitely tall ladder. To prove you can reach every rung, you only need two things: that you can stand on the first rung, and a rule that getting onto any rung lets you climb to the next one. That is induction: prove the statement for $n=1$ (the base case), then prove that if it holds for some $k$ it must hold for $k+1$. Together these guarantee it holds for every whole number.",
    "why": "It is how you prove a formula works for all of infinitely many cases at once, instead of checking them one by one forever."
  },
  "A3.12": {
    "what": "Multiplying out $(a+b)^n$ by hand gets ugly fast. The binomial theorem is a ready-made recipe that gives every term instantly, with the numbers out front read straight off Pascal's triangle. For instance $(a+b)^3=a^3+3a^2b+3ab^2+b^3$, using the row $1,3,3,1$. The general pattern is $$(a+b)^n=\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r.$$",
    "why": "It expands any power of a sum in one step, which is essential for raising complex numbers like $(a+bi)^n$ and then reading off the real and imaginary parts."
  },
  "A3.13": {
    "what": "Maple is a calculator that does algebra symbolically, and here you use it to check your complex-number work. The one rule to never forget: the imaginary unit is a capital $I$ (a lowercase $i$ is just an undefined letter to it). You would type things like $\\texttt{Re(z)}$ and $\\texttt{Im(z)}$ to split a number, $\\texttt{abs(z)}$ for its size, and $\\texttt{argument(z)}$ for its angle, writing exact angles with $\\texttt{Pi}$.",
    "why": "It lets you set up the complex problem by hand, then have the computer confirm the messy arithmetic so phase and impedance calculations stay exact."
  },
  "A3.P": {
    "what": "This is a mixed grab-bag of exam-style questions covering all of Chapter 3, with no labels telling you which tool to use. The trick is to pick the right form first: use standard form $a+bi$ for adding, multiplying and conjugates; use polar form $r(\\cos\\theta+i\\sin\\theta)$ for powers and roots; use the Argand plane for geometry; and use factoring for polynomials. Spotting which form fits is most of the battle.",
    "why": "It trains you to recognise a problem's type on sight, which is exactly the skill an exam (and real work) tests rather than any single technique."
  },
  "A4.1": {
    "what": "Picture a list of house rules everyone must follow at the same time, like 'apples plus oranges must total 10'. A linear equation is one such rule where the unknowns only appear to the first power and are never multiplied together, such as $a_1x_1+\\cdots+a_nx_n=b$. A system is several of these rules at once, and a solution is any set of values that obeys every rule simultaneously.",
    "why": "Almost every real model of mixtures, currents, or flows boils down to such a system, so this is the starting point for solving all of them."
  },
  "A4.2": {
    "what": "Writing the same equations over and over wastes effort, so we strip out the $x$, $y$, $z$ letters and keep only the numbers in a neat grid. Each row of this grid is one equation; each column tracks one unknown. We tack the right-hand answers on as an extra column, written $(A\\mid b)$, so the whole system lives in one tidy table called an augmented matrix.",
    "why": "Packing a system into one grid of numbers is what makes it possible to solve large systems by clean, mechanical bookkeeping instead of juggling letters."
  },
  "A4.3": {
    "what": "Think of tidying a system of equations using only moves that don't change the answer, like rearranging a recipe without changing the dish. You are allowed exactly three: swap two rows, multiply a whole row by a non-zero number, or add a multiple of one row to another, that is $R_i\\leftrightarrow R_j$, $R_i\\mapsto\\lambda R_i$, and $R_i\\mapsto R_i+\\lambda R_j$. The key rule is each move must hit the entire row, including the answer column.",
    "why": "These safe moves let you simplify a messy system step by step down to one you can read the solution straight off of, without ever altering what the solution is."
  },
  "A4.4": {
    "what": "Imagine tidying a messy stack of equations into a clean staircase, one step per variable. You add, swap, and scale whole rows until each row's first non-zero number (its 'pivot') sits further right than the row above. That staircase is row-echelon form; pushing it further so every pivot is a $1$ that is alone in its column gives reduced row-echelon form, where the answers practically read themselves off. A column with no pivot is a 'free' variable you get to choose, and as long as the system isn't contradictory, that free choice means infinitely many solutions.",
    "why": "This is the one reliable recipe for solving any linear system, no matter how many unknowns, and it tells you instantly whether the answer is single, infinite, or impossible."
  },
  "A4.5": {
    "what": "Once your system is in echelon form, you don't even need to finish solving to know its fate, like reading a medical scan for a clear verdict. A clean full staircase of pivots means exactly one solution. A pivot-free column means a free choice and so infinitely many solutions. But a row that reads $0 = 5$ (all zeros on the left equalling something non-zero) is a flat-out lie, so there is no solution at all: $$\\text{augmented column has a pivot}\\iff\\text{no solution}.$$",
    "why": "It lets you classify a system as unique, infinite, or impossible just by glancing at the reduced form, before doing any back-substitution."
  },
  "A4.6": {
    "what": "Now the right-hand side $b$ isn't fixed numbers but contains unknown letters, like building a shelf for a box whose weight you don't know yet. You row-reduce the combined table $(A\\mid b)$ exactly as usual, carrying those letters along. If a row on the left collapses to all zeros, the matching right side must also be zero, which forces a condition on $b$. Only $b$ values meeting that condition give a solvable system.",
    "why": "It tells you in advance which right-hand sides a system can handle, instead of re-solving from scratch for every new $b$."
  },
  "A4.7": {
    "what": "Every solution splits neatly into two parts, like a parked car (a fixed spot) plus all the ways it could still roll along a slope. Write it as $$x = x_p + x_h,$$ where $x_p$ is one particular solution that satisfies $Ax=b$, and $x_h$ is anything solving $Ax=0$, the 'wiggle room'. If the only wiggle is zero, the solution is unique; if there's a whole family of wiggles, there are infinitely many solutions sharing the same shape.",
    "why": "It explains why systems have either exactly one answer or a whole parallel family, and lets you describe every solution by finding just one plus the free directions."
  },
  "A4.8": {
    "what": "Traffic at intersections, currents in a circuit, mixing chemicals, these all look like different stories but have the same skeleton. The trick is always: name your unknowns, turn each rule or balance into one linear equation, and stack them into $Ax=b$. $$\\text{real problem}\\;\\to\\;Ax=b\\;\\to\\;\\text{solve}\\;\\to\\;\\text{interpret}.$$ Then you solve the matrix and translate the numbers back into the real answer (cars per hour, amps, grams).",
    "why": "It shows that one method handles a huge range of real-world problems, so learning to set up $Ax=b$ pays off everywhere."
  },
  "A4.9": {
    "what": "This is about handing the row-reduction grunt work to Maple, a computer-algebra program, the way you'd use a calculator instead of doing long division by hand. You type the matrix in row by row, then ask Maple to do the sweep for you. The key commands are $\\texttt{Matrix([[a,b],[c,d]])}$ to enter it and $\\texttt{ReducedRowEchelonForm(A)}$ to reduce it; $\\texttt{RowOperation(A,[i,j])}$ does a single step if you want to go slowly. The computer crunches the arithmetic, but you still read off the pivots and decide what the answer means.",
    "why": "It frees you from arithmetic slips on big systems, so you can handle 50-variable problems and focus on interpreting the result."
  },
  "A4.P": {
    "what": "This is the mixed practice set for the whole chapter, like a sport's match after weeks of drilling separate skills. A problem won't tell you which technique to use, so first set it up as $(A\\mid b)$ and reduce to echelon form, then read the verdict. $$(A\\mid b)\\to\\text{REF}\\to\\text{classify}\\to\\text{solve}.$$ Always state plainly which of the three cases you're in: no solution, exactly one, or infinitely many.",
    "why": "It trains you to pick the right method on your own and to always commit to a clear verdict, which is exactly what exams test."
  },
  "A5.1": {
    "what": "A matrix can be thought of as a machine that transforms space, and multiplying matrices means running those machines back to back. To chain them, the inner sizes must match: an $m\\times n$ times an $n\\times p$ gives an $m\\times p$ result. Order matters a lot, like putting on socks then shoes versus shoes then socks, so usually $AB\\neq BA$. For example, with $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ and $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$, $AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$ but $BA=\\begin{pmatrix}3&4\\\\1&2\\end{pmatrix}$.",
    "why": "Knowing how matrices combine, and that order can't be swapped, is the foundation for everything from 3D graphics to solving big systems."
  },
  "A5.2": {
    "what": "Imagine writing your data in a grid, then tilting the page and reading the rows downward as columns instead of across. The transpose does exactly that: it flips a matrix over its main diagonal (top-left to bottom-right), so the entry in row $i$, column $j$ swaps places with the one in row $j$, column $i$, i.e. $(A^T)_{ij}=A_{ji}$. For example a $2\\times3$ matrix becomes a $3\\times2$ one. A matrix that looks identical after the flip is called symmetric.",
    "why": "It is the simplest way to reshape data (turn wide tables into tall ones) and it shows up everywhere later, like spotting symmetric matrices and writing dot products as $\\mathbf{u}^T\\mathbf{v}$."
  },
  "A5.3": {
    "what": "An inverse matrix is the 'undo' button for a transformation. If matrix $A$ stretches and rotates space, then $A^{-1}$ puts everything back exactly where it started, so doing both leaves nothing changed: $AA^{-1}=I=A^{-1}A$, where $I$ is the do-nothing identity matrix. But undo only works if no information was lost; if $A$ squashes the plane flat onto a line, you can't un-squash it. Such a matrix is called singular and has no inverse.",
    "why": "Once you can invert $A$, you can solve a whole system $A\\mathbf{x}=\\mathbf{b}$ in one move as $\\mathbf{x}=A^{-1}\\mathbf{b}$, instead of row-reducing every time."
  },
  "A5.4": {
    "what": "The determinant is a single number that tells you how much a matrix stretches or shrinks area (or volume). If a $2\\times2$ matrix has determinant $2$, every shape it acts on comes out with twice the area. You compute it as $\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc$. A determinant of $0$ is the warning light: the matrix has flattened space onto a line, so it is singular and cannot be inverted.",
    "why": "It is a one-glance test for whether a matrix is invertible (nonzero means yes), which saves you from trying to undo a transformation that destroyed information."
  },
  "A5.5": {
    "what": "Nobody inverts a $5\\times5$ matrix by hand. Maple is a computer-algebra calculator that does the heavy matrix work for you, so this lesson is about typing the right commands and reading the answers. You build a matrix, then ask for what you need: $\\texttt{Determinant(A)}$ for the scaling number, $\\texttt{MatrixInverse(A)}$ for the undo, $\\texttt{Transpose(A)}$ for the flip. One quirk: multiply matrices with a dot, $\\texttt{A . B}$, never a plain $\\texttt{*}$.",
    "why": "It lets you check chapter-5 calculations instantly and handle big matrices that would be hopeless by hand, while you stay in charge of deciding which operation is the right one."
  },
  "A5.P": {
    "what": "This is a mixed practice set covering all of chapter 5 at once: matrix arithmetic, transposes, inverses, determinants, and solving systems. Unlike a single-topic exercise, it won't tell you which tool to grab, so your first job is to pick the method. A quick routine helps: check the dimensions match before multiplying, and check the determinant is nonzero before reaching for an inverse. Then decide whether the answer should be a matrix, a single number, or a yes/no classification.",
    "why": "Choosing the right method first is the real exam skill, and rehearsing it here means you won't freeze when a question doesn't hand you the technique."
  },
  "C1.1": {
    "what": "A set is just a collection of things that pass one membership rule, like a guest list. Two operations combine lists: a union $A\\cup B$ is 'on list A OR list B', and an intersection $A\\cap B$ is 'on BOTH lists'. The standard number sets nest inside each other, $\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}$ (counting numbers, then integers, then fractions, then all real numbers). When you write an answer as intervals, a square bracket includes the endpoint and a parenthesis excludes it, so a typed answer might be $(-\\infty,0)\\cup(1,\\infty)$.",
    "why": "This is the precise language for describing exactly which numbers count as solutions, which you'll use to write down answers for inequalities and domains next."
  },
  "C1.2": {
    "what": "To solve an inequality like $\\frac{x-3}{x+1}\\ge0$ you don't need a value; you need to know where the expression is positive, negative, or zero. The trick: a fraction is positive when top and bottom have the same sign, negative when their signs differ. Mark the spots where each part is zero ($x=3$ and $x=-1$) on a number line, then test the sign in each gap; here the answer is $(-\\infty,-1)\\cup[3,\\infty)$. Note $x=-1$ is excluded because the denominator can't be zero, so it gets a parenthesis, not a bracket.",
    "why": "It tells you the full range of inputs that keep a quantity within a safe limit, which is exactly how you set conditions and constraints throughout calculus."
  },
  "C1.3": {
    "what": "Absolute value just means distance, and distance is never negative. So $|x|$ is how far $x$ sits from $0$ on the number line: $|{-2}|=2$ and $|7|=7$. The rule is $|x|=x$ when $x\\ge0$ and $|x|=-x$ when $x<0$ (the second case flips a negative into a positive). More usefully, read $|x-a|$ as 'the distance from $x$ to $a$', so $|x-3|=4$ means $x$ is $4$ steps away from $3$.",
    "why": "Reading absolute value as distance turns messy equations and inequalities into simple 'how far apart' questions, which is the key to handling them and, later, defining limits."
  },
  "C1.4": {
    "what": "A function is a vending machine: you put one thing in, you get exactly one thing out, every time. We write $f:A\\to B$. The inputs it will accept are the domain (you can't feed a square-root machine a negative number, or a divide machine a zero), and the outputs that actually come out are the range. The one rule that matters: each input gives exactly one output, never two.",
    "why": "Knowing the domain tells you where a function is even allowed to live, which is the first check before doing any calculus on it."
  },
  "C1.5": {
    "what": "A polynomial is the friendly, well-behaved kind of function: just whole-number powers of $x$ added up, like $x^2-4x+1$, defined for every real number. A rational function is one polynomial divided by another, $f(x)=\\frac{p(x)}{q(x)}$, like a recipe where you divide by something. The catch is the same as in real life: you can never divide by zero, so you must throw out any $x$ that makes the bottom zero. For $\\frac{x+2}{x-3}$ you must exclude $x=3$.",
    "why": "Spotting where the denominator hits zero tells you exactly where the graph breaks or blows up, before you study its behaviour."
  },
  "C1.6": {
    "what": "Picture a dot riding around a circle forever: its height traces $\\sin x$ and its sideways position traces $\\cos x$, so both just repeat every full loop, a period of $2\\pi$. In calculus we always measure the angle in radians, not degrees. The one identity to keep in your pocket is $\\sin^2 x+\\cos^2 x=1$ (it's just Pythagoras on that circle). Tangent, $\\tan x=\\frac{\\sin x}{\\cos x}$, repeats twice as fast and breaks wherever $\\cos x=0$.",
    "why": "These repeating waves model anything that cycles, and the identity lets you simplify messy expressions before differentiating or integrating them."
  },
  "C1.7": {
    "what": "Think of a toolbox of standard parts: polynomials, fractions of them, roots, the sine/cosine waves, exponentials $e^x$, logarithms, and inverse trig functions. Elementary functions are just these basic parts snapped together by adding, multiplying, dividing, or feeding one into another. Almost every function you meet in first-year calculus is built from this one toolbox.",
    "why": "Once you recognise a function as a combination of familiar parts, you already know its rules and can differentiate or integrate it piece by piece."
  },
  "C1.8": {
    "what": "Usually a function hands you $y$ directly, like a label that says 'I'm at this height'. An implicit relation instead just gives a rule both $x$ and $y$ must obey together, written $F(x,y)=0$ — for example a circle $x^2+y^2-1=0$. It draws a curve, but that curve isn't always a single function: at most $x$ values the circle has two heights, a top and a bottom. The vertical-line test still rules: for a true function, one $x$ can give only one $y$.",
    "why": "Many real curves can only be written this tangled way, and recognising when they do (or don't) define $y$ as a function sets up implicit differentiation later."
  },
  "C1.9": {
    "what": "Continuous means you can draw the graph without lifting your pen — no holes, no jumps, no sudden teleports. Formally, at a point $a$ three things must all agree: the function actually has a value there, the graph is heading toward a single height as you approach, and that height is the value: $\\lim_{x\\to a}f(x)=f(a)$. If the spot you're walking toward matches the spot you land on, it's continuous there.",
    "why": "Continuity is the safety check that lets limits, the Intermediate Value Theorem, and later derivatives behave the way you expect."
  },
  "C1.10": {
    "what": "Maple is a calculator on steroids — a computer that does algebra and draws graphs for you. In this chapter you'd use it to do the chapter's own jobs faster: type something like `solve(x-3 > 0)` to check an inequality, or `plot(f(x))` to see a graph. The key habit is knowing what you asked it: a domain, a sign chart, a picture, or a simplification. Maple confirms your maths; it doesn't think for you.",
    "why": "Letting the computer check your by-hand work catches arithmetic slips and builds confidence that your reasoning is right."
  },
  "C1.P": {
    "what": "This is the mixed-bag practice set — exam-style questions pulled from across all of Chapter 1, with no label telling you which method to use. The trick is to run a checklist in order: first find the domain (where is the function even defined?), then do the algebra, then picture the graph, then check continuity. Asking 'what kind of thing is this?' before diving in tells you which tool to grab.",
    "why": "Real exams never announce the method, so practising the pick-the-right-tool decision is what makes the later calculus chapters click."
  },
  "C10.1": {
    "what": "Hang a heavy chain or power line between two poles and let it droop. The exact shape it settles into is the curve $\\cosh x$ (not a parabola). It comes purely from exponentials, not from circles or angles: $$\\cosh x=\\frac{e^x+e^{-x}}2,\\qquad \\sinh x=\\frac{e^x-e^{-x}}2.$$ They are called 'hyperbolic' because $\\cosh^2 x-\\sinh^2 x=1$ traces a hyperbola, just as $\\cos^2 t+\\sin^2 t=1$ traces a circle.",
    "why": "These two functions are the building blocks for the whole chapter, and they describe the real shape of any hanging cable or chain."
  },
  "C10.2": {
    "what": "Once you have the drooping cable, the other four hyperbolic functions are just ratios you read off it. The star one is $\\tanh x=\\sinh x/\\cosh x$, the slope of the cable at a point. The rest are reciprocals: $\\operatorname{sech}x=1/\\cosh x$, plus $\\coth x$ and $\\operatorname{csch}x$. Watch the bottom of the sag: since $\\sinh 0=0$, both $\\coth x$ and $\\operatorname{csch}x$ blow up at $x=0$, while $\\tanh x$ stays politely trapped between $-1$ and $1$.",
    "why": "It gives you the slope and the reciprocal tools you need before differentiating, and shows you exactly where each one is undefined."
  },
  "C10.3": {
    "what": "Think of these identities as rules the cable's tension can never break, not random facts to cram. The master rule is $\\cosh^2 x-\\sinh^2 x=1$. Divide it by $\\cosh^2 x$ and you instantly get $$1-\\tanh^2 x=\\operatorname{sech}^2 x.$$ The addition formulas look like the trig ones, but note the catch: $\\cosh(x+y)=\\cosh x\\cosh y+\\sinh x\\sinh y$ has a plus sign where ordinary cosine would have a minus.",
    "why": "These let you simplify messy hyperbolic expressions and derive new formulas from just one rule instead of memorising dozens."
  },
  "C10.4": {
    "what": "Differentiating tells you how steeply the cable's tension pulls at each point, and it is cleaner than ordinary trig because nothing oscillates. The big surprise: $\\cosh$ does NOT pick up a minus sign like $\\cos$ does. $$\\frac{d}{dx}\\sinh x=\\cosh x,\\qquad \\frac{d}{dx}\\cosh x=\\sinh x,\\qquad \\frac{d}{dx}\\tanh x=\\operatorname{sech}^2 x.$$ The reciprocal ones (like $\\operatorname{sech}$ and $\\coth$) do carry minus signs. Integrating just runs these backwards.",
    "why": "These derivative and integral rules are what let you actually do calculus with hyperbolic functions, with far less sign-juggling than circular trig."
  },
  "C10.5": {
    "what": "The forward functions take the towers and tell you how the cable sags. The inverse functions run it backwards: given the sag, work out where the anchors must sit. Which inverses exist depends on which forwards are reversible: $\\sinh^{-1}$ accepts every real number, $\\tanh^{-1}$ only accepts inputs in $(-1,1)$ (because $\\tanh$ never leaves that range), and $\\cosh^{-1}$ needs a restricted branch since $\\cosh$ isn't one-to-one.",
    "why": "Inverse hyperbolic functions let you solve a hyperbolic equation for the unknown input, and they are exactly the answers that pop out of the next section's integrals."
  },
  "C10.6": {
    "what": "When an integral hides a $\\sqrt{x^2+a^2}$ or $\\sqrt{x^2-a^2}$ on the bottom, that square root is the tell-tale sign the answer is an inverse hyperbolic function. The headline result is $$\\int\\frac{dx}{\\sqrt{x^2+a^2}}=\\sinh^{-1}\\!\\left(\\frac xa\\right)+C.$$ A $\\sqrt{x^2-a^2}$ gives $\\cosh^{-1}(x/a)$ instead. If the quadratic is messy, complete the square first to reveal the $a^2$.",
    "why": "It turns a whole family of otherwise-hard integrals into a quick pattern-match, so you spot the answer the moment you see that square root."
  },
  "C10.7": {
    "what": "Don't memorise a wall of hyperbolic formulas; memorise the cable and rebuild the rest. The short core card is: the $e^x$ definitions of $\\sinh$ and $\\cosh$, their derivatives $\\sinh'x=\\cosh x$ and $\\cosh'x=\\sinh x$ (no minus signs), and the master rule $\\cosh^2 x-\\sinh^2 x=1$. Add $\\tanh x=\\sinh x/\\cosh x$ and $\\frac{d}{dx}\\sinh^{-1}x=1/\\sqrt{1+x^2}$, and everything else unpacks from there.",
    "why": "Carrying five anchor facts instead of twenty means you can regenerate any identity or integral under exam pressure without blanking."
  },
  "C10.8": {
    "what": "This is the chapter's payoff: the actual hanging-cable equation, derived in full. Two physical numbers fix the shape: the sideways tension $H$ and the cable's weight per length $w$. The cable settles into $$y=\\frac Hw\\cosh\\!\\left(\\frac{wx}{H}\\right).$$ Read it off: $H/w$ is the vertical scale, so pulling the anchors harder (bigger $H$) gives a flatter, shallower curve.",
    "why": "It's the real engineering model behind suspension-bridge cables and ship mooring lines, showing where $\\cosh$ comes from in the physical world."
  },
  "C10.9": {
    "what": "This is a cheat-sheet for typing hyperbolic functions into Maple so it does not silently give wrong answers. The forward ones are plain names: $\\texttt{sinh}$, $\\texttt{cosh}$, $\\texttt{tanh}$ (and $\\texttt{csch}$, $\\texttt{sech}$, $\\texttt{coth}$). The big trap is the inverses: you must write $\\texttt{arcsinh}$, $\\texttt{arccosh}$, $\\texttt{arctanh}$, never $\\texttt{sinh}^{-1}$, because Maple reads the $-1$ as 'one over' and corrupts your result.",
    "why": "Getting the syntax right means the computer checks your hyperbolic and inverse-hyperbolic work instead of handing back a confident but wrong answer."
  },
  "C10.P": {
    "what": "This is the mixed practice set covering all of Chapter 10 (hyperbolic functions), like a final exam where the questions are shuffled and unlabelled. The first move on any question is to spot its type: a definition, an identity, a derivative, an inverse form, or an integral. The universal fallback is to rewrite everything back into the $e^x$ definitions, lean on the master identity $\\cosh^2x-\\sinh^2x=1$, or use the standard derivative table (remembering that $\\frac{d}{dx}\\cosh x=\\sinh x$, with no stray minus sign).",
    "why": "Practising method-selection across the whole chapter is what prepares you to handle exam problems that do not tell you which tool to reach for."
  },
  "C2.1": {
    "what": "Imagine a wobbly toy car that shakes a lot when you switch it on, but after rolling for a long time it just cruises at one steady speed. A limit at infinity asks: as $x$ gets bigger and bigger forever, what single value does $f(x)$ settle down to? We write $\\lim_{x\\to\\infty}f(x)=L$, meaning the outputs get and stay as close as you like to the steady level $L$. It is about the long-run cruising value, not about ever 'arriving' at infinity.",
    "why": "It tells you the eventual behaviour of a process once the early wobbles fade, which is exactly what horizontal asymptotes and long-run predictions are built on."
  },
  "C2.2": {
    "what": "Think of a promise between a fussy customer and a factory. The customer first names an error margin $\\epsilon$ (how close to $L$ is 'close enough'); then you must find a cut-off $M$ so that every input past it keeps the output inside that margin. In symbols: for every $\\epsilon>0$ there is an $M$ with $x>M\\Rightarrow|f(x)-L|<\\epsilon$. The key is the order: the customer picks $\\epsilon$ first, then you find the $M$ that honours it.",
    "why": "This nails down exactly what 'gets close to $L$' really means, turning a vague picture into a rule you can actually prove."
  },
  "C2.3": {
    "what": "If C2.2 is the contract, this is you signing it and showing you can deliver. You are handed any $\\epsilon>0$ and must produce the cut-off that forces $|f(x)-L|<\\epsilon$. The trick is to work backwards first: start from the inequality you need and simplify it into a plain condition on $x$. Then write it forwards cleanly: let $\\epsilon>0$ be given, name your cut-off, and show the margin always holds.",
    "why": "It turns the limit definition into a repeatable recipe, so you can rigorously confirm a limit instead of just guessing from a table."
  },
  "C2.4": {
    "what": "Picture a jittery hiker squeezed between a low ceiling and a high floor in a narrowing canyon. If both walls funnel toward the same doorway, the hiker has no choice but to go through it too. That is the squeeze theorem: if $g(x)\\le f(x)\\le h(x)$ and both $g$ and $h$ head to the same limit $L$, then $f$ must also go to $L$. For example $x\\sin(1/x)$ is trapped between $-|x|$ and $|x|$, so it is forced to $0$ as $x\\to0$.",
    "why": "It lets you pin down tricky limits that you cannot compute directly, just by trapping them between two friendly bounds."
  },
  "C2.5": {
    "what": "Imagine walking toward a point on a bridge from the left side and from the right side. If both walks bring you to the exact same height, the bridge connects smoothly; if they land at different heights, there is a gap. A limit at a point exists only when both sides agree: $\\lim_{x\\to a}f(x)=L$ exactly when $\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)$. This is also how you crack a $0/0$ form like $\\frac{x^2-1}{x-1}$, which simplifies to $x+1$ and approaches $2$ as $x\\to1$.",
    "why": "Matching the two sides is the test for whether a function joins up cleanly, which is the foundation of continuity and of differentiation."
  },
  "C2.6": {
    "what": "Maple is a calculator that does algebra and limits for you, but it never guesses what you mean. To take a limit you must spell out three things: the function, which variable moves, and where it heads. You type $\\texttt{limit}(f(x),x=a)$, and add a side like $\\texttt{limit}(f(x),x=a,\\texttt{left})$ to approach from one direction only. Use the word $\\texttt{infinity}$ (no spaces) for an unbounded target.",
    "why": "It lets you check your hand-computed limits and handle messy expressions quickly, as long as you state the variable and target precisely."
  },
  "C2.P": {
    "what": "Think of this as a mixed bag of limit puzzles for the whole chapter, like an exam grab-bag where each question is a different shape. The trick is to NAME the kind of limit before you compute: is $x$ heading to infinity, to a single point $a$, approaching from one side only, stuck in a $\\tfrac{0}{0}$ form, or asking for a proof? Once you spot the type, the matching method (asymptote behaviour, factor-and-cancel, the squeeze theorem, or one-sided checks) is obvious. So the first move is diagnosis, not algebra.",
    "why": "Picking the method first saves you from grinding the wrong tool on every problem, which is exactly how you stay fast and accurate under exam time pressure."
  },
  "C3.1": {
    "what": "If every Lego brick is solid, anything you snap together from them is solid too. Continuous functions work the same way: if $f$ and $g$ are both unbroken (continuous) at a point $a$, then $f+g$, $f-g$, and $fg$ are automatically unbroken there as well. The one gotcha is division: $\\tfrac{f}{g}$ stays continuous EXCEPT where the bottom $g$ hits zero, since you can't divide by zero. So you almost never re-check from scratch; you just inspect the divisions.",
    "why": "This lets you instantly declare big, messy formulas continuous without doing a limit calculation for every piece, just by checking where a denominator could vanish."
  },
  "C3.2": {
    "what": "Checking continuity at one point is like inspecting one weld; checking it on an interval is inspecting the whole bridge span end to end. Inside the interval, every point must connect smoothly to its neighbours. The two endpoints are special: you can only walk up to them from inside the span, so you check them one-sidedly, meaning $\\lim_{x\\to a^+}f(x)=f(a)$ at the left end and $\\lim_{x\\to b^-}f(x)=f(b)$ at the right. A closed interval $[a,b]$ includes both ends; an open one $(a,b)$ leaves them out.",
    "why": "Whole-interval continuity is the entry ticket for the big theorems coming next (intermediate value, max-min), which only work on an unbroken closed span."
  },
  "C3.3": {
    "what": "Picture a submarine diving from the surface down to $-500$ metres: it physically cannot skip a depth, it must pass through every value in between. The Intermediate Value Theorem says the same for an unbroken (continuous) function on $[a,b]$. If it starts below some target height $z$ and ends above it, it is forced to actually hit $z$ at least once: there is a point $c$ with $f(c)=z$. The classic use: if $f$ starts negative and ends positive, it must cross zero somewhere.",
    "why": "This is how you prove an equation HAS a solution in a range, even before you can find it, which is the basis of root-finders like bisection."
  },
  "C3.4": {
    "what": "Trap an unbroken process inside a sealed box and it can't run away to infinity; it must hit a highest point and a lowest point somewhere inside. That's the Maximum-Minimum Theorem: a continuous function on a CLOSED interval $[a,b]$ is guaranteed to reach an actual peak and an actual valley. Formally there exist points $c,d$ with $f(c)\\le f(x)\\le f(d)$ for every $x$ in the box. The closed interval matters: leave an end open and the peak could escape to the missing edge.",
    "why": "It guarantees a true best-case and worst-case value exist, which is what every optimisation problem (cheapest cost, peak load) quietly relies on."
  },
  "C3.P": {
    "what": "This is mixed practice covering the whole 'guarantee' chapter, where you don't compute a number so much as certify a fact. The recurring recipe is the same: check the hypotheses (is the function continuous? is the interval closed?), then name the right theorem, then state its guaranteed conclusion. Use the Intermediate Value Theorem when you need to show a crossing or a solution exists; use the Maximum-Minimum Theorem when you need to show a peak and valley exist. Hypotheses first, theorem second.",
    "why": "Knowing which theorem each problem is asking for is the whole game here, since each one only delivers its conclusion when its specific conditions are met."
  },
  "C4.1": {
    "what": "A derivative is a speedometer for a curve: it reads off how fast the output is changing at one exact instant. You get it by taking the slope between two nearby points and sliding them together until they merge into a single touching point, giving $$f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}.$$ That limiting slope is the tangent line, the straight line that just grazes the curve at $x$. So 'derivative', 'instantaneous rate of change', and 'tangent slope' are three names for the same number.",
    "why": "It turns any curve into a speed read-out at every point, which is how you find velocities, growth rates, and where a graph is rising or falling."
  },
  "C4.2": {
    "what": "Instead of redoing the slow limit every time, these rules are ready-made shortcuts for differentiating products, quotients, and compositions. The star of the chapter is the chain rule, which works like stacked gears: if gear A spins 3 times as fast as B, and B spins 2 times as fast as C, then A spins $3\\times 2=6$ times as fast as C. You just multiply the rates from the outside in: $(f\\circ g)'(x)=f'(g(x))\\,g'(x)$. The product rule gives $(fg)'=f'g+fg'$, and the quotient rule handles a fraction: $\\left(\\tfrac{f}{g}\\right)'=\\dfrac{f'g-fg'}{g^2}$.",
    "why": "These rules let you differentiate complicated nested formulas in seconds, which is essential before tackling anything built from layers of functions."
  },
  "C4.3": {
    "what": "When a shop sells you a gearbox, it comes with a spec sheet you can trust because each gear was bench-tested first. This lesson is the bench-test for the differentiation rules: instead of accepting the product rule and chain rule on faith, you derive them straight from the limit definition $f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}$. The classic trick for the product rule is sneaking in a clever zero, adding and subtracting the same middle term to split one messy fraction into two tidy ones. The chain rule proof confirms that nested rates really do multiply: $(f\\circ g)'(x)=f'(g(x))\\,g'(x)$.",
    "why": "Once a rule is proven, you can use it forever without going back to first principles, and you learn the 'add-and-subtract a clever zero' move that shows up all over calculus."
  },
  "C4.4": {
    "what": "Imagine two gears welded together so you cannot pull them apart to study one alone. Sometimes an equation tangles $x$ and $y$ that way, like $x^2+y^2=25$, and you cannot neatly solve for $y$. Implicit differentiation lets you differentiate the whole equation as it stands, treating $y$ as a hidden function of $x$. Every time you hit a $y$, the chain rule tacks on a factor of $\\frac{dy}{dx}$; then you collect those terms and solve for the slope. $$\\frac{d}{dx}\\,g(y)=g'(y)\\,\\frac{dy}{dx}.$$",
    "why": "It gives you the slope of curves you could never untangle into $y=\\dots$ form, which is exactly what you need for circles, ellipses, and any linked-variable system."
  },
  "C4.5": {
    "what": "A radar speed gun needs a smooth, flowing surface to get a clean reading; point it at a sharp corner and the reading breaks. A derivative is the same: a function must be smooth at a point to be differentiable there. This lesson nails the one-way rule: differentiable always means continuous, but continuous does NOT always mean differentiable. The famous counterexample is $|x|$ at $x=0$, an unbroken curve with a sharp corner, so it has no single slope there. For split (piecewise) functions you check both that the pieces join up and that their slopes match at the seam.",
    "why": "It tells you exactly where a derivative is allowed to exist, so you know when a graph's corners or jumps will sabotage your calculus."
  },
  "C4.6": {
    "what": "Zoom in far enough on any curved road on a map and the little patch you see looks dead straight. Linear approximation uses that trick: near a point $a$, replace the curve with its tangent line so you can do quick straight-line arithmetic instead of hard calculus. $$f(x)\\approx f(a)+f'(a)(x-a).$$ For example, to estimate $\\sqrt{16.1}$, anchor at $a=16$ where $f=4$ and $f'=\\tfrac18$, giving $4+\\tfrac18(0.1)=4.0125$, almost exactly the true $4.01248$. It only stays accurate while $x$ hugs the anchor $a$.",
    "why": "It turns a hard function into one easy multiply-and-add, which is how calculators, physics engines, and quick mental estimates approximate values fast."
  },
  "C4.7": {
    "what": "Picture air being pumped into a balloon: as the radius grows, the volume grows too, and both are changing every second. A rate of change is a derivative taken with respect to time, $\\frac{dr}{dt}$, telling you how fast something moves right now. Related-rates problems link two such moving quantities through one equation, then the chain rule passes the speed from one to the other. $$\\frac{dV}{dt}=\\frac{dV}{dr}\\,\\frac{dr}{dt}.$$ The reliable recipe: name the variables, write the equation connecting them, differentiate with respect to time, then plug in the known rate.",
    "why": "It lets you find one unknown speed from another, like how fast a water level rises in a draining tank or how fast a shadow lengthens as someone walks."
  },
  "C4.8": {
    "what": "Throw a ball straight up: at the very top of its flight, for one frozen instant, its vertical speed is exactly zero before it falls back down. A stationary point is that moment for any curve, the place where the slope flattens to zero. $$f'(c)=0.$$ You find them by setting the derivative equal to zero and solving. Careful, though: zero slope marks peaks (maxima), valleys (minima), AND flat pauses that are neither, so finding $f'(c)=0$ is only step one.",
    "why": "Stationary points are where things reach their biggest or smallest values, which is the heart of every optimisation problem, from maximum profit to minimum material."
  },
  "C4.9": {
    "what": "Think of Maple as a tireless lab assistant that does the algebra exactly as told, but only if you spell out the command precisely. For derivatives you type $\\texttt{diff(f(x), x)}$, where the second slot names the variable you are differentiating by. A second derivative is just another call: $\\texttt{diff(f(x), x, x)}$. The key habit is writing a dependent variable as $\\texttt{y(x)}$, not bare $\\texttt{y}$, so Maple knows it is a moving function (this is what makes implicit differentiation work). Set the problem up by hand first, then let Maple check the grind.",
    "why": "It lets you verify messy derivatives and handle huge expressions without arithmetic slips, freeing you to focus on the reasoning instead of the bookkeeping."
  },
  "C4.P": {
    "what": "This is a mixed bag of exam-style problems spanning all of Chapter 4, like a sports tryout that throws every drill at you in random order. No problem is labelled with its method, so your first job is to diagnose: does it say 'from first principles' (use the limit definition), is $y$ tangled with $x$ (implicit differentiation), is something changing in time (related rates), or does it ask for a peak or valley (set $f'=0$)? Pick the tool, run it, then sanity-check the domain, continuity, and units. $$\\text{spot the type}\\to\\text{choose the rule}\\to\\text{solve}\\to\\text{check}.$$",
    "why": "It trains you to recognise which technique a bare problem needs, which is the real skill an exam tests, not just executing a rule you were handed."
  },
  "C5.1": {
    "what": "Drive between two towns and your trip computer shows an average speed. The Mean Value Theorem says there was some exact instant when your speedometer read precisely that average. If you averaged 90 km/h, at some moment the needle sat exactly on 90. In symbols, somewhere inside the interval the slope equals the overall average slope: $$f'(c)=\\frac{f(b)-f(a)}{b-a}.$$ This only works if the trip is unbroken (continuous) and has no sharp corner (smooth) in between.",
    "why": "It links an average you can measure over a whole interval to an instantaneous value you cannot, which is the engine behind the inequality and error-bound tricks coming next."
  },
  "C5.2": {
    "what": "This is the one clever trick that makes the theorem provable: tilt the picture until the slanted chord becomes flat ground. You subtract the straight chord line from the curve to build a new function $g$. Now both endpoints sit at the same height, since $g(a)=g(b)=0$. Any smooth path that starts and ends at the same height must level off somewhere, so there's a point where $g'(c)=0$ (this is Rolle's theorem). Tilt the picture back and that flat spot becomes the MVT conclusion.",
    "why": "It shows the MVT isn't magic, just Rolle's theorem in disguise, and the 'subtract the trend, then analyse' move reappears all over maths and signal processing."
  },
  "C5.3": {
    "what": "Here the MVT turns a speed limit into a distance guarantee. It says the change in a function equals its slope at some point times the gap: $$f(x)-f(a)=f'(c)(x-a).$$ So if the slope never rises above a value $M$ across the interval, the total change can't outrun $M(x-a)$, giving the bound $f(x)\\le f(a)+M(x-a)$. A lower bound on the slope flips the inequality the other way. The trick is choosing a function whose derivative has an obvious, simple bound.",
    "why": "It is the standard way to prove tidy inequalities like $\\sin x \\le x$, by bounding a derivative instead of wrestling with the function directly."
  },
  "C5.4": {
    "what": "Every estimate needs a worst-case error budget, and the MVT hands you one. If the derivative's size never exceeds $M$ between two inputs, the output can't drift further than $M$ times the input gap: $$|f(x)-f(a)|\\le M|x-a|.$$ Think of the derivative as an amplifier: it tells you how much a small wobble in the input can grow in the output. For example, near $x=4$ the slope of $\\sqrt{x}$ is at most $\\tfrac14$, so estimating $\\sqrt{4.1}$ by $2$ is off by at most $\\tfrac14\\times0.1=0.025$ (the true error is about $0.0248$).",
    "why": "It lets you replace a hard value with a nearby easy one and still promise how wrong you could be, which is exactly what sensor calibration and numerical methods need."
  },
  "C5.5": {
    "what": "Picture a climb-rate sensor strapped to the function: the derivative just reports whether you're going up or down. A positive reading $f'(x)>0$ means the function is rising; a negative reading $f'(x)<0$ means it's falling. A reading stuck at zero across a stretch means a flat plateau, so the function is constant there. A sign chart is simply the full log of that sensor across the domain, marking where it flips between plus and minus.",
    "why": "Knowing where a function rises or falls is how you sketch its shape and locate the turning points where it switches direction."
  },
  "C5.6": {
    "what": "If the first derivative is a speedometer, the second derivative is the accelerometer: it tells you whether the climb rate itself is speeding up or easing off. When $f''(x)>0$ the curve is concave up, a valley-shaped bowl holding water; when $f''(x)<0$ it's concave down, a dome that sheds it. The moment the accelerometer crosses zero and the curvature flips is an inflection point.",
    "why": "Concavity refines a graph's shape and gives a quick test for whether a flat spot is a peak or a trough, which feeds straight into finding maxima and minima."
  },
  "C5.7": {
    "what": "To find a function's highest peak and lowest valley, first draw up a short suspect list, because an extreme value can only hide in three kinds of place: where the slope is zero, where the slope doesn't exist, or right at the boundary fence (the endpoints). $$\\text{candidates}=\\{f'=0\\}\\cup\\{f'\\text{ undefined}\\}\\cup\\text{endpoints}.$$ On a closed interval the global max and min must be on that list, so you just evaluate the function at each suspect and pick the biggest and smallest numbers.",
    "why": "It is the reliable recipe for optimisation: finding the best or worst value of a quantity, like a design's peak load or minimum clearance."
  },
  "C5.8": {
    "what": "Counting how many times a function hits zero bolts two facts together. First, if the derivative keeps one fixed sign, the function is a one-way staircase, always climbing or always falling, so it can cross any given level at most once. Second, if it also starts below zero and ends above (or vice versa), the Intermediate Value Theorem forces at least one crossing. At most one plus at least one pins the count to exactly one zero on that interval.",
    "why": "It proves an equation has one and only one solution, which is what you need to guarantee a system has a single, well-defined operating point."
  },
  "C5.9": {
    "what": "Picture watching a car's speedometer the whole trip and then working out where the car actually is. An antiderivative does exactly that: you're handed a rate $f(x)$ and you rebuild the original quantity $F(x)$ whose slope is that rate, so $F'(x)=f(x)$. For example, $x^2$ is an antiderivative of $2x$. But you can't know the car's starting position from speed alone, so every answer carries an unknown shift $+C$: $$\\int f(x)\\,dx = F(x)+C.$$",
    "why": "This is differentiation run backwards, and it's the gateway to integration: turning a known flow rate back into total volume, or a current back into total charge."
  },
  "C5.10": {
    "what": "Imagine two runners both crossing the finish line at the exact same instant, so the photo of the finish tells you nothing about who was really faster. A limit like $\\frac{0}{0}$ is that tie, and L'Hopital's rule breaks it by comparing the runners' speeds instead of their positions: $$\\lim_{x\\to a}\\frac{f(x)}{g(x)}=\\lim_{x\\to a}\\frac{f'(x)}{g'(x)}.$$ You may only use it after checking the form really is $\\frac{0}{0}$ or $\\frac{\\infty}{\\infty}$. It is not permission to differentiate the top and bottom whenever you feel like it.",
    "why": "It turns hopeless-looking ratios into easy ones, letting you evaluate limits that ordinary substitution leaves stuck at $\\frac{0}{0}$."
  },
  "C5.P": {
    "what": "Think of a doctor with one patient and a whole shelf of tests: the skill isn't running a test, it's choosing the right one and checking the patient qualifies first. These mixed problems span all of Chapter 5, so before grabbing a theorem (mean value, an inequality, an extremum, a zero count, an antiderivative, or L'Hopital) you first confirm its conditions hold, like continuity and differentiability. Read what the derivative is telling you, then pick the matching tool.",
    "why": "Exam questions rarely announce which method they want, so practising the check-then-choose habit is what stops you firing a theorem before its conditions are met."
  },
  "C6.1": {
    "what": "An inverse function is an undo button: it takes the output and gives you back the input, so $y=f(x)$ becomes $x=g(y)$. But undo only works if nothing got scrambled. If two different inputs ever produce the same output, running the machine backwards can't decide which input to return, so the undo breaks. These first examples show that being reversible means never sending two inputs to one output.",
    "why": "Spotting whether a function can be safely reversed is the gatekeeper for everything in this chapter; without it there is no inverse to talk about."
  },
  "C6.2": {
    "what": "A one-to-one function is like a vending machine where every button gives a different snack, so from the snack you can always tell which button was pressed. Formally, equal outputs force equal inputs: $f(x_1)=f(x_2)\\Rightarrow x_1=x_2$. A parabola like $y=x^2$ fails, because $x=2$ and $x=-2$ both give $4$. The horizontal line test is the quick visual check: if any horizontal line hits the graph twice, it's not one-to-one.",
    "why": "Only one-to-one functions can be inverted, so this test decides up front whether an inverse function even exists."
  },
  "C6.3": {
    "what": "Finding an inverse is just swapping the roles of input and output, like flipping which pipe is the inlet and which is the outlet. Geometrically that swap reflects the whole graph across the diagonal mirror line $y=x$. The two functions undo each other: $f^{-1}(f(x))=x$ and $f(f^{-1}(y))=y$. Careful: the symbol $f^{-1}$ means the inverse, not the reciprocal $\\tfrac{1}{f}$.",
    "why": "Once you can build $f^{-1}$, you can run any reversible process backwards, like converting a measured voltage back into the signal that produced it."
  },
  "C6.4": {
    "what": "If a gear setup makes the output climb steeply, running it in reverse makes that same change feel gentle. The inverse function theorem says the slope of the inverse is just the reciprocal of the original slope: $$g'(x)=\\frac{1}{f'(g(x))}.$$ So if the forward function has slope $4$ at a point, its inverse has slope $\\tfrac14$ at the matching point. It comes from differentiating $f(g(x))=x$ with the chain rule.",
    "why": "It lets you find the inverse's derivative without ever writing down a formula for the inverse, which is handy when that formula is messy or impossible."
  },
  "C6.5": {
    "what": "A sine wave repeats forever, so asking 'which angle gave this value?' has endlessly many answers. To get one clean answer, you lock the function to a single non-repeating window before inverting. Those windows are the principal ranges: $$\\sin^{-1}:[-1,1]\\to[-\\tfrac{\\pi}{2},\\tfrac{\\pi}{2}],\\qquad \\cos^{-1}:[-1,1]\\to[0,\\pi].$$ For instance $\\sin^{-1}(1)=\\tfrac{\\pi}{2}$ and $\\cos^{-1}(0)=\\tfrac{\\pi}{2}$. The window is what fixes the correct sign of every answer.",
    "why": "It gives trig a well-defined undo button, so you can recover a single, unambiguous angle from a ratio, which is exactly what you need to solve triangles and equations."
  },
  "C6.6": {
    "what": "This is about driving the Maple computer-algebra system to handle inverse trig safely, since Maple does the algebra but won't read your mind about which answer you want. The trap: typing $\\sin^{-1}(x)$ as `sin^(-1)(x)` makes Maple compute the reciprocal $1/\\sin(x)$, not the inverse angle. So you type the spelled-out names `arcsin(x)`, `arccos(x)`, `arctan(x)` instead, and because a wave like sine repeats forever, Maple only gives you back one standard angle (the principal value). When you need the other angles, you add a `solve` constraint to pin them down.",
    "why": "Knowing the exact command names lets you check inverse-trig work by machine instead of by hand, and stops the silent error of getting a reciprocal when you wanted an angle."
  },
  "C6.P": {
    "what": "Think of this as a mixed bag of exam questions covering all of Chapter 6, where the first job is to spot which of four moves the question wants. The four moves are: show a function is one-to-one, find or read off an inverse, compute the slope of an inverse with $g'(x)=\\frac{1}{f'(g(x))}$, or handle the restricted range of an inverse trig function. The biggest things to remember: $f^{-1}$ means the inverse machine, never the reciprocal $1/f$, and the inverse always swaps the domain and range.",
    "why": "Practising the 'which move is this?' decision is exactly what makes an exam feel fast, because each Chapter 6 question is really just one of these four reused ideas."
  },
  "C7.1": {
    "what": "A Cartesian curve is the familiar $y=f(x)$ graph, where the height $y$ is fully decided by the horizontal position $x$. Instead of plotting random points, you build the shape like a checklist: where is it allowed to live (domain), is it mirror-symmetric, where does it cross the axes (intercepts), and are there invisible walls it hugs but never touches (asymptotes)? An asymptote is like a guardrail the curve runs alongside forever, getting closer and closer but never crossing.",
    "why": "Running this checklist lets you sketch any function's shape quickly and correctly, instead of guessing from a handful of plotted dots."
  },
  "C7.2": {
    "what": "Picture a drone with two separate engines, one pushing it sideways and one pushing it up and down, both controlled by a single clock $t$. A parametric curve gives the position as $x=x(t)$ and $y=y(t)$, so instead of $y$ depending on $x$, both depend on time. This means you're tracing a path with a direction and a timeline, not just a static shape — the same point can even be revisited, and you know which way the curve was drawn.",
    "why": "This unlocks curves that aren't ordinary functions (like a full circle or a loop) and lets you track motion over time, which is how robot toolpaths and orbits are programmed."
  },
  "C7.3": {
    "what": "Forget left-right-up-down grid walking; polar coordinates work like a radar turret that spins to an angle $\\theta$ and shoots out to a distance $r$. Every point is described by 'turn this far, then go out this far,' and you convert back to a normal grid with $$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$ A circle becomes wonderfully simple here: just fix the distance $r$ and let the angle $\\theta$ sweep all the way around.",
    "why": "Anything built around a centre or that spins, like spirals, flower-petal shapes, and radar patterns, is far easier to describe by angle-and-distance than by an awkward $x$-$y$ equation."
  },
  "C7.4": {
    "what": "This is about telling Maple which kind of plot you mean, because the terminal can't see your curve and will just crash if the command doesn't match. There are three matching commands: an ordinary graph is `plot(f(x), x = a..b)`, a time-driven parametric path needs a bracketed list `plot([x(t), y(t), t = a..b])`, and an angle-based polar curve uses `polarplot(...)` from the `plots` package. The rule is simply: identify the coordinate system first, then pick the command that fits it.",
    "why": "Matching the command to the curve type is the difference between a clean picture and a failed render, and it's the practical skill that ties the whole chapter's curve-drawing together."
  },
  "C7.P": {
    "what": "This is a grab-bag of Chapter 7 curve-sketching problems, and the very first decision is always: which coordinate system is this — ordinary $y=f(x)$, parametric $(x(t),y(t))$, or polar $(r,\\theta)$? Once you've named it, each type has its own checklist: a Cartesian curve needs domain, symmetry, intercepts, and asymptotes; a parametric path needs direction and key $t$-values; a polar curve needs converting and finding where $r$ is largest or zero. Spot the system first, then run the matching recipe.",
    "why": "Getting the 'which system?' question right at the start means you apply the correct tools and never waste time forcing a polar or parametric curve into the wrong method."
  },
  "C8.1": {
    "what": "Imagine measuring the area under a smooth curve by tiling it with thin rectangles, like turning a smooth hill into a staircase. On each strip you can pick the shortest height (an underestimate, the lower sum) or the tallest height (an overestimate, the upper sum), so the true area is trapped in between: $$s_P(f)\\le I\\le S_P(f).$$ As you use thinner and thinner rectangles, the under- and over-estimates close in on one single number — and if exactly one number gets squeezed by every choice, that number $I$ is the integral $\\int_a^b f(x)\\,dx$. For example, under $y=x^2$ from $0$ to $1$, the two estimates squeeze toward $\\tfrac{1}{3}$.",
    "why": "This is the rigorous meaning of 'area under a curve,' and it's the foundation that makes the definite integral a precise, trustworthy number rather than a rough guess."
  },
  "C8.2": {
    "what": "This is the green light that says your area-by-rectangles trick is actually allowed to work. Picture a sound recorder turning a song into tiny digital samples: as long as the song doesn't suddenly scream to infinite loudness, more samples always lock onto the true sound. The rule here says any function that stays bounded (no infinite spikes) and is smooth except for a few clean jumps or corners on a closed interval $[a,b]$ is integrable. So the rectangle estimates are guaranteed to settle on one exact number.",
    "why": "It means almost every function you meet — polynomials, sines, exponentials, signals with a few jumps — definitely has a well-defined area, so you can integrate them without worrying."
  },
  "C8.3": {
    "what": "Think of a car's speed, but where going in reverse counts as a negative speed. A definite integral doesn't just measure 'square footage' under the curve; it adds area above the $x$-axis as positive and subtracts area below it. So $\\int_a^b f(x)\\,dx$ is net travel, not total distance. For example $\\int_{-1}^{1} x\\,dx = 0$: the backward part exactly cancels the forward part. If you truly want the total distance covered, integrate $|f(x)|$ instead, or split at each axis crossing and add every piece as positive.",
    "why": "Signed area is exactly what you need to track net displacement, net charge, or net profit, where overshoots and undershoots should cancel."
  },
  "C8.4": {
    "what": "These are the plumbing rules that let you tidy an integral before computing it, like rearranging a circuit so it's easier to read. Linearity lets you pull constants out front and split a sum into separate pieces: $\\int_a^b(\\alpha f+\\beta g)=\\alpha\\int_a^b f+\\beta\\int_a^b g$. Interval additivity says two back-to-back trips join into one: $\\int_a^b f=\\int_a^c f+\\int_c^b f$. And comparison says a smaller curve has a smaller total area.",
    "why": "These rules let you break a scary integral into bite-sized known pieces and quickly bound an answer without computing it exactly."
  },
  "C8.5": {
    "what": "Imagine a car odometer that adds up distance live as you drive. Define $F(x)=\\int_a^x f(t)\\,dt$ — the area piled up from the start $a$ to a moving point $x$. The theorem says the rate this running total grows at any instant is just the height of the curve right there: $F'(x)=f(x)$. In other words, differentiating undoes integrating. The $t$ inside is only a placeholder; the upper limit $x$ is what's really moving.",
    "why": "This is the bridge proving derivatives and integrals are opposite operations, which is what makes the shortcut for computing integrals possible."
  },
  "C8.6": {
    "what": "Instead of watching an odometer tick the whole journey, you just read the dial at the end and subtract the dial at the start. This is the practical shortcut: to compute a definite integral, find any antiderivative $F$ (a function with $F'=f$), then $$\\int_a^b f(t)\\,dt=F(b)-F(a).$$ For instance $\\int_1^3 2x\\,dx = 3^2-1^2 = 8$, since $x^2$ is an antiderivative of $2x$. No rectangles, no limits — one subtraction.",
    "why": "This turns integration from a painful summation into a quick lookup, and it's the method you'll actually use for nearly every integral from here on."
  },
  "C8.7": {
    "what": "An indefinite integral gives the shape of the answer but not its exact height off the ground. If $F'(x)=f(x)$, then $$\\int f(x)\\,dx=F(x)+C.$$ Every function in this family has the identical slope everywhere; they're just the same curve slid up or down by the constant $C$. Think of a stack of identical hills at different altitudes — same shape, different starting height. You can only pin down $C$ once a problem tells you one known point.",
    "why": "The $+C$ is the missing starting value, so remembering it is essential whenever a problem gives an initial condition (like a starting position or temperature)."
  },
  "C8.8": {
    "what": "Substitution is the chain rule run backwards: it un-nests a complicated function into a simpler one. You rename the inner part $u=g(x)$, and since $du=g'(x)\\,dx$, you swap the whole messy chunk for a clean $u$: $$\\int f(g(x))g'(x)\\,dx=\\int f(u)\\,du.$$ The trick is spotting that the derivative of the inner part is already sitting in the integrand. For a definite integral, re-label the limits too — they become $g(a)$ and $g(b)$. For example $\\int \\cos(x^2-3x+4)(2x-3)\\,dx=\\sin(x^2-3x+4)+C$, because $2x-3$ is exactly the derivative of $x^2-3x+4$.",
    "why": "It unlocks integrals of nested functions that you can't do by sight, which is most realistic integrals beyond the basics."
  },
  "C8.9": {
    "what": "Integration by parts handles a product of two unrelated functions glued together, like $x e^{2x}$, where there's no inner function to substitute. It comes from the product rule reversed: $$\\int u\\,dv=uv-\\int v\\,du.$$ The skill is casting the roles: pick $u$ to be the part that gets simpler when differentiated (usually the polynomial, which shrinks toward a constant), and let $dv$ be the part you can still integrate (usually the exponential or trig). For example $\\int x e^{2x}\\,dx=\\tfrac{e^{2x}(2x-1)}{4}+C$.",
    "why": "It tackles products like $x\\sin x$, $x e^x$, and $x\\ln x$ that substitution can't touch, covering a whole class of otherwise-stuck integrals."
  },
  "C8.10": {
    "what": "Imagine a slow drip filling a bucket forever, but each drip is smaller than the last. Will the bucket overflow, or does the water level quietly settle just below the rim? An improper integral runs the area out to infinity (or up to a point where the curve blows up) by putting a wall at a finite $R$, summing up to the wall, then sliding the wall outward: $$\\int_a^\\infty f(x)\\,dx=\\lim_{R\\to\\infty}\\int_a^R f(x)\\,dx.$$ If that running total settles on a finite number, it converges; if it grows without bound, it diverges. For example $\\int_1^\\infty \\frac{1}{x^2}\\,dx=1$ (settles), but $\\int_1^\\infty \\frac{1}{x}\\,dx$ runs away.",
    "why": "It lets you decide whether an endless process stores a finite total or blows up, which is the difference between a stable system and one that overflows."
  },
  "C8.11": {
    "what": "Sometimes you can't measure a building's height directly, but you can see it's shorter than the one next door. Comparison tests judge an infinite-area integral by sandwiching it against one you already understand. If $0\\le f\\le g$ and the bigger $\\int_a^\\infty g$ converges, then $f$ is trapped under a finite ceiling and converges too; if the smaller one diverges, the bigger one does as well. When the inequality is awkward, use limit comparison: if $f/g$ tends to a finite nonzero number, the two shrink at the same rate and share the same fate.",
    "why": "You can rule on convergence for messy functions you could never integrate by hand, just by matching them to a clean reference."
  },
  "C8.12": {
    "what": "Think of a car odometer: there's no simple formula for the reading, it's just whatever distance has piled up so far. Some functions work the same way, defined purely as a running total: $$F(x)=\\int_a^x f(t)\\,dt.$$ As long as $f$ is continuous, this $F$ is a genuine function even when no neat formula for it exists. The classic case is the sine integral, built from $f(t)=\\frac{\\sin t}{t}$ (patched with $f(0)=1$ so it stays continuous).",
    "why": "It frees you from needing a tidy formula, so even 'unwritable' functions get a derivative, numeric values, and a known behaviour at infinity."
  },
  "C8.13": {
    "what": "This is the cheat sheet for asking a computer to do the integrals from this chapter instead of grinding them by hand. In the Maple-style sandbox you type $\\texttt{int}(f(x),x)$ for an indefinite integral (it drops the $+C$, so add it back yourself), $\\texttt{int}(f(x),x=a..b)$ for an exact value between two bounds, and use the literal word $\\texttt{infinity}$ for an endless one, like $\\texttt{int}(f(x),x=a..infinity)$. If it hands back an unevaluated integral, wrap it in $\\texttt{evalf}$ to force a decimal answer.",
    "why": "It automates the heavy arithmetic so you can check your hand work and tackle integrals too messy to do on paper."
  },
  "C8.P": {
    "what": "This is the mixed practice set for all of Chapter 8, like a sampler platter with no labels on the dishes. Problems jump between Riemann sums, the Fundamental Theorem, substitution, integration by parts, improper integrals, and comparison tests. The trick is to classify before you calculate: first ask what the question actually wants, an area, an exact value, the derivative of an accumulator, an antiderivative, or just a convergence verdict. That one question points you straight at the right tool.",
    "why": "It trains you to pick the correct method on sight, which is exactly the snap judgement an exam demands."
  },
  "C9.1": {
    "what": "A logarithm is an exponent-detector: hand it a number and it tells you what power built it. Its real superpower is turning hard jobs into easy ones, so multiplying becomes adding and raising to a power becomes a plain multiply: $$\\log_b(xy)=\\log_bx+\\log_by,\\qquad \\log_b(x^r)=r\\log_bx.$$ Two anchors fix the scale: $\\log_b 1=0$ and $\\log_b b=1$. At this early stage powers only make sense for fractions, via $b^{p/q}=\\sqrt[q]{b^p}$.",
    "why": "It collapses brutal multiplications into gentle additions, which is why huge ranges (like decibels) are read on a log scale."
  },
  "C9.2": {
    "what": "The natural log answers 'how long did it take to grow this big?' Instead of guessing, this chapter pins it down as an accumulated area under the curve $y=\\frac{1}{t}$, starting the clock at size $1$: $$\\ln x=\\int_1^x\\frac{1}{t}\\,dt,\\qquad x>0.$$ Grow past $1$ and you bank positive area (positive time); for $0<x<1$ you run the interval backward, so the value comes out negative. For example the area from $1$ to $2$ gives $\\ln 2\\approx 0.693$.",
    "why": "Defining $\\ln$ as an integral makes it rigorous and instantly gives its derivative $\\frac{1}{x}$, the gateway to all of exponential calculus."
  },
  "C9.3": {
    "what": "Picture a snowball rolling downhill: the bigger it gets, the faster it grows, and that extra speed makes it bigger still, a loop that never breaks. The exponential function runs that growth loop forward, while $\\ln$ runs it backward, so $\\exp$ is simply defined as the inverse of $\\ln$: $$\\exp(\\ln x)=x,\\qquad \\ln(\\exp x)=x.$$ Feed it elapsed time, get back the size; on a graph it's just $y=\\ln x$ reflected across the line $y=x$. One hard rule in the Maple sandbox: never write $\\texttt{e\\^{}x}$, always call $\\texttt{exp(x)}$.",
    "why": "It turns 'how long to grow' into 'how big after a given time', the engine behind every continuous-growth and decay model."
  },
  "C9.4": {
    "what": "Think of base $e$ growth as a motor running at a perfect 1:1 gear. Any other base $b$ is that exact same motor, just sent through a fixed gearbox whose ratio is $\\ln b$. So you can rewrite any power on $e$: $$b^x=e^{x\\ln b}.$$ A base bigger than $e$ is geared up, a base smaller than $e$ is geared down, but it is always the one growth engine underneath. This is also what makes weird exponents like $2^{\\sqrt{2}}$ actually mean something.",
    "why": "It lets you handle every base ($2^x$, $10^x$, $\\log_b x$) with the single $e$ and $\\ln$ toolkit you already know, instead of learning new rules for each one."
  },
  "C9.5": {
    "what": "Picture a fraction where the top is exactly the slope of the bottom. When you add up that kind of rate, the answer is always a natural log: $$\\int\\frac{f'(x)}{f(x)}\\,dx=\\ln|f(x)|+C.$$ The clue to spot is simple: if the numerator is the derivative of the denominator, the integral collapses straight to $\\ln$ of the bottom. The bars $|\\cdot|$ are there because $\\ln$ refuses negative inputs, so they keep the rule working even where $f$ dips below zero.",
    "why": "This one pattern cracks integrals that look impossible, including the classics $\\int\\tan x\\,dx=-\\ln|\\cos x|+C$ and $\\int\\sec x\\,dx=\\ln|\\sec x+\\tan x|+C$."
  },
  "C9.6": {
    "what": "Imagine an expression that is a tangled tower of things multiplied, divided, and raised to powers. Taking $\\ln$ of both sides is like running it through a shredder: multiplication turns into addition, division into subtraction, and every exponent falls down to become a simple multiplier. Only after it is flat do you differentiate. The trick is that differentiating the left side, $\\ln y$, gives $\\frac{1}{y}\\frac{dy}{dx}$, so at the end you just multiply back by $y$ to get $\\frac{dy}{dx}$.",
    "why": "It turns a brutal product-and-power derivative into easy addition, and it is the only clean way to differentiate things like $x^x$ where the variable sits in both the base and the exponent."
  },
  "C9.7": {
    "what": "A power like $0^0$, $1^\\infty$, or $\\infty^0$ is a tug-of-war: the base wants to drag the answer one way while the exponent yanks it the other, so you cannot just read it off. Use $\\ln$ as a winch to haul the exponent down from the sky into an ordinary product: $$a(x)^{b(x)}=\\exp\\bigl(b(x)\\ln a(x)\\bigr).$$ Now find the limit of $b(x)\\ln a(x)$ (usually with L'Hopital). One catch: that limit is the exponent, not the final answer, so you must wrap it back in $\\exp$ at the end.",
    "why": "It is the standard escape route for any limit where something variable is raised to a variable power, converting a confusing power into a plain product L'Hopital can handle."
  },
  "C9.P": {
    "what": "This is a mixed bag of exam-style questions covering all of Chapter 9 at once: log laws, the $\\ln$ and $\\exp$ definitions, their derivatives and integrals, other bases, logarithmic differentiation, and indeterminate power limits. There is no single recipe, so your first job is to spot which tool fits. The one reflex that almost always works: whenever a base or an exponent gets messy, rewrite everything in terms of $\\ln$ and $\\exp$ first. Once a problem is in just those two functions, it usually becomes a routine differentiate or integrate.",
    "why": "Practising the choose-the-method step is what makes the exam feel familiar, since real questions never tell you in advance which Chapter 9 technique to reach for."
  }
};

/**
 * Build the 6-section ELI5 markdown body for a sub-lesson, or null when no
 * authored guide exists. Only "What this means" and "Why this matters" are
 * rendered by the Big Idea step, which is exactly the concise ELI5 view.
 * @param {string} sectionCode  e.g. "A1.1"
 * @returns {string|null}
 */
export function eli5MarkdownFor(sectionCode) {
  const guide = ELI5_GUIDES[sectionCode];
  if (!guide) return null;
  return `What this means:\n${guide.what}\n\nWhy this matters:\n${guide.why}`;
}
