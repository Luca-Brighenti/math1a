import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("A4 manual authored exam-quality pass");

export const A4_AUTHORED_OVERLAYS = {
  "A4.1-T#098": overlay({
    lessonTitle: "A4.1 Linear Equations and Solution Sets",
    lessonBodyLatex: "a_1x_1+\\cdots+a_nx_n=b",
    lessonBodyMarkdown:
      "A system of linear equations is just a list of physical constraints on a system.\n\n" +
      "Each equation is one rigid rule the system must obey.\n\n" +
      "A linear equation keeps every unknown to the first power, never multiplied together.\n\n" +
      "$$a_1x_1+\\cdots+a_nx_n=b.$$\n\n" +
      "The solution set is every combination of values that satisfies all the constraints at once.\n\n" +
      "In a Maple-style terminal, you will soon store these as matrix arrays — rows in square brackets, like `Matrix([[a, b], [c, d]])`.\n\n" +
      "The same idea models real problems like mixing ingredients to a target or balancing currents in a circuit.",
    visualDirective:
      "Add and remove equations on the constraint deck and watch each one draw its line or plane — the solution is wherever every constraint surface intersects at once.",
    workedExampleTitle: "Parametrise a one-equation solution set",
    promptMarkdown: "Express the solutions of $x-2y=1$ parametrically.",
    stepsMarkdown: [
      "Choose a free parameter, say $y=\\lambda$.",
      "Solve for the leading variable: $x=2\\lambda+1$.",
      "Write the solution vector as $\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}$."
    ],
    conclusionMarkdown:
      "A free variable becomes a parameter; the final answer should describe every solution, not just one example."
  }),

  "A4.1-D#099": overlay({
    lessonTitle: "A4.1 Linear Equation, Solution, and System",
    lessonBodyLatex: "x\\in\\mathbb{R}^n",
    lessonBodyMarkdown:
      "A solution of a linear equation or system is a complete assignment of all unknowns that makes every equation true. For $n$ unknowns, write solutions as vectors in $\\mathbb{R}^n$. A system is consistent if at least one solution exists and inconsistent if no solution exists.",
    workedExampleTitle: "Test whether a vector is a solution",
    promptMarkdown:
      "Decide whether $\\begin{pmatrix}1\\\\2\\end{pmatrix}$ solves $3x-y=1$.",
    stepsMarkdown: [
      "Substitute $x=1$ and $y=2$ into the left side.",
      "$3(1)-2=1$.",
      "The result equals the right side."
    ],
    conclusionMarkdown:
      "The vector is a solution. A system test repeats this substitution in every equation."
  }),

  "A4.1-C#100": overlay({
    lessonTitle: "A4.1 Classifying Small Systems",
    lessonBodyLatex:
      "\\text{no solution}\\quad\\text{unique solution}\\quad\\text{infinitely many solutions}",
    lessonBodyMarkdown:
      "For small systems, always classify the solution set after solving. Two equations in two variables can represent parallel lines, intersecting lines, or the same line. In three variables, pairs of planes can have no intersection, a line of intersection, or the same plane.",
    workedExampleTitle: "Classify a dependent system",
    promptMarkdown: "Classify the system $x-2y=1$, $2x-4y=2$.",
    stepsMarkdown: [
      "The second equation is exactly twice the first.",
      "The two equations represent the same line.",
      "Let $y=\\lambda$, so $x=2\\lambda+1$."
    ],
    conclusionMarkdown:
      "The system has infinitely many solutions: $\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}$."
  }),

  "A4.2-D#101": overlay({
    lessonTitle: "A4.2 Systems, Coefficient Matrices, and Augmented Matrices",
    lessonBodyLatex: "(A\\mid b)",
    lessonBodyMarkdown:
      "A matrix is not a mindless grid of numbers — it is a master constraint ledger.\n\n" +
      "An augmented matrix strips away the messy variable letters and tracks only the pure load-bearing coefficients.\n\n" +
      "Each row is a single physical rule the system must obey.\n\n" +
      "Each column tracks how much one specific component contributes to every rule.\n\n" +
      "$$Ax=b\\quad\\longrightarrow\\quad (A\\mid b).$$\n\n" +
      "In a Maple-style terminal, build the ledger row by row with `Matrix([[a, b], [c, d]])`, or use the angle-bracket shorthand `<a, b ; c, d>`.\n\n" +
      "This compact table is what lets you solve large systems by clean, mechanical bookkeeping.",
    visualDirective:
      "Toggle the view from Algebraic Mode to Matrix Mode. Watch how the x, y, and z variables fade out, allowing the raw coefficient weights to cleanly snap into their rigid column-and-row ledger slots.",
    workedExampleTitle: "Build an augmented matrix",
    promptMarkdown: "Write the augmented matrix for $x+2y-z=3$, $2x-y+4z=5$.",
    stepsMarkdown: [
      "Read coefficients in the order $x,y,z$.",
      "The first row is $1,2,-1\\mid3$.",
      "The second row is $2,-1,4\\mid5$."
    ],
    conclusionMarkdown:
      "The augmented matrix is $\\begin{pmatrix}1&2&-1&3\\\\2&-1&4&5\\end{pmatrix}$."
  }),

  "A4.2-C#102": overlay({
    lessonTitle: "A4.2 Translating Between Systems and Matrices",
    lessonBodyLatex: "\\begin{pmatrix}1&0&2&4\\\\3&-1&0&5\\end{pmatrix}",
    lessonBodyMarkdown:
      "Matrix notation is compact, but it hides variable names. When translating, keep a fixed variable order and include zero coefficients. Omitting a zero column changes the system.",
    workedExampleTitle: "Read equations from a matrix",
    promptMarkdown:
      "Read the system represented by $\\begin{pmatrix}1&0&2&4\\\\3&-1&0&5\\end{pmatrix}$ using variables $x_1,x_2,x_3$.",
    stepsMarkdown: [
      "The first row gives $x_1+0x_2+2x_3=4$.",
      "The second row gives $3x_1-x_2+0x_3=5$.",
      "Keep zero coefficients in mind even if they are not written in the equation."
    ],
    conclusionMarkdown: "The system is $x_1+2x_3=4$, $3x_1-x_2=5$."
  }),

  "A4.3-D#103": overlay({
    lessonTitle: "A4.3 Elementary Row Operations",
    lessonBodyLatex:
      "R_i\\leftrightarrow R_j,\\quad R_i\\mapsto \\lambda R_i,\\quad R_i\\mapsto R_i+\\lambda R_j",
    lessonBodyMarkdown:
      "Elementary row operations — swapping, scaling, adding rows — are non-destructive tuning adjustments.\n\n" +
      "They let you manipulate the ledger to expose its core dependencies without ever breaking the original physics.\n\n" +
      "$$R_i\\leftrightarrow R_j,\\qquad R_i\\mapsto\\lambda R_i,\\qquad R_i\\mapsto R_i+\\lambda R_j.$$\n\n" +
      "Every operation must sweep the whole row, including the augmented column.\n\n" +
      "The underlying solution set never changes — you are only re-describing the same structure.\n\n" +
      "In a Maple-style terminal, apply one with `RowOperation(A, [i, j])`, or jump straight to the answer with `ReducedRowEchelonForm(A)`.\n\n" +
      "These moves let you simplify a messy system step by step until you can read the solution off directly.",
    visualDirective:
      "Drag the row-operation slider. Notice how scaling a row or adding it to another changes the raw numbers on the ledger, but the intersecting 3D solution point on the HUD remains absolutely locked in place — the physical geometry never changes.",
    workedExampleTitle: "Apply one row operation",
    promptMarkdown:
      "Apply $R_2\\mapsto R_2-2R_1$ to $\\begin{pmatrix}1&2&3\\\\2&5&8\\end{pmatrix}$.",
    stepsMarkdown: [
      "Keep row 1 unchanged: $(1,2,3)$.",
      "Compute row 2: $(2,5,8)-2(1,2,3)=(0,1,2)$.",
      "Write the new matrix."
    ],
    conclusionMarkdown: "The result is $\\begin{pmatrix}1&2&3\\\\0&1&2\\end{pmatrix}$."
  }),

  "A4.3-H#104": overlay({
    lessonTitle: "A4.3 Why Row Operations Preserve Solutions",
    lessonBodyLatex: "\\text{old system}\\iff\\text{new system}",
    lessonBodyMarkdown:
      "Elementary row operations preserve the solution set because each new equation is logically equivalent to the old collection of equations. Interchanging only changes order. Multiplying by a non-zero scalar does not change the equation. Adding a multiple of one equation to another can be reversed by adding the opposite multiple.",
    workedExampleTitle: "Justify an equivalent system",
    promptMarkdown:
      "Explain why replacing equation $E_2$ by $E_2-3E_1$ preserves the solution set.",
    stepsMarkdown: [
      "Any solution satisfying $E_1$ and $E_2$ also satisfies $E_2-3E_1$.",
      "Conversely, from $E_1$ and $E_2-3E_1$, recover $E_2$ by adding $3E_1$.",
      "Therefore both systems have exactly the same solutions."
    ],
    conclusionMarkdown:
      "The operation is reversible, so it is safe for solving a system."
  }),

  "A4.3-C#105": overlay({
    lessonTitle: "A4.3 Row Operation Practice",
    lessonBodyLatex: "R_2\\mapsto R_2+R_1",
    lessonBodyMarkdown:
      "Most A4 arithmetic errors happen during row operations. Work row by row and never update two dependent rows simultaneously unless you are certain each new row uses the old matrix. For exams, show the operation over the arrow and the resulting matrix underneath.",
    workedExampleTitle: "Avoid simultaneous-row mistakes",
    promptMarkdown:
      "Starting from $\\begin{pmatrix}1&2&5\\\\-1&-4&6\\end{pmatrix}$, apply $R_2\\mapsto R_2+R_1$.",
    stepsMarkdown: [
      "Row 1 stays $(1,2,5)$.",
      "Row 2 becomes $(-1,-4,6)+(1,2,5)=(0,-2,11)$.",
      "Only row 2 has changed."
    ],
    conclusionMarkdown:
      "The new matrix is $\\begin{pmatrix}1&2&5\\\\0&-2&11\\end{pmatrix}$."
  }),

  "A4.4-D#106": overlay({
    lessonTitle: "A4.4 Pivots, Echelon Form, RREF, and Free Variables",
    lessonBodyLatex: "\\operatorname{REF}\\to\\operatorname{RREF}",
    lessonBodyMarkdown:
      "Gaussian elimination is sweeping a radar from the top of the ledger to the bottom.\n\n" +
      "It isolates one variable per column until the system is completely unmasked.\n\n" +
      "A leading entry — a pivot — is the first non-zero number in a row.\n\n" +
      "Row-echelon form drops the zero rows to the bottom and steps the pivots strictly rightward as you go down.\n\n" +
      "$$\\operatorname{REF}\\ \\longrightarrow\\ \\operatorname{RREF}.$$\n\n" +
      "Reduced row-echelon form goes further — every pivot is a clean $1$ and the only non-zero entry in its column.\n\n" +
      "In a Maple-style terminal, run the full sweep with `ReducedRowEchelonForm(A)` and read the pivot and free columns off the result.\n\n" +
      "Any column without a pivot is a free variable — a mechanical hinge the structure can still swing on.",
    visualDirective:
      "Step the elimination radar down the ledger row by row. Watch each pass zero out a column below the pivot until every variable is cleanly isolated on its own staircase step.",
    workedExampleTitle: "Identify pivot and free columns",
    promptMarkdown:
      "For $\\begin{pmatrix}1&2&0&3\\\\0&0&1&4\\\\0&0&0&0\\end{pmatrix}$, identify pivot columns in the coefficient part.",
    stepsMarkdown: [
      "The first leading entry is in column 1.",
      "The second leading entry is in column 3.",
      "Column 2 has no leading entry."
    ],
    conclusionMarkdown: "Columns 1 and 3 are pivot columns; variable $x_2$ is free."
  }),

  "A4.4-T#107": overlay({
    lessonTitle: "A4.4 Gaussian Elimination",
    lessonBodyLatex: "(A\\mid b)\\sim(U\\mid y)",
    lessonBodyMarkdown:
      "Gaussian elimination uses row swaps and row replacement operations to convert an augmented matrix into row-echelon form:\n\n$$(A\\mid b)\\sim(U\\mid y).$$\n\nThe pivot strategy is to choose a non-zero entry in the leftmost usable column, move it into pivot position if needed, then clear entries below it. Repeat on the submatrix down and to the right.",
    workedExampleTitle: "One elimination pass",
    promptMarkdown:
      "Reduce $\\begin{pmatrix}1&2&3\\\\2&3&3\\\\1&3&2\\end{pmatrix}$ to echelon form.",
    stepsMarkdown: [
      "Use row 1 as the first pivot row.",
      "Apply $R_2\\mapsto R_2-2R_1$ and $R_3\\mapsto R_3-R_1$.",
      "This gives $\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&1&-1\\end{pmatrix}$.",
      "Apply $R_3\\mapsto R_3+R_2$ to get $\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&0&-4\\end{pmatrix}$."
    ],
    conclusionMarkdown: "The echelon form is ready for back-substitution."
  }),

  "A4.4-T#108": overlay({
    lessonTitle: "A4.4 Reducing to RREF",
    lessonBodyLatex: "RREF(A\\mid b)",
    lessonBodyMarkdown:
      "To transform echelon form into reduced row-echelon form, work upward from the lowest non-zero row. Scale each pivot row so the pivot is $1$, then clear the entries above that pivot. RREF is especially useful because it displays leading variables directly in terms of free variables.",
    workedExampleTitle: "Finish an RREF reduction",
    promptMarkdown: "Reduce $\\begin{pmatrix}1&2&3\\\\0&1&2\\end{pmatrix}$ to RREF.",
    stepsMarkdown: [
      "The second-row pivot is already $1$.",
      "Clear above it with $R_1\\mapsto R_1-2R_2$.",
      "Row 1 becomes $(1,0,-1)$."
    ],
    conclusionMarkdown: "The RREF is $\\begin{pmatrix}1&0&-1\\\\0&1&2\\end{pmatrix}$."
  }),

  "A4.4-C#109": overlay({
    lessonTitle: "A4.4 Solving by Elimination, RREF, and Back-Substitution",
    lessonBodyLatex: "x_1,x_2,\\ldots,x_n",
    lessonBodyMarkdown:
      "After echelon form, solve from the bottom row upward. If a leading variable appears, solve for it. If a variable has no pivot column, assign it a parameter. If a row reads $0=\\alpha$ with $\\alpha\\neq0$, stop: the system is inconsistent.",
    workedExampleTitle: "Back-substitute from echelon form",
    promptMarkdown:
      "Solve the echelon system represented by $\\begin{pmatrix}1&2&1&3\\\\0&-1&-1&-3\\\\0&0&1&-4\\end{pmatrix}$.",
    stepsMarkdown: [
      "Bottom row gives $x_3=-4$.",
      "Second row gives $-x_2-x_3=-3$, so $x_2=7$.",
      "First row gives $x_1+2x_2+x_3=3$, so $x_1=-7$."
    ],
    conclusionMarkdown: "The unique solution is $(-7,7,-4)$."
  }),

  "A4.5-H#110": overlay({
    lessonTitle: "A4.5 Solubility from Echelon Form",
    lessonBodyLatex: "\\text{right-hand column leading}\\iff\\text{no solution}",
    lessonBodyMarkdown:
      "Row-echelon form is a final structural MRI of the system.\n\n" +
      "A perfect staircase of pivot $1$s means a perfectly rigid, locked structure — a unique solution.\n\n" +
      "A row that collapses to all zeros is a redundant constraint — a free variable acting like a mechanical hinge, giving infinitely many solutions.\n\n" +
      "A row of zeros equalling a non-zero number says $0 = \\text{nonzero}$, which is impossible, so there is no solution.\n\n" +
      "$$\\text{augmented column is a pivot column}\\ \\iff\\ \\text{no solution}.$$\n\n" +
      "In a Maple-style terminal, run `LinearSolve(A, b)`; free variables come back as parameters like `_t1` and `_t2`.\n\n" +
      "Reading off these cases tells you at a glance whether a system has one solution, infinitely many, or none.",
    visualDirective:
      "Analyze the three matrix holograms. Watch the rigid locked truss (unique), the swinging mechanical hinge (free variable), and the shattered beam joint (inconsistent state) based on their bottom-row echelon readouts.",
    workedExampleTitle: "Classify by pivot columns",
    promptMarkdown:
      "Classify the system with echelon augmented matrix $\\begin{pmatrix}1&2&3\\\\0&0&1\\end{pmatrix}$.",
    stepsMarkdown: [
      "The coefficient part has two variable columns.",
      "The second row is $0x_1+0x_2=1$.",
      "The augmented column is leading."
    ],
    conclusionMarkdown: "The system is inconsistent and has no solution."
  }),

  "A4.5-C#111": overlay({
    lessonTitle: "A4.5 Diagnosing Unique, Infinite, and No-Solution Cases",
    lessonBodyLatex: "\\#\\text{parameters}=\\#\\text{non-leading variable columns}",
    lessonBodyMarkdown:
      "A consistent system with free variables has infinitely many solutions. The number of parameters equals the number of non-leading variable columns. A consistent system with every variable column leading has exactly one solution.",
    workedExampleTitle: "Count parameters",
    promptMarkdown:
      "How many parameters are needed for $\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}$?",
    stepsMarkdown: [
      "There are three variable columns.",
      "Columns 1 and 2 are leading columns.",
      "Column 3 is non-leading."
    ],
    conclusionMarkdown: "The solution set has one free parameter."
  }),

  "A4.6-T#112": overlay({
    lessonTitle: "A4.6 Systems with Indeterminate Right-Hand Sides",
    lessonBodyLatex: "Ax=b",
    lessonBodyMarkdown:
      "Sometimes the right-hand side $b$ carries unknown symbols instead of fixed numbers.\n\n" +
      "Row-reduce the augmented ledger $(A\\mid b)$ exactly as you always would.\n\n" +
      "A zero row appearing in the coefficient part forces a consistency condition on $b$.\n\n" +
      "$$\\text{zero row}=0\\ \\Rightarrow\\ \\text{a condition }b\\text{ must satisfy}.$$\n\n" +
      "If that condition holds, the structure is buildable and you solve the rest with the usual pivot logic.\n\n" +
      "In a Maple-style terminal, `LinearSolve(A, b)` carries the symbolic $b$ straight through the reduction.\n\n" +
      "Engineers use this to find which load profiles a partly fixed structure can actually carry.",
    visualDirective:
      "Slide the symbolic load values on the right-hand panel. Watch the consistency gauge flip from BUILDABLE to IMPOSSIBLE the moment the load profile violates the structure's zero-row condition.",
    workedExampleTitle: "Find a consistency condition",
    promptMarkdown:
      "For $2x+3y=b_1$, $4x+6y=b_2$, find the condition on $b_1,b_2$ for consistency.",
    stepsMarkdown: [
      "Use $R_2\\mapsto R_2-2R_1$.",
      "The second row becomes $0x+0y=b_2-2b_1$.",
      "For consistency, the right side must be $0$."
    ],
    conclusionMarkdown: "The condition is $b_2=2b_1$."
  }),

  "A4.6-C#113": overlay({
    lessonTitle: "A4.6 Solving Parameter Right-Hand-Side Systems",
    lessonBodyLatex: "b_2-2b_1=0",
    lessonBodyMarkdown:
      "After finding consistency conditions, continue solving in terms of the remaining symbols. If the system is consistent but has a free variable, use a parameter for the free variable and write the full solution set.",
    workedExampleTitle: "Solve after the condition holds",
    promptMarkdown:
      "Assume $b_2=2b_1$ for $2x+3y=b_1$, $4x+6y=b_2$. Write the solution set.",
    stepsMarkdown: [
      "Let $y=\\lambda$.",
      "The first equation gives $2x+3\\lambda=b_1$.",
      "So $x=\\frac{b_1}{2}-\\frac{3}{2}\\lambda$."
    ],
    conclusionMarkdown:
      "The solutions are $\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}b_1/2\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}-3/2\\\\1\\end{pmatrix}$."
  }),

  "A4.7-H#114": overlay({
    lessonTitle: "A4.7 General Solution Structure of $Ax=b$",
    lessonBodyLatex: "x=x_p+x_h",
    lessonBodyMarkdown:
      "Every solution of a consistent system has a rigid two-part structure.\n\n" +
      "$$x=x_p+x_h.$$\n\n" +
      "The particular solution $x_p$ is one fixed configuration that satisfies the loads $Ax=b$.\n\n" +
      "The homogeneous part $x_h$ solves $Ax=0$ — it is the free play, the directions the structure can shift without breaking any constraint.\n\n" +
      "A locked structure has only the zero homogeneous part; a hinged one carries a whole parametric family.\n\n" +
      "In a Maple-style terminal, `LinearSolve(A, b)` returns this directly, with the free play tagged by parameters like `_t1` and `_t2`.\n\n" +
      "This split is why a consistent system has either exactly one solution or a whole parallel family of them.",
    visualDirective:
      "Lock the particular-solution anchor in place, then drag the free-variable parameters. Watch the solution point glide along the homogeneous hinge directions without ever violating a constraint.",
    workedExampleTitle: "Prove the difference property",
    promptMarkdown: "If $v$ and $w$ both solve $Ax=b$, show that $v-w$ solves $Ax=0$.",
    stepsMarkdown: [
      "Since $Av=b$ and $Aw=b$.",
      "Subtract: $A(v-w)=Av-Aw$.",
      "This equals $b-b=0$."
    ],
    conclusionMarkdown: "So $v-w$ is a homogeneous solution."
  }),

  "A4.7-C#115": overlay({
    lessonTitle: "A4.7 Writing General Solution Sets",
    lessonBodyLatex: "x=x_p+\\lambda_1v_1+\\cdots+\\lambda_kv_k",
    lessonBodyMarkdown:
      "When a system is consistent with free variables, separate one particular solution from the homogeneous directions:\n\n$$x=x_p+\\lambda_1v_1+\\cdots+\\lambda_kv_k.$$\n\nThis format makes the geometry visible: a point plus direction vectors.",
    workedExampleTitle: "Separate particular and homogeneous parts",
    promptMarkdown: "Write $x_1=2-3t$, $x_2=t$ in vector form.",
    stepsMarkdown: [
      "Set $t=0$ to get one particular solution $\\begin{pmatrix}2\\\\0\\end{pmatrix}$.",
      "Collect the coefficient of $t$ as $\\begin{pmatrix}-3\\\\1\\end{pmatrix}$.",
      "Use $t$ as the free parameter."
    ],
    conclusionMarkdown:
      "The solution set is $x=\\begin{pmatrix}2\\\\0\\end{pmatrix}+t\\begin{pmatrix}-3\\\\1\\end{pmatrix}$."
  }),

  "A4.8-A#116": overlay({
    lessonTitle: "A4.8 Linear-System Applications",
    lessonBodyLatex: "Ax=b",
    lessonBodyMarkdown:
      "Real engineering systems — traffic grids, chemical reactions, electrical networks — are massive matrices.\n\n" +
      "Every application follows the same pipeline: choose unknowns, translate each constraint into a linear equation, and assemble $Ax=b$.\n\n" +
      "$$\\text{model}\\ \\longrightarrow\\ Ax=b\\ \\longrightarrow\\ \\text{solve}\\ \\longrightarrow\\ \\text{interpret}.$$\n\n" +
      "Production mixtures, current flows, and traffic counts differ in story, never in algebra.\n\n" +
      "You cannot route a 50-variable pipeline by hand.\n\n" +
      "In a Maple-style terminal, build the augmented ledger and let `LinearSolve(A, b)` route the exact numerical flow.\n\n" +
      "This is how engineers diagnose the structural integrity and flow of a full network.",
    visualDirective:
      "Adjust the inflow values on the network grid. Watch the matrix terminal re-route the numerical flow through every node so all the junction constraints stay balanced.",
    workedExampleTitle: "Model a mixture problem",
    promptMarkdown:
      "A plant makes product A using $2$ units of raw material and product B using $5$ units. It must use $19$ units and make $7$ products. Set up the linear system.",
    stepsMarkdown: [
      "Let $x$ be units of A and $y$ be units of B.",
      "Total products: $x+y=7$.",
      "Raw material: $2x+5y=19$."
    ],
    conclusionMarkdown: "The application model is $x+y=7$, $2x+5y=19$."
  }),

  "A4.8-C#117": overlay({
    lessonTitle: "A4.8 Interpreting Application Solutions",
    lessonBodyLatex: "x\\geq0",
    lessonBodyMarkdown:
      "Solving the equations is not the last step in an application. Interpret the values: hours cannot be negative, production can be impossible, and a free parameter may represent a family of feasible schedules. A mathematically consistent system can still give an unrealistic applied answer.",
    workedExampleTitle: "Solve and interpret a production model",
    promptMarkdown: "Solve $x+y=7$, $2x+5y=19$ and interpret.",
    stepsMarkdown: [
      "From $x=7-y$.",
      "Substitute: $2(7-y)+5y=19$.",
      "Then $14+3y=19$, so $y=5/3$ and $x=16/3$."
    ],
    conclusionMarkdown:
      "The solution is positive, so it is feasible if fractional production amounts are allowed."
  }),

  "A4.9-A#118": overlay({
    lessonTitle: "A4.9 Maple-Style Matrix Reduction Workflow",
    lessonBodyLatex:
      "\\texttt{GaussianElimination},\\quad\\texttt{ReducedRowEchelonForm}",
    lessonBodyMarkdown:
      "The Maple matrix terminal is a master network diagnostics console.\n\n" +
      "It mirrors the hand workflow exactly — only faster and at scale.\n\n" +
      "Build the ledger row by row, then augment the coefficient matrix with its right-hand side.\n\n" +
      "$$(A\\mid b)\\ \\longrightarrow\\ \\texttt{ReducedRowEchelonForm}.$$\n\n" +
      "Use `Matrix([[a, b], [c, d]])` to enter rows, `RowOperation(A, [i, j])` for a single tuning step, and `ReducedRowEchelonForm(A)` for the full sweep.\n\n" +
      "Read the pivots and consistency yourself — the terminal computes, but you diagnose.\n\n" +
      "This precision is what lets engineers reduce a 50-variable network without a single arithmetic slip.",
    visualDirective:
      "Use the interactive console macro chart below to practice building a 3x4 augmented matrix, applying a row swap, and executing the echelon reduction before submitting the final system status.",
    workedExampleTitle: "Choose the right Maple command",
    promptMarkdown:
      "Which Maple command gives the reduced row-echelon form after an echelon reduction?",
    stepsMarkdown: [
      "Use `GaussianElimination(A)` to produce echelon form.",
      "The previous output is referenced by `%`.",
      "Apply `ReducedRowEchelonForm(%)`."
    ],
    conclusionMarkdown:
      "`ReducedRowEchelonForm(%)` is the Maple-style command for the RREF check."
  }),

  "A4.P-Q#119": overlay({
    lessonTitle: "A4.P Chapter 4 Problem Strategy",
    lessonBodyLatex: "(A\\mid b)\\to\\operatorname{REF}\\to\\operatorname{solution}",
    lessonBodyMarkdown:
      "Chapter 4 practice is the master network diagnostics terminal.\n\n" +
      "Translation, row operations, echelon classification, parameter systems, and applications all converge here.\n\n" +
      "$$(A\\mid b)\\ \\longrightarrow\\ \\operatorname{REF}\\ \\longrightarrow\\ \\text{classify}\\ \\longrightarrow\\ \\text{solve or interpret}.$$\n\n" +
      "Always state the verdict — inconsistent, a unique solution, or infinitely many solutions.\n\n" +
      "Treat unique as a rigid locked truss, infinite as a hinged mechanism, and none as a shattered joint.\n\n" +
      "In a Maple-style terminal, chain `Matrix([[a, b], [c, d]])`, `RowOperation(A, [i, j])`, and `ReducedRowEchelonForm(A)` without a dropped bracket.\n\n" +
      "This is how an engineer certifies the structural status of a full linear network before sign-off.",
    visualDirective:
      "Use the interactive console macro chart below to build a 3x4 augmented matrix, apply a row swap, run the echelon reduction, and read off the final unique, infinite, or inconsistent verdict.",
    workedExampleTitle: "Run the A4 checklist",
    promptMarkdown:
      "List the decision points after reducing an augmented matrix to echelon form.",
    stepsMarkdown: [
      "Check whether the augmented column is leading.",
      "If not, check whether every variable column is leading.",
      "Assign parameters to non-leading variables if needed.",
      "Back-substitute or read from RREF."
    ],
    conclusionMarkdown:
      "The checklist prevents the common error of solving before checking consistency."
  })
};
