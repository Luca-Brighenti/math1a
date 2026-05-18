# MATH1A Content Inventory

Stage: 0.3 tagged hierarchical coverage checklist.

Sources:
- `MATH1131-1141-Algebra-Notes-2020T1.pdf` via `content/raw/math1a-course-notes.md`
- `MATH1131-1141-Calculus-Notes-2020T1.pdf` via `content/raw/math1a-course-notes.md`
- `RevisionProblems1131_1141.pdf` via `content/raw/math1a-course-notes.md`

Audit rule: every chapter, section, listed subsection, named definition/theorem family, and worked-example/problem category from the supplied notes must become an app teaching, practice, or review unit. Items marked MATH1141-only or harder remain in the inventory so the app can expose them as extension content instead of losing them.

Tag schema: `{ contentType: "definition" | "theorem" | "proof" | "computation" | "application", interactivityCandidate: "drag" | "step-fill" | "plot" | "match" | "compute" | "none", priority: 1-3 }`. Priority 1 means core first-pass learning, 2 means important extension/application/tooling, and 3 means appendix or advanced enrichment that still remains in scope.

## Algebra

### A0. Algebra Source Logistics and Back Matter

#### A0.1 Preface, syllabus, and problem schedule
- [ ] A0.1-A Application: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. { contentType: "application", interactivityCandidate: "none", priority: 2 }
- [ ] A0.1-A Application: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems. { contentType: "application", interactivityCandidate: "none", priority: 2 }

#### A0.2 Algebra selected answers
- [ ] A0.2-C Worked examples: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. { contentType: "computation", interactivityCandidate: "none", priority: 2 }

### A1. Introduction to Vectors

#### A1.1 Vector quantities
- [ ] A1.1-T Topic: scalar versus vector quantities; magnitude and direction; geometric vector notation. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.1-T Subtopic: geometric vectors as the notes' first model of vectors before the algebraic R^n definition. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.1-T Subtopic: two-dimensional vector quantities, bearings, component resolution, and displacement applications. { contentType: "application", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.1-D Definitions: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.1-C Worked examples: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### A1.2 Vector quantities and R^n
- [ ] A1.2-T Topic: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.2-T Subtopic: vectors in R^2 and agreement between coordinate vectors and geometric vectors. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.2-T Subtopic: vectors in R^n, including higher-dimensional coordinates and component notation. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A1.2-D Definitions: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.2-H Theorem/proposition family: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] A1.2-C Worked examples: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A1.3 R^n and analytic geometry
- [ ] A1.3-T Topic: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.3-T Subtopic: two-dimensional analytic geometry with coordinates and displacement vectors. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] A1.3-T Subtopic: three-dimensional analytic geometry with position vectors and coordinate displacement. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.3-T Subtopic: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A1.3-D Definitions: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.3-C Worked examples: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A1.4 Lines
- [ ] A1.4-T Topic: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] A1.4-T Subtopic: lines in R^2, including parametric vector form and Cartesian form conversion. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] A1.4-T Subtopic: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.4-T Subtopic: lines through two given points in R^n, using point-difference direction vectors. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.4-D Definitions: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.4-C Worked examples: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### A1.5 Planes
- [ ] A1.5-T Topic: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] A1.5-T Subtopic: linear combination and span as the language for constructing planes. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.5-T Subtopic: parametric vector form of a plane. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.5-T Subtopic: Cartesian form of a plane in R^3. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A1.5-D Definitions: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] A1.5-H Theorem: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] A1.5-C Worked examples: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### A1.6 Vectors and Maple
- [ ] A1.6-A Application: Maple vector syntax for creating vectors, vector operations, lines, and planes. { contentType: "application", interactivityCandidate: "drag", priority: 2 }
- [ ] A1.6-C Worked examples: use Maple-style commands to calculate vector arithmetic and geometry outputs. { contentType: "computation", interactivityCandidate: "drag", priority: 2 }

#### A1.P Problems for Chapter 1
- [ ] A1.P-Q Practice categories: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. { contentType: "computation", interactivityCandidate: "step-fill", priority: 2 }

### A2. Vector Geometry

