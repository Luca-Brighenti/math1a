# MATH1A Coverage Audit

Stage: 5.2 content coverage audit.

This file maps every Stage 0 inventory leaf to the current app teaching surface, widget coverage, and question coverage. It is deliberately strict: a leaf is marked `Covered` only when there is a concrete UI surface and a concrete practice path in the current implementation.

## Summary

- Total inventory leaves: 357
- Covered in the current app: 103
- Partially covered: 93
- Gaps to close: 161

Status meanings:

- `Covered`: taught by current UI plus widget/question coverage.
- `Partial`: a related UI surface exists, but the exact leaf still needs a fuller lesson, widget challenge, or question bank.
- `Gap`: retained in the parsed notes/inventory, but not yet surfaced as an app teaching/practice unit.

## Leaf Mapping

### A0. Algebra Source Logistics and Back Matter

#### A0.1 Preface, syllabus, and problem schedule

| Leaf                                                                                                                                                                                                                                        | Status | Taught in app                                                              | Widget    | Questions | Gap / next action                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------- | --------- | --------- | -------------------------------------------------------------- |
| A0.1-A Application: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat. | Gap    | Source logistics and answer back matter are retained in Stage 0 artifacts. | None yet. | None yet. | Convert answer tables into generated practice validation data. |
| A0.1-A Application: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems.             | Gap    | Source logistics and answer back matter are retained in Stage 0 artifacts. | None yet. | None yet. | Convert answer tables into generated practice validation data. |

#### A0.2 Algebra selected answers

| Leaf                                                                                                                                                    | Status | Taught in app                                                              | Widget    | Questions | Gap / next action                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------- | --------- | --------- | -------------------------------------------------------------- |
| A0.2-C Worked examples: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking. | Gap    | Source logistics and answer back matter are retained in Stage 0 artifacts. | None yet. | None yet. | Convert answer tables into generated practice validation data. |

### A1. Introduction to Vectors

#### A1.1 Vector quantities

| Leaf                                                                                                                                                                                                                        | Status  | Taught in app                                                         | Widget                                                | Questions                                                             | Gap / next action                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------- |
| A1.1-T Topic: scalar versus vector quantities; magnitude and direction; geometric vector notation.                                                                                                                          | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground.                                 | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage.                           |
| A1.1-T Subtopic: geometric vectors as the notes' first model of vectors before the algebraic R^n definition.                                                                                                                | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground.                                 | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage.                           |
| A1.1-T Subtopic: two-dimensional vector quantities, bearings, component resolution, and displacement applications.                                                                                                          | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground.                                 | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage.                           |
| A1.1-D Definitions: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication.                                                       | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground.                                 | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage.                           |
| A1.1-C Worked examples: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems. | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes.      | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |

#### A1.2 Vector quantities and R^n

| Leaf                                                                                                                                                                    | Status  | Taught in app                                                         | Widget                | Questions                                                             | Gap / next action                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------- | --------------------- | --------------------------------------------------------------------- | ----------------------------------- |
| A1.2-T Topic: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations.                                                       | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.2-T Subtopic: vectors in R^2 and agreement between coordinate vectors and geometric vectors.                                                                         | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.2-T Subtopic: vectors in R^n, including higher-dimensional coordinates and component notation.                                                                       | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.2-D Definitions: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n.                                              | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.2-H Theorem/proposition family: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n. | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.2-C Worked examples: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors.                                          | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |

#### A1.3 R^n and analytic geometry

| Leaf                                                                                                                                                  | Status  | Taught in app                                                         | Widget                | Questions                                                             | Gap / next action                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------- | --------------------- | --------------------------------------------------------------------- | ----------------------------------- |
| A1.3-T Topic: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement.                                           | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.3-T Subtopic: two-dimensional analytic geometry with coordinates and displacement vectors.                                                         | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.3-T Subtopic: three-dimensional analytic geometry with position vectors and coordinate displacement.                                               | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.3-T Subtopic: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance.                                     | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.3-D Definitions: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points. | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A1.3-C Worked examples: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n.  | Covered | Skill tree: Vectors and Vector Geometry; main lesson definition card. | 3D Vector Playground. | QuestionRunner vector arithmetic prompt and Algebra Boss vector bank. | None flagged for the current stage. |

#### A1.4 Lines

| Leaf                                                                                                                                                                                                                       | Status  | Taught in app                                                    | Widget                                                | Questions                                                             | Gap / next action                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------- |
| A1.4-T Topic: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points.                                                                                            | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.4-T Subtopic: lines in R^2, including parametric vector form and Cartesian form conversion.                                                                                                                             | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.4-T Subtopic: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid.                                                                                                     | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.4-T Subtopic: lines through two given points in R^n, using point-difference direction vectors.                                                                                                                          | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.4-D Definitions: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector.                                                                                                          | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.4-C Worked examples: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection. | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |

#### A1.5 Planes

| Leaf                                                                                                                                                      | Status  | Taught in app                                                    | Widget                                                | Questions                                                             | Gap / next action                                             |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------- | ----------------------------------------------------- | --------------------------------------------------------------------- | ------------------------------------------------------------- |
| A1.5-T Topic: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms.                                    | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.5-T Subtopic: linear combination and span as the language for constructing planes.                                                                     | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.5-T Subtopic: parametric vector form of a plane.                                                                                                       | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.5-T Subtopic: Cartesian form of a plane in R^3.                                                                                                        | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.5-D Definitions: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane.                                 | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.5-H Theorem: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin.                                                      | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |
| A1.5-C Worked examples: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations. | Partial | Skill tree: Vectors; main lesson definition card; Stage 0 notes. | 3D Vector Playground for coordinate-vector intuition. | Boss vector bank covers arithmetic; no dedicated line/plane bank yet. | Add line/plane plot challenges and geometry proof step-fills. |

#### A1.6 Vectors and Maple

| Leaf                                                                                                  | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ----------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| A1.6-A Application: Maple vector syntax for creating vectors, vector operations, lines, and planes.   | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |
| A1.6-C Worked examples: use Maple-style commands to calculate vector arithmetic and geometry outputs. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### A1.P Problems for Chapter 1

| Leaf                                                                                                                                              | Status  | Taught in app                                                                                        | Widget                | Questions                                              | Gap / next action                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| A1.P-Q Practice categories: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions. | Partial | Chapter practice category is represented by the current app topic shell and selected practice paths. | 3D Vector Playground. | Current demo and boss banks cover selected cases only. | Generate the full per-chapter problem bank from selected answers and worked examples. |

### A2. Vector Geometry

#### A2.1 Lengths

| Leaf                                                                            | Status  | Taught in app                                      | Widget                | Questions                                                  | Gap / next action                   |
| ------------------------------------------------------------------------------- | ------- | -------------------------------------------------- | --------------------- | ---------------------------------------------------------- | ----------------------------------- |
| A2.1-T Topic: vector norm as length in R^n and geometric distance.              | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.1-C Worked examples: compute vector lengths; interpret length geometrically. | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |

#### A2.2 The dot product

| Leaf                                                                                                                                                                        | Status  | Taught in app                                      | Widget                | Questions                                                  | Gap / next action                   |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------- | --------------------- | ---------------------------------------------------------- | ----------------------------------- |
| A2.2-T Topic: dot product definition, arithmetic properties, and angle interpretation.                                                                                      | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.2-D Definitions: dot product of two vectors in R^n; angle between non-zero vectors.                                                                                      | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.2-H Theorem/proposition family: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality. | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.2-C Worked examples: calculate dot products; use dot product to find angles; verify dot product identities.                                                              | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |

#### A2.3 Orthogonality and projection

| Leaf                                                                                                                                                        | Status  | Taught in app                                      | Widget                | Questions                                                  | Gap / next action                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------- | --------------------- | ---------------------------------------------------------- | ----------------------------------- |
| A2.3-T Topic: orthogonal vectors, projections, resolving components, and distances to lines.                                                                | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.3-T Subtopic: applications of the dot product to orthogonality and projection.                                                                           | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.3-T Subtopic: orthogonality of vectors and basis-vector orthogonality.                                                                                   | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.3-T Subtopic: distance between a point and a line in R^3 via perpendicular components.                                                                   | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.3-D Definitions: orthogonality; scalar projection; vector projection; point-line distance in R^3.                                                        | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.3-H Theorem/proposition family: projection uniqueness as the vector parallel to b whose residual is orthogonal to b.                                     | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.3-C Worked examples: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line. | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |

#### A2.4 The cross product

| Leaf                                                                                                                                                        | Status  | Taught in app                                      | Widget                | Questions                                                  | Gap / next action                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | -------------------------------------------------- | --------------------- | ---------------------------------------------------------- | ----------------------------------- |
| A2.4-T Topic: cross product definition, properties, orientation, and geometric meaning.                                                                     | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.4-T Subtopic: arithmetic properties of the cross product.                                                                                                | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.4-T Subtopic: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle.                          | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.4-T Subtopic: areas of parallelograms and triangles from cross products.                                                                                 | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.4-D Definitions: cross product in R^3; right-hand orientation; area vector.                                                                              | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.4-H Theorem/proposition family: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae. | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |
| A2.4-C Worked examples: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas.                      | Covered | Skill tree: Vector Geometry; vector metrics panel. | 3D Vector Playground. | QuestionRunner vector prompt and Algebra Boss vector bank. | None flagged for the current stage. |

#### A2.5 Scalar triple product and volume

| Leaf                                                                                                         | Status  | Taught in app                               | Widget                                                            | Questions                                                       | Gap / next action                                                       |
| ------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------- |
| A2.5-T Topic: scalar triple product and signed/absolute volume.                                              | Partial | Skill tree: Vector Geometry; Stage 0 notes. | 3D Vector Playground shows cross products, projections, and area. | Algebra Boss vector bank touches determinant/area computations. | Add scalar triple product, volume, and point-plane distance challenges. |
| A2.5-D Definitions: scalar triple product; parallelepiped volume.                                            | Partial | Skill tree: Vector Geometry; Stage 0 notes. | 3D Vector Playground shows cross products, projections, and area. | Algebra Boss vector bank touches determinant/area computations. | Add scalar triple product, volume, and point-plane distance challenges. |
| A2.5-C Worked examples: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity. | Partial | Skill tree: Vector Geometry; Stage 0 notes. | 3D Vector Playground shows cross products, projections, and area. | Algebra Boss vector bank touches determinant/area computations. | Add scalar triple product, volume, and point-plane distance challenges. |

