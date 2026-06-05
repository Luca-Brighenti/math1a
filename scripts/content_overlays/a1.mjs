import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("A1 manual authored exam-quality pass");

export const A1_AUTHORED_OVERLAYS = {
  "A1.1-T#001": overlay({
    lessonTitle: "A1.1 Scalar and Vector Quantities",
    lessonBodyLatex: "\\|\\mathbf{a}\\|",
    lessonBodyMarkdown:
      "A scalar tells you only 'how much' — mass, temperature, speed.\n\n" +
      "A vector adds 'which way': it carries both a size and a direction.\n\nA vector is portable — it does not care where you start. It only specifies a distance to move and a direction to move in.\n\n" +
      "So always separate the object from its size:\n\n" +
      "$$\\mathbf{a}\\ \\text{is the vector},\\qquad \\|\\mathbf{a}\\|\\ \\text{is only its magnitude}.$$\n\n" +
      "Five metres east and five metres north share a magnitude but are different vectors.\n\n" +
      "This is why a vector is the natural way to describe any movement or push: it pins down both how much and which way.",
    visualDirective:
      "Drag the vector arrow across the sandbox. Notice that as long as you do not change its length or tilt angle, its coordinate value elements stay completely identical, proving a vector is independent of its starting origin point.",
    workedExampleTitle: "Classify and compute a displacement vector",
    promptMarkdown:
      "A student walks 3 metres east and then 4 metres north. Identify the vector quantity and its magnitude.",
    stepsMarkdown: [
      "Choose axes with $\\mathbf{i}$ east and $\\mathbf{j}$ north.",
      "The displacement vector is $\\mathbf{d}=3\\mathbf{i}+4\\mathbf{j}$.",
      "Its magnitude is $\\|\\mathbf{d}\\|=\\sqrt{3^2+4^2}=5$.",
      "The distance walked is 7 metres, but the displacement magnitude is 5 metres."
    ],
    conclusionMarkdown:
      "The exam move is to write the vector first, then compute its magnitude. Do not replace the vector by its magnitude too early."
  }),

  "A1.1-T#002": overlay({
    lessonTitle: "A1.1 Geometric Vectors",
    lessonBodyLatex: "\\overrightarrow{AB}=\\overrightarrow{CD}",
    lessonBodyMarkdown:
      "The first model of a vector in the notes is geometric: a directed line segment with length and direction. It is a free vector, so moving the arrow without rotating or stretching it does not change the vector. Two geometric vectors are equal exactly when they have the same magnitude and direction.\n\nThis viewpoint is the bridge to proofs. If $\\overrightarrow{AB}=\\overrightarrow{CD}$, then the arrows are parallel, have the same length, and point in the same direction.",
    workedExampleTitle: "Use the free-vector model",
    promptMarkdown:
      "In a parallelogram $ABCD$, explain why $\\overrightarrow{AB}=\\overrightarrow{DC}$ and $\\overrightarrow{AD}=\\overrightarrow{BC}$.",
    stepsMarkdown: [
      "Opposite sides of a parallelogram are parallel and equal in length.",
      "The arrows $\\overrightarrow{AB}$ and $\\overrightarrow{DC}$ point in the same direction along opposite sides.",
      "The arrows $\\overrightarrow{AD}$ and $\\overrightarrow{BC}$ also point in the same direction.",
      "Equal length plus same direction gives equality of geometric vectors."
    ],
    conclusionMarkdown:
      "For geometric vector proofs, cite direction and magnitude, not where the arrow happens to be drawn."
  }),

  "A1.1-T#003": overlay({
    lessonTitle: "A1.1 Two-Dimensional Displacement and Bearings",
    lessonBodyLatex: "d(\\sin\\theta\\,\\mathbf{i}+\\cos\\theta\\,\\mathbf{j})",
    lessonBodyMarkdown:
      "Two-dimensional vector problems often start from a distance and a bearing. With $\\mathbf{i}$ east and $\\mathbf{j}$ north, a distance $d$ on bearing $\\theta$ has components\n\n$$d(\\sin\\theta\\,\\mathbf{i}+\\cos\\theta\\,\\mathbf{j})$$\n\nbecause bearings are measured clockwise from north. If the angle is measured from the positive east axis instead, swap the sine/cosine convention to the standard Cartesian form.",
    workedExampleTitle: "Resolve a bearing into components",
    promptMarkdown:
      "A displacement is 10 km on a bearing of $060^\\circ$. Resolve it into east and north components.",
    stepsMarkdown: [
      "Bearing is measured from north, so the east component uses $\\sin 60^\\circ$.",
      "The north component uses $\\cos 60^\\circ$.",
      "$\\mathbf{d}=10\\sin60^\\circ\\,\\mathbf{i}+10\\cos60^\\circ\\,\\mathbf{j}$.",
      "Thus $\\mathbf{d}=5\\sqrt{3}\\,\\mathbf{i}+5\\mathbf{j}$ km."
    ],
    conclusionMarkdown:
      "The common trap is using the usual $x$-axis angle formula when the problem gives a bearing."
  }),

  "A1.1-D#004": overlay({
    lessonTitle: "A1.1 Basic Vector Operations",
    lessonBodyLatex: "\\mathbf{a}-\\mathbf{b}=\\mathbf{a}+(-\\mathbf{b})",
    lessonBodyMarkdown:
      "The zero vector $\\mathbf{0}$ has magnitude 0 and no preferred direction. Vector addition is the head-to-tail rule, and the parallelogram rule is the same addition drawn with a common tail. The negative vector $-\\mathbf{a}$ has the same magnitude as $\\mathbf{a}$ but the opposite direction. Subtraction means adding the negative:\n\n$$\\mathbf{a}-\\mathbf{b}=\\mathbf{a}+(-\\mathbf{b})$$\n\nScalar multiplication changes length by $|\\lambda|$ and reverses direction when $\\lambda<0$.",
    workedExampleTitle: "Simplify a vector expression",
    promptMarkdown: "Simplify $2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}$.",
    stepsMarkdown: [
      "Expand scalar multiples: $2\\mathbf{a}-2\\mathbf{b}+3\\mathbf{b}-\\mathbf{a}$.",
      "Collect $\\mathbf{a}$ terms: $2\\mathbf{a}-\\mathbf{a}=\\mathbf{a}$.",
      "Collect $\\mathbf{b}$ terms: $-2\\mathbf{b}+3\\mathbf{b}=\\mathbf{b}$.",
      "The expression simplifies to $\\mathbf{a}+\\mathbf{b}$."
    ],
    conclusionMarkdown:
      "Treat vector symbols algebraically, but keep the geometric meaning of signs and scalar multiples in mind."
  }),

  "A1.1-C#005": overlay({
    lessonTitle: "A1.1 Geometric Vector Proof Patterns",
    lessonBodyLatex: "\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}",
    lessonBodyMarkdown:
      "The worked examples in this section train a repeatable proof pattern: name the relevant points, rewrite arrows using head-to-tail addition, and compare scalar multiples when proving parallelism or segment ratios. The essential identity is\n\n$$\\overrightarrow{AB}+\\overrightarrow{BC}=\\overrightarrow{AC}$$\n\nFor medians and fixed-ratio division, introduce midpoint or ratio points with vector equations rather than relying on a diagram.",
    workedExampleTitle: "Prove triangle medians are concurrent",
    promptMarkdown:
      "Let triangle vertices have position vectors $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$. Show that the medians meet at one point.",
    stepsMarkdown: [
      "The midpoint of the side from $\\mathbf{b}$ to $\\mathbf{c}$ has position vector $\\frac{1}{2}(\\mathbf{b}+\\mathbf{c})$.",
      "A point on the median from $\\mathbf{a}$ is $\\mathbf{a}+t\\left(\\frac{\\mathbf{b}+\\mathbf{c}}{2}-\\mathbf{a}\\right)$.",
      "Set $t=\\frac{2}{3}$ to get $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$.",
      "The same calculation from each vertex gives the same point."
    ],
    conclusionMarkdown:
      "The centroid has position vector $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$, and the vector calculation proves concurrence."
  }),

  "A1.2-T#006": overlay({
    lessonTitle: "A1.2 Coordinate Vectors in $\\mathbb{R}^2$ and $\\mathbb{R}^n$",
    lessonBodyLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
    lessonBodyMarkdown:
      "Component notation in $\\mathbb{R}^n$ records a vector as its steps along each coordinate axis.\n\n" +
      "Adding two vectors head-to-tail is just running those journeys back-to-back.\n\n" +
      "The landing zone of the first leg becomes the active launchpad for the second:\n\n" +
      "$$\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n).$$\n\n" +
      "Scalar multiplication stretches or shrinks the vector by a factor, keeping its direction (or reversing it for a negative factor).\n\n" +
      "$$\\lambda\\mathbf{u}=(\\lambda u_1,\\ldots,\\lambda u_n).$$\n\n" +
      "Adding components is the everyday way to combine two movements or two forces into one.",
    visualDirective:
      "Modify the component sliders for Vector A and Vector B. Watch how the engine automatically snaps the tail of Vector B to the nose of Vector A, illustrating how the resultant vector forms a perfect geometric bypass shortcut from start to finish.",
    workedExampleTitle: "Add coordinate vectors",
    promptMarkdown:
      "Let $\\mathbf{u}=(2,-1,4)$ and $\\mathbf{v}=(-3,5,0)$. Find $\\mathbf{u}+\\mathbf{v}$ and $2\\mathbf{u}$.",
    stepsMarkdown: [
      "Add matching components: $\\mathbf{u}+\\mathbf{v}=(2-3,-1+5,4+0)$.",
      "So $\\mathbf{u}+\\mathbf{v}=(-1,4,4)$.",
      "Multiply each component by 2: $2\\mathbf{u}=(4,-2,8)$."
    ],
    conclusionMarkdown:
      "Coordinate vector arithmetic is valid only between vectors of the same dimension."
  }),

  "A1.2-T#007": overlay({
    lessonTitle: "A1.2 Agreement Between Geometry and Coordinates",
    lessonBodyLatex: "(a,b)+(\\alpha,\\beta)=(a+\\alpha,b+\\beta)",
    lessonBodyMarkdown:
      "In $\\mathbb{R}^2$, coordinate vectors and geometric vectors describe the same operations in different languages. Adding components matches the head-to-tail geometric rule, and scalar multiplication matches stretching or reversing the arrow.\n\nIf $\\mathbf{u}=(a,b)$ and $\\mathbf{v}=(\\alpha,\\beta)$, then\n\n$$\\mathbf{u}+\\mathbf{v}=(a+\\alpha,b+\\beta).$$",
    workedExampleTitle: "Connect a diagram to components",
    promptMarkdown:
      "A vector moves 2 units right and 1 unit up, then 3 units left and 4 units up. Find the resultant coordinate vector.",
    stepsMarkdown: [
      "The first vector is $(2,1)$.",
      "The second vector is $(-3,4)$.",
      "Add components: $(2,1)+(-3,4)=(-1,5)$.",
      "The same result is obtained by drawing the arrows head-to-tail."
    ],
    conclusionMarkdown:
      "The coordinate calculation is the algebraic version of the geometric head-to-tail rule."
  }),

  "A1.2-T#008": overlay({
    lessonTitle: "A1.2 Vectors in $\\mathbb{R}^n$",
    lessonBodyLatex: "\\mathbb{R}^n=\\{(x_1,\\ldots,x_n):x_i\\in\\mathbb{R}\\}",
    lessonBodyMarkdown:
      "$\\mathbb{R}^n$ is the set of ordered $n$-tuples of real numbers:\n\n$$\\mathbb{R}^n=\\{(x_1,\\ldots,x_n):x_i\\in\\mathbb{R}\\}.$$\n\nFor $n>3$ the vector may not have a physical picture, but all component operations still work. The dimension is part of the object: $(1,2,3)$ is in $\\mathbb{R}^3$, not $\\mathbb{R}^2$ or $\\mathbb{R}^4$.",
    workedExampleTitle: "Identify dimensions",
    promptMarkdown:
      "State the dimension of $(1,0,-2,4)$ and decide whether it can be added to $(3,1,-1)$.",
    stepsMarkdown: [
      "The vector $(1,0,-2,4)$ has four components, so it is in $\\mathbb{R}^4$.",
      "The vector $(3,1,-1)$ has three components, so it is in $\\mathbb{R}^3$.",
      "Vectors can be added only when their dimensions match.",
      "Therefore the sum is not defined."
    ],
    conclusionMarkdown:
      "Always check the dimension before performing component arithmetic."
  }),

  "A1.2-D#009": overlay({
    lessonTitle: "A1.2 Definitions in $\\mathbb{R}^n$",
    lessonBodyLatex: "\\mathbf{u}=\\mathbf{v}\\iff u_i=v_i\\text{ for all }i",
    lessonBodyMarkdown:
      "The zero vector in $\\mathbb{R}^n$ is $\\mathbf{0}=(0,\\ldots,0)$. Vector equality is component equality:\n\n$$\\mathbf{u}=\\mathbf{v}\\iff u_i=v_i\\text{ for all }i.$$\n\nAddition, subtraction, and scalar multiplication are defined componentwise. This is why vector equations in $\\mathbb{R}^n$ often become several simultaneous scalar equations.",
    workedExampleTitle: "Use component equality",
    promptMarkdown: "If $(x,2,z)=(3,y,-1)$, find $x$, $y$, and $z$.",
    stepsMarkdown: [
      "Equal vectors have equal corresponding components.",
      "First components: $x=3$.",
      "Second components: $2=y$, so $y=2$.",
      "Third components: $z=-1$."
    ],
    conclusionMarkdown:
      "Component equality is one of the fastest ways to turn vector notation into solvable equations."
  }),

  "A1.2-H#010": overlay({
    lessonTitle: "A1.2 Algebraic Laws for Vector Operations",
    lessonBodyLatex:
      "\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}",
    lessonBodyMarkdown:
      "The usual addition and scalar multiplication laws hold in $\\mathbb{R}^n$ because each component is a real number. Examples include commutativity, associativity, distributivity, and compatibility with scalar products:\n\n$$\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}.$$\n\nA proof normally says: compare the $i$th components on both sides.",
    workedExampleTitle: "Prove distributivity componentwise",
    promptMarkdown:
      "Show that $\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}$ in $\\mathbb{R}^n$.",
    stepsMarkdown: [
      "Write $\\mathbf{u}=(u_1,\\ldots,u_n)$ and $\\mathbf{v}=(v_1,\\ldots,v_n)$.",
      "The $i$th component of $\\lambda(\\mathbf{u}+\\mathbf{v})$ is $\\lambda(u_i+v_i)$.",
      "By real-number distributivity, $\\lambda(u_i+v_i)=\\lambda u_i+\\lambda v_i$.",
      "That is the $i$th component of $\\lambda\\mathbf{u}+\\lambda\\mathbf{v}$."
    ],
    conclusionMarkdown:
      "Since all corresponding components match, the two vectors are equal."
  }),

  "A1.2-C#011": overlay({
    lessonTitle: "A1.2 Component Arithmetic Examples",
    lessonBodyLatex: "3\\mathbf{u}-2\\mathbf{v}",
    lessonBodyMarkdown:
      "The worked examples in this section are about fluency: identify dimensions, line up matching components, and simplify one component at a time. Keep columns or ordered tuples aligned so the first component of one vector is never accidentally combined with the second component of another.",
    workedExampleTitle: "Compute a linear combination",
    promptMarkdown:
      "For $\\mathbf{u}=(1,-2,3)$ and $\\mathbf{v}=(4,0,-1)$, calculate $3\\mathbf{u}-2\\mathbf{v}$.",
    stepsMarkdown: [
      "Compute $3\\mathbf{u}=(3,-6,9)$.",
      "Compute $2\\mathbf{v}=(8,0,-2)$.",
      "Subtract componentwise: $(3,-6,9)-(8,0,-2)$.",
      "The result is $(-5,-6,11)$."
    ],
    conclusionMarkdown:
      "Most mistakes in these examples are alignment mistakes, so write intermediate vectors explicitly."
  }),

  "A1.3-T#012": overlay({
    lessonTitle: "A1.3 Position Vectors and Displacement",
    lessonBodyLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
    lessonBodyMarkdown:
      "A point $P$ in $\\mathbb{R}^n$ has a position vector $\\mathbf{p}$: the arrow from the origin out to $P$. Its components are just the coordinates of $P$.\n\nThe displacement from $P$ to $Q$ is the arrow joining them, and you find it by subtracting position vectors:\n\n$\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}.$\n\nThe order matters: it is always endpoint minus start point. This single rule turns every 'where is it' and 'how do I get from here to there' question into coordinate subtraction.",
    visualDirective:
      "Rotate Vector A relative to Vector B using the tracking wheel. Watch the scalar readout on the console HUD. Notice how it hits zero when the vectors form a perfect perpendicular right-angle joint, and instantly flips negative the moment they begin to oppose each other.",
    workedExampleTitle: "Find a coordinate displacement",
    promptMarkdown: "Let $P=(1,-2,3)$ and $Q=(4,0,-1)$. Find $\\overrightarrow{PQ}$.",
    stepsMarkdown: [
      "Write the endpoint vector minus the start-point vector.",
      "$\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
      "$\\overrightarrow{PQ}=(4,0,-1)-(1,-2,3)$.",
      "Therefore $\\overrightarrow{PQ}=(3,2,-4)$."
    ],
    conclusionMarkdown:
      "Endpoint minus start point is the key convention for displacement."
  }),

  "A1.3-T#013": overlay({
    lessonTitle: "A1.3 Analytic Geometry in Two Dimensions",
    lessonBodyLatex: "\\overrightarrow{AB}=(x_B-x_A,y_B-y_A)",
    lessonBodyMarkdown:
      "In two dimensions, analytic geometry replaces ruler-and-compass reasoning with coordinate arithmetic. For $A=(x_A,y_A)$ and $B=(x_B,y_B)$,\n\n$$\\overrightarrow{AB}=(x_B-x_A,y_B-y_A).$$\n\nThis gives the direction and displacement of a segment and is the starting point for midpoint, parallelism, and line questions.",
    workedExampleTitle: "Compute a 2D displacement",
    promptMarkdown: "Find $\\overrightarrow{AB}$ for $A=(-2,5)$ and $B=(3,1)$.",
    stepsMarkdown: [
      "Subtract the coordinates of $A$ from the coordinates of $B$.",
      "$\\overrightarrow{AB}=(3-(-2),1-5)$.",
      "So $\\overrightarrow{AB}=(5,-4)$."
    ],
    conclusionMarkdown:
      "The vector points 5 units in the positive $x$ direction and 4 units down."
  }),

  "A1.3-T#014": overlay({
    lessonTitle: "A1.3 Analytic Geometry in Three Dimensions",
    lessonBodyLatex: "\\mathbf{p}=(x,y,z)",
    lessonBodyMarkdown:
      "In three dimensions, a point $P=(x,y,z)$ has position vector $\\mathbf{p}=(x,y,z)$ from the origin. Displacement is still endpoint minus start point, but it now has three components. This is the setup for 3D lines and planes later in the chapter.",
    workedExampleTitle: "Use a 3D position vector",
    promptMarkdown:
      "Point $P$ has position vector $(2,-1,4)$ and $\\overrightarrow{PQ}=(-3,5,1)$. Find $Q$.",
    stepsMarkdown: [
      "Use $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$.",
      "Rearrange to $\\mathbf{q}=\\mathbf{p}+\\overrightarrow{PQ}$.",
      "$\\mathbf{q}=(2,-1,4)+(-3,5,1)$.",
      "Thus $Q=(-1,4,5)$."
    ],
    conclusionMarkdown:
      "Adding a displacement vector to a start point gives the endpoint."
  }),

  "A1.3-T#015": overlay({
    lessonTitle: "A1.3 $\\mathbb{R}^n$, Basis Vectors, Length, and Distance",
    lessonBodyLatex: "\\|\\mathbf{x}\\|=\\sqrt{x_1^2+\\cdots+x_n^2}",
    lessonBodyMarkdown:
      "In $\\mathbb{R}^n$, the standard basis vectors $\\mathbf{e}_1,\\ldots,\\mathbf{e}_n$ have one component equal to 1 and the rest 0. Any vector can be written as $x_1\\mathbf{e}_1+\\cdots+x_n\\mathbf{e}_n$. The length formula is\n\n$$\\|\\mathbf{x}\\|=\\sqrt{x_1^2+\\cdots+x_n^2}$$\n\nand the distance between points $P$ and $Q$ is $\\|\\mathbf{q}-\\mathbf{p}\\|$.",
    workedExampleTitle: "Compute length in $\\mathbb{R}^4$",
    promptMarkdown: "Find the length of $\\mathbf{x}=(1,-2,2,4)$.",
    stepsMarkdown: [
      "Square the components and add them.",
      "$\\|\\mathbf{x}\\|=\\sqrt{1^2+(-2)^2+2^2+4^2}$.",
      "$\\|\\mathbf{x}\\|=\\sqrt{1+4+4+16}=\\sqrt{25}$.",
      "So $\\|\\mathbf{x}\\|=5$."
    ],
    conclusionMarkdown: "The same length formula works in every dimension."
  }),

  "A1.3-D#016": overlay({
    lessonTitle: "A1.3 Parallelism, Basis, Norm, and Distance Definitions",
    lessonBodyLatex: "\\mathbf{u}=\\lambda\\mathbf{v}",
    lessonBodyMarkdown:
      "Two non-zero vectors are parallel when one is a scalar multiple of the other:\n\n$$\\mathbf{u}=\\lambda\\mathbf{v}$$\n\nfor some non-zero scalar $\\lambda$. The norm $\\|\\mathbf{u}\\|$ is the vector's length, and distance is the norm of a displacement vector. Standard basis vectors let you write components as a linear combination of coordinate directions.",
    workedExampleTitle: "Test parallelism",
    promptMarkdown: "Decide whether $(2,-4,6)$ and $(-1,2,-3)$ are parallel.",
    stepsMarkdown: [
      "Check whether one vector is a scalar multiple of the other.",
      "$(2,-4,6)=-2(-1,2,-3)$.",
      "The same scalar $-2$ works for every component.",
      "Therefore the vectors are parallel."
    ],
    conclusionMarkdown:
      "A single scalar must explain every component; matching only one component is not enough."
  }),

  "A1.3-C#017": overlay({
    lessonTitle: "A1.3 Analytic Geometry Computations",
    lessonBodyLatex: "d(P,Q)=\\sqrt{(q_1-p_1)^2+\\cdots+(q_n-p_n)^2}",
    lessonBodyMarkdown:
      "The computation pattern is: form the displacement vector, then apply the relevant test. For distance, use\n\n$$d(P,Q)=\\sqrt{(q_1-p_1)^2+\\cdots+(q_n-p_n)^2}.$$\n\nFor parallelism, compare scalar multiples. For standard basis expansion, attach each component to the matching basis vector.",
    workedExampleTitle: "Compute distance between points",
    promptMarkdown: "Find the distance between $P=(1,2,-2)$ and $Q=(5,-1,4)$.",
    stepsMarkdown: [
      "Compute the displacement $\\overrightarrow{PQ}=Q-P=(4,-3,6)$.",
      "Use the norm of the displacement.",
      "$d(P,Q)=\\sqrt{4^2+(-3)^2+6^2}$.",
      "So $d(P,Q)=\\sqrt{61}$."
    ],
    conclusionMarkdown:
      "Distance is a scalar; the displacement vector keeps the direction information."
  }),

  "A1.4-T#018": overlay({
    lessonTitle: "A1.4 Lines Through the Origin and Translated Lines",
    lessonBodyLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
    lessonBodyMarkdown:
      "A vector line goes beyond the high-school $y=mx+c$ form: it describes a straight path in any number of dimensions.\n\nThe equation $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ has three parts. The point $\\mathbf{a}$ is a known position on the line, the vector $\\mathbf{d}$ is the direction it runs, and the scalar $\\lambda$ slides you forward or backward along it:\n\n" +
      "$$\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d},\\quad \\lambda\\in\\mathbb{R}.$$\n\n" +
      "Changing $\\lambda$ traces out every point on the line, which is exactly how a straight path through space is described.",
    visualDirective:
      "Slide the parameter handle back and forth on the timeline deck. Watch how the tracking coordinate node is driven perfectly along the vector line rail, tracing its path through three-dimensional space based on the steering anchor vector.",
    workedExampleTitle: "Write a translated line",
    promptMarkdown: "Write the line through $(1,2,0)$ with direction $(3,-1,4)$.",
    stepsMarkdown: [
      "Use point plus scalar multiple of direction.",
      "$\\mathbf{x}=(1,2,0)+t(3,-1,4)$.",
      "In components: $x=1+3t$, $y=2-t$, $z=4t$.",
      "The parameter $t$ ranges over all real numbers."
    ],
    conclusionMarkdown:
      "A valid vector equation for a line always includes one point and one non-zero direction vector."
  }),

  "A1.4-T#019": overlay({
    lessonTitle: "A1.4 Lines in $\\mathbb{R}^2$",
    lessonBodyLatex: "(x,y)=\\mathbf{a}+t(d_1,d_2)",
    lessonBodyMarkdown:
      "In $\\mathbb{R}^2$, the parametric vector form\n\n$$(x,y)=\\mathbf{a}+t(d_1,d_2)$$\n\ncan often be converted to a Cartesian equation by eliminating $t$. If $d_1\\ne0$ and $d_2\\ne0$, solve $t$ from each component and equate. If a direction component is zero, the line may be vertical or horizontal.",
    workedExampleTitle: "Convert a 2D parametric line",
    promptMarkdown: "Convert $(x,y)=(1,2)+t(3,-6)$ to Cartesian form.",
    stepsMarkdown: [
      "From $x=1+3t$, get $t=\\frac{x-1}{3}$.",
      "From $y=2-6t$, get $t=\\frac{2-y}{6}$.",
      "Equate parameters: $\\frac{x-1}{3}=\\frac{2-y}{6}$.",
      "Simplify to $2x+y=4$."
    ],
    conclusionMarkdown:
      "Eliminating the parameter turns the vector description into a Cartesian equation."
  }),

  "A1.4-T#020": overlay({
    lessonTitle: "A1.4 Lines in $\\mathbb{R}^3$",
    lessonBodyLatex: "\\frac{x-a_1}{d_1}=\\frac{y-a_2}{d_2}=\\frac{z-a_3}{d_3}",
    lessonBodyMarkdown:
      "A 3D line still has the form $\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}$. When all direction components are non-zero, it may be written in symmetric form:\n\n$$\\frac{x-a_1}{d_1}=\\frac{y-a_2}{d_2}=\\frac{z-a_3}{d_3}.$$\n\nIf a component of $\\mathbf{d}$ is zero, keep the corresponding coordinate equation separate instead of dividing by zero.",
    workedExampleTitle: "Write symmetric equations safely",
    promptMarkdown: "Write symmetric information for $\\mathbf{x}=(2,-1,5)+t(4,0,-2)$.",
    stepsMarkdown: [
      "Component equations are $x=2+4t$, $y=-1$, and $z=5-2t$.",
      "Because the second direction component is 0, do not divide by it.",
      "Use $\\frac{x-2}{4}=\\frac{z-5}{-2}$ together with $y=-1$."
    ],
    conclusionMarkdown: "The common trap is writing a symmetric denominator of 0."
  }),

  "A1.4-T#021": overlay({
    lessonTitle: "A1.4 Lines Through Two Points in $\\mathbb{R}^n$",
    lessonBodyLatex: "\\mathbf{x}=\\mathbf{p}+t(\\mathbf{q}-\\mathbf{p})",
    lessonBodyMarkdown:
      "The line through distinct points $P$ and $Q$ uses one point and the displacement between them as direction:\n\n$$\\mathbf{x}=\\mathbf{p}+t(\\mathbf{q}-\\mathbf{p}),\\quad t\\in\\mathbb{R}.$$\n\nThis works in $\\mathbb{R}^2$, $\\mathbb{R}^3$, and $\\mathbb{R}^n$.",
    workedExampleTitle: "Find a line through two points",
    promptMarkdown: "Write the line through $P=(1,0,2,3)$ and $Q=(4,-2,2,5)$.",
    stepsMarkdown: [
      "Compute the direction $\\mathbf{q}-\\mathbf{p}=(3,-2,0,2)$.",
      "Use the point $P$ as the base point.",
      "$\\mathbf{x}=(1,0,2,3)+t(3,-2,0,2)$.",
      "Any non-zero scalar multiple of the direction would describe the same line."
    ],
    conclusionMarkdown:
      "The formula point plus parameter times point-difference is the safest line-through-two-points method."
  }),

  "A1.4-D#022": overlay({
    lessonTitle: "A1.4 Span and the Definition of a Line",
    lessonBodyLatex:
      "\\operatorname{span}\\{\\mathbf{d}\\}=\\{t\\mathbf{d}:t\\in\\mathbb{R}\\}",
    lessonBodyMarkdown:
      "For a non-zero vector $\\mathbf{d}$,\n\n$$\\operatorname{span}\\{\\mathbf{d}\\}=\\{t\\mathbf{d}:t\\in\\mathbb{R}\\}$$\n\nis the line through the origin in direction $\\mathbf{d}$. A general line is a translate of that span: $\\mathbf{a}+\\operatorname{span}\\{\\mathbf{d}\\}$.",
    workedExampleTitle: "Describe a span",
    promptMarkdown:
      "Describe $\\operatorname{span}\\{(2,-1)\\}$ geometrically and as a Cartesian equation.",
    stepsMarkdown: [
      "The span is all vectors $(x,y)=t(2,-1)$.",
      "So $x=2t$ and $y=-t$.",
      "Eliminate $t$ using $t=\\frac{x}{2}$.",
      "Then $y=-\\frac{x}{2}$, or $x+2y=0$."
    ],
    conclusionMarkdown:
      "A one-vector span is a line through the origin when the vector is non-zero."
  }),

  "A1.4-C#023": overlay({
    lessonTitle: "A1.4 Line Computation Examples",
    lessonBodyLatex: "\\mathbf{a}+s\\mathbf{d}_1=\\mathbf{b}+t\\mathbf{d}_2",
    lessonBodyMarkdown:
      "Line examples usually ask you to draw, convert, build from two points, test parallelism, or test intersection. For two parametric lines, set them equal with different parameters:\n\n$$\\mathbf{a}+s\\mathbf{d}_1=\\mathbf{b}+t\\mathbf{d}_2.$$\n\nThen solve the resulting scalar equations. Same direction up to a scalar means parallel; a common solution means intersection.",
    workedExampleTitle: "Test whether two lines intersect",
    promptMarkdown:
      "Test intersection for $L_1:(x,y)=(1,2)+s(2,1)$ and $L_2:(x,y)=(5,0)+t(-1,2)$.",
    stepsMarkdown: [
      "Set components equal: $1+2s=5-t$ and $2+s=2t$.",
      "From the second equation, $s=2t-2$.",
      "Substitute into the first: $1+2(2t-2)=5-t$.",
      "This gives $5t=8$, so $t=\\frac{8}{5}$ and $s=\\frac{6}{5}$."
    ],
    conclusionMarkdown:
      "The lines intersect because the same parameter values satisfy both component equations."
  }),

  "A1.5-T#024": overlay({
    lessonTitle: "A1.5 Planes Through the Origin and Translated Planes",
    lessonBodyLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
    lessonBodyMarkdown:
      "A plane equation in $\\mathbb{R}^3$ looks like abstract scalar math, but geometrically it is incredibly simple.\n\n" +
      "One way to pin down a plane is with a single perpendicular vector, the normal $\\mathbf{n}$.\n\nThe plane is every point $\\mathbf{x}$ whose step $\\mathbf{x}-\\mathbf{a}$ from a known point $\\mathbf{a}$ meets that normal at a right angle.\n\n" +
      "$$\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0.$$\n\n" +
      "Tilt the rod and the whole surface tilts with it; the rod alone fixes the plane's orientation.\n\n" +
      "Tilting the normal tilts the whole plane, so one perpendicular vector fixes the entire flat surface.",
    visualDirective:
      "Rotate the normal vector handle on the canvas. Watch how the shaded flat plane asset instantly tilts and pivots, staying completely locked at a perpendicular angle relative to the normal anchor rod.",
    workedExampleTitle: "Write a parametric plane",
    promptMarkdown:
      "Write a plane through $(1,0,2)$ with spanning directions $(1,1,0)$ and $(0,2,-1)$.",
    stepsMarkdown: [
      "Use point plus two independent direction vectors.",
      "$\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$.",
      "The component equations are $x=1+s$, $y=s+2t$, and $z=2-t$."
    ],
    conclusionMarkdown:
      "A plane's parametric vector form needs two parameters, not one."
  }),

  "A1.5-T#025": overlay({
    lessonTitle: "A1.5 Linear Combinations and Span",
    lessonBodyLatex:
      "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}=\\{s\\mathbf{u}+t\\mathbf{v}:s,t\\in\\mathbb{R}\\}",
    lessonBodyMarkdown:
      "A linear combination of $\\mathbf{u}$ and $\\mathbf{v}$ is any vector $s\\mathbf{u}+t\\mathbf{v}$. Their span is the set of all such combinations:\n\n$$\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}=\\{s\\mathbf{u}+t\\mathbf{v}:s,t\\in\\mathbb{R}\\}.$$\n\nSpan language is how the notes construct planes before introducing normal vectors.",
    workedExampleTitle: "Test membership in a span",
    promptMarkdown:
      "Decide whether $(5,1,0)$ lies in $\\operatorname{span}\\{(1,1,0),(2,-1,0)\\}$.",
    stepsMarkdown: [
      "Solve $s(1,1,0)+t(2,-1,0)=(5,1,0)$.",
      "Component equations are $s+2t=5$ and $s-t=1$.",
      "Subtract equations to get $3t=4$, so $t=\\frac{4}{3}$.",
      "Then $s=1+t=\\frac{7}{3}$, so the vector is in the span."
    ],
    conclusionMarkdown:
      "Span membership is a system of scalar equations for the combination coefficients."
  }),

  "A1.5-T#026": overlay({
    lessonTitle: "A1.5 Parametric Vector Form of a Plane",
    lessonBodyLatex: "(x,y,z)=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
    lessonBodyMarkdown:
      "The parametric vector form of a plane in $\\mathbb{R}^3$ is\n\n$$(x,y,z)=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}.$$\n\nThe point $\\mathbf{a}$ anchors the plane. The vectors $\\mathbf{u}$ and $\\mathbf{v}$ give two independent directions within it. Parameters $s$ and $t$ move around the plane.",
    workedExampleTitle: "Check a point on a parametric plane",
    promptMarkdown:
      "Check whether $(3,5,1)$ lies on $(x,y,z)=(1,1,2)+s(1,0,-1)+t(0,2,1)$.",
    stepsMarkdown: [
      "Set $(3,5,1)=(1+s,1+2t,2-s+t)$.",
      "From $1+s=3$, get $s=2$.",
      "From $1+2t=5$, get $t=2$.",
      "Check the third component: $2-2+2=2$, not 1."
    ],
    conclusionMarkdown:
      "The point is not on the plane because all component equations must hold at the same parameter values."
  }),

  "A1.5-T#027": overlay({
    lessonTitle: "A1.5 Cartesian Plane Form in $\\mathbb{R}^3$",
    lessonBodyLatex: "ax+by+cz=d",
    lessonBodyMarkdown:
      "A Cartesian plane in $\\mathbb{R}^3$ has the form\n\n$$ax+by+cz=d.$$\n\nThe vector $(a,b,c)$ is normal to the plane, which means it is perpendicular to every direction vector in the plane. In A1, you often find this form by eliminating parameters from a parametric equation.",
    workedExampleTitle: "Eliminate parameters for a plane",
    promptMarkdown: "Convert $(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)$ to Cartesian form.",
    stepsMarkdown: [
      "Component equations are $x=1+s$, $y=s+2t$, and $z=2+t$.",
      "From $x=1+s$, get $s=x-1$.",
      "From $z=2+t$, get $t=z-2$.",
      "Substitute into $y=s+2t$ to get $y=x-1+2z-4$, so $x-y+2z=5$."
    ],
    conclusionMarkdown:
      "Parameter elimination is a reliable A1 method for Cartesian plane equations."
  }),

  "A1.5-D#028": overlay({
    lessonTitle: "A1.5 Plane Definitions",
    lessonBodyLatex: "s\\mathbf{u}+t\\mathbf{v}",
    lessonBodyMarkdown:
      "A linear combination has the form $s\\mathbf{u}+t\\mathbf{v}$. The span of two vectors is the set of all such combinations. If the two vectors are non-zero and non-parallel, their span is a plane through the origin; adding a fixed point translates that plane.",
    workedExampleTitle: "Identify a plane or a line",
    promptMarkdown: "Does $\\operatorname{span}\\{(1,2,3),(2,4,6)\\}$ form a plane?",
    stepsMarkdown: [
      "Check whether the two vectors are parallel.",
      "$(2,4,6)=2(1,2,3)$.",
      "The vectors are parallel, so they do not give two independent directions.",
      "Their span is a line through the origin, not a plane."
    ],
    conclusionMarkdown:
      "To form a plane from two vectors, they must be non-zero and non-parallel."
  }),

  "A1.5-H#029": overlay({
    lessonTitle: "A1.5 Span of Two Non-Parallel Vectors",
    lessonBodyLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
    lessonBodyMarkdown:
      "In $\\mathbb{R}^3$, the span of two non-zero non-parallel vectors is a plane through the origin. Non-parallel means the two vectors provide genuinely different directions, so $s\\mathbf{u}+t\\mathbf{v}$ sweeps out a two-dimensional surface rather than a line.",
    workedExampleTitle: "Use the theorem to classify a span",
    promptMarkdown: "Classify $\\operatorname{span}\\{(1,0,2),(0,1,3)\\}$.",
    stepsMarkdown: [
      "Both vectors are non-zero.",
      "They are not scalar multiples, so they are not parallel.",
      "By the theorem, their span is a plane through the origin.",
      "A parametric description is $(x,y,z)=s(1,0,2)+t(0,1,3)$."
    ],
    conclusionMarkdown:
      "State the non-zero and non-parallel hypotheses before applying the plane theorem."
  }),

  "A1.5-C#030": overlay({
    lessonTitle: "A1.5 Plane Computation Examples",
    lessonBodyLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
    lessonBodyMarkdown:
      "Plane examples ask you to express vectors as linear combinations, test membership in a span, build parametric planes, and convert to Cartesian equations. The exam workflow is: identify the point, identify two independent directions, write $\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}$, then eliminate parameters only if a Cartesian form is requested.",
    workedExampleTitle: "Build and convert a plane",
    promptMarkdown:
      "Find a parametric plane through $A=(1,1,0)$, $B=(3,2,1)$, and $C=(0,4,2)$.",
    stepsMarkdown: [
      "Use $A$ as the base point.",
      "Direction vectors are $\\overrightarrow{AB}=(2,1,1)$ and $\\overrightarrow{AC}=(-1,3,2)$.",
      "The parametric plane is $\\mathbf{x}=(1,1,0)+s(2,1,1)+t(-1,3,2)$.",
      "The two directions are not scalar multiples, so they define a plane."
    ],
    conclusionMarkdown:
      "Three non-collinear points define a plane by supplying one point and two independent directions."
  }),

  "A1.6-A#031": overlay({
    lessonTitle: "A1.6 Maple-Style Vector Workflow",
    lessonBodyLatex: "\\mathbf{u}+\\mathbf{v}",
    lessonBodyMarkdown:
      "Maple is a computer algebra system: it treats vectors as structured data and runs exactly what you type.\n\n" +
      "Commas specify columns; vertical bars specify rows.\n\n" +
      "Precise inputs are mandatory to map linear-algebra theory into automated calculation routines:\n\n" +
      "$$\\texttt{<1,2,3>}\\ \\text{builds a column},\\qquad \\texttt{<<1,2>|<3,4>>}\\ \\text{builds rows of columns}.$$\n\n" +
      "Getting the syntax exactly right is what lets Maple check your hand calculations reliably.",
    visualDirective:
      "Review the syntax macro chart below. Practice formatting rows versus columns inside the interactive code validation console box before pushing the script update to the terminal evaluator.",
    workedExampleTitle: "Check vector arithmetic with a Maple-style command",
    promptMarkdown: "Use a Maple-style workflow to verify $(1,2,3)+2(0,-1,4)$.",
    stepsMarkdown: [
      "First compute mathematically: $2(0,-1,4)=(0,-2,8)$.",
      "Add components: $(1,2,3)+(0,-2,8)=(1,0,11)$.",
      "A Maple-style command should create the two vectors and apply the same scalar and addition operations.",
      "Use the software output as a check, not as a replacement for the setup."
    ],
    conclusionMarkdown:
      "The expected result is $(1,0,11)$, and the command workflow should match the component calculation."
  }),

  "A1.6-C#032": overlay({
    lessonTitle: "A1.6 Maple-Assisted Geometry Examples",
    lessonBodyLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
    lessonBodyMarkdown:
      "Maple-assisted examples in A1 are best read as calculation checks for vector arithmetic, line equations, and plane equations. You still need to identify the mathematical object first: a line uses $\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}$ and a plane uses $\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}$.",
    workedExampleTitle: "Use software to check a line-through-points problem",
    promptMarkdown:
      "Find the line through $P=(2,1,0)$ and $Q=(5,-1,4)$, then describe what a Maple-style check should verify.",
    stepsMarkdown: [
      "Compute the direction $\\mathbf{q}-\\mathbf{p}=(3,-2,4)$.",
      "Write the line $\\mathbf{x}=(2,1,0)+t(3,-2,4)$.",
      "A Maple-style check should confirm the direction subtraction and the component equations.",
      "Substituting $t=1$ should return $Q$, which checks the setup."
    ],
    conclusionMarkdown:
      "Software checks arithmetic; the exam marks come from choosing the correct point and direction."
  }),

  "A1.P-Q#033": overlay({
    lessonTitle: "A1 Practice Strategy",
    lessonBodyLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
    lessonBodyMarkdown:
      "Chapter 1 practice mixes every skill at once: coordinates, lines, planes, and Maple all appear together in a single problem.\n\n" +
      "Name the object first — a line carries one direction, a plane carries two:\n\n" +
      "$$\\text{line: }\\mathbf{x}=\\mathbf{a}+t\\mathbf{d},\\qquad \\text{plane: }\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}.$$\n\n" +
      "Naming the object first is the habit that tells you which method to use on any mixed question.",
    visualDirective:
      "Utilize the master telemetry canvas below to cross-examine how the vector tracks, interception lines, and normal planes intersect on the HUD to resolve the core engineering design variables.",
    workedExampleTitle: "Choose the correct A1 method",
    promptMarkdown:
      "A problem asks for the plane through three points. What is the first method choice?",
    stepsMarkdown: [
      "A plane through three points needs one base point and two directions.",
      "Choose one point, say $A$, as the base point.",
      "Compute $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$.",
      "Write $\\mathbf{x}=\\mathbf{a}+s\\overrightarrow{AB}+t\\overrightarrow{AC}$, then check the two directions are not parallel."
    ],
    conclusionMarkdown:
      "The first decision is the object type: three non-collinear points define a parametric plane."
  })
};