#### A2.1 Lengths
- [ ] A2.1-T Topic: vector norm as length in R^n and geometric distance. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.1-C Worked examples: compute vector lengths; interpret length geometrically. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A2.2 The dot product
- [ ] A2.2-T Topic: dot product definition, arithmetic properties, and angle interpretation. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A2.2-D Definitions: dot product of two vectors in R^n; angle between non-zero vectors. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.2-H Theorem/proposition family: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A2.2-C Worked examples: calculate dot products; use dot product to find angles; verify dot product identities. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A2.3 Orthogonality and projection
- [ ] A2.3-T Topic: orthogonal vectors, projections, resolving components, and distances to lines. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.3-T Subtopic: applications of the dot product to orthogonality and projection. { contentType: "application", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.3-T Subtopic: orthogonality of vectors and basis-vector orthogonality. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.3-T Subtopic: distance between a point and a line in R^3 via perpendicular components. { contentType: "application", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.3-D Definitions: orthogonality; scalar projection; vector projection; point-line distance in R^3. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.3-H Theorem/proposition family: projection uniqueness as the vector parallel to b whose residual is orthogonal to b. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] A2.3-C Worked examples: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A2.4 The cross product
- [ ] A2.4-T Topic: cross product definition, properties, orientation, and geometric meaning. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.4-T Subtopic: arithmetic properties of the cross product. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] A2.4-T Subtopic: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle. { contentType: "theorem", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.4-T Subtopic: areas of parallelograms and triangles from cross products. { contentType: "application", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.4-D Definitions: cross product in R^3; right-hand orientation; area vector. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.4-H Theorem/proposition family: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A2.4-C Worked examples: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A2.5 Scalar triple product and volume
- [ ] A2.5-T Topic: scalar triple product and signed/absolute volume. { contentType: "application", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.5-D Definitions: scalar triple product; parallelepiped volume. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.5-C Worked examples: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A2.6 Planes in R^3
- [ ] A2.6-T Topic: normal vectors, Cartesian plane equations, and point-plane distances. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.6-T Subtopic: equations of planes in R^3 from points, normal vectors, and spanning directions. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.6-T Subtopic: distance between a point and a plane in R^3. { contentType: "application", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.6-D Definitions: plane equation via normal vector; distance from point to plane. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A2.6-C Worked examples: construct plane equations from points/vectors; convert plane data; compute point-plane distance. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A2.7 Geometry and Maple
- [ ] A2.7-A Application: Maple commands for dot products, cross products, projections, plane equations, and distances. { contentType: "application", interactivityCandidate: "compute", priority: 2 }
- [ ] A2.7-C Worked examples: Maple-assisted vector geometry computations. { contentType: "computation", interactivityCandidate: "compute", priority: 2 }

#### A2.P Problems for Chapter 2
- [ ] A2.P-Q Practice categories: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. { contentType: "computation", interactivityCandidate: "drag", priority: 2 }

### A3. Complex Numbers

#### A3.1 Number systems
- [ ] A3.1-T Topic: review of number systems N, Z, Q, R, C and the motivation for extending number systems. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A3.1-D Definitions: nested number systems; closure motivation for complex numbers. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }

#### A3.2 Introduction to complex numbers
- [ ] A3.2-T Topic: imaginary unit and standard complex form. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A3.2-D Definitions: i with i^2 = -1; complex number a + bi. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A3.2-C Worked examples: identify real and imaginary parts; rewrite powers of i. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A3.3 Arithmetic rules
- [ ] A3.3-T Topic: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A3.3-H Theorem/proposition family: [X] addition and multiplication laws for complex numbers. { contentType: "theorem", interactivityCandidate: "match", priority: 3 }
- [ ] A3.3-C Worked examples: simplify complex arithmetic; divide by complex numbers using conjugates. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A3.4 Real parts, imaginary parts, conjugates
- [ ] A3.4-D Definitions: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A3.4-H Theorem/proposition family: equality of complex numbers by equality of real and imaginary parts. { contentType: "theorem", interactivityCandidate: "match", priority: 1 }
- [ ] A3.4-C Worked examples: manipulate conjugates; solve equations using real/imaginary parts. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A3.5 Argand diagram
- [ ] A3.5-T Topic: the Argand diagram and complex numbers as plane points/vectors. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A3.5-D Definitions: Argand diagram; real axis; imaginary axis. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A3.5-C Worked examples: plot complex numbers and geometric operations in the complex plane. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A3.6 Polar form, modulus and argument
- [ ] A3.6-D Definitions: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A3.6-C Worked examples: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A3.7 Properties and applications of polar form
- [ ] A3.7-H Theorem/formula family: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A3.7-C Worked examples: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A3.8 Trigonometric applications
- [ ] A3.8-A Application: derive and use trigonometric identities from complex exponentials/polar form. { contentType: "application", interactivityCandidate: "plot", priority: 2 }
- [ ] A3.8-C Worked examples: express powers of sine/cosine; derive multiple-angle identities. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A3.9 Geometric applications
- [ ] A3.9-A Application: complex loci as circles, lines, rays, sectors, and regions. { contentType: "application", interactivityCandidate: "drag", priority: 1 }
- [ ] A3.9-C Worked examples: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### A3.10 Complex polynomials
- [ ] A3.10-T Topic: roots, factors, polynomial division/factorisation, and real-coefficient constraints. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A3.10-T Subtopic: roots and factors of polynomials. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A3.10-T Subtopic: factorisation of polynomials with real coefficients. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] A3.10-H Theorem/proposition family: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A3.10-C Worked examples: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs. { contentType: "computation", interactivityCandidate: "drag", priority: 1 }

#### A3.11 Proof by induction
- [ ] A3.11-P Proof topic: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns. { contentType: "proof", interactivityCandidate: "step-fill", priority: 3 }
- [ ] A3.11-C Worked examples: prove formulae by induction. { contentType: "computation", interactivityCandidate: "step-fill", priority: 3 }

#### A3.12 Binomial theorem
- [ ] A3.12-H Theorem: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 3 }
- [ ] A3.12-C Worked examples: expand binomials; identify coefficients; use binomial theorem in complex-number calculations. { contentType: "computation", interactivityCandidate: "step-fill", priority: 3 }

#### A3.13 Complex numbers and Maple
- [ ] A3.13-A Application: Maple syntax for complex arithmetic, polar form, roots, and plotting. { contentType: "application", interactivityCandidate: "compute", priority: 2 }

#### A3.P Problems for Chapter 3
- [ ] A3.P-Q Practice categories: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. { contentType: "computation", interactivityCandidate: "step-fill", priority: 2 }

### A4. Linear Equations and Matrices

#### A4.1 Introduction to linear equations
- [ ] A4.1-T Topic: linear equations, unknowns, coefficients, and solution sets. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A4.1-D Definitions: linear equation; solution; system of equations. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A4.1-C Worked examples: classify and solve small systems; interpret solution sets. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A4.2 Systems and matrix notation
- [ ] A4.2-D Definitions: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A4.2-C Worked examples: translate between systems and augmented matrices. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A4.3 Elementary row operations
- [ ] A4.3-D Definitions: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A4.3-H Theorem/proposition family: elementary row operations preserve the solution set of a linear system. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A4.3-C Worked examples: apply row operations while preserving solution sets. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### A4.4 Solving systems
- [ ] A4.4-D Definitions: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution. { contentType: "definition", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A4.4-T Subtopic: Gaussian elimination from an augmented matrix to row-echelon form. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A4.4-T Subtopic: transformation to reduced row-echelon form. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A4.4-C Worked examples: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### A4.5 Solubility from row-echelon form
- [ ] A4.5-H Theorem/proposition family: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A4.5-C Worked examples: diagnose consistency from echelon form. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A4.6 Solving Ax = b for indeterminate b
- [ ] A4.6-T Topic: parameter-dependent right-hand sides and consistency conditions. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A4.6-C Worked examples: find conditions on b for solvability. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A4.7 General properties of Ax = b
- [ ] A4.7-H Theorem/proposition family: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A4.7-C Worked examples: express general solution sets and relate Ax = b to Ax = 0. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A4.8 Applications
- [ ] A4.8-A Applications: geometry, chemical engineering mixture/balance problems, and economics/input-output problems. { contentType: "application", interactivityCandidate: "compute", priority: 2 }
- [ ] A4.8-C Worked examples: model real scenarios as linear systems and interpret solution parameters. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A4.9 Matrix reduction and Maple
- [ ] A4.9-A Application: Maple commands for augmented matrices, row reduction, and solving systems. { contentType: "application", interactivityCandidate: "compute", priority: 2 }

#### A4.P Problems for Chapter 4
- [ ] A4.P-Q Practice categories: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. { contentType: "computation", interactivityCandidate: "step-fill", priority: 2 }

### A5. Matrices

#### A5.1 Matrix arithmetic and algebra
- [ ] A5.1-D Definitions: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A5.1-T Subtopic: matrix multiplication and compatible dimensions. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }
- [ ] A5.1-T Subtopic: matrix arithmetic and systems of linear equations. { contentType: "application", interactivityCandidate: "compute", priority: 1 }
- [ ] A5.1-H Theorem/proposition family: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.1-C Worked examples: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A5.2 Transpose
- [ ] A5.2-D Definitions: transpose of a matrix; symmetric matrix; skew-symmetric matrix. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A5.2-T Subtopic: uses of transposes in dot products, products, and symmetry checks. { contentType: "application", interactivityCandidate: "compute", priority: 2 }
- [ ] A5.2-H Theorem/proposition family: transpose of a transpose; transpose properties for sums, scalar multiples, and products. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.2-C Worked examples: calculate transposes; use transpose identities. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A5.3 Inverse
- [ ] A5.3-D Definitions: inverse of a matrix; left inverse; right inverse; invertible/singular matrix. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] A5.3-T Subtopic: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.3-T Subtopic: calculating the inverse of a matrix by row-reducing (A | I). { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.3-T Subtopic: inverse of a 2 x 2 matrix. { contentType: "theorem", interactivityCandidate: "compute", priority: 1 }
- [ ] A5.3-T Subtopic: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable. { contentType: "application", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.3-H Theorems/proposition family: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.3-C Worked examples: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A5.4 Determinants
- [ ] A5.4-D Definitions: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used. { contentType: "definition", interactivityCandidate: "drag", priority: 1 }
- [ ] A5.4-T Subtopic: definition of a determinant through minors and recursive expansion. { contentType: "definition", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.4-T Subtopic: properties of determinants, including row-operation effects and determinant of a product. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.4-T Subtopic: efficient numerical evaluation of determinants using row-echelon form. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.4-T Subtopic: determinants and solutions of Ax = b, including determinant tests for invertibility. { contentType: "application", interactivityCandidate: "compute", priority: 1 }
- [ ] A5.4-H Theorem/proposition family: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] A5.4-C Worked examples: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### A5.5 Matrices and Maple
- [ ] A5.5-A Application: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. { contentType: "application", interactivityCandidate: "compute", priority: 2 }

#### A5.P Problems for Chapter 5
- [ ] A5.P-Q Practice categories: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. { contentType: "computation", interactivityCandidate: "compute", priority: 2 }

## Calculus

### C0. Calculus Source Logistics and Back Matter

#### C0.1 Preface, syllabus, and problem guidance
- [ ] C0.1-A Application: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. { contentType: "application", interactivityCandidate: "none", priority: 2 }
- [ ] C0.1-A Application: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers. { contentType: "application", interactivityCandidate: "none", priority: 2 }

#### C0.2 Calculus selected answers and index
- [ ] C0.2-C Worked examples: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. { contentType: "computation", interactivityCandidate: "none", priority: 2 }
- [ ] C0.2-A Application: calculus index terms as search metadata and coverage cross-check anchors for the app's content library. { contentType: "application", interactivityCandidate: "none", priority: 2 }

### C1. Sets, Inequalities and Functions

#### C1.1 Sets of numbers
- [ ] C1.1-D Definitions: natural, integer, rational, real intervals and set notation; subset relation. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C1.1-C Worked examples: classify numbers; use interval and set-builder notation. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C1.2 Solving inequalities
- [ ] C1.2-T Topic: algebraic inequalities, sign charts, rational inequalities, and interval solutions. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C1.2-C Worked examples: solve polynomial and rational inequalities; express solution sets. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C1.3 Absolute values
- [ ] C1.3-D Definitions: absolute value as distance and piecewise rule. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C1.3-H Theorem/proposition family: absolute-value algebra and inequality properties used to solve absolute-value problems. { contentType: "theorem", interactivityCandidate: "match", priority: 1 }
- [ ] C1.3-C Worked examples: solve absolute-value inequalities and equations. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C1.4 Functions
- [ ] C1.4-D Definitions: function, domain, codomain, range, real-valued function, composition. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C1.4-C Worked examples: determine domains/ranges; compose functions; evaluate and sketch functions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C1.5 Polynomials and rational functions
- [ ] C1.5-D Definitions: polynomial function; rational function. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C1.5-C Worked examples: identify domains, zeros, asymptotic restrictions, and basic graph features. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C1.6 Trigonometric functions
- [ ] C1.6-T Topic: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C1.6-H Theorem/formula family: standard trig identities and transformations, with angles measured in radians for calculus. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C1.6-C Worked examples: compute exact trig values; transform trig expressions; solve basic trig equations. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C1.7 Elementary functions
- [ ] C1.7-T Topic: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }

#### C1.8 Implicitly defined functions
- [ ] C1.8-D Definitions: implicit relation and implicitly defined function. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C1.8-C Worked examples: interpret curves defined by equations; identify when a relation locally acts as a function. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C1.9 Continuous functions
- [ ] C1.9-D Definitions: intuitive and formal continuity at a point and on a domain. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C1.9-C Worked examples: determine continuity of elementary and piecewise functions. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C1.10 Maple notes
- [ ] C1.10-A Application: Maple syntax for functions, inequalities, plotting, and symbolic manipulation. { contentType: "application", interactivityCandidate: "compute", priority: 2 }

#### C1.P Problems for Chapter 1
- [ ] C1.P-Q Practice categories: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. { contentType: "computation", interactivityCandidate: "plot", priority: 2 }

### C2. Limits

#### C2.1 Limits at infinity
- [ ] C2.1-D Definitions: limit as x tends to infinity; large-x behaviour. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C2.1-T Subtopic: basic rules for limits at infinity. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C2.1-T Subtopic: the pinching theorem at infinity. { contentType: "theorem", interactivityCandidate: "plot", priority: 1 }
- [ ] C2.1-T Subtopic: limits of the form f(x)/g(x), especially rational-function growth comparisons. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] C2.1-T Subtopic: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C2.1-T Subtopic: indeterminate forms and how to transform them before evaluation. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C2.1-H Theorem/proposition family: basic limit rules; pinching theorem; indeterminate-form handling. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C2.1-C Worked examples: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C2.2 Definition of limit at infinity
- [ ] C2.2-D Definition: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. { contentType: "definition", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C2.2-C Worked examples: interpret epsilon/M bands geometrically. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C2.3 Proving limits from the definition
- [ ] C2.3-P Proof topic: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. { contentType: "proof", interactivityCandidate: "step-fill", priority: 2 }
- [ ] C2.3-C Worked examples: construct epsilon/M proofs for rational and reciprocal functions. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C2.4 Proofs of basic limit results
- [ ] C2.4-P Proof topic: MATH1141-only proofs of limit laws. { contentType: "proof", interactivityCandidate: "step-fill", priority: 3 }
- [ ] C2.4-H Theorems: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }

#### C2.5 Limits at a point
- [ ] C2.5-D Definitions: left-hand limit; right-hand limit; two-sided limit; continuity via limits. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C2.5-T Subtopic: left-hand, right-hand and two-sided limits. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C2.5-T Subtopic: limits and continuous functions. { contentType: "theorem", interactivityCandidate: "plot", priority: 1 }
- [ ] C2.5-T Subtopic: rules for limits at a point. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C2.5-H Theorems/proposition family: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C2.5-C Worked examples: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C2.6 Maple notes
- [ ] C2.6-A Application: Maple limit syntax and graph-supported limit exploration. { contentType: "application", interactivityCandidate: "plot", priority: 2 }

#### C2.P Problems for Chapter 2
- [ ] C2.P-Q Practice categories: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. { contentType: "computation", interactivityCandidate: "step-fill", priority: 2 }

### C3. Properties of Continuous Functions

#### C3.1 Combining continuous functions
- [ ] C3.1-H Theorem/proposition family: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C3.1-C Worked examples: prove or classify continuity of combined functions. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C3.2 Continuity on intervals
- [ ] C3.2-D Definitions: continuity on open, closed, and half-open intervals. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C3.2-C Worked examples: determine interval continuity for piecewise and restricted-domain functions. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C3.3 Intermediate value theorem
- [ ] C3.3-H Theorem: intermediate value theorem and existence of roots/solutions. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C3.3-C Worked examples: prove existence of solutions; locate roots using sign changes and continuity. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C3.4 Maximum-minimum theorem
- [ ] C3.4-H Theorem/corollary family: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C3.4-C Worked examples: identify why hypotheses matter; find guaranteed extrema. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C3.P Problems for Chapter 3
- [ ] C3.P-Q Practice categories: continuity combinations, interval continuity, IVT, maximum-minimum theorem. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