#### A2.6 Planes in R^3

| Leaf                                                                                                                     | Status  | Taught in app                               | Widget                                                            | Questions                                                       | Gap / next action                                                       |
| ------------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------- |
| A2.6-T Topic: normal vectors, Cartesian plane equations, and point-plane distances.                                      | Partial | Skill tree: Vector Geometry; Stage 0 notes. | 3D Vector Playground shows cross products, projections, and area. | Algebra Boss vector bank touches determinant/area computations. | Add scalar triple product, volume, and point-plane distance challenges. |
| A2.6-T Subtopic: equations of planes in R^3 from points, normal vectors, and spanning directions.                        | Partial | Skill tree: Vector Geometry; Stage 0 notes. | 3D Vector Playground shows cross products, projections, and area. | Algebra Boss vector bank touches determinant/area computations. | Add scalar triple product, volume, and point-plane distance challenges. |
| A2.6-T Subtopic: distance between a point and a plane in R^3.                                                            | Partial | Skill tree: Vector Geometry; Stage 0 notes. | 3D Vector Playground shows cross products, projections, and area. | Algebra Boss vector bank touches determinant/area computations. | Add scalar triple product, volume, and point-plane distance challenges. |
| A2.6-D Definitions: plane equation via normal vector; distance from point to plane.                                      | Partial | Skill tree: Vector Geometry; Stage 0 notes. | 3D Vector Playground shows cross products, projections, and area. | Algebra Boss vector bank touches determinant/area computations. | Add scalar triple product, volume, and point-plane distance challenges. |
| A2.6-C Worked examples: construct plane equations from points/vectors; convert plane data; compute point-plane distance. | Partial | Skill tree: Vector Geometry; Stage 0 notes. | 3D Vector Playground shows cross products, projections, and area. | Algebra Boss vector bank touches determinant/area computations. | Add scalar triple product, volume, and point-plane distance challenges. |

#### A2.7 Geometry and Maple

| Leaf                                                                                                              | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ----------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| A2.7-A Application: Maple commands for dot products, cross products, projections, plane equations, and distances. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |
| A2.7-C Worked examples: Maple-assisted vector geometry computations.                                              | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### A2.P Problems for Chapter 2

| Leaf                                                                                                                                              | Status  | Taught in app                                                                                        | Widget                | Questions                                              | Gap / next action                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| A2.P-Q Practice categories: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple. | Partial | Chapter practice category is represented by the current app topic shell and selected practice paths. | 3D Vector Playground. | Current demo and boss banks cover selected cases only. | Generate the full per-chapter problem bank from selected answers and worked examples. |

### A3. Complex Numbers

#### A3.1 Number systems

| Leaf                                                                                                  | Status | Taught in app                                                                     | Widget    | Questions | Gap / next action                                                      |
| ----------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------- |
| A3.1-T Topic: review of number systems N, Z, Q, R, C and the motivation for extending number systems. | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |
| A3.1-D Definitions: nested number systems; closure motivation for complex numbers.                    | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |

#### A3.2 Introduction to complex numbers

| Leaf                                                                            | Status  | Taught in app                               | Widget                | Questions                              | Gap / next action                                          |
| ------------------------------------------------------------------------------- | ------- | ------------------------------------------- | --------------------- | -------------------------------------- | ---------------------------------------------------------- |
| A3.2-T Topic: imaginary unit and standard complex form.                         | Partial | Skill tree: Complex Numbers; Stage 0 notes. | Complex Number Plane. | QuestionRunner complex modulus prompt. | Add arithmetic, conjugate, and argument conversion drills. |
| A3.2-D Definitions: i with i^2 = -1; complex number a + bi.                     | Partial | Skill tree: Complex Numbers; Stage 0 notes. | Complex Number Plane. | QuestionRunner complex modulus prompt. | Add arithmetic, conjugate, and argument conversion drills. |
| A3.2-C Worked examples: identify real and imaginary parts; rewrite powers of i. | Partial | Skill tree: Complex Numbers; Stage 0 notes. | Complex Number Plane. | QuestionRunner complex modulus prompt. | Add arithmetic, conjugate, and argument conversion drills. |

#### A3.3 Arithmetic rules

| Leaf                                                                                                                          | Status  | Taught in app                               | Widget                | Questions                              | Gap / next action                                          |
| ----------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------- | --------------------- | -------------------------------------- | ---------------------------------------------------------- |
| A3.3-T Topic: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules. | Partial | Skill tree: Complex Numbers; Stage 0 notes. | Complex Number Plane. | QuestionRunner complex modulus prompt. | Add arithmetic, conjugate, and argument conversion drills. |
| A3.3-H Theorem/proposition family: [X] addition and multiplication laws for complex numbers.                                  | Partial | Skill tree: Complex Numbers; Stage 0 notes. | Complex Number Plane. | QuestionRunner complex modulus prompt. | Add arithmetic, conjugate, and argument conversion drills. |
| A3.3-C Worked examples: simplify complex arithmetic; divide by complex numbers using conjugates.                              | Partial | Skill tree: Complex Numbers; Stage 0 notes. | Complex Number Plane. | QuestionRunner complex modulus prompt. | Add arithmetic, conjugate, and argument conversion drills. |

#### A3.4 Real parts, imaginary parts, conjugates

| Leaf                                                                                                                           | Status  | Taught in app                               | Widget                | Questions                              | Gap / next action                                          |
| ------------------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------- | --------------------- | -------------------------------------- | ---------------------------------------------------------- |
| A3.4-D Definitions: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities. | Partial | Skill tree: Complex Numbers; Stage 0 notes. | Complex Number Plane. | QuestionRunner complex modulus prompt. | Add arithmetic, conjugate, and argument conversion drills. |
| A3.4-H Theorem/proposition family: equality of complex numbers by equality of real and imaginary parts.                        | Partial | Skill tree: Complex Numbers; Stage 0 notes. | Complex Number Plane. | QuestionRunner complex modulus prompt. | Add arithmetic, conjugate, and argument conversion drills. |
| A3.4-C Worked examples: manipulate conjugates; solve equations using real/imaginary parts.                                     | Partial | Skill tree: Complex Numbers; Stage 0 notes. | Complex Number Plane. | QuestionRunner complex modulus prompt. | Add arithmetic, conjugate, and argument conversion drills. |

#### A3.5 Argand diagram

| Leaf                                                                                        | Status  | Taught in app                                           | Widget                | Questions                                                                    | Gap / next action                   |
| ------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------- | --------------------- | ---------------------------------------------------------------------------- | ----------------------------------- |
| A3.5-T Topic: the Argand diagram and complex numbers as plane points/vectors.               | Covered | Skill tree: Complex Numbers; main lesson practice tabs. | Complex Number Plane. | QuestionRunner complex modulus prompt and Algebra Boss complex modulus item. | None flagged for the current stage. |
| A3.5-D Definitions: Argand diagram; real axis; imaginary axis.                              | Covered | Skill tree: Complex Numbers; main lesson practice tabs. | Complex Number Plane. | QuestionRunner complex modulus prompt and Algebra Boss complex modulus item. | None flagged for the current stage. |
| A3.5-C Worked examples: plot complex numbers and geometric operations in the complex plane. | Covered | Skill tree: Complex Numbers; main lesson practice tabs. | Complex Number Plane. | QuestionRunner complex modulus prompt and Algebra Boss complex modulus item. | None flagged for the current stage. |

#### A3.6 Polar form, modulus and argument

| Leaf                                                                                                              | Status  | Taught in app                                           | Widget                | Questions                                                                    | Gap / next action                   |
| ----------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------- | --------------------- | ---------------------------------------------------------------------------- | ----------------------------------- |
| A3.6-D Definitions: modulus \|z\|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument.    | Covered | Skill tree: Complex Numbers; main lesson practice tabs. | Complex Number Plane. | QuestionRunner complex modulus prompt and Algebra Boss complex modulus item. | None flagged for the current stage. |
| A3.6-C Worked examples: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices. | Covered | Skill tree: Complex Numbers; main lesson practice tabs. | Complex Number Plane. | QuestionRunner complex modulus prompt and Algebra Boss complex modulus item. | None flagged for the current stage. |

#### A3.7 Properties and applications of polar form

| Leaf                                                                                                                                                                                                                                  | Status  | Taught in app                                           | Widget                | Questions                                                                    | Gap / next action                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------------------- | --------------------- | ---------------------------------------------------------------------------- | ----------------------------------- |
| A3.7-H Theorem/formula family: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity. | Covered | Skill tree: Complex Numbers; main lesson practice tabs. | Complex Number Plane. | QuestionRunner complex modulus prompt and Algebra Boss complex modulus item. | None flagged for the current stage. |
| A3.7-C Worked examples: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots.                                                                                                             | Covered | Skill tree: Complex Numbers; main lesson practice tabs. | Complex Number Plane. | QuestionRunner complex modulus prompt and Algebra Boss complex modulus item. | None flagged for the current stage. |

#### A3.8 Trigonometric applications

| Leaf                                                                                              | Status | Taught in app                                                                     | Widget    | Questions | Gap / next action                                                      |
| ------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------- |
| A3.8-A Application: derive and use trigonometric identities from complex exponentials/polar form. | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |
| A3.8-C Worked examples: express powers of sine/cosine; derive multiple-angle identities.          | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |

#### A3.9 Geometric applications

| Leaf                                                                                                                            | Status | Taught in app                                                                     | Widget    | Questions | Gap / next action                                                      |
| ------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------- |
| A3.9-A Application: complex loci as circles, lines, rays, sectors, and regions.                                                 | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |
| A3.9-C Worked examples: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling. | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |

#### A3.10 Complex polynomials

| Leaf                                                                                                                                                                                                                                               | Status | Taught in app                                                                     | Widget    | Questions | Gap / next action                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------- |
| A3.10-T Topic: roots, factors, polynomial division/factorisation, and real-coefficient constraints.                                                                                                                                                | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |
| A3.10-T Subtopic: roots and factors of polynomials.                                                                                                                                                                                                | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |
| A3.10-T Subtopic: factorisation of polynomials with real coefficients.                                                                                                                                                                             | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |
| A3.10-H Theorem/proposition family: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors. | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |
| A3.10-C Worked examples: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs.                                                                                                                            | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |

#### A3.11 Proof by induction

| Leaf                                                                                                                                                          | Status | Taught in app                                                                     | Widget    | Questions | Gap / next action                                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------- |
| A3.11-P Proof topic: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns. | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |
| A3.11-C Worked examples: prove formulae by induction.                                                                                                         | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |

#### A3.12 Binomial theorem

| Leaf                                                                                                                               | Status | Taught in app                                                                     | Widget    | Questions | Gap / next action                                                      |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------- |
| A3.12-H Theorem: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use. | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |
| A3.12-C Worked examples: expand binomials; identify coefficients; use binomial theorem in complex-number calculations.             | Gap    | Complex extension material is retained in the inventory but not yet taught in UI. | None yet. | None yet. | Add roots, trig applications, induction, and binomial theorem lessons. |

#### A3.13 Complex numbers and Maple

| Leaf                                                                                       | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ------------------------------------------------------------------------------------------ | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| A3.13-A Application: Maple syntax for complex arithmetic, polar form, roots, and plotting. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### A3.P Problems for Chapter 3

| Leaf                                                                                                                                                                           | Status  | Taught in app                                                                                        | Widget                | Questions                                              | Gap / next action                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- | ---------------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| A3.P-Q Practice categories: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple. | Partial | Chapter practice category is represented by the current app topic shell and selected practice paths. | Complex Number Plane. | Current demo and boss banks cover selected cases only. | Generate the full per-chapter problem bank from selected answers and worked examples. |

### A4. Linear Equations and Matrices

#### A4.1 Introduction to linear equations

| Leaf                                                                               | Status  | Taught in app                                 | Widget                | Questions                  | Gap / next action                          |
| ---------------------------------------------------------------------------------- | ------- | --------------------------------------------- | --------------------- | -------------------------- | ------------------------------------------ |
| A4.1-T Topic: linear equations, unknowns, coefficients, and solution sets.         | Partial | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | Add equation-to-matrix translation checks. |
| A4.1-D Definitions: linear equation; solution; system of equations.                | Partial | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | Add equation-to-matrix translation checks. |
| A4.1-C Worked examples: classify and solve small systems; interpret solution sets. | Partial | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | Add equation-to-matrix translation checks. |

#### A4.2 Systems and matrix notation

| Leaf                                                                                                                                       | Status  | Taught in app                                 | Widget                | Questions                  | Gap / next action                          |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------- | --------------------------------------------- | --------------------- | -------------------------- | ------------------------------------------ |
| A4.2-D Definitions: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation. | Partial | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | Add equation-to-matrix translation checks. |
| A4.2-C Worked examples: translate between systems and augmented matrices.                                                                  | Partial | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | Add equation-to-matrix translation checks. |

#### A4.3 Elementary row operations

| Leaf                                                                                                                                                        | Status  | Taught in app                                 | Widget                | Questions                  | Gap / next action                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------- | --------------------- | -------------------------- | ----------------------------------- |
| A4.3-D Definitions: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems. | Covered | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | None flagged for the current stage. |
| A4.3-H Theorem/proposition family: elementary row operations preserve the solution set of a linear system.                                                  | Covered | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | None flagged for the current stage. |
| A4.3-C Worked examples: apply row operations while preserving solution sets.                                                                                | Covered | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | None flagged for the current stage. |

#### A4.4 Solving systems

| Leaf                                                                                                                                      | Status  | Taught in app                                 | Widget                | Questions                  | Gap / next action                   |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------- | --------------------- | -------------------------- | ----------------------------------- |
| A4.4-D Definitions: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution.    | Covered | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | None flagged for the current stage. |
| A4.4-T Subtopic: Gaussian elimination from an augmented matrix to row-echelon form.                                                       | Covered | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | None flagged for the current stage. |
| A4.4-T Subtopic: transformation to reduced row-echelon form.                                                                              | Covered | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | None flagged for the current stage. |
| A4.4-C Worked examples: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems. | Covered | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | None flagged for the current stage. |

#### A4.5 Solubility from row-echelon form

| Leaf                                                                                                                                                              | Status  | Taught in app                                 | Widget                | Questions                  | Gap / next action                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------- | --------------------- | -------------------------- | ----------------------------------- |
| A4.5-H Theorem/proposition family: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions. | Covered | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | None flagged for the current stage. |
| A4.5-C Worked examples: diagnose consistency from echelon form.                                                                                                   | Covered | Skill tree: Linear Systems; Boss fight arena. | Linear System Solver. | Algebra Boss systems bank. | None flagged for the current stage. |

#### A4.6 Solving Ax = b for indeterminate b

| Leaf                                                                           | Status  | Taught in app                              | Widget                | Questions                                               | Gap / next action                                            |
| ------------------------------------------------------------------------------ | ------- | ------------------------------------------ | --------------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| A4.6-T Topic: parameter-dependent right-hand sides and consistency conditions. | Partial | Skill tree: Linear Systems; Stage 0 notes. | Linear System Solver. | Algebra Boss systems bank covers smaller numeric cases. | Add parameterised consistency and applications problem sets. |
| A4.6-C Worked examples: find conditions on b for solvability.                  | Partial | Skill tree: Linear Systems; Stage 0 notes. | Linear System Solver. | Algebra Boss systems bank covers smaller numeric cases. | Add parameterised consistency and applications problem sets. |

#### A4.7 General properties of Ax = b

| Leaf                                                                                                                                                                                                                                                            | Status  | Taught in app                              | Widget                | Questions                                               | Gap / next action                                            |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------ | --------------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| A4.7-H Theorem/proposition family: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution. | Partial | Skill tree: Linear Systems; Stage 0 notes. | Linear System Solver. | Algebra Boss systems bank covers smaller numeric cases. | Add parameterised consistency and applications problem sets. |
| A4.7-C Worked examples: express general solution sets and relate Ax = b to Ax = 0.                                                                                                                                                                              | Partial | Skill tree: Linear Systems; Stage 0 notes. | Linear System Solver. | Algebra Boss systems bank covers smaller numeric cases. | Add parameterised consistency and applications problem sets. |

#### A4.8 Applications

| Leaf                                                                                                               | Status  | Taught in app                              | Widget                | Questions                                               | Gap / next action                                            |
| ------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------ | --------------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| A4.8-A Applications: geometry, chemical engineering mixture/balance problems, and economics/input-output problems. | Partial | Skill tree: Linear Systems; Stage 0 notes. | Linear System Solver. | Algebra Boss systems bank covers smaller numeric cases. | Add parameterised consistency and applications problem sets. |
| A4.8-C Worked examples: model real scenarios as linear systems and interpret solution parameters.                  | Partial | Skill tree: Linear Systems; Stage 0 notes. | Linear System Solver. | Algebra Boss systems bank covers smaller numeric cases. | Add parameterised consistency and applications problem sets. |

#### A4.9 Matrix reduction and Maple

| Leaf                                                                                           | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ---------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| A4.9-A Application: Maple commands for augmented matrices, row reduction, and solving systems. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### A4.P Problems for Chapter 4

| Leaf                                                                                                                                                      | Status  | Taught in app                                                                                        | Widget                | Questions                                              | Gap / next action                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| A4.P-Q Practice categories: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple. | Partial | Chapter practice category is represented by the current app topic shell and selected practice paths. | Linear System Solver. | Current demo and boss banks cover selected cases only. | Generate the full per-chapter problem bank from selected answers and worked examples. |

### A5. Matrices

#### A5.1 Matrix arithmetic and algebra

| Leaf                                                                                                                                                                                                        | Status  | Taught in app                              | Widget              | Questions                                            | Gap / next action                                              |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------ | ------------------- | ---------------------------------------------------- | -------------------------------------------------------------- |
| A5.1-D Definitions: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix.                                                              | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.1-T Subtopic: matrix multiplication and compatible dimensions.                                                                                                                                           | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.1-T Subtopic: matrix arithmetic and systems of linear equations.                                                                                                                                         | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.1-H Theorem/proposition family: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid. | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.1-C Worked examples: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products.                                                                                        | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |

#### A5.2 Transpose

| Leaf                                                                                                                        | Status  | Taught in app                              | Widget              | Questions                                            | Gap / next action                                              |
| --------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------ | ------------------- | ---------------------------------------------------- | -------------------------------------------------------------- |
| A5.2-D Definitions: transpose of a matrix; symmetric matrix; skew-symmetric matrix.                                         | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.2-T Subtopic: uses of transposes in dot products, products, and symmetry checks.                                         | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.2-H Theorem/proposition family: transpose of a transpose; transpose properties for sums, scalar multiples, and products. | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.2-C Worked examples: calculate transposes; use transpose identities.                                                     | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |

#### A5.3 Inverse

| Leaf                                                                                                                                                                                                                                                                                                                             | Status  | Taught in app                              | Widget              | Questions                                            | Gap / next action                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------ | ------------------- | ---------------------------------------------------- | -------------------------------------------------------------- |
| A5.3-D Definitions: inverse of a matrix; left inverse; right inverse; invertible/singular matrix.                                                                                                                                                                                                                                | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.3-T Subtopic: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product.                                                                                                                                                                                               | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.3-T Subtopic: calculating the inverse of a matrix by row-reducing (A \| I).                                                                                                                                                                                                                                                   | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.3-T Subtopic: inverse of a 2 x 2 matrix.                                                                                                                                                                                                                                                                                      | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.3-T Subtopic: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable.                                                                                                                                                                                          | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.3-H Theorems/proposition family: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b. | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |
| A5.3-C Worked examples: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses.                                                                                                                                                                                           | Partial | Skill tree: Linear Systems; Stage 0 notes. | Matrix Transformer. | Algebra Boss systems bank touches determinants only. | Add matrix arithmetic, transpose, inverse, and algebra drills. |

