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
    reviewStatus: "A2 manual authored exam-quality pass",
    workedExample: {
      conclusionMarkdown,
      promptMarkdown,
      stepsMarkdown,
      title: workedExampleTitle
    }
  };
}

export const A2_AUTHORED_OVERLAYS = {
  "A2.1-T#037": overlay({
    lessonTitle: "A2.1 Lengths and Distance",
    lessonBodyLatex: "\\|\\mathbf{u}\\|=\\sqrt{\\mathbf{u}\\cdot\\mathbf{u}}",
    lessonBodyMarkdown:
      "The length, or norm, of a vector is the geometric size of the vector. In $\\mathbb{R}^n$, use the square-root-of-squares rule:\n\n$$\\|\\mathbf{u}\\|=\\sqrt{u_1^2+\\cdots+u_n^2}.$$\n\nDistance between points is the length of the displacement vector. If $P$ and $Q$ have position vectors $\\mathbf{p}$ and $\\mathbf{q}$, then $d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|$.",
    workedExampleTitle: "Compute a vector length",
    promptMarkdown: "Find the length of $\\mathbf{u}=(2,-3,6)$.",
    stepsMarkdown: [
      "Use $\\|\\mathbf{u}\\|=\\sqrt{2^2+(-3)^2+6^2}$.",
      "Add the squares: $4+9+36=49$.",
      "Therefore $\\|\\mathbf{u}\\|=\\sqrt{49}=7$."
    ],
    conclusionMarkdown:
      "Length is a scalar. Keep it separate from the vector whose size it measures."
  }),

  "A2.1-C#038": overlay({
    lessonTitle: "A2.1 Length Computations",
    lessonBodyLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
    lessonBodyMarkdown:
      "Length computations are usually one of two forms: find $\\|\\mathbf{u}\\|$ directly, or first form a displacement vector and then take its length. For points, always subtract before taking the norm:\n\n$$d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|.$$\n\nThe common trap is to square coordinates of the points separately instead of squaring their differences.",
    workedExampleTitle: "Compute distance between two points",
    promptMarkdown: "Find the distance from $P=(1,2,-1)$ to $Q=(4,-2,1)$.",
    stepsMarkdown: [
      "Compute the displacement $\\mathbf{q}-\\mathbf{p}=(3,-4,2)$.",
      "Take its length: $\\sqrt{3^2+(-4)^2+2^2}$.",
      "The distance is $\\sqrt{29}$."
    ],
    conclusionMarkdown:
      "Distance is the norm of endpoint minus start point, so the order only affects the displacement direction, not the distance."
  }),

  "A2.2-T#039": overlay({
    lessonTitle: "A2.2 Dot Product, Laws, and Angles",
    lessonBodyLatex:
      "\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta",
    lessonBodyMarkdown:
      "The dot product combines two vectors into a scalar. Algebraically,\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=u_1v_1+\\cdots+u_nv_n.$$\n\nGeometrically, for non-zero vectors it satisfies\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\cos\\theta.$$\n\nThat formula is how the dot product detects angles, perpendicularity, and projection lengths.",
    workedExampleTitle: "Find an angle using the dot product",
    promptMarkdown:
      "Find the angle between $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$.",
    stepsMarkdown: [
      "Compute $\\mathbf{u}\\cdot\\mathbf{v}=1\\cdot2+2\\cdot0+2\\cdot1=4$.",
      "Compute $\\|\\mathbf{u}\\|=3$ and $\\|\\mathbf{v}\\|=\\sqrt{5}$.",
      "Use $\\cos\\theta=\\frac{4}{3\\sqrt{5}}$.",
      "Therefore $\\theta=\\cos^{-1}\\left(\\frac{4}{3\\sqrt{5}}\\right)$."
    ],
    conclusionMarkdown:
      "The dot product gives the cosine of the angle only after dividing by both vector lengths."
  }),

  "A2.2-D#040": overlay({
    lessonTitle: "A2.2 Dot Product and Angle Definitions",
    lessonBodyLatex: "\\mathbf{u}\\cdot\\mathbf{v}=\\sum_{i=1}^n u_iv_i",
    lessonBodyMarkdown:
      "For vectors in $\\mathbb{R}^n$, the dot product is\n\n$$\\mathbf{u}\\cdot\\mathbf{v}=\\sum_{i=1}^n u_iv_i.$$\n\nThe angle between non-zero vectors is defined by $\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ with $0\\leq\\theta\\leq\\pi$. The zero vector has no angle with another vector because the denominator would be zero.",
    workedExampleTitle: "Calculate a dot product",
    promptMarkdown: "Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
    stepsMarkdown: [
      "Multiply matching components.",
      "$(3,-1,4)\\cdot(2,5,-2)=3\\cdot2+(-1)\\cdot5+4\\cdot(-2)$.",
      "The result is $6-5-8=-7$."
    ],
    conclusionMarkdown: "The dot product is a scalar, not a vector."
  }),

  "A2.2-H#041": overlay({
    lessonTitle: "A2.2 Dot Product Theorems and Inequalities",
    lessonBodyLatex:
      "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
    lessonBodyMarkdown:
      "The dot product obeys arithmetic laws such as commutativity, distributivity, and scalar compatibility. The geometric formula gives major inequalities, especially Cauchy-Schwarz:\n\n$$|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|.$$\n\nThe triangle inequality follows from these ideas and controls vector lengths under addition.",
    workedExampleTitle: "Verify Cauchy-Schwarz in a case",
    promptMarkdown:
      "Check Cauchy-Schwarz for $\\mathbf{u}=(1,2)$ and $\\mathbf{v}=(2,-1)$.",
    stepsMarkdown: [
      "Compute $\\mathbf{u}\\cdot\\mathbf{v}=1\\cdot2+2\\cdot(-1)=0$.",
      "Compute $\\|\\mathbf{u}\\|=\\sqrt{5}$ and $\\|\\mathbf{v}\\|=\\sqrt{5}$.",
      "The inequality says $|0|\\leq5$, which is true."
    ],
    conclusionMarkdown:
      "When proving or using inequalities, keep the absolute value on the dot product."
  }),

  "A2.2-C#042": overlay({
    lessonTitle: "A2.2 Dot Product Computations",
    lessonBodyLatex:
      "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
    lessonBodyMarkdown:
      "Dot product examples have a consistent order: compute the scalar dot product, compute any needed lengths, then substitute into the relevant formula. For angles use\n\n$$\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}.$$\n\nFor identities, expand both sides componentwise or use the dot product laws.",
    workedExampleTitle: "Use dot product to test an angle",
    promptMarkdown: "Determine whether $(1,1,0)$ and $(1,-1,2)$ are perpendicular.",
    stepsMarkdown: [
      "Compute the dot product: $1\\cdot1+1\\cdot(-1)+0\\cdot2=0$.",
      "Both vectors are non-zero.",
      "A zero dot product means the vectors are perpendicular."
    ],
    conclusionMarkdown:
      "Orthogonality is a dot product test: non-zero vectors are perpendicular exactly when their dot product is zero."
  }),

  "A2.3-T#043": overlay({
    lessonTitle: "A2.3 Orthogonality, Projections, and Line Distance",
    lessonBodyLatex:
      "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
    lessonBodyMarkdown:
      "Orthogonality means a zero dot product. Projection resolves a vector into a part parallel to a direction and a perpendicular remainder:\n\n$$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}.$$\n\nDistance from a point to a line is the length of the perpendicular component from the line point to the external point.",
    workedExampleTitle: "Project one vector onto another",
    promptMarkdown: "Find $\\operatorname{proj}_{(1,2,0)}(3,0,1)$.",
    stepsMarkdown: [
      "Let $\\mathbf{a}=(3,0,1)$ and $\\mathbf{b}=(1,2,0)$.",
      "Compute $\\mathbf{a}\\cdot\\mathbf{b}=3$ and $\\mathbf{b}\\cdot\\mathbf{b}=5$.",
      "The projection is $\\frac{3}{5}(1,2,0)$.",
      "So $\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\left(\\frac35,\\frac65,0\\right)$."
    ],
    conclusionMarkdown:
      "The denominator is $\\mathbf{b}\\cdot\\mathbf{b}$, not $\\|\\mathbf{b}\\|$."
  }),

  "A2.3-T#044": overlay({
    lessonTitle: "A2.3 Projection as a Dot Product Application",
    lessonBodyLatex:
      "\\mathbf{a}=\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}+\\mathbf{a}_{\\perp}",
    lessonBodyMarkdown:
      "Projection is the main application of the dot product after angle-finding. It decomposes $\\mathbf{a}$ into a component parallel to $\\mathbf{b}$ and a residual component perpendicular to $\\mathbf{b}$:\n\n$$\\mathbf{a}=\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}+\\mathbf{a}_{\\perp}.$$\n\nThe residual is $\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}$.",
    workedExampleTitle: "Find a perpendicular residual",
    promptMarkdown:
      "For $\\mathbf{a}=(3,0,1)$ and $\\mathbf{b}=(1,2,0)$, find the residual after projecting $\\mathbf{a}$ onto $\\mathbf{b}$.",
    stepsMarkdown: [
      "From the projection calculation, $\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\left(\\frac35,\\frac65,0\\right)$.",
      "Subtract from $\\mathbf{a}$.",
      "$\\mathbf{a}_{\\perp}=\\left(3,0,1\\right)-\\left(\\frac35,\\frac65,0\\right)$.",
      "Thus $\\mathbf{a}_{\\perp}=\\left(\\frac{12}{5},-\\frac65,1\\right)$."
    ],
    conclusionMarkdown:
      "Check the result by confirming $\\mathbf{a}_{\\perp}\\cdot\\mathbf{b}=0$."
  }),

  "A2.3-T#045": overlay({
    lessonTitle: "A2.3 Orthogonal Vectors and Basis Directions",
    lessonBodyLatex: "\\mathbf{u}\\perp\\mathbf{v}\\iff\\mathbf{u}\\cdot\\mathbf{v}=0",
    lessonBodyMarkdown:
      "Two vectors are orthogonal when their dot product is zero:\n\n$$\\mathbf{u}\\perp\\mathbf{v}\\iff\\mathbf{u}\\cdot\\mathbf{v}=0.$$\n\nThe standard basis vectors are mutually orthogonal because each pair has no overlapping non-zero component. This is why component formulas for lengths and dot products are so clean.",
    workedExampleTitle: "Find a missing component for orthogonality",
    promptMarkdown: "Find $k$ so that $(2,k,1)$ is orthogonal to $(3,-1,4)$.",
    stepsMarkdown: [
      "Set the dot product equal to zero.",
      "$(2,k,1)\\cdot(3,-1,4)=6-k+4$.",
      "Solve $10-k=0$.",
      "Thus $k=10$."
    ],
    conclusionMarkdown: "Orthogonality problems often become one scalar equation."
  }),

  "A2.3-T#046": overlay({
    lessonTitle: "A2.3 Distance from a Point to a Line",
    lessonBodyLatex:
      "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
    lessonBodyMarkdown:
      "For a line with point $P$ and direction $\\mathbf{d}$, and an external point $Q$, form $\\mathbf{a}=\\overrightarrow{PQ}$. The distance from $Q$ to the line is the length of the component of $\\mathbf{a}$ perpendicular to $\\mathbf{d}$:\n\n$$d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|.$$\n\nThis formula is safest before cross products are available.",
    workedExampleTitle: "Compute point-line distance",
    promptMarkdown:
      "Find the distance from $Q=(1,2,2)$ to the line through $P=(1,0,0)$ in direction $(0,1,0)$.",
    stepsMarkdown: [
      "Compute $\\mathbf{a}=\\overrightarrow{PQ}=(0,2,2)$.",
      "Project onto $\\mathbf{d}=(0,1,0)$: $\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}=(0,2,0)$.",
      "The perpendicular component is $(0,2,2)-(0,2,0)=(0,0,2)$.",
      "The distance is $2$."
    ],
    conclusionMarkdown:
      "Use the vector from the line to the point, then remove the parallel part."
  }),

  "A2.3-D#047": overlay({
    lessonTitle: "A2.3 Projection Definitions",
    lessonBodyLatex:
      "\\operatorname{scal}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|}",
    lessonBodyMarkdown:
      "The scalar projection of $\\mathbf{a}$ on $\\mathbf{b}$ is the signed length of the component in the $\\mathbf{b}$ direction:\n\n$$\\operatorname{scal}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\|\\mathbf{b}\\|}.$$\n\nThe vector projection is that length converted back into a vector parallel to $\\mathbf{b}$. Orthogonality and projection are both dot product tools.",
    workedExampleTitle: "Compare scalar and vector projections",
    promptMarkdown:
      "For $\\mathbf{a}=(3,4)$ and $\\mathbf{b}=(1,0)$, find the scalar and vector projection of $\\mathbf{a}$ on $\\mathbf{b}$.",
    stepsMarkdown: [
      "The scalar projection is $\\frac{(3,4)\\cdot(1,0)}{\\|(1,0)\\|}=3$.",
      "The vector projection is $3(1,0)=(3,0)$.",
      "The residual is $(0,4)$, perpendicular to $\\mathbf{b}$."
    ],
    conclusionMarkdown: "Scalar projection is a number; vector projection is a vector."
  }),

  "A2.3-H#048": overlay({
    lessonTitle: "A2.3 Projection Uniqueness",
    lessonBodyLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
    lessonBodyMarkdown:
      "The projection coefficient is chosen so the residual is perpendicular to the projection direction. If $\\lambda\\mathbf{b}$ is the parallel part, then\n\n$$(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0.$$\n\nSolving this equation gives $\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}$, which is exactly the projection formula.",
    workedExampleTitle: "Derive the projection coefficient",
    promptMarkdown:
      "Derive the coefficient $\\lambda$ for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
    stepsMarkdown: [
      "Require the residual to be orthogonal: $(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0$.",
      "Expand: $\\mathbf{a}\\cdot\\mathbf{b}-\\lambda(\\mathbf{b}\\cdot\\mathbf{b})=0$.",
      "Solve for $\\lambda$: $\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}$."
    ],
    conclusionMarkdown:
      "Projection is not a memorised trick; it is the unique parallel vector whose error is perpendicular."
  }),

  "A2.3-C#049": overlay({
    lessonTitle: "A2.3 Projection and Distance Computations",
    lessonBodyLatex:
      "\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
    lessonBodyMarkdown:
      "Projection computations ask you to find parallel and perpendicular components, then interpret the perpendicular part as a distance when geometry is involved. The key line is\n\n$$\\mathbf{a}_{\\perp}=\\mathbf{a}-\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}.$$\n\nAlways check that the perpendicular component has zero dot product with the direction vector.",
    workedExampleTitle: "Decompose into parallel and perpendicular parts",
    promptMarkdown:
      "Decompose $\\mathbf{a}=(2,3)$ into parts parallel and perpendicular to $\\mathbf{b}=(1,1)$.",
    stepsMarkdown: [
      "$\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{5}{2}(1,1)=\\left(\\frac52,\\frac52\\right)$.",
      "The perpendicular part is $(2,3)-\\left(\\frac52,\\frac52\\right)=\\left(-\\frac12,\\frac12\\right)$.",
      "Check: $\\left(-\\frac12,\\frac12\\right)\\cdot(1,1)=0$."
    ],
    conclusionMarkdown:
      "A projection answer is incomplete unless you know which part is parallel and which part is perpendicular."
  }),

  "A2.4-T#050": overlay({
    lessonTitle: "A2.4 Cross Product Definition and Meaning",
    lessonBodyLatex: "\\mathbf{u}\\times\\mathbf{v}",
    lessonBodyMarkdown:
      "The cross product is defined for vectors in $\\mathbb{R}^3$. The vector $\\mathbf{u}\\times\\mathbf{v}$ is perpendicular to both $\\mathbf{u}$ and $\\mathbf{v}$, with direction chosen by the right-hand rule. Its magnitude is\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nThat magnitude is the area of the parallelogram spanned by the two vectors.",
    workedExampleTitle: "Compute a cross product",
    promptMarkdown: "Find $(1,2,3)\\times(0,1,4)$.",
    stepsMarkdown: [
      "Use $\\mathbf{u}\\times\\mathbf{v}=(u_2v_3-u_3v_2,u_3v_1-u_1v_3,u_1v_2-u_2v_1)$.",
      "Compute $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)$.",
      "The result is $(5,-4,1)$."
    ],
    conclusionMarkdown:
      "Check a cross product by dotting it with both original vectors; both dot products should be zero."
  }),

  "A2.4-T#051": overlay({
    lessonTitle: "A2.4 Cross Product Arithmetic Properties",
    lessonBodyLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
    lessonBodyMarkdown:
      "The cross product is anti-commutative:\n\n$$\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u}).$$\n\nIt distributes over addition and interacts with scalar multiplication in the expected way, but it is not commutative. The order of the vectors matters for orientation.",
    workedExampleTitle: "Use anti-commutativity",
    promptMarkdown:
      "If $\\mathbf{u}\\times\\mathbf{v}=(2,-1,5)$, find $\\mathbf{v}\\times\\mathbf{u}$.",
    stepsMarkdown: [
      "Reverse the order of the cross product.",
      "Use $\\mathbf{v}\\times\\mathbf{u}=-(\\mathbf{u}\\times\\mathbf{v})$.",
      "Therefore $\\mathbf{v}\\times\\mathbf{u}=(-2,1,-5)$."
    ],
    conclusionMarkdown: "Changing the order changes the sign of the cross product."
  }),

  "A2.4-T#052": overlay({
    lessonTitle: "A2.4 Cross Product Geometry",
    lessonBodyLatex:
      "\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta",
    lessonBodyMarkdown:
      "The cross product packages two geometric facts: it points perpendicular to the two input vectors, and its magnitude records the sine-area factor:\n\n$$\\|\\mathbf{u}\\times\\mathbf{v}\\|=\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|\\sin\\theta.$$\n\nIf the vectors are parallel, $\\theta=0$ or $\\pi$, so the cross product is $\\mathbf{0}$.",
    workedExampleTitle: "Detect parallel vectors with a cross product",
    promptMarkdown: "Use the cross product idea to classify $(1,2,3)$ and $(2,4,6)$.",
    stepsMarkdown: [
      "The second vector is $2(1,2,3)$.",
      "The vectors are parallel, so the sine of the angle between them is zero.",
      "Therefore their cross product is $\\mathbf{0}$."
    ],
    conclusionMarkdown:
      "A zero cross product for non-zero vectors means the vectors are parallel."
  }),

  "A2.4-T#053": overlay({
    lessonTitle: "A2.4 Areas from Cross Products",
    lessonBodyLatex: "A_{\\triangle}=\\frac12\\|\\mathbf{u}\\times\\mathbf{v}\\|",
    lessonBodyMarkdown:
      "The area of the parallelogram spanned by $\\mathbf{u}$ and $\\mathbf{v}$ is $\\|\\mathbf{u}\\times\\mathbf{v}\\|$. The triangle with those side vectors has half that area:\n\n$$A_{\\triangle}=\\frac12\\|\\mathbf{u}\\times\\mathbf{v}\\|.$$\n\nFor points, first form two side vectors from a common vertex.",
    workedExampleTitle: "Find a triangle area",
    promptMarkdown:
      "Find the area of the triangle with vertices $A=(0,0,0)$, $B=(1,2,0)$, and $C=(0,1,2)$.",
    stepsMarkdown: [
      "Use side vectors $\\overrightarrow{AB}=(1,2,0)$ and $\\overrightarrow{AC}=(0,1,2)$.",
      "$\\overrightarrow{AB}\\times\\overrightarrow{AC}=(4,-2,1)$.",
      "The parallelogram area is $\\sqrt{4^2+(-2)^2+1^2}=\\sqrt{21}$.",
      "The triangle area is $\\frac{\\sqrt{21}}{2}$."
    ],
    conclusionMarkdown: "Use half the cross-product magnitude for a triangle."
  }),

  "A2.4-D#054": overlay({
    lessonTitle: "A2.4 Cross Product Definitions",
    lessonBodyLatex: "\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k}",
    lessonBodyMarkdown:
      "The cross product is a vector operation in $\\mathbb{R}^3$. The standard orientation is encoded by\n\n$$\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k},\\quad \\mathbf{j}\\times\\mathbf{k}=\\mathbf{i},\\quad \\mathbf{k}\\times\\mathbf{i}=\\mathbf{j}.$$\n\nReversing the order changes the sign. The result is often called an area vector because its magnitude is an area and its direction is normal to the plane of the inputs.",
    workedExampleTitle: "Use standard basis orientation",
    promptMarkdown: "Find $\\mathbf{j}\\times\\mathbf{i}$.",
    stepsMarkdown: [
      "Known orientation gives $\\mathbf{i}\\times\\mathbf{j}=\\mathbf{k}$.",
      "Reverse the order to change the sign.",
      "Thus $\\mathbf{j}\\times\\mathbf{i}=-\\mathbf{k}$."
    ],
    conclusionMarkdown:
      "Right-hand orientation is part of the definition, not a diagram-only convention."
  }),

  "A2.4-H#055": overlay({
    lessonTitle: "A2.4 Cross Product Theorem Family",
    lessonBodyLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
    lessonBodyMarkdown:
      "The cross product theorem family covers arithmetic, standard-basis products, perpendicularity, magnitude, and area formulae. A key check is\n\n$$(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0,\\quad (\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0.$$\n\nThis confirms the cross product is normal to the plane spanned by the two vectors.",
    workedExampleTitle: "Verify perpendicularity of a cross product",
    promptMarkdown:
      "For $(1,2,3)\\times(0,1,4)=(5,-4,1)$, verify perpendicularity to $(1,2,3)$.",
    stepsMarkdown: [
      "Compute $(5,-4,1)\\cdot(1,2,3)$.",
      "The dot product is $5-8+3=0$.",
      "Therefore $(5,-4,1)$ is perpendicular to $(1,2,3)$."
    ],
    conclusionMarkdown:
      "Dot-product checks are a fast way to catch cross-product arithmetic errors."
  }),

  "A2.4-C#056": overlay({
    lessonTitle: "A2.4 Cross Product Computations",
    lessonBodyLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
    lessonBodyMarkdown:
      "Cross product computations usually ask for a perpendicular vector, a parallelogram area, or a triangle area. The computation order is: choose two vectors, compute $\\mathbf{u}\\times\\mathbf{v}$, then take the magnitude only if the question asks for area.",
    workedExampleTitle: "Find a perpendicular vector",
    promptMarkdown: "Find a vector perpendicular to $(1,1,0)$ and $(2,0,1)$.",
    stepsMarkdown: [
      "Compute the cross product $(1,1,0)\\times(2,0,1)$.",
      "The result is $(1,-1,-2)$.",
      "This vector is perpendicular to both input vectors."
    ],
    conclusionMarkdown:
      "Any non-zero scalar multiple of the cross product is also a valid perpendicular vector."
  }),

  "A2.5-T#057": overlay({
    lessonTitle: "A2.5 Scalar Triple Product and Volume",
    lessonBodyLatex:
      "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
    lessonBodyMarkdown:
      "The scalar triple product is\n\n$$[\\mathbf{a},\\mathbf{b},\\mathbf{c}]=\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c}).$$\n\nIt is a signed volume. The absolute value is the volume of the parallelepiped spanned by the three vectors. A zero scalar triple product means the three vectors are coplanar.",
    workedExampleTitle: "Compute a scalar triple product",
    promptMarkdown:
      "Compute $\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})$ for $\\mathbf{a}=(1,0,2)$, $\\mathbf{b}=(0,1,1)$, and $\\mathbf{c}=(2,1,0)$.",
    stepsMarkdown: [
      "First compute $\\mathbf{b}\\times\\mathbf{c}=(-1,2,-2)$.",
      "Dot with $\\mathbf{a}$: $(1,0,2)\\cdot(-1,2,-2)$.",
      "The scalar triple product is $-1+0-4=-5$."
    ],
    conclusionMarkdown: "The parallelepiped volume is $|-5|=5$."
  }),

  "A2.5-D#058": overlay({
    lessonTitle: "A2.5 Volume Definitions",
    lessonBodyLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
    lessonBodyMarkdown:
      "The volume of the parallelepiped spanned by three vectors in $\\mathbb{R}^3$ is\n\n$$V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|.$$\n\nThe sign of the scalar triple product records orientation; the absolute value records ordinary volume. If the value is zero, the vectors lie in a common plane.",
    workedExampleTitle: "Detect coplanarity",
    promptMarkdown: "Show that $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$ are coplanar.",
    stepsMarkdown: [
      "Compute $(0,1,0)\\times(2,3,0)=(0,0,-2)$.",
      "Dot with $(1,0,0)$ to get 0.",
      "The scalar triple product is zero."
    ],
    conclusionMarkdown:
      "A zero scalar triple product means zero volume, so the vectors are coplanar."
  }),

  "A2.5-C#059": overlay({
    lessonTitle: "A2.5 Triple Product Computations",
    lessonBodyLatex: "\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}]",
    lessonBodyMarkdown:
      "Scalar triple product computations can be done as a dot-cross calculation or as a determinant with the three vectors as columns. The determinant viewpoint is efficient, but the geometric meaning is still signed volume.\n\nUse $|\\det[\\mathbf{a}\\ \\mathbf{b}\\ \\mathbf{c}]|$ for parallelepiped volume.",
    workedExampleTitle: "Find a parallelepiped volume",
    promptMarkdown: "Find the volume spanned by $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$.",
    stepsMarkdown: [
      "From the scalar triple product calculation, the signed value is $-5$.",
      "Volume uses the absolute value.",
      "Therefore the volume is $5$."
    ],
    conclusionMarkdown:
      "Do not report a negative ordinary volume; use the absolute value."
  }),

  "A2.6-T#060": overlay({
    lessonTitle: "A2.6 Normal Vectors, Planes, and Distances",
    lessonBodyLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
    lessonBodyMarkdown:
      "A plane in $\\mathbb{R}^3$ can be described by a point $\\mathbf{a}$ and a normal vector $\\mathbf{n}$:\n\n$$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$\n\nThe normal vector is perpendicular to every direction vector in the plane. Point-plane distance is computed by projecting the point offset onto the normal direction.",
    workedExampleTitle: "Build a plane from a point and normal",
    promptMarkdown: "Find the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
    stepsMarkdown: [
      "Use $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$.",
      "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$.",
      "Expand: $3(x-1)-(y-2)+2z=0$.",
      "The Cartesian equation is $3x-y+2z=1$."
    ],
    conclusionMarkdown:
      "A normal vector gives the coefficients of the Cartesian plane equation."
  }),

  "A2.6-T#061": overlay({
    lessonTitle: "A2.6 Plane Equations from Points and Directions",
    lessonBodyLatex: "\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}",
    lessonBodyMarkdown:
      "When a plane is given by a point and two spanning directions $\\mathbf{u}$ and $\\mathbf{v}$, find a normal vector with\n\n$$\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}.$$\n\nThen use $\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0$. This converts parametric plane data into Cartesian form.",
    workedExampleTitle: "Convert spanning directions to a plane equation",
    promptMarkdown:
      "Find a Cartesian equation for the plane through $(1,0,0)$ with directions $(1,1,0)$ and $(0,1,2)$.",
    stepsMarkdown: [
      "Compute the normal: $(1,1,0)\\times(0,1,2)=(2,-2,1)$.",
      "Use the point $(1,0,0)$.",
      "$(2,-2,1)\\cdot((x,y,z)-(1,0,0))=0$.",
      "So $2x-2y+z=2$."
    ],
    conclusionMarkdown:
      "The cross product turns two in-plane directions into a normal vector."
  }),

  "A2.6-T#062": overlay({
    lessonTitle: "A2.6 Distance from a Point to a Plane",
    lessonBodyLatex:
      "d=\\frac{|\\mathbf{n}\\cdot(\\mathbf{p}-\\mathbf{a})|}{\\|\\mathbf{n}\\|}",
    lessonBodyMarkdown:
      "For a plane through $\\mathbf{a}$ with normal $\\mathbf{n}$, the distance from point $P$ with position vector $\\mathbf{p}$ is\n\n$$d=\\frac{|\\mathbf{n}\\cdot(\\mathbf{p}-\\mathbf{a})|}{\\|\\mathbf{n}\\|}.$$\n\nFor a Cartesian plane $ax+by+cz=d_0$, the same formula becomes $\\frac{|ap_x+bp_y+cp_z-d_0|}{\\sqrt{a^2+b^2+c^2}}$.",
    workedExampleTitle: "Compute point-plane distance",
    promptMarkdown: "Find the distance from $(1,2,3)$ to the plane $2x-y+2z=4$.",
    stepsMarkdown: [
      "Use normal $\\mathbf{n}=(2,-1,2)$.",
      "Compute $|2(1)-2+2(3)-4|=|2|=2$.",
      "Compute $\\|\\mathbf{n}\\|=\\sqrt{2^2+(-1)^2+2^2}=3$.",
      "The distance is $\\frac{2}{3}$."
    ],
    conclusionMarkdown: "The absolute value makes distance non-negative."
  }),

  "A2.6-D#063": overlay({
    lessonTitle: "A2.6 Plane and Distance Definitions",
    lessonBodyLatex: "ax+by+cz=d",
    lessonBodyMarkdown:
      "The Cartesian plane $ax+by+cz=d$ has normal vector $(a,b,c)$. A point lies on the plane exactly when its coordinates satisfy the equation. Distance from a point to the plane is the absolute signed normal projection divided by the normal length.",
    workedExampleTitle: "Read a normal vector from a plane",
    promptMarkdown: "For the plane $4x-y+3z=7$, state a normal vector.",
    stepsMarkdown: [
      "Read the coefficients of $x$, $y$, and $z$.",
      "A normal vector is $(4,-1,3)$.",
      "Any non-zero scalar multiple of this vector is also normal."
    ],
    conclusionMarkdown: "Plane coefficients are normal-vector components."
  }),

  "A2.6-C#064": overlay({
    lessonTitle: "A2.6 Plane and Distance Computations",
    lessonBodyLatex: "\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}",
    lessonBodyMarkdown:
      "Plane computations ask you to construct an equation, convert data, or compute a distance. The point-plane distance formula for $ax+by+cz=d$ and point $(x_0,y_0,z_0)$ is\n\n$$\\frac{|ax_0+by_0+cz_0-d|}{\\sqrt{a^2+b^2+c^2}}.$$\n\nThe common mistake is using a direction vector instead of a normal vector.",
    workedExampleTitle: "Distance from a point to a Cartesian plane",
    promptMarkdown: "Find the distance from $(0,1,2)$ to $x+2y+2z=3$.",
    stepsMarkdown: [
      "Substitute the point: $0+2(1)+2(2)-3=3$.",
      "Take absolute value: $|3|=3$.",
      "Compute the normal length: $\\sqrt{1^2+2^2+2^2}=3$.",
      "The distance is $1$."
    ],
    conclusionMarkdown: "Use the normal length in the denominator."
  }),

  "A2.7-A#065": overlay({
    lessonTitle: "A2.7 Maple-Style Vector Geometry Commands",
    lessonBodyLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
    lessonBodyMarkdown:
      "Maple-style work in A2 supports dot products, cross products, projections, plane equations, and distances. The local app keeps this as a math.js-backed sandbox, so the mathematical setup still comes first. Use software to check arithmetic after writing the vector formula, such as $\\mathbf{u}\\cdot\\mathbf{v}$ or $\\mathbf{u}\\times\\mathbf{v}$.",
    workedExampleTitle: "Check a dot product with software",
    promptMarkdown: "Use a Maple-style workflow to check $(1,2,3)\\cdot(4,0,-1)$.",
    stepsMarkdown: [
      "Set up the mathematical calculation: $1\\cdot4+2\\cdot0+3\\cdot(-1)$.",
      "The value is $1$.",
      "A software check should reproduce this scalar, not replace the setup."
    ],
    conclusionMarkdown:
      "For exam work, show the dot product expression before relying on a computed value."
  }),

  "A2.7-C#066": overlay({
    lessonTitle: "A2.7 Maple-Assisted Geometry Computations",
    lessonBodyLatex: "\\mathbf{n}=\\mathbf{u}\\times\\mathbf{v}",
    lessonBodyMarkdown:
      "Maple-assisted A2 computations are most useful for longer cross products, scalar triple products, and distance checks. The exam-quality workflow is still: choose the vectors, state the formula, compute, and interpret the output as a scalar, vector, area, or volume.",
    workedExampleTitle: "Check a plane normal with software",
    promptMarkdown:
      "Use a Maple-style check for the normal to directions $(1,1,0)$ and $(0,1,2)$.",
    stepsMarkdown: [
      "Mathematically, compute $(1,1,0)\\times(0,1,2)$.",
      "The result is $(2,-2,1)$.",
      "Software can verify the cross product, then dot checks confirm it is perpendicular to both directions."
    ],
    conclusionMarkdown:
      "A software normal is useful only after you know why a normal is needed."
  }),

  "A2.P-Q#067": overlay({
    lessonTitle: "A2 Practice Strategy",
    lessonBodyLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
    lessonBodyMarkdown:
      "Chapter 2 practice mixes lengths, dot products, projections, cross products, areas, scalar triple products, volumes, plane equations, point-line distances, point-plane distances, and Maple checks. The key exam decision is choosing the right product: dot product for angles and projections, cross product for perpendicular vectors and area, scalar triple product for volume, and a normal vector for planes.",
    workedExampleTitle: "Choose the right A2 tool",
    promptMarkdown:
      "A problem asks for the area of a triangle in $\\mathbb{R}^3$. What product should you use first?",
    stepsMarkdown: [
      "Form two side vectors from a common vertex.",
      "Compute their cross product.",
      "Take half the magnitude for the triangle area.",
      "Use the dot product only as a check for perpendicularity, not as the area calculation."
    ],
    conclusionMarkdown:
      "A2 exam fluency is mostly product selection followed by careful vector arithmetic."
  })
};