### C4. Differentiable Functions

#### C4.1 Tangents and derivatives
- [ ] C4.1-D Definitions: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C4.1-C Worked examples: compute derivatives from first principles; interpret tangent slopes. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C4.2 Rules for differentiation
- [ ] C4.2-H Theorems/formula family: constant, power, sum, product, quotient, and chain rules. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C4.2-C Worked examples: differentiate algebraic, trig, composite, product, and quotient expressions. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C4.3 Proofs of differentiation rules
- [ ] C4.3-P Proof topic: proofs of results in Section 4.2; derivations of rules from the derivative definition. { contentType: "proof", interactivityCandidate: "step-fill", priority: 2 }
- [ ] C4.3-H Theorem/proposition family: derivative of sin x from first principles and rational-power derivative rules where proved. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }

#### C4.4 Implicit differentiation
- [ ] C4.4-T Topic: differentiating implicitly defined relations. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C4.4-C Worked examples: find dy/dx from implicit equations; tangent lines to implicit curves. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C4.5 Differentiation, continuity and split functions
- [ ] C4.5-H Theorem/corollary family: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C4.5-C Worked examples: test differentiability and continuity of piecewise/split functions. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C4.6 Function approximation
- [ ] C4.6-T Topic: derivatives and function approximation; linear approximation and local tangent-line approximation. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C4.6-C Worked examples: approximate function values using derivatives. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C4.7 Rates of change
- [ ] C4.7-A Application: derivatives and rates of change, including related-rate style interpretations. { contentType: "application", interactivityCandidate: "compute", priority: 1 }
- [ ] C4.7-C Worked examples: translate physical/geometric rate statements into derivative equations. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C4.8 Stationary points
- [ ] C4.8-D Definitions: local maximum, local minimum and stationary points; critical point where introduced. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C4.8-H Theorem/formula family: derivative-zero necessary condition for interior extrema. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] C4.8-C Worked examples: find and classify stationary points at an introductory level. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C4.9 Maple notes
- [ ] C4.9-A Application: Maple derivative syntax, implicit differentiation, and plotting derivatives. { contentType: "application", interactivityCandidate: "step-fill", priority: 2 }