#### A5.4 Determinants

| Leaf                                                                                                                                                                                                                                                                   | Status  | Taught in app                                 | Widget              | Questions                           | Gap / next action                   |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------- | ------------------- | ----------------------------------- | ----------------------------------- |
| A5.4-D Definitions: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used.                                                                                                            | Covered | Skill tree: Linear Systems; Boss fight arena. | Matrix Transformer. | Algebra Boss determinant questions. | None flagged for the current stage. |
| A5.4-T Subtopic: definition of a determinant through minors and recursive expansion.                                                                                                                                                                                   | Covered | Skill tree: Linear Systems; Boss fight arena. | Matrix Transformer. | Algebra Boss determinant questions. | None flagged for the current stage. |
| A5.4-T Subtopic: properties of determinants, including row-operation effects and determinant of a product.                                                                                                                                                             | Covered | Skill tree: Linear Systems; Boss fight arena. | Matrix Transformer. | Algebra Boss determinant questions. | None flagged for the current stage. |
| A5.4-T Subtopic: efficient numerical evaluation of determinants using row-echelon form.                                                                                                                                                                                | Covered | Skill tree: Linear Systems; Boss fight arena. | Matrix Transformer. | Algebra Boss determinant questions. | None flagged for the current stage. |
| A5.4-T Subtopic: determinants and solutions of Ax = b, including determinant tests for invertibility.                                                                                                                                                                  | Covered | Skill tree: Linear Systems; Boss fight arena. | Matrix Transformer. | Algebra Boss determinant questions. | None flagged for the current stage. |
| A5.4-H Theorem/proposition family: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse. | Covered | Skill tree: Linear Systems; Boss fight arena. | Matrix Transformer. | Algebra Boss determinant questions. | None flagged for the current stage. |
| A5.4-C Worked examples: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems.                                                                                                                       | Covered | Skill tree: Linear Systems; Boss fight arena. | Matrix Transformer. | Algebra Boss determinant questions. | None flagged for the current stage. |

#### A5.5 Matrices and Maple

| Leaf                                                                                                          | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| A5.5-A Application: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### A5.P Problems for Chapter 5

| Leaf                                                                                                                     | Status  | Taught in app                                                                                        | Widget              | Questions                                              | Gap / next action                                                                     |
| ------------------------------------------------------------------------------------------------------------------------ | ------- | ---------------------------------------------------------------------------------------------------- | ------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| A5.P-Q Practice categories: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple. | Partial | Chapter practice category is represented by the current app topic shell and selected practice paths. | Matrix Transformer. | Current demo and boss banks cover selected cases only. | Generate the full per-chapter problem bank from selected answers and worked examples. |

### C0. Calculus Source Logistics and Back Matter

#### C0.1 Preface, syllabus, and problem guidance

| Leaf                                                                                                                                                                                                                               | Status | Taught in app                                                              | Widget    | Questions | Gap / next action                                              |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------- | --------- | --------- | -------------------------------------------------------------- |
| C0.1-A Application: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations. | Gap    | Source logistics and answer back matter are retained in Stage 0 artifacts. | None yet. | None yet. | Convert answer tables into generated practice validation data. |
| C0.1-A Application: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers.                                                    | Gap    | Source logistics and answer back matter are retained in Stage 0 artifacts. | None yet. | None yet. | Convert answer tables into generated practice validation data. |

#### C0.2 Calculus selected answers and index

| Leaf                                                                                                                                                      | Status | Taught in app                                                              | Widget    | Questions | Gap / next action                                              |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------- | --------- | --------- | -------------------------------------------------------------- |
| C0.2-C Worked examples: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking. | Gap    | Source logistics and answer back matter are retained in Stage 0 artifacts. | None yet. | None yet. | Convert answer tables into generated practice validation data. |
| C0.2-A Application: calculus index terms as search metadata and coverage cross-check anchors for the app's content library.                               | Gap    | Source logistics and answer back matter are retained in Stage 0 artifacts. | None yet. | None yet. | Convert answer tables into generated practice validation data. |

### C1. Sets, Inequalities and Functions

#### C1.1 Sets of numbers

| Leaf                                                                                              | Status | Taught in app                                                                   | Widget    | Questions | Gap / next action                                                  |
| ------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------ |
| C1.1-D Definitions: natural, integer, rational, real intervals and set notation; subset relation. | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.1-C Worked examples: classify numbers; use interval and set-builder notation.                  | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |

#### C1.2 Solving inequalities

| Leaf                                                                                              | Status | Taught in app                                                                   | Widget    | Questions | Gap / next action                                                  |
| ------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------ |
| C1.2-T Topic: algebraic inequalities, sign charts, rational inequalities, and interval solutions. | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.2-C Worked examples: solve polynomial and rational inequalities; express solution sets.        | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |

#### C1.3 Absolute values

| Leaf                                                                                                                       | Status | Taught in app                                                                   | Widget    | Questions | Gap / next action                                                  |
| -------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------ |
| C1.3-D Definitions: absolute value as distance and piecewise rule.                                                         | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.3-H Theorem/proposition family: absolute-value algebra and inequality properties used to solve absolute-value problems. | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.3-C Worked examples: solve absolute-value inequalities and equations.                                                   | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |

#### C1.4 Functions

| Leaf                                                                                                | Status | Taught in app                                                                   | Widget    | Questions | Gap / next action                                                  |
| --------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------ |
| C1.4-D Definitions: function, domain, codomain, range, real-valued function, composition.           | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.4-C Worked examples: determine domains/ranges; compose functions; evaluate and sketch functions. | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |

#### C1.5 Polynomials and rational functions

| Leaf                                                                                                | Status | Taught in app                                                                   | Widget    | Questions | Gap / next action                                                  |
| --------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------ |
| C1.5-D Definitions: polynomial function; rational function.                                         | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.5-C Worked examples: identify domains, zeros, asymptotic restrictions, and basic graph features. | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |

#### C1.6 Trigonometric functions

| Leaf                                                                                                                       | Status | Taught in app                                                                   | Widget    | Questions | Gap / next action                                                  |
| -------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------ |
| C1.6-T Topic: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values.                | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.6-H Theorem/formula family: standard trig identities and transformations, with angles measured in radians for calculus. | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.6-C Worked examples: compute exact trig values; transform trig expressions; solve basic trig equations.                 | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |

#### C1.7 Elementary functions

| Leaf                                                                                                               | Status | Taught in app                                                                   | Widget    | Questions | Gap / next action                                                  |
| ------------------------------------------------------------------------------------------------------------------ | ------ | ------------------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------ |
| C1.7-T Topic: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions. | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |

#### C1.8 Implicitly defined functions

| Leaf                                                                                                                | Status | Taught in app                                                                   | Widget    | Questions | Gap / next action                                                  |
| ------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------ |
| C1.8-D Definitions: implicit relation and implicitly defined function.                                              | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.8-C Worked examples: interpret curves defined by equations; identify when a relation locally acts as a function. | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |

#### C1.9 Continuous functions

| Leaf                                                                                | Status | Taught in app                                                                   | Widget    | Questions | Gap / next action                                                  |
| ----------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------ |
| C1.9-D Definitions: intuitive and formal continuity at a point and on a domain.     | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |
| C1.9-C Worked examples: determine continuity of elementary and piecewise functions. | Gap    | Prerequisite function and inequality material is inventoried but not yet in UI. | None yet. | None yet. | Add function, inequality, trigonometry, and continuity refreshers. |

#### C1.10 Maple notes

| Leaf                                                                                                | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| --------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| C1.10-A Application: Maple syntax for functions, inequalities, plotting, and symbolic manipulation. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### C1.P Problems for Chapter 1

| Leaf                                                                                                         | Status | Taught in app                                                                  | Widget    | Questions | Gap / next action                                                        |
| ------------------------------------------------------------------------------------------------------------ | ------ | ------------------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------------------------ |
| C1.P-Q Practice categories: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple. | Gap    | Chapter practice category is inventoried but has no current app practice mode. | None yet. | None yet. | Generate a dedicated problem bank and connect it to boss fights and SRS. |

### C2. Limits

#### C2.1 Limits at infinity

| Leaf                                                                                                                                  | Status  | Taught in app                         | Widget          | Questions                                                          | Gap / next action                   |
| ------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------- | --------------- | ------------------------------------------------------------------ | ----------------------------------- |
| C2.1-D Definitions: limit as x tends to infinity; large-x behaviour.                                                                  | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.1-T Subtopic: basic rules for limits at infinity.                                                                                  | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.1-T Subtopic: the pinching theorem at infinity.                                                                                    | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.1-T Subtopic: limits of the form f(x)/g(x), especially rational-function growth comparisons.                                       | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.1-T Subtopic: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods.                                  | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.1-T Subtopic: indeterminate forms and how to transform them before evaluation.                                                     | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.1-H Theorem/proposition family: basic limit rules; pinching theorem; indeterminate-form handling.                                  | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.1-C Worked examples: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms. | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |

#### C2.2 Definition of limit at infinity

| Leaf                                                                                          | Status  | Taught in app                         | Widget          | Questions                                                          | Gap / next action                   |
| --------------------------------------------------------------------------------------------- | ------- | ------------------------------------- | --------------- | ------------------------------------------------------------------ | ----------------------------------- |
| C2.2-D Definition: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers. | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.2-C Worked examples: interpret epsilon/M bands geometrically.                              | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |

#### C2.3 Proving limits from the definition

| Leaf                                                                                                       | Status  | Taught in app                         | Widget          | Questions                                                          | Gap / next action                   |
| ---------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------- | --------------- | ------------------------------------------------------------------ | ----------------------------------- |
| C2.3-P Proof topic: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon. | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.3-C Worked examples: construct epsilon/M proofs for rational and reciprocal functions.                  | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |

#### C2.4 Proofs of basic limit results

| Leaf                                                                                                   | Status  | Taught in app                         | Widget          | Questions                                                          | Gap / next action                   |
| ------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------- | --------------- | ------------------------------------------------------------------ | ----------------------------------- |
| C2.4-P Proof topic: MATH1141-only proofs of limit laws.                                                | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.4-H Theorems: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws. | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |

#### C2.5 Limits at a point

| Leaf                                                                                                                                                         | Status  | Taught in app                         | Widget          | Questions                                                          | Gap / next action                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------- | --------------- | ------------------------------------------------------------------ | ----------------------------------- |
| C2.5-D Definitions: left-hand limit; right-hand limit; two-sided limit; continuity via limits.                                                               | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.5-T Subtopic: left-hand, right-hand and two-sided limits.                                                                                                 | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.5-T Subtopic: limits and continuous functions.                                                                                                            | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.5-T Subtopic: rules for limits at a point.                                                                                                                | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.5-H Theorems/proposition family: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution. | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |
| C2.5-C Worked examples: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity.                                        | Covered | Skill tree: Limits; Boss fight arena. | Limit Explorer. | QuestionRunner limit-definition MCQ and Calculus Boss limits bank. | None flagged for the current stage. |

#### C2.6 Maple notes

| Leaf                                                                          | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ----------------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| C2.6-A Application: Maple limit syntax and graph-supported limit exploration. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### C2.P Problems for Chapter 2

| Leaf                                                                                                                      | Status  | Taught in app                                                                                        | Widget          | Questions                                              | Gap / next action                                                                     |
| ------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- | --------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| C2.P-Q Practice categories: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple. | Partial | Chapter practice category is represented by the current app topic shell and selected practice paths. | Limit Explorer. | Current demo and boss banks cover selected cases only. | Generate the full per-chapter problem bank from selected answers and worked examples. |

### C3. Properties of Continuous Functions

#### C3.1 Combining continuous functions

| Leaf                                                                                                                                                               | Status | Taught in app                                                        | Widget    | Questions | Gap / next action                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------ | -------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------- |
| C3.1-H Theorem/proposition family: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses. | Gap    | Continuity theorem material is inventoried but not yet taught in UI. | None yet. | None yet. | Add continuity, IVT, and maximum-minimum theorem step-fill lessons. |
| C3.1-C Worked examples: prove or classify continuity of combined functions.                                                                                        | Gap    | Continuity theorem material is inventoried but not yet taught in UI. | None yet. | None yet. | Add continuity, IVT, and maximum-minimum theorem step-fill lessons. |

#### C3.2 Continuity on intervals

| Leaf                                                                                                 | Status | Taught in app                                                        | Widget    | Questions | Gap / next action                                                   |
| ---------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------- |
| C3.2-D Definitions: continuity on open, closed, and half-open intervals.                             | Gap    | Continuity theorem material is inventoried but not yet taught in UI. | None yet. | None yet. | Add continuity, IVT, and maximum-minimum theorem step-fill lessons. |
| C3.2-C Worked examples: determine interval continuity for piecewise and restricted-domain functions. | Gap    | Continuity theorem material is inventoried but not yet taught in UI. | None yet. | None yet. | Add continuity, IVT, and maximum-minimum theorem step-fill lessons. |

#### C3.3 Intermediate value theorem

| Leaf                                                                                                  | Status | Taught in app                                                        | Widget    | Questions | Gap / next action                                                   |
| ----------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------- |
| C3.3-H Theorem: intermediate value theorem and existence of roots/solutions.                          | Gap    | Continuity theorem material is inventoried but not yet taught in UI. | None yet. | None yet. | Add continuity, IVT, and maximum-minimum theorem step-fill lessons. |
| C3.3-C Worked examples: prove existence of solutions; locate roots using sign changes and continuity. | Gap    | Continuity theorem material is inventoried but not yet taught in UI. | None yet. | None yet. | Add continuity, IVT, and maximum-minimum theorem step-fill lessons. |

#### C3.4 Maximum-minimum theorem

| Leaf                                                                                                                                                          | Status | Taught in app                                                        | Widget    | Questions | Gap / next action                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------- | --------- | --------- | ------------------------------------------------------------------- |
| C3.4-H Theorem/corollary family: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded. | Gap    | Continuity theorem material is inventoried but not yet taught in UI. | None yet. | None yet. | Add continuity, IVT, and maximum-minimum theorem step-fill lessons. |
| C3.4-C Worked examples: identify why hypotheses matter; find guaranteed extrema.                                                                              | Gap    | Continuity theorem material is inventoried but not yet taught in UI. | None yet. | None yet. | Add continuity, IVT, and maximum-minimum theorem step-fill lessons. |

#### C3.P Problems for Chapter 3

| Leaf                                                                                                    | Status | Taught in app                                                                  | Widget    | Questions | Gap / next action                                                        |
| ------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------------------------ |
| C3.P-Q Practice categories: continuity combinations, interval continuity, IVT, maximum-minimum theorem. | Gap    | Chapter practice category is inventoried but has no current app practice mode. | None yet. | None yet. | Generate a dedicated problem bank and connect it to boss fights and SRS. |

### C4. Differentiable Functions

#### C4.1 Tangents and derivatives

| Leaf                                                                                                                                        | Status  | Taught in app                                                    | Widget                                                    | Questions                                                                                  | Gap / next action                   |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| C4.1-D Definitions: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability. | Covered | Skill tree: Differentiation; main lesson card; Boss fight arena. | Secant->Tangent, Implicit Differentiation, Related Rates. | QuestionRunner derivative prompt, step derivation, and Calculus Boss differentiation bank. | None flagged for the current stage. |
| C4.1-C Worked examples: compute derivatives from first principles; interpret tangent slopes.                                                | Covered | Skill tree: Differentiation; main lesson card; Boss fight arena. | Secant->Tangent, Implicit Differentiation, Related Rates. | QuestionRunner derivative prompt, step derivation, and Calculus Boss differentiation bank. | None flagged for the current stage. |

#### C4.2 Rules for differentiation

| Leaf                                                                                                 | Status  | Taught in app                                                    | Widget                                                    | Questions                                                                                  | Gap / next action                   |
| ---------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| C4.2-H Theorems/formula family: constant, power, sum, product, quotient, and chain rules.            | Covered | Skill tree: Differentiation; main lesson card; Boss fight arena. | Secant->Tangent, Implicit Differentiation, Related Rates. | QuestionRunner derivative prompt, step derivation, and Calculus Boss differentiation bank. | None flagged for the current stage. |
| C4.2-C Worked examples: differentiate algebraic, trig, composite, product, and quotient expressions. | Covered | Skill tree: Differentiation; main lesson card; Boss fight arena. | Secant->Tangent, Implicit Differentiation, Related Rates. | QuestionRunner derivative prompt, step derivation, and Calculus Boss differentiation bank. | None flagged for the current stage. |

#### C4.3 Proofs of differentiation rules

| Leaf                                                                                                                           | Status  | Taught in app                               | Widget                               | Questions                           | Gap / next action                                                                |
| ------------------------------------------------------------------------------------------------------------------------------ | ------- | ------------------------------------------- | ------------------------------------ | ----------------------------------- | -------------------------------------------------------------------------------- |
| C4.3-P Proof topic: proofs of results in Section 4.2; derivations of rules from the derivative definition.                     | Partial | Skill tree: Differentiation; Stage 0 notes. | Step Derivation and Secant->Tangent. | Calculus Boss differentiation bank. | Add split-function differentiability, approximation, and stationary-point banks. |
| C4.3-H Theorem/proposition family: derivative of sin x from first principles and rational-power derivative rules where proved. | Partial | Skill tree: Differentiation; Stage 0 notes. | Step Derivation and Secant->Tangent. | Calculus Boss differentiation bank. | Add split-function differentiability, approximation, and stationary-point banks. |

#### C4.4 Implicit differentiation

| Leaf                                                                                          | Status  | Taught in app                                                    | Widget                                                    | Questions                                                                                  | Gap / next action                   |
| --------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| C4.4-T Topic: differentiating implicitly defined relations.                                   | Covered | Skill tree: Differentiation; main lesson card; Boss fight arena. | Secant->Tangent, Implicit Differentiation, Related Rates. | QuestionRunner derivative prompt, step derivation, and Calculus Boss differentiation bank. | None flagged for the current stage. |
| C4.4-C Worked examples: find dy/dx from implicit equations; tangent lines to implicit curves. | Covered | Skill tree: Differentiation; main lesson card; Boss fight arena. | Secant->Tangent, Implicit Differentiation, Related Rates. | QuestionRunner derivative prompt, step derivation, and Calculus Boss differentiation bank. | None flagged for the current stage. |

#### C4.5 Differentiation, continuity and split functions

| Leaf                                                                                                                                                                                                                         | Status | Taught in app                                                            | Widget    | Questions | Gap / next action                       |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------ | --------- | --------- | --------------------------------------- |
| C4.5-H Theorem/corollary family: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation. | Gap    | This differentiation subsection is inventoried but not yet mapped to UI. | None yet. | None yet. | Add a targeted lesson and question set. |
| C4.5-C Worked examples: test differentiability and continuity of piecewise/split functions.                                                                                                                                  | Gap    | This differentiation subsection is inventoried but not yet mapped to UI. | None yet. | None yet. | Add a targeted lesson and question set. |

#### C4.6 Function approximation

| Leaf                                                                                                             | Status  | Taught in app                               | Widget                               | Questions                           | Gap / next action                                                                |
| ---------------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------- | ------------------------------------ | ----------------------------------- | -------------------------------------------------------------------------------- |
| C4.6-T Topic: derivatives and function approximation; linear approximation and local tangent-line approximation. | Partial | Skill tree: Differentiation; Stage 0 notes. | Step Derivation and Secant->Tangent. | Calculus Boss differentiation bank. | Add split-function differentiability, approximation, and stationary-point banks. |
| C4.6-C Worked examples: approximate function values using derivatives.                                           | Partial | Skill tree: Differentiation; Stage 0 notes. | Step Derivation and Secant->Tangent. | Calculus Boss differentiation bank. | Add split-function differentiability, approximation, and stationary-point banks. |

