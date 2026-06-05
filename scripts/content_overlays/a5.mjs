import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("A5 manual authored exam-quality pass");

export const A5_AUTHORED_OVERLAYS = {
  "A5.1-D#120": overlay({
    lessonTitle:
      "A5.1 Matrix Size, Equality, Addition, Scalar Multiplication, and Products",
    lessonBodyLatex: "A\\in M_{m\\times n}",
    lessonBodyMarkdown:
      "Matrix multiplication is not a random sequence of dot products.\n\n" +
      "It is sequentially chaining physical transformations.\n\n" +
      "If matrix B rotates a robotic arm and matrix A stretches it, the product $AB$ is a single master-code that executes both moves at once.\n\n" +
      "$$A\\in M_{m\\times n},\\quad B\\in M_{n\\times p}\\ \\Rightarrow\\ AB\\in M_{m\\times p}.$$\n\n" +
      "Order matters — socks then shoes is nothing like shoes then socks, so $AB$ is generally not $BA$.\n\n" +
      "In a Maple-style terminal, multiply matrices with the dot operator `A . B`; a plain asterisk `*` triggers a scalar error.\n\n" +
      "Chaining transformations this way is how 3D graphics stacks rotations and scalings into one step.",
    visualDirective:
      "Drag the sequence slider to watch Matrix B warp the grid, followed by Matrix A. Then hit the synthesis toggle to watch the multiplied matrix AB execute the exact same final state in a single, fluid motion.",
    workedExampleTitle: "Check compatible dimensions",
    promptMarkdown:
      "If $A$ is $2\\times3$ and $B$ is $3\\times4$, decide whether $AB$ exists and give its size.",
    stepsMarkdown: [
      "The inner dimensions are $3$ and $3$, so $AB$ exists.",
      "The outer dimensions are $2$ and $4$.",
      "Therefore $AB$ is $2\\times4$."
    ],
    conclusionMarkdown:
      "Always check dimensions before multiplying; do not start entry calculations until compatibility is confirmed."
  }),

  "A5.1-T#121": overlay({
    lessonTitle: "A5.1 Matrix Multiplication",
    lessonBodyLatex: "(AB)_{ij}=\\sum_k a_{ik}b_{kj}",
    lessonBodyMarkdown:
      "The entry in row $i$, column $j$ of $AB$ is the dot product of row $i$ of $A$ with column $j$ of $B$:\n\n$$(AB)_{ij}=\\sum_k a_{ik}b_{kj}.$$\n\nThis row-column rule is why the number of columns of $A$ must equal the number of rows of $B$.",
    workedExampleTitle: "Multiply two small matrices",
    promptMarkdown:
      "Compute $AB$ for $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$ and $B=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$.",
    stepsMarkdown: [
      "Entry $(1,1)$ is $1\\cdot0+2\\cdot1=2$.",
      "Entry $(1,2)$ is $1\\cdot1+2\\cdot0=1$.",
      "Entry $(2,1)$ is $3\\cdot0+4\\cdot1=4$ and entry $(2,2)$ is $3\\cdot1+4\\cdot0=3$."
    ],
    conclusionMarkdown: "$AB=\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}$."
  }),

  "A5.1-T#122": overlay({
    lessonTitle: "A5.1 Matrices Encode Linear Systems",
    lessonBodyLatex: "Ax=b",
    lessonBodyMarkdown:
      "Matrix multiplication was chosen so that a linear system can be written as $Ax=b$. The columns of $A$ store the coefficient vectors and the entries of $x$ weight those columns. This connects matrix algebra directly to Chapter 4 row reduction.",
    workedExampleTitle: "Expand a matrix equation",
    promptMarkdown:
      "Expand $\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}5\\\\11\\end{pmatrix}$ as equations.",
    stepsMarkdown: [
      "First row: $x+2y=5$.",
      "Second row: $3x+4y=11$.",
      "The matrix equation is exactly this system."
    ],
    conclusionMarkdown:
      "Every row of $A$ gives one equation; every column corresponds to one unknown."
  }),

  "A5.1-H#123": overlay({
    lessonTitle: "A5.1 Matrix Algebra Laws and Non-Commutativity",
    lessonBodyLatex: "AB\\neq BA\\text{ in general}",
    lessonBodyMarkdown:
      "Matrix addition and scalar multiplication behave much like vector arithmetic. Matrix multiplication is associative and distributive when dimensions allow, but it is not commutative in general:\n\n$$AB\\neq BA.$$\n\nEven when both products exist and have the same size, their entries can differ.",
    workedExampleTitle: "Show non-commutativity",
    promptMarkdown:
      "Use $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$ to show $AB\\neq BA$.",
    stepsMarkdown: [
      "$AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}$.",
      "$BA=\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}$.",
      "The two products are not equal."
    ],
    conclusionMarkdown:
      "Do not rearrange matrix products unless a theorem specifically allows it."
  }),

  "A5.1-C#124": overlay({
    lessonTitle: "A5.1 Matrix Arithmetic Worked Practice",
    lessonBodyLatex: "2A-B",
    lessonBodyMarkdown:
      "In computations, separate the tasks: first check dimensions, then do entrywise operations or row-column products. For mixed expressions, respect the order of multiplication before addition.",
    workedExampleTitle: "Compute a mixed matrix expression",
    promptMarkdown:
      "For $A=\\begin{pmatrix}1&2\\\\0&-1\\end{pmatrix}$ and $B=\\begin{pmatrix}3&0\\\\4&5\\end{pmatrix}$, compute $2A-B$.",
    stepsMarkdown: [
      "$2A=\\begin{pmatrix}2&4\\\\0&-2\\end{pmatrix}$.",
      "Subtract entrywise.",
      "$2A-B=\\begin{pmatrix}-1&4\\\\-4&-7\\end{pmatrix}$."
    ],
    conclusionMarkdown: "Entrywise operations require equal-sized matrices."
  }),

  "A5.2-D#125": overlay({
    lessonTitle: "A5.2 Transpose, Symmetric, and Skew-Symmetric Matrices",
    lessonBodyLatex: "(A^T)_{ij}=A_{ji}",
    lessonBodyMarkdown:
      "The transpose is a physical mirror reflection of a matrix.\n\n" +
      "It folds the whole grid across the main diagonal like a hinge, so every row swings into a column.\n\n" +
      "$$(A^T)_{ij}=A_{ji}.$$\n\n" +
      "A matrix that lands exactly on itself after the fold is symmetric; one that lands on its own negative is skew-symmetric.\n\n" +
      "In a Maple-style terminal, flip a matrix with `Transpose(A)` or the shorthand superscript `A^%T`.\n\n" +
      "The same flip turns a wide data table into a tall one, which is why the transpose shows up so often when reshaping data.",
    visualDirective:
      "Activate the transpose hinge on the HUD. Watch the 3D data array physically detach, rotate across its central diagonal axis, and lock perfectly back into the grid with its dimensions flipped.",
    workedExampleTitle: "Transpose a matrix",
    promptMarkdown:
      "Find the transpose of $A=\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}$.",
    stepsMarkdown: [
      "The first row becomes the first column.",
      "The second row becomes the second column.",
      "$A^T=\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}$."
    ],
    conclusionMarkdown: "A $2\\times3$ matrix transposes to a $3\\times2$ matrix."
  }),

  "A5.2-T#126": overlay({
    lessonTitle: "A5.2 Transposes in Dot Products and Symmetry Checks",
    lessonBodyLatex: "a\\cdot b=a^Tb",
    lessonBodyMarkdown:
      "Column-vector dot products can be written as matrix products:\n\n$$a\\cdot b=a^Tb.$$\n\nTranspose notation also makes outer products and symmetry checks concise. For example, $aa^T$ is symmetric for every column vector $a$.",
    workedExampleTitle: "Use transpose for a dot product",
    promptMarkdown:
      "For $a=\\begin{pmatrix}1\\\\2\\\\3\\end{pmatrix}$ and $b=\\begin{pmatrix}4\\\\0\\\\-1\\end{pmatrix}$, compute $a^Tb$.",
    stepsMarkdown: [
      "$a^Tb$ is a $1\\times1$ matrix.",
      "Compute $1\\cdot4+2\\cdot0+3\\cdot(-1)$.",
      "The value is $1$."
    ],
    conclusionMarkdown: "The transpose product recovers the usual dot product."
  }),

  "A5.2-H#127": overlay({
    lessonTitle: "A5.2 Transpose Laws",
    lessonBodyLatex: "(AB)^T=B^TA^T",
    lessonBodyMarkdown:
      "The core transpose laws are\n\n$$(A^T)^T=A,\\qquad (\\lambda A+\\mu B)^T=\\lambda A^T+\\mu B^T,\\qquad (AB)^T=B^TA^T.$$\n\nThe product law reverses order. That reversal is essential and is a common exam trap.",
    workedExampleTitle: "Apply the product transpose law",
    promptMarkdown: "Simplify $(ABC)^T$.",
    stepsMarkdown: [
      "Transpose reverses the order of a product.",
      "Apply the rule repeatedly.",
      "$(ABC)^T=C^TB^TA^T$."
    ],
    conclusionMarkdown: "The order reversal is not optional."
  }),

  "A5.2-C#128": overlay({
    lessonTitle: "A5.2 Transpose Computation Practice",
    lessonBodyLatex: "A^T=A",
    lessonBodyMarkdown:
      "To test symmetry, compare mirrored entries across the main diagonal. To test skew-symmetry, compare mirrored entries with a sign change and check that all diagonal entries are zero.",
    workedExampleTitle: "Classify a symmetric matrix",
    promptMarkdown:
      "Decide whether $A=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$ is symmetric.",
    stepsMarkdown: [
      "Transpose the matrix.",
      "$A^T=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$.",
      "This equals $A$."
    ],
    conclusionMarkdown: "The matrix is symmetric."
  }),

  "A5.3-D#129": overlay({
    lessonTitle: "A5.3 Inverse, Left Inverse, Right Inverse, and Singularity",
    lessonBodyLatex: "AA^{-1}=I=A^{-1}A",
    lessonBodyMarkdown:
      "An inverse matrix is the absolute Undo button.\n\n" +
      "It physically reverses whatever transformation the original matrix just executed.\n\n" +
      "$$AA^{-1}=I=A^{-1}A.$$\n\n" +
      "But the Undo only works if no information was destroyed.\n\n" +
      "If the original matrix squashed 2D space flat onto a line, that information is gone and cannot be recovered.\n\n" +
      "Such a matrix is singular and physically cannot be inverted.\n\n" +
      "In a Maple-style terminal, reverse a transformation with `A^(-1)` or the explicit `MatrixInverse(A)`.\n\n" +
      "This 'undo' is exactly what lets you solve $Ax=b$ by reversing the transformation A applied.",
    visualDirective:
      "Hit the transformation trigger to warp the grid, then hit the Inverse trigger to perfectly snap the grid back to its standard starting state. Notice that if you force the grid to collapse into a flat line, the Inverse trigger permanently locks out.",
    workedExampleTitle: "Check an inverse",
    promptMarkdown:
      "Check whether $B=\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}$ is the inverse of $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$.",
    stepsMarkdown: [
      "Compute $AB=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$.",
      "Compute $BA=\\begin{pmatrix}1&0\\\\0&1\\end{pmatrix}$.",
      "Both products equal $I$."
    ],
    conclusionMarkdown: "Therefore $B=A^{-1}$."
  }),

  "A5.3-T#130": overlay({
    lessonTitle: "A5.3 Inverse Laws",
    lessonBodyLatex: "(AB)^{-1}=B^{-1}A^{-1}",
    lessonBodyMarkdown:
      "Useful inverse laws include\n\n$$(A^{-1})^{-1}=A,\\qquad (AB)^{-1}=B^{-1}A^{-1}.$$\n\nThe product inverse reverses order for the same reason transpose does: the rightmost factor must be undone first.",
    workedExampleTitle: "Simplify an inverse product",
    promptMarkdown: "Assuming all inverses exist, simplify $(FGH)^{-1}$.",
    stepsMarkdown: [
      "Reverse the order of the factors.",
      "Invert each factor.",
      "$(FGH)^{-1}=H^{-1}G^{-1}F^{-1}$."
    ],
    conclusionMarkdown: "Never write $F^{-1}G^{-1}H^{-1}$ for the inverse of $FGH$."
  }),

  "A5.3-T#131": overlay({
    lessonTitle: "A5.3 Finding an Inverse by Row Reducing $(A\\mid I)$",
    lessonBodyLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
    lessonBodyMarkdown:
      "To find an inverse by row reduction, augment $A$ with the identity matrix and reduce the left side:\n\n$$(A\\mid I)\\sim(I\\mid A^{-1}).$$\n\nIf the left side cannot be reduced to $I$, then $A$ is not invertible.",
    workedExampleTitle: "Read the inverse from an augmented matrix",
    promptMarkdown:
      "If row reduction gives $(I\\mid X)$ from $(A\\mid I)$, what is $X$?",
    stepsMarkdown: [
      "The row operations turn $A$ into $I$.",
      "The same operations turn $I$ into the inverse of $A$.",
      "Therefore the right-hand block is $A^{-1}$."
    ],
    conclusionMarkdown: "$X=A^{-1}$."
  }),

  "A5.3-T#132": overlay({
    lessonTitle: "A5.3 The $2\\times2$ Inverse Formula",
    lessonBodyLatex:
      "\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}",
    lessonBodyMarkdown:
      "For a $2\\times2$ matrix, the inverse formula is\n\n$$\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1}=\\frac{1}{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix},$$\n\nprovided $ad-bc\\neq0$. The denominator is the determinant.",
    workedExampleTitle: "Use the $2\\times2$ inverse formula",
    promptMarkdown: "Find the inverse of $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$.",
    stepsMarkdown: [
      "Compute $ad-bc=1\\cdot4-2\\cdot3=-2$.",
      "Swap the diagonal entries and negate the off-diagonal entries.",
      "$A^{-1}=\\frac{1}{-2}\\begin{pmatrix}4&-2\\\\-3&1\\end{pmatrix}$."
    ],
    conclusionMarkdown: "$A^{-1}=\\begin{pmatrix}-2&1\\\\3/2&-1/2\\end{pmatrix}$."
  }),

  "A5.3-T#133": overlay({
    lessonTitle: "A5.3 Solving $Ax=b$ with an Inverse",
    lessonBodyLatex: "x=A^{-1}b",
    lessonBodyMarkdown:
      "If $A$ is invertible, then $Ax=b$ has the unique solution\n\n$$x=A^{-1}b.$$\n\nFor hand computation and numerical work, Gaussian elimination is usually preferable to explicitly computing $A^{-1}$. The inverse method is best used as a theorem and for small exact examples.",
    workedExampleTitle: "Solve using a known inverse",
    promptMarkdown:
      "If $A^{-1}=\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}$ and $b=\\begin{pmatrix}3\\\\5\\end{pmatrix}$, find $x$.",
    stepsMarkdown: [
      "Use $x=A^{-1}b$.",
      "Compute $\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}$.",
      "The result is $\\begin{pmatrix}-2\\\\5\\end{pmatrix}$."
    ],
    conclusionMarkdown: "The solution is $x=(-2,5)$."
  }),

  "A5.3-H#134": overlay({
    lessonTitle: "A5.3 Invertibility Criteria",
    lessonBodyLatex: "A\\text{ invertible}\\iff Ax=0\\Rightarrow x=0",
    lessonBodyMarkdown:
      "The course links invertibility, row reduction, and linear systems. For a square matrix,\n\n$$A\\text{ is invertible}\\iff Ax=0\\text{ has only }x=0\\iff Ax=b\\text{ has a unique solution for every }b.$$\n\nRow-reducing $(A\\mid I)$ is the constructive version of this theorem.",
    workedExampleTitle: "Use the homogeneous criterion",
    promptMarkdown:
      "Explain why a square matrix with a non-zero solution of $Ax=0$ cannot be invertible.",
    stepsMarkdown: [
      "Assume $A$ were invertible.",
      "Multiply $Ax=0$ by $A^{-1}$ on the left.",
      "Then $x=A^{-1}0=0$, contradicting the non-zero solution."
    ],
    conclusionMarkdown: "A non-trivial homogeneous solution proves singularity."
  }),

  "A5.3-C#135": overlay({
    lessonTitle: "A5.3 Inverse Worked Practice",
    lessonBodyLatex: "\\det A\\neq0",
    lessonBodyMarkdown:
      "In inverse problems, first decide whether an inverse exists. For $2\\times2$ matrices, use the determinant. For larger matrices, row-reduce. If an inverse exists, use the required method and verify by multiplying if time permits.",
    workedExampleTitle: "Decide invertibility and compute",
    promptMarkdown: "Find the inverse of $\\begin{pmatrix}2&1\\\\5&3\\end{pmatrix}$.",
    stepsMarkdown: [
      "Compute the determinant: $2\\cdot3-1\\cdot5=1$.",
      "Apply the formula.",
      "The inverse is $\\begin{pmatrix}3&-1\\\\-5&2\\end{pmatrix}$."
    ],
    conclusionMarkdown: "Because the determinant is non-zero, the matrix is invertible."
  }),

  "A5.4-D#136": overlay({
    lessonTitle: "A5.4 Determinants, Minors, and Geometric Meaning",
    lessonBodyLatex: "\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc",
    lessonBodyMarkdown:
      "The determinant is the scaling factor of a transformation: it tells you exactly how much a matrix stretches or shrinks space.\n\n" +
      "$$\\det\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}=ad-bc.$$\n\n" +
      "A determinant of 2 means the matrix doubles every area it touches.\n\n" +
      "A determinant of 0 means the matrix has flattened space onto a line, so it is singular and has no inverse.\n\n" +
      "In a Maple-style terminal, read the scaling factor with `Determinant(A)`; a non-zero result confirms the matrix is invertible.\n\n" +
      "This is why a non-zero determinant is the quick test for whether a matrix can be inverted.",
    visualDirective:
      "Stretch the transformation matrix vectors. Watch the live Determinant readout on the HUD perfectly track the changing area of the shaded parallelogram. Notice it hits exactly 0 the moment the two vectors collapse onto the same line.",
    workedExampleTitle: "Compute a $2\\times2$ determinant",
    promptMarkdown: "Evaluate $\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}$.",
    stepsMarkdown: [
      "Use $ad-bc$.",
      "$2\\cdot4-(-4)(-3)=8-12$.",
      "The determinant is $-4$."
    ],
    conclusionMarkdown: "A negative determinant means orientation is reversed."
  }),

  "A5.4-T#137": overlay({
    lessonTitle: "A5.4 Recursive Determinant Expansion",
    lessonBodyLatex: "\\det A=\\sum_j(-1)^{1+j}a_{1j}M_{1j}",
    lessonBodyMarkdown:
      "For an $n\\times n$ matrix, expand along a row or column by using minors and alternating signs. Along the first row,\n\n$$\\det A=\\sum_j(-1)^{1+j}a_{1j}M_{1j}.$$\n\nChoose rows or columns with zeros to reduce arithmetic.",
    workedExampleTitle: "Expand along a row",
    promptMarkdown:
      "Evaluate $\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}$ by expanding along row 2.",
    stepsMarkdown: [
      "Only the middle entry of row 2 contributes.",
      "Its sign is positive because $(-1)^{2+2}=1$.",
      "The minor is $\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=5-8=-3$."
    ],
    conclusionMarkdown: "The determinant is $3(-3)=-9$."
  }),

  "A5.4-T#138": overlay({
    lessonTitle: "A5.4 Determinant Row-Operation and Product Properties",
    lessonBodyLatex: "\\det(AB)=\\det(A)\\det(B)",
    lessonBodyMarkdown:
      "Key determinant properties: swapping two rows changes the sign, multiplying a row by $\\lambda$ multiplies the determinant by $\\lambda$, adding a multiple of one row to another does not change the determinant, and\n\n$$\\det(AB)=\\det(A)\\det(B).$$",
    workedExampleTitle: "Track a row swap",
    promptMarkdown:
      "If $U$ is obtained from $A$ by one row swap and $\\det(U)=6$, find $\\det(A)$.",
    stepsMarkdown: [
      "One row swap changes the sign.",
      "$\\det(U)=-\\det(A)$.",
      "So $\\det(A)=-6$."
    ],
    conclusionMarkdown:
      "Track row-operation effects whenever using elimination for determinants."
  }),

  "A5.4-T#139": overlay({
    lessonTitle: "A5.4 Efficient Determinant Evaluation",
    lessonBodyLatex: "\\det U=u_{11}u_{22}\\cdots u_{nn}",
    lessonBodyMarkdown:
      "If $U$ is square and in row-echelon form, then\n\n$$\\det U=u_{11}u_{22}\\cdots u_{nn}.$$\n\nTo compute determinants efficiently, reduce to echelon form, multiply the diagonal entries, and adjust for row swaps and row scalings. Row replacement operations do not change the determinant.",
    workedExampleTitle: "Use echelon form",
    promptMarkdown:
      "A matrix is row-reduced to upper triangular form with diagonal entries $2,-3,4$ using one row swap and no row scaling. Find the original determinant.",
    stepsMarkdown: [
      "The triangular determinant is $2(-3)4=-24$.",
      "One row swap reversed the sign.",
      "The original determinant is $24$."
    ],
    conclusionMarkdown:
      "The determinant bookkeeping is as important as the elimination arithmetic."
  }),

  "A5.4-T#140": overlay({
    lessonTitle: "A5.4 Determinants and Solutions of $Ax=b$",
    lessonBodyLatex: "\\det(A)\\neq0\\iff A\\text{ invertible}",
    lessonBodyMarkdown:
      "For a square matrix,\n\n$$\\det(A)\\neq0\\iff A\\text{ is invertible}.$$\n\nTherefore $Ax=b$ has a unique solution for every $b$ exactly when $\\det(A)\\neq0$. If $\\det(A)=0$, the matrix is singular and the system may have no solution or infinitely many solutions depending on $b$.",
    workedExampleTitle: "Use determinant to decide uniqueness",
    promptMarkdown:
      "For $A=\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}$, decide whether $Ax=b$ has a unique solution for every $b\\in\\mathbb{R}^2$.",
    stepsMarkdown: [
      "$\\det(A)=1\\cdot4-2\\cdot3=-2$.",
      "The determinant is non-zero.",
      "So $A$ is invertible."
    ],
    conclusionMarkdown: "$Ax=b$ has a unique solution for every right-hand side $b$."
  }),

  "A5.4-H#141": overlay({
    lessonTitle: "A5.4 Determinant Criteria and Inverse Determinant",
    lessonBodyLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
    lessonBodyMarkdown:
      "The determinant criteria combine the chapter: zero determinant means singular; non-zero determinant means invertible, unique solutions for all right-hand sides, and only the trivial homogeneous solution. If $A$ is invertible, then\n\n$$\\det(A^{-1})=\\frac{1}{\\det(A)}.$$",
    workedExampleTitle: "Find determinant of an inverse",
    promptMarkdown: "If $\\det(A)=5$, find $\\det(A^{-1})$.",
    stepsMarkdown: [
      "Use $AA^{-1}=I$.",
      "$\\det(A)\\det(A^{-1})=\\det(I)=1$.",
      "So $\\det(A^{-1})=1/5$."
    ],
    conclusionMarkdown: "The inverse determinant is reciprocal, not negative."
  }),

  "A5.4-C#142": overlay({
    lessonTitle: "A5.4 Determinant Worked Practice",
    lessonBodyLatex: "\\det A=0",
    lessonBodyMarkdown:
      "Determinant practice asks you to choose the fastest method: direct $2\\times2$ formula, expansion along a sparse row or column, or row reduction with determinant bookkeeping. After computing, interpret the value when the question asks about invertibility or systems.",
    workedExampleTitle: "Compute and interpret",
    promptMarkdown:
      "Compute $\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$ and interpret invertibility.",
    stepsMarkdown: [
      "$\\det=1\\cdot4-2\\cdot2=0$.",
      "A zero determinant means the matrix is singular.",
      "So the matrix has no inverse."
    ],
    conclusionMarkdown:
      "The determinant calculation gives the invertibility classification."
  }),

  "A5.5-A#143": overlay({
    lessonTitle: "A5.5 Maple-Style Matrix Commands",
    lessonBodyLatex:
      "\\texttt{Transpose(A)},\\quad\\texttt{MatrixInverse(A)},\\quad\\texttt{Determinant(A)}",
    lessonBodyMarkdown:
      "You cannot invert a 5x5 matrix by hand in a live engineering environment.\n\n" +
      "The Maple terminal is your master automation console for matrices.\n\n" +
      "It evaluates determinants for singularities, executes inversions, and chains transformations instantly.\n\n" +
      "$$\\texttt{Determinant(A)},\\quad \\texttt{MatrixInverse(A)},\\quad \\texttt{Transpose(A)}.$$\n\n" +
      "Multiply with the dot operator `A . B`, never a bare `*`, and solve systems with `LinearSolve(A, b)`.\n\n" +
      "The console computes, but you still state the criterion — compatible dimensions, a non-zero determinant, invertibility.\n\n" +
      "This habit keeps your calculations correct even when the matrices get large.",
    visualDirective:
      "Use the interactive console macro chart below to build your transformation matrices, check their determinants for collapse states, and execute the final A . B multiplications.",
    workedExampleTitle: "Choose a Maple command",
    promptMarkdown: "Which Maple-style command computes $\\det(A)$?",
    stepsMarkdown: [
      "The determinant is a scalar attached to a square matrix.",
      "The LinearAlgebra command name is `Determinant`.",
      "Apply it to the matrix argument."
    ],
    conclusionMarkdown: "Use `Determinant(A)`."
  }),

  "A5.P-Q#144": overlay({
    lessonTitle: "A5.P Chapter 5 Problem Strategy",
    lessonBodyLatex:
      "\\text{dimensions}\\to\\text{operation}\\to\\text{criterion}\\to\\text{interpretation}",
    lessonBodyMarkdown:
      "Chapter 5 practice is the master matrix automation console.\n\n" +
      "Arithmetic, transposes, inverses, determinants, and systems all converge here.\n\n" +
      "$$\\text{dimensions}\\to\\text{operation}\\to\\text{criterion}\\to\\text{interpretation}.$$\n\n" +
      "Check that a product exists before computing it, and check the determinant before reaching for an inverse.\n\n" +
      "Decide whether the final answer should be a matrix, a scalar, a vector, or a classification.\n\n" +
      "In a Maple-style terminal, chain `Determinant(A)`, `MatrixInverse(A)`, and `A . B` cleanly, never mixing in a scalar `*`.\n\n" +
      "Working through the checklist in this order is what stops careless mistakes on mixed problems.",
    visualDirective:
      "Use the interactive console macro chart below to chain a determinant check, an inversion, and an A . B multiplication into one verified transformation script.",
    workedExampleTitle: "Use the A5 checklist",
    promptMarkdown:
      "What should you check before multiplying $AB$ and before using $A^{-1}$?",
    stepsMarkdown: [
      "For $AB$, check inner dimensions.",
      "For $A^{-1}$, check that $A$ is square and invertible.",
      "Use determinant or row reduction to test invertibility when needed."
    ],
    conclusionMarkdown:
      "Most A5 errors come from using an operation before checking its hypotheses."
  })
};