#### C4.P Problems for Chapter 4
- [ ] C4.P-Q Practice categories: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. { contentType: "computation", interactivityCandidate: "step-fill", priority: 2 }

### C5. Mean Value Theorem and Applications

#### C5.1 Mean value theorem
- [ ] C5.1-H Theorem: mean value theorem with continuity/differentiability hypotheses. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C5.1-C Worked examples: verify hypotheses and find/interpret MVT points. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C5.2 Proof of the mean value theorem
- [ ] C5.2-P Proof topic: Rolle-style auxiliary function proof. { contentType: "proof", interactivityCandidate: "step-fill", priority: 2 }
- [ ] C5.2-H Theorem: Rolle's theorem as the proof engine where used. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }

#### C5.3 Inequalities using MVT
- [ ] C5.3-A Application: proving inequalities by bounding derivatives. { contentType: "application", interactivityCandidate: "compute", priority: 2 }
- [ ] C5.3-C Worked examples: choose functions and intervals to prove inequalities. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C5.4 Error bounds
- [ ] C5.4-A Application: derivative-based approximation error bounds. { contentType: "application", interactivityCandidate: "compute", priority: 2 }
- [ ] C5.4-C Worked examples: bound approximation errors. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C5.5 Sign of a derivative
- [ ] C5.5-H Theorem/formula family: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C5.5-C Worked examples: determine monotonicity from f'. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C5.6 Second derivative and applications
- [ ] C5.6-D Definitions: concavity and inflection behaviour where introduced. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C5.6-H Theorem/lemma family: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C5.6-C Worked examples: classify stationary points; use concavity. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C5.7 Critical points, maxima and minima
- [ ] C5.7-D Definitions: global maximum/minimum; local extrema; critical point. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C5.7-H Theorem: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C5.7-C Worked examples: optimization on closed intervals and open domains. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C5.8 Counting zeros
- [ ] C5.8-A Application: use derivative/MVT reasoning to bound the number of roots. { contentType: "application", interactivityCandidate: "step-fill", priority: 2 }
- [ ] C5.8-C Worked examples: prove functions have at most/exactly a number of zeros. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C5.9 Antiderivatives
- [ ] C5.9-D Definitions: antiderivative and family of primitives. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C5.9-H Theorem: any two antiderivatives of a continuous function on an interval differ by a constant. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C5.9-C Worked examples: find basic antiderivatives before formal integration. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C5.10 L'Hopital's rule
- [ ] C5.10-H Theorem: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C5.10-C Worked examples: evaluate limits using L'Hopital and identify invalid uses. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C5.P Problems for Chapter 5
- [ ] C5.P-Q Practice categories: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