#### C4.7 Rates of change

| Leaf                                                                                               | Status  | Taught in app                                                    | Widget                                                    | Questions                                                                                  | Gap / next action                   |
| -------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------- |
| C4.7-A Application: derivatives and rates of change, including related-rate style interpretations. | Covered | Skill tree: Differentiation; main lesson card; Boss fight arena. | Secant->Tangent, Implicit Differentiation, Related Rates. | QuestionRunner derivative prompt, step derivation, and Calculus Boss differentiation bank. | None flagged for the current stage. |
| C4.7-C Worked examples: translate physical/geometric rate statements into derivative equations.    | Covered | Skill tree: Differentiation; main lesson card; Boss fight arena. | Secant->Tangent, Implicit Differentiation, Related Rates. | QuestionRunner derivative prompt, step derivation, and Calculus Boss differentiation bank. | None flagged for the current stage. |

#### C4.8 Stationary points

| Leaf                                                                                                     | Status  | Taught in app                               | Widget                               | Questions                           | Gap / next action                                                                |
| -------------------------------------------------------------------------------------------------------- | ------- | ------------------------------------------- | ------------------------------------ | ----------------------------------- | -------------------------------------------------------------------------------- |
| C4.8-D Definitions: local maximum, local minimum and stationary points; critical point where introduced. | Partial | Skill tree: Differentiation; Stage 0 notes. | Step Derivation and Secant->Tangent. | Calculus Boss differentiation bank. | Add split-function differentiability, approximation, and stationary-point banks. |
| C4.8-H Theorem/formula family: derivative-zero necessary condition for interior extrema.                 | Partial | Skill tree: Differentiation; Stage 0 notes. | Step Derivation and Secant->Tangent. | Calculus Boss differentiation bank. | Add split-function differentiability, approximation, and stationary-point banks. |
| C4.8-C Worked examples: find and classify stationary points at an introductory level.                    | Partial | Skill tree: Differentiation; Stage 0 notes. | Step Derivation and Secant->Tangent. | Calculus Boss differentiation bank. | Add split-function differentiability, approximation, and stationary-point banks. |

#### C4.9 Maple notes

| Leaf                                                                                             | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ------------------------------------------------------------------------------------------------ | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| C4.9-A Application: Maple derivative syntax, implicit differentiation, and plotting derivatives. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### C4.P Problems for Chapter 4

| Leaf                                                                                                                                        | Status  | Taught in app                                                                                        | Widget                                                                     | Questions                                              | Gap / next action                                                                     |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| C4.P-Q Practice categories: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple. | Partial | Chapter practice category is represented by the current app topic shell and selected practice paths. | Secant->Tangent, Step Derivation, Implicit Differentiation, Related Rates. | Current demo and boss banks cover selected cases only. | Generate the full per-chapter problem bank from selected answers and worked examples. |

### C5. Mean Value Theorem and Applications

#### C5.1 Mean value theorem

| Leaf                                                                             | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| -------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.1-H Theorem: mean value theorem with continuity/differentiability hypotheses. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.1-C Worked examples: verify hypotheses and find/interpret MVT points.         | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.2 Proof of the mean value theorem

| Leaf                                                            | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| --------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.2-P Proof topic: Rolle-style auxiliary function proof.       | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.2-H Theorem: Rolle's theorem as the proof engine where used. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.3 Inequalities using MVT

| Leaf                                                                          | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| ----------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.3-A Application: proving inequalities by bounding derivatives.             | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.3-C Worked examples: choose functions and intervals to prove inequalities. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.4 Error bounds

| Leaf                                                             | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| ---------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.4-A Application: derivative-based approximation error bounds. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.4-C Worked examples: bound approximation errors.              | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.5 Sign of a derivative

| Leaf                                                                                                                                                                               | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.5-H Theorem/formula family: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.5-C Worked examples: determine monotonicity from f'.                                                                                                                            | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.6 Second derivative and applications

| Leaf                                                                                                                              | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| --------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.6-D Definitions: concavity and inflection behaviour where introduced.                                                          | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.6-H Theorem/lemma family: second derivative and applications; second derivative test; derivative-sign lemma used in the proof. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.6-C Worked examples: classify stationary points; use concavity.                                                                | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.7 Critical points, maxima and minima

| Leaf                                                                                                                              | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| --------------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.7-D Definitions: global maximum/minimum; local extrema; critical point.                                                        | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.7-H Theorem: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.7-C Worked examples: optimization on closed intervals and open domains.                                                        | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.8 Counting zeros

| Leaf                                                                            | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| ------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.8-A Application: use derivative/MVT reasoning to bound the number of roots.  | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.8-C Worked examples: prove functions have at most/exactly a number of zeros. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.9 Antiderivatives

| Leaf                                                                                                  | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| ----------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.9-D Definitions: antiderivative and family of primitives.                                          | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.9-H Theorem: any two antiderivatives of a continuous function on an interval differ by a constant. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.9-C Worked examples: find basic antiderivatives before formal integration.                         | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.10 L'Hopital's rule

| Leaf                                                                                          | Status | Taught in app                                                                 | Widget    | Questions | Gap / next action                                                 |
| --------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------------------- | --------- | --------- | ----------------------------------------------------------------- |
| C5.10-H Theorem: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions. | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |
| C5.10-C Worked examples: evaluate limits using L'Hopital and identify invalid uses.           | Gap    | Mean value theorem and applications are inventoried but not yet taught in UI. | None yet. | None yet. | Add MVT proof, inequality, error-bound, and optimisation widgets. |

#### C5.P Problems for Chapter 5

| Leaf                                                                                                                                                  | Status | Taught in app                                                                  | Widget    | Questions | Gap / next action                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------------------------ |
| C5.P-Q Practice categories: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital. | Gap    | Chapter practice category is inventoried but has no current app practice mode. | None yet. | None yet. | Generate a dedicated problem bank and connect it to boss fights and SRS. |

### C6. Inverse Functions

#### C6.1 Preliminary examples

| Leaf                                                                  | Status | Taught in app                                                      | Widget    | Questions | Gap / next action                                      |
| --------------------------------------------------------------------- | ------ | ------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------ |
| C6.1-T Topic: undoing functions and graphical intuition for inverses. | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |

#### C6.2 One-to-one functions

| Leaf                                                                                                                 | Status | Taught in app                                                      | Widget    | Questions | Gap / next action                                      |
| -------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------ |
| C6.2-D Definitions: one-to-one/injective function and horizontal-line test.                                          | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |
| C6.2-H Theorem/proposition family: horizontal line test; monotone increasing or decreasing functions are one-to-one. | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |
| C6.2-C Worked examples: test one-to-one behaviour and restrict domains.                                              | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |

#### C6.3 Inverse functions

| Leaf                                                                                                             | Status | Taught in app                                                      | Widget    | Questions | Gap / next action                                      |
| ---------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------ |
| C6.3-D Definitions: inverse function, inverse domain/range relationship, composition identity.                   | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |
| C6.3-H Theorem: a one-to-one function has a unique inverse with swapped domain/range and composition identities. | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |
| C6.3-C Worked examples: find inverse formulae and graph inverse functions.                                       | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |

#### C6.4 Inverse function theorem

| Leaf                                                                                          | Status | Taught in app                                                      | Widget    | Questions | Gap / next action                                      |
| --------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------ |
| C6.4-H Theorem: derivative of an inverse function and hypotheses for local inverse behaviour. | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |
| C6.4-C Worked examples: compute inverse derivatives without explicitly finding the inverse.   | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |

#### C6.5 Inverse trigonometric functions

| Leaf                                                                                                                                        | Status | Taught in app                                                      | Widget    | Questions | Gap / next action                                      |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------ |
| C6.5-D Definitions: arcsin, arccos, arctan and their restricted domains/ranges.                                                             | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |
| C6.5-H Theorem/formula family: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions. | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |
| C6.5-C Worked examples: evaluate inverse trig expressions and differentiate inverse trig functions.                                         | Gap    | Inverse function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add inverse-function theorem and inverse-trig lessons. |

#### C6.6 Maple notes

| Leaf                                                                | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| C6.6-A Application: Maple inverse-function and inverse-trig syntax. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### C6.P Problems for Chapter 6

| Leaf                                                                                                  | Status | Taught in app                                                                  | Widget    | Questions | Gap / next action                                                        |
| ----------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------------------------ |
| C6.P-Q Practice categories: injectivity, inverse functions, inverse derivatives, inverse trig, Maple. | Gap    | Chapter practice category is inventoried but has no current app practice mode. | None yet. | None yet. | Generate a dedicated problem bank and connect it to boss fights and SRS. |

### C7. Curve Sketching

#### C7.1 Cartesian curves

| Leaf                                                                                                                        | Status | Taught in app                                                     | Widget    | Questions | Gap / next action                                               |
| --------------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------- |
| C7.1-T Topic: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes. | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.1-D Definitions: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features.                | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.1-T Subtopic: checklist for sketching curves from a Cartesian equation.                                                  | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.1-T Subtopic: oblique asymptotes and long-run linear behaviour.                                                          | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.1-C Worked examples: sketch Cartesian curves from calculus data.                                                         | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |

#### C7.2 Parametric curves

| Leaf                                                                                                                    | Status | Taught in app                                                     | Widget    | Questions | Gap / next action                                               |
| ----------------------------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------- |
| C7.2-D Definitions: parametric curve; parameter; parametrisation of conics.                                             | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.2-T Subtopic: parametrisation of conic sections.                                                                     | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.2-T Subtopic: calculus and parametric curves.                                                                        | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.2-H Theorem/proposition family: dy/dx and higher derivative relationships for parametric curves.                     | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.2-A Application: cycloid and curve of fastest descent context.                                                       | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.2-C Worked examples: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids. | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |

#### C7.3 Polar curves

| Leaf                                                                                              | Status | Taught in app                                                     | Widget    | Questions | Gap / next action                                               |
| ------------------------------------------------------------------------------------------------- | ------ | ----------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------- |
| C7.3-D Definitions: polar coordinates; polar curve r=f(theta).                                    | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.3-T Subtopic: basic sketches of polar curves.                                                  | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.3-T Subtopic: sketching polar curves using calculus.                                           | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.3-H Theorem/formula family: Cartesian-polar conversion and calculus features for polar curves. | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |
| C7.3-C Worked examples: sketch basic polar curves; use calculus to analyze polar curves.          | Gap    | Curve sketching material is inventoried but not yet taught in UI. | None yet. | None yet. | Add Cartesian, parametric, and polar curve plotting challenges. |

#### C7.4 Maple notes

| Leaf                                                                            | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ------------------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| C7.4-A Application: Maple plotting for Cartesian, parametric, and polar curves. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### C7.P Problems for Chapter 7

| Leaf                                                                                                                                       | Status | Taught in app                                                                  | Widget    | Questions | Gap / next action                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------ | ------ | ------------------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------------------------ |
| C7.P-Q Practice categories: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple. | Gap    | Chapter practice category is inventoried but has no current app practice mode. | None yet. | None yet. | Generate a dedicated problem bank and connect it to boss fights and SRS. |

### C8. Integration

#### C8.1 Area and Riemann integral

| Leaf                                                                                                                             | Status  | Taught in app                             | Widget       | Questions                                                                      | Gap / next action                   |
| -------------------------------------------------------------------------------------------------------------------------------- | ------- | ----------------------------------------- | ------------ | ------------------------------------------------------------------------------ | ----------------------------------- |
| C8.1-D Definitions: area under a curve; partition; Riemann sum; Riemann integral; integrability.                                 | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.1-T Subtopic: area of regions with curved boundaries.                                                                         | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.1-T Subtopic: approximations of area using Riemann sums.                                                                      | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.1-T Subtopic: definition of area under the graph of a function and the Riemann integral.                                      | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.1-C Worked examples: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition. | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |

#### C8.2 Integration using Riemann sums

| Leaf                                                                                                | Status  | Taught in app                             | Widget       | Questions                                                                      | Gap / next action                   |
| --------------------------------------------------------------------------------------------------- | ------- | ----------------------------------------- | ------------ | ------------------------------------------------------------------------------ | ----------------------------------- |
| C8.2-H Theorem: bounded piecewise continuous functions on a closed interval are Riemann integrable. | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.2-C Worked examples: evaluate definite integrals as limits of Riemann sums.                      | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |

#### C8.3 Signed area

| Leaf                                                                                          | Status  | Taught in app                             | Widget       | Questions                                                                      | Gap / next action                   |
| --------------------------------------------------------------------------------------------- | ------- | ----------------------------------------- | ------------ | ------------------------------------------------------------------------------ | ----------------------------------- |
| C8.3-D Definitions: signed area and orientation relative to the x-axis.                       | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.3-C Worked examples: compute net signed area and separate positive/negative contributions. | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |

#### C8.4 Basic properties

| Leaf                                                                                                                                                        | Status  | Taught in app                           | Widget       | Questions                                   | Gap / next action                                                            |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------- | ------------ | ------------------------------------------- | ---------------------------------------------------------------------------- |
| C8.4-H Theorem/proposition family: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals. | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |
| C8.4-C Worked examples: simplify integrals using properties.                                                                                                | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |

#### C8.5 First fundamental theorem

| Leaf                                                                              | Status  | Taught in app                           | Widget       | Questions                                   | Gap / next action                                                            |
| --------------------------------------------------------------------------------- | ------- | --------------------------------------- | ------------ | ------------------------------------------- | ---------------------------------------------------------------------------- |
| C8.5-H Theorem: first fundamental theorem of calculus for accumulation functions. | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |
| C8.5-C Worked examples: differentiate functions defined by integrals.             | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |

#### C8.6 Second fundamental theorem

| Leaf                                                                                                                               | Status  | Taught in app                           | Widget       | Questions                                   | Gap / next action                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------- | ------------ | ------------------------------------------- | ---------------------------------------------------------------------------- |
| C8.6-H Theorem: second fundamental theorem of calculus/evaluation theorem.                                                         | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |
| C8.6-H Corollary: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration. | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |
| C8.6-C Worked examples: evaluate definite integrals using antiderivatives.                                                         | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |

#### C8.7 Indefinite integrals

| Leaf                                                                         | Status  | Taught in app                           | Widget       | Questions                                   | Gap / next action                                                            |
| ---------------------------------------------------------------------------- | ------- | --------------------------------------- | ------------ | ------------------------------------------- | ---------------------------------------------------------------------------- |
| C8.7-D Definitions: indefinite integral and constant of integration.         | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |
| C8.7-H Theorem/proposition family: linearity rules for indefinite integrals. | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |
| C8.7-C Worked examples: use basic antiderivative rules.                      | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |

#### C8.8 Substitution

| Leaf                                                                                                                                                                   | Status  | Taught in app                           | Widget       | Questions                                   | Gap / next action                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------- | ------------ | ------------------------------------------- | ---------------------------------------------------------------------------- |
| C8.8-H Theorem/proposition family: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities. | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |
| C8.8-C Worked examples: choose substitutions; change limits; evaluate substituted integrals.                                                                           | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |

#### C8.9 Integration by parts

| Leaf                                                         | Status  | Taught in app                           | Widget       | Questions                                   | Gap / next action                                                            |
| ------------------------------------------------------------ | ------- | --------------------------------------- | ------------ | ------------------------------------------- | ---------------------------------------------------------------------------- |
| C8.9-H Theorem/formula family: integration by parts formula. | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |
| C8.9-C Worked examples: choose u and dv; repeated parts.     | Partial | Skill tree: Integration; Stage 0 notes. | Riemann Sum. | No dedicated integration question bank yet. | Add FTC, substitution, parts, improper integral, and comparison-test drills. |

#### C8.10 Improper integrals

| Leaf                                                                                              | Status  | Taught in app                             | Widget       | Questions                                                                      | Gap / next action                   |
| ------------------------------------------------------------------------------------------------- | ------- | ----------------------------------------- | ------------ | ------------------------------------------------------------------------------ | ----------------------------------- |
| C8.10-D Definitions: improper integral over infinite intervals and with infinite discontinuities. | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.10-H Theorem/proposition family: convergence and divergence of p-integrals.                    | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.10-C Worked examples: determine convergence/divergence by limits.                              | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |

#### C8.11 Comparison tests

| Leaf                                                                            | Status  | Taught in app                             | Widget       | Questions                                                                      | Gap / next action                   |
| ------------------------------------------------------------------------------- | ------- | ----------------------------------------- | ------------ | ------------------------------------------------------------------------------ | ----------------------------------- |
| C8.11-H Theorems: comparison and limit-comparison tests for improper integrals. | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.11-C Worked examples: prove convergence/divergence using comparison.         | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |

#### C8.12 Functions defined by integrals

| Leaf                                                                                                 | Status  | Taught in app                             | Widget       | Questions                                                                      | Gap / next action                   |
| ---------------------------------------------------------------------------------------------------- | ------- | ----------------------------------------- | ------------ | ------------------------------------------------------------------------------ | ----------------------------------- |
| C8.12-A Application: functions defined by variable-limit integrals and their derivatives/properties. | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |
| C8.12-C Worked examples: analyze accumulation functions.                                             | Covered | Skill tree: Integration; Interactive Lab. | Riemann Sum. | Daily warmup can select mastered-topic integration once question bank expands. | None flagged for the current stage. |

#### C8.13 Maple notes

| Leaf                                                                                        | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| ------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| C8.13-A Application: Maple definite/indefinite integration and plotting integral functions. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### C8.P Problems for Chapter 8

| Leaf                                                                                                                                                                                                 | Status  | Taught in app                                                                                        | Widget       | Questions                                              | Gap / next action                                                                     |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ---------------------------------------------------------------------------------------------------- | ------------ | ------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| C8.P-Q Practice categories: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple. | Partial | Chapter practice category is represented by the current app topic shell and selected practice paths. | Riemann Sum. | Current demo and boss banks cover selected cases only. | Generate the full per-chapter problem bank from selected answers and worked examples. |

### C9. Logarithmic and Exponential Functions

#### C9.1 Powers and logarithms

| Leaf                                                                   | Status | Taught in app                                                                          | Widget    | Questions | Gap / next action                                                            |
| ---------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------------- |
| C9.1-T Topic: power laws and logarithm laws as calculus prerequisites. | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |

#### C9.2 Natural logarithm

| Leaf                                                                                                                                    | Status | Taught in app                                                                          | Widget    | Questions | Gap / next action                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------------- |
| C9.2-D Definitions: natural logarithm via integral/area viewpoint where introduced; domain/range.                                       | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |
| C9.2-H Theorem/proposition family: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links. | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |
| C9.2-C Worked examples: simplify logarithms and differentiate/integrate ln-related expressions.                                         | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |

#### C9.3 Exponential function

| Leaf                                                                                                                                | Status | Taught in app                                                                          | Widget    | Questions | Gap / next action                                                            |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------------- |
| C9.3-D Definitions: exponential as inverse of ln; e^x.                                                                              | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |
| C9.3-H Theorem/proposition family: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x. | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |
| C9.3-C Worked examples: differentiate and integrate exponentials.                                                                   | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |

#### C9.4 Other bases

| Leaf                                                                                                              | Status | Taught in app                                                                          | Widget    | Questions | Gap / next action                                                            |
| ----------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------------- |
| C9.4-D Definitions: exponentials and logarithms with other bases, including irrational powers and log_b(x).       | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |
| C9.4-H Theorem/proposition family: a^x and log_a(x) definitions, laws, change of base, and differentiation rules. | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |
| C9.4-C Worked examples: change base and differentiate other-base exponential/log functions.                       | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |

#### C9.5 Integration and ln

| Leaf                                                        | Status | Taught in app                                                                          | Widget    | Questions | Gap / next action                                                            |
| ----------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------------- |
| C9.5-C Worked examples: integrate forms leading to ln\|u\|. | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |

#### C9.6 Logarithmic differentiation

| Leaf                                                                                                                            | Status | Taught in app                                                                          | Widget    | Questions | Gap / next action                                                            |
| ------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------------- |
| C9.6-C Worked examples: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions. | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |

#### C9.7 Indeterminate powers

| Leaf                                                                                                                               | Status | Taught in app                                                                          | Widget    | Questions | Gap / next action                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------ | -------------------------------------------------------------------------------------- | --------- | --------- | ---------------------------------------------------------------------------- |
| C9.7-A Application: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials. | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |
| C9.7-C Worked examples: evaluate indeterminate power limits.                                                                       | Gap    | Logarithmic and exponential function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add ln/exp derivation, integration, and logarithmic differentiation lessons. |

#### C9.P Problems for Chapter 9

| Leaf                                                                                                                                    | Status | Taught in app                                                                  | Widget    | Questions | Gap / next action                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------------------------ |
| C9.P-Q Practice categories: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers. | Gap    | Chapter practice category is inventoried but has no current app practice mode. | None yet. | None yet. | Generate a dedicated problem bank and connect it to boss fights and SRS. |

### C10. Hyperbolic Functions

#### C10.1 Hyperbolic sine and cosine

| Leaf                                                                                             | Status | Taught in app                                                         | Widget    | Questions | Gap / next action                                                     |
| ------------------------------------------------------------------------------------------------ | ------ | --------------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------------- |
| C10.1-D Definitions: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials. | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |
| C10.1-H Theorem/proposition family: basic cosh/sinh properties and graph behaviour.              | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |
| C10.1-C Worked examples: evaluate and graph sinh/cosh.                                           | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |

#### C10.2 Other hyperbolic functions

| Leaf                                                                   | Status | Taught in app                                                         | Widget    | Questions | Gap / next action                                                     |
| ---------------------------------------------------------------------- | ------ | --------------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------------- |
| C10.2-D Definitions: tanh, coth, sech, csch.                           | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |
| C10.2-C Worked examples: manipulate and evaluate hyperbolic functions. | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |

#### C10.3 Hyperbolic identities

| Leaf                                                                                                  | Status | Taught in app                                                         | Widget    | Questions | Gap / next action                                                     |
| ----------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------------- |
| C10.3-H Theorem/formula family: hyperbolic identities and analogies/differences from trig identities. | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |
| C10.3-C Worked examples: prove and use hyperbolic identities.                                         | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |

#### C10.4 Hyperbolic derivatives and integrals

| Leaf                                                                                                 | Status | Taught in app                                                         | Widget    | Questions | Gap / next action                                                     |
| ---------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------------- |
| C10.4-H Theorem/formula family: hyperbolic derivatives and integrals table for hyperbolic functions. | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |
| C10.4-C Worked examples: differentiate and integrate hyperbolic expressions.                         | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |

#### C10.5 Inverse hyperbolic functions

| Leaf                                                                                                                                         | Status | Taught in app                                                         | Widget    | Questions | Gap / next action                                                     |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------------- |
| C10.5-D Definitions: inverse hyperbolic functions and logarithmic forms.                                                                     | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |
| C10.5-H Theorem/proposition family: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions. | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |
| C10.5-C Worked examples: evaluate, rewrite, and differentiate inverse hyperbolic functions.                                                  | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |

#### C10.6 Integration leading to inverse hyperbolic functions

| Leaf                                                                                    | Status | Taught in app                                                         | Widget    | Questions | Gap / next action                                                     |
| --------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------------- |
| C10.6-C Worked examples: recognize integrals that produce inverse hyperbolic functions. | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |

#### C10.7 Hyperbolic formula summary

| Leaf                                                                                       | Status | Taught in app                                                         | Widget    | Questions | Gap / next action                                                     |
| ------------------------------------------------------------------------------------------ | ------ | --------------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------------- |
| C10.7-T Topic: consolidated identity, derivative, integral, and inverse formula reference. | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |

#### C10.8 Catenary appendix

| Leaf                                                                                                            | Status | Taught in app                                                         | Widget    | Questions | Gap / next action                                                     |
| --------------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------------------------------------- | --------- | --------- | --------------------------------------------------------------------- |
| C10.8-A Application: catenary as a hyperbolic-cosine model.                                                     | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |
| C10.8-H Theorem/lemma family: catenary equation theorem and supporting arc-length/differential-equation lemmas. | Gap    | Hyperbolic function material is inventoried but not yet taught in UI. | None yet. | None yet. | Add hyperbolic identities, inverse functions, and integration drills. |

#### C10.9 Maple notes

| Leaf                                                                                         | Status | Taught in app                                           | Widget    | Questions | Gap / next action                                       |
| -------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------- | --------- | --------- | ------------------------------------------------------- |
| C10.9-A Application: Maple syntax for hyperbolic functions and inverse hyperbolic functions. | Gap    | Maple command work is reserved for the stretch sandbox. | None yet. | None yet. | Stretch: Maple-style command sandbox backed by math.js. |

#### C10.P Problems for Chapter 10

| Leaf                                                                                                                                    | Status | Taught in app                                                                  | Widget    | Questions | Gap / next action                                                        |
| --------------------------------------------------------------------------------------------------------------------------------------- | ------ | ------------------------------------------------------------------------------ | --------- | --------- | ------------------------------------------------------------------------ |
| C10.P-Q Practice categories: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple. | Gap    | Chapter practice category is inventoried but has no current app practice mode. | None yet. | None yet. | Generate a dedicated problem bank and connect it to boss fights and SRS. |

### R1. Prerequisite algebra and calculus revision

#### C10.P Problems for Chapter 10

| Leaf                                                                                                                                                | Status  | Taught in app                                                                           | Widget                                                            | Questions                                    | Gap / next action                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------- | -------------------------------------------- | -------------------------------------------------------------------- |
| R1-Q Inequalities and absolute values: sketch regions, solve polynomial/rational/absolute inequalities.                                             | Gap     | Revision problem category is inventoried but not yet surfaced as its own practice mode. | None yet.                                                         | None yet.                                    | Add a generated revision bank with answer validation.                |
| R2-Q Trigonometry: exact values, compound/double-angle formulae, amplitude/period, single-sine form.                                                | Gap     | Revision problem category is inventoried but not yet surfaced as its own practice mode. | None yet.                                                         | None yet.                                    | Add a generated revision bank with answer validation.                |
| R3-Q Functions: domain/range, graph sketching, split functions, tangent identity.                                                                   | Gap     | Revision problem category is inventoried but not yet surfaced as its own practice mode. | None yet.                                                         | None yet.                                    | Add a generated revision bank with answer validation.                |
| R4-Q Limits of rational functions: evaluate finite and infinite rational limits.                                                                    | Partial | Revision item is adjacent to current limits, differentiation, and integration widgets.  | Limit Explorer, Secant->Tangent, Step Derivation, or Riemann Sum. | Boss and demo questions cover only a subset. | Generate a dedicated revision warmup bank from the revision answers. |
| R5-Q Simple differentiation: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions.                                     | Partial | Revision item is adjacent to current limits, differentiation, and integration widgets.  | Limit Explorer, Secant->Tangent, Step Derivation, or Riemann Sum. | Boss and demo questions cover only a subset. | Generate a dedicated revision warmup bank from the revision answers. |
| R6-Q Tangents and normals: compute tangent/normal equations from derivatives.                                                                       | Partial | Revision item is adjacent to current limits, differentiation, and integration widgets.  | Limit Explorer, Secant->Tangent, Step Derivation, or Riemann Sum. | Boss and demo questions cover only a subset. | Generate a dedicated revision warmup bank from the revision answers. |
| R7-Q Stationary points: locate and classify stationary points.                                                                                      | Gap     | Revision problem category is inventoried but not yet surfaced as its own practice mode. | None yet.                                                         | None yet.                                    | Add a generated revision bank with answer validation.                |
| R8-Q Integration: basic antiderivatives and definite integrals.                                                                                     | Partial | Revision item is adjacent to current limits, differentiation, and integration widgets.  | Limit Explorer, Secant->Tangent, Step Derivation, or Riemann Sum. | Boss and demo questions cover only a subset. | Generate a dedicated revision warmup bank from the revision answers. |
| R9-Q Integration by substitution: choose substitutions and evaluate.                                                                                | Partial | Revision item is adjacent to current limits, differentiation, and integration widgets.  | Limit Explorer, Secant->Tangent, Step Derivation, or Riemann Sum. | Boss and demo questions cover only a subset. | Generate a dedicated revision warmup bank from the revision answers. |
| R10-Q Area and volume: areas under/between curves and volumes where included.                                                                       | Partial | Revision item is adjacent to current limits, differentiation, and integration widgets.  | Limit Explorer, Secant->Tangent, Step Derivation, or Riemann Sum. | Boss and demo questions cover only a subset. | Generate a dedicated revision warmup bank from the revision answers. |
| R11-Q Logarithms: simplify and solve logarithmic expressions/equations.                                                                             | Gap     | Revision problem category is inventoried but not yet surfaced as its own practice mode. | None yet.                                                         | None yet.                                    | Add a generated revision bank with answer validation.                |
| R12-Q Remainder theorem: use polynomial division/remainders.                                                                                        | Gap     | Revision problem category is inventoried but not yet surfaced as its own practice mode. | None yet.                                                         | None yet.                                    | Add a generated revision bank with answer validation.                |
| R13-Q Binomial theorem: expand and identify binomial coefficients/terms.                                                                            | Gap     | Revision problem category is inventoried but not yet surfaced as its own practice mode. | None yet.                                                         | None yet.                                    | Add a generated revision bank with answer validation.                |
| R14-C Answers for Revision Questions: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation. | Gap     | Revision problem category is inventoried but not yet surfaced as its own practice mode. | None yet.                                                         | None yet.                                    | Add a generated revision bank with answer validation.                |