### C6. Inverse Functions

#### C6.1 Preliminary examples
- [ ] C6.1-T Topic: undoing functions and graphical intuition for inverses. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }

#### C6.2 One-to-one functions
- [ ] C6.2-D Definitions: one-to-one/injective function and horizontal-line test. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C6.2-H Theorem/proposition family: horizontal line test; monotone increasing or decreasing functions are one-to-one. { contentType: "theorem", interactivityCandidate: "plot", priority: 1 }
- [ ] C6.2-C Worked examples: test one-to-one behaviour and restrict domains. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C6.3 Inverse functions
- [ ] C6.3-D Definitions: inverse function, inverse domain/range relationship, composition identity. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C6.3-H Theorem: a one-to-one function has a unique inverse with swapped domain/range and composition identities. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C6.3-C Worked examples: find inverse formulae and graph inverse functions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C6.4 Inverse function theorem
- [ ] C6.4-H Theorem: derivative of an inverse function and hypotheses for local inverse behaviour. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] C6.4-C Worked examples: compute inverse derivatives without explicitly finding the inverse. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C6.5 Inverse trigonometric functions
- [ ] C6.5-D Definitions: arcsin, arccos, arctan and their restricted domains/ranges. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C6.5-H Theorem/formula family: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C6.5-C Worked examples: evaluate inverse trig expressions and differentiate inverse trig functions. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C6.6 Maple notes
- [ ] C6.6-A Application: Maple inverse-function and inverse-trig syntax. { contentType: "application", interactivityCandidate: "compute", priority: 2 }

#### C6.P Problems for Chapter 6
- [ ] C6.P-Q Practice categories: injectivity, inverse functions, inverse derivatives, inverse trig, Maple. { contentType: "computation", interactivityCandidate: "compute", priority: 2 }

### C7. Curve Sketching

#### C7.1 Cartesian curves
- [ ] C7.1-T Topic: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. { contentType: "application", interactivityCandidate: "plot", priority: 2 }
- [ ] C7.1-D Definitions: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C7.1-T Subtopic: checklist for sketching curves from a Cartesian equation. { contentType: "application", interactivityCandidate: "plot", priority: 1 }
- [ ] C7.1-T Subtopic: oblique asymptotes and long-run linear behaviour. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C7.1-C Worked examples: sketch Cartesian curves from calculus data. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C7.2 Parametric curves
- [ ] C7.2-D Definitions: parametric curve; parameter; parametrisation of conics. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C7.2-T Subtopic: parametrisation of conic sections. { contentType: "definition", interactivityCandidate: "plot", priority: 2 }
- [ ] C7.2-T Subtopic: calculus and parametric curves. { contentType: "application", interactivityCandidate: "plot", priority: 1 }
- [ ] C7.2-H Theorem/proposition family: dy/dx and higher derivative relationships for parametric curves. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C7.2-A Application: cycloid and curve of fastest descent context. { contentType: "application", interactivityCandidate: "plot", priority: 1 }
- [ ] C7.2-C Worked examples: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C7.3 Polar curves
- [ ] C7.3-D Definitions: polar coordinates; polar curve r=f(theta). { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C7.3-T Subtopic: basic sketches of polar curves. { contentType: "application", interactivityCandidate: "plot", priority: 1 }
- [ ] C7.3-T Subtopic: sketching polar curves using calculus. { contentType: "application", interactivityCandidate: "plot", priority: 1 }
- [ ] C7.3-H Theorem/formula family: Cartesian-polar conversion and calculus features for polar curves. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C7.3-C Worked examples: sketch basic polar curves; use calculus to analyze polar curves. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C7.4 Maple notes
- [ ] C7.4-A Application: Maple plotting for Cartesian, parametric, and polar curves. { contentType: "application", interactivityCandidate: "plot", priority: 2 }

#### C7.P Problems for Chapter 7
- [ ] C7.P-Q Practice categories: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. { contentType: "computation", interactivityCandidate: "plot", priority: 2 }

### C8. Integration

#### C8.1 Area and Riemann integral
- [ ] C8.1-D Definitions: area under a curve; partition; Riemann sum; Riemann integral; integrability. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C8.1-T Subtopic: area of regions with curved boundaries. { contentType: "application", interactivityCandidate: "plot", priority: 1 }
- [ ] C8.1-T Subtopic: approximations of area using Riemann sums. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] C8.1-T Subtopic: definition of area under the graph of a function and the Riemann integral. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C8.1-C Worked examples: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C8.2 Integration using Riemann sums
- [ ] C8.2-H Theorem: bounded piecewise continuous functions on a closed interval are Riemann integrable. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] C8.2-C Worked examples: evaluate definite integrals as limits of Riemann sums. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C8.3 Signed area
- [ ] C8.3-D Definitions: signed area and orientation relative to the x-axis. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C8.3-C Worked examples: compute net signed area and separate positive/negative contributions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C8.4 Basic properties
- [ ] C8.4-H Theorem/proposition family: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C8.4-C Worked examples: simplify integrals using properties. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C8.5 First fundamental theorem
- [ ] C8.5-H Theorem: first fundamental theorem of calculus for accumulation functions. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C8.5-C Worked examples: differentiate functions defined by integrals. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C8.6 Second fundamental theorem
- [ ] C8.6-H Theorem: second fundamental theorem of calculus/evaluation theorem. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C8.6-H Corollary: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C8.6-C Worked examples: evaluate definite integrals using antiderivatives. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C8.7 Indefinite integrals
- [ ] C8.7-D Definitions: indefinite integral and constant of integration. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C8.7-H Theorem/proposition family: linearity rules for indefinite integrals. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C8.7-C Worked examples: use basic antiderivative rules. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C8.8 Substitution
- [ ] C8.8-H Theorem/proposition family: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C8.8-C Worked examples: choose substitutions; change limits; evaluate substituted integrals. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C8.9 Integration by parts
- [ ] C8.9-H Theorem/formula family: integration by parts formula. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] C8.9-C Worked examples: choose u and dv; repeated parts. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C8.10 Improper integrals
- [ ] C8.10-D Definitions: improper integral over infinite intervals and with infinite discontinuities. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C8.10-H Theorem/proposition family: convergence and divergence of p-integrals. { contentType: "theorem", interactivityCandidate: "plot", priority: 1 }
- [ ] C8.10-C Worked examples: determine convergence/divergence by limits. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C8.11 Comparison tests
- [ ] C8.11-H Theorems: comparison and limit-comparison tests for improper integrals. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] C8.11-C Worked examples: prove convergence/divergence using comparison. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C8.12 Functions defined by integrals
- [ ] C8.12-A Application: functions defined by variable-limit integrals and their derivatives/properties. { contentType: "application", interactivityCandidate: "plot", priority: 2 }
- [ ] C8.12-C Worked examples: analyze accumulation functions. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C8.13 Maple notes
- [ ] C8.13-A Application: Maple definite/indefinite integration and plotting integral functions. { contentType: "application", interactivityCandidate: "plot", priority: 2 }

#### C8.P Problems for Chapter 8
- [ ] C8.P-Q Practice categories: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. { contentType: "computation", interactivityCandidate: "step-fill", priority: 2 }

### C9. Logarithmic and Exponential Functions

#### C9.1 Powers and logarithms
- [ ] C9.1-T Topic: power laws and logarithm laws as calculus prerequisites. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }

#### C9.2 Natural logarithm
- [ ] C9.2-D Definitions: natural logarithm via integral/area viewpoint where introduced; domain/range. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C9.2-H Theorem/proposition family: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C9.2-C Worked examples: simplify logarithms and differentiate/integrate ln-related expressions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C9.3 Exponential function
- [ ] C9.3-D Definitions: exponential as inverse of ln; e^x. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C9.3-H Theorem/proposition family: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C9.3-C Worked examples: differentiate and integrate exponentials. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C9.4 Other bases
- [ ] C9.4-D Definitions: exponentials and logarithms with other bases, including irrational powers and log_b(x). { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C9.4-H Theorem/proposition family: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C9.4-C Worked examples: change base and differentiate other-base exponential/log functions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C9.5 Integration and ln
- [ ] C9.5-C Worked examples: integrate forms leading to ln|u|. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C9.6 Logarithmic differentiation
- [ ] C9.6-C Worked examples: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }

#### C9.7 Indeterminate powers
- [ ] C9.7-A Application: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. { contentType: "application", interactivityCandidate: "plot", priority: 1 }
- [ ] C9.7-C Worked examples: evaluate indeterminate power limits. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C9.P Problems for Chapter 9
- [ ] C9.P-Q Practice categories: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

### C10. Hyperbolic Functions

#### C10.1 Hyperbolic sine and cosine
- [ ] C10.1-D Definitions: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C10.1-H Theorem/proposition family: basic cosh/sinh properties and graph behaviour. { contentType: "theorem", interactivityCandidate: "plot", priority: 1 }
- [ ] C10.1-C Worked examples: evaluate and graph sinh/cosh. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C10.2 Other hyperbolic functions
- [ ] C10.2-D Definitions: tanh, coth, sech, csch. { contentType: "definition", interactivityCandidate: "match", priority: 1 }
- [ ] C10.2-C Worked examples: manipulate and evaluate hyperbolic functions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C10.3 Hyperbolic identities
- [ ] C10.3-H Theorem/formula family: hyperbolic identities and analogies/differences from trig identities. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C10.3-C Worked examples: prove and use hyperbolic identities. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }

#### C10.4 Hyperbolic derivatives and integrals
- [ ] C10.4-H Theorem/formula family: hyperbolic derivatives and integrals table for hyperbolic functions. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C10.4-C Worked examples: differentiate and integrate hyperbolic expressions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C10.5 Inverse hyperbolic functions
- [ ] C10.5-D Definitions: inverse hyperbolic functions and logarithmic forms. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }
- [ ] C10.5-H Theorem/proposition family: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 1 }
- [ ] C10.5-C Worked examples: evaluate, rewrite, and differentiate inverse hyperbolic functions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C10.6 Integration leading to inverse hyperbolic functions
- [ ] C10.6-C Worked examples: recognize integrals that produce inverse hyperbolic functions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }

#### C10.7 Hyperbolic formula summary
- [ ] C10.7-T Topic: consolidated identity, derivative, integral, and inverse formula reference. { contentType: "definition", interactivityCandidate: "plot", priority: 1 }

#### C10.8 Catenary appendix
- [ ] C10.8-A Application: catenary as a hyperbolic-cosine model. { contentType: "application", interactivityCandidate: "plot", priority: 2 }
- [ ] C10.8-H Theorem/lemma family: catenary equation theorem and supporting arc-length/differential-equation lemmas. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 3 }

#### C10.9 Maple notes
- [ ] C10.9-A Application: Maple syntax for hyperbolic functions and inverse hyperbolic functions. { contentType: "application", interactivityCandidate: "compute", priority: 2 }

#### C10.P Problems for Chapter 10
- [ ] C10.P-Q Practice categories: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. { contentType: "computation", interactivityCandidate: "plot", priority: 2 }

## Revision Problem Sheet

### R1. Prerequisite algebra and calculus revision
- [ ] R1-Q Inequalities and absolute values: sketch regions, solve polynomial/rational/absolute inequalities. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] R2-Q Trigonometry: exact values, compound/double-angle formulae, amplitude/period, single-sine form. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }
- [ ] R3-Q Functions: domain/range, graph sketching, split functions, tangent identity. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] R4-Q Limits of rational functions: evaluate finite and infinite rational limits. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] R5-Q Simple differentiation: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] R6-Q Tangents and normals: compute tangent/normal equations from derivatives. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] R7-Q Stationary points: locate and classify stationary points. { contentType: "computation", interactivityCandidate: "compute", priority: 1 }
- [ ] R8-Q Integration: basic antiderivatives and definite integrals. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] R9-Q Integration by substitution: choose substitutions and evaluate. { contentType: "computation", interactivityCandidate: "step-fill", priority: 1 }
- [ ] R10-Q Area and volume: areas under/between curves and volumes where included. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] R11-Q Logarithms: simplify and solve logarithmic expressions/equations. { contentType: "computation", interactivityCandidate: "plot", priority: 1 }
- [ ] R12-Q Remainder theorem: use polynomial division/remainders. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] R13-Q Binomial theorem: expand and identify binomial coefficients/terms. { contentType: "theorem", interactivityCandidate: "step-fill", priority: 2 }
- [ ] R14-C Answers for Revision Questions: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. { contentType: "computation", interactivityCandidate: "none", priority: 2 }
