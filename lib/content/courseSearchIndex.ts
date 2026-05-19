import type { ContentQualityStatus } from "./types";

export interface CourseSearchIndexEntry {
  id: string;
  leafKey: string;
  topicId: string;
  chapterCode: string;
  code: string;
  title: string;
  contentType: string;
  widgetKey: string;
  qualityStatus: ContentQualityStatus;
}

export const fullCourseSearchIndex: CourseSearchIndexEntry[] = [
  {
    id: "A0.1-A#001",
    leafKey: "A0.1-A#001",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A0",
    code: "A0.1-A",
    title:
      "Application: algebra preface guidance on pacing, lecture/tutorial use, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, Maple expectations, and the Moodle syllabus caveat.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "reviewed-reference"
  },
  {
    id: "A0.1-A#002",
    leafKey: "A0.1-A#002",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A0",
    code: "A0.1-A",
    title:
      "Application: algebra problem schedule and problem-marker system, including [R] recommended/basic problems, [H] harder problems, [X] MATH1141-only problems, [V] video solution markers, and [M] Maple-required problems.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "reviewed-reference"
  },
  {
    id: "A0.2-C#003",
    leafKey: "A0.2-C#003",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A0",
    code: "A0.2-C",
    title:
      "Worked examples: selected-answer back matter for Algebra Chapters 1-5 as validation data for generated practice questions and solution checking.",
    contentType: "computation",
    widgetKey: "active-recall",
    qualityStatus: "reviewed-reference"
  },
  {
    id: "A1.1-T#004",
    leafKey: "A1.1-T#004",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.1-T",
    title:
      "Topic: scalar versus vector quantities; magnitude and direction; geometric vector notation.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.1-T#005",
    leafKey: "A1.1-T#005",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.1-T",
    title:
      "Subtopic: geometric vectors as the notes' first model of vectors before the algebraic R^n definition.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.1-T#006",
    leafKey: "A1.1-T#006",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.1-T",
    title:
      "Subtopic: two-dimensional vector quantities, bearings, component resolution, and displacement applications.",
    contentType: "application",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.1-D#007",
    leafKey: "A1.1-D#007",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.1-D",
    title:
      "Definitions: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.1-C#008",
    leafKey: "A1.1-C#008",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.1-C",
    title:
      "Worked examples: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems.",
    contentType: "computation",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-T#009",
    leafKey: "A1.2-T#009",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.2-T",
    title:
      "Topic: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-T#010",
    leafKey: "A1.2-T#010",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.2-T",
    title:
      "Subtopic: vectors in R^2 and agreement between coordinate vectors and geometric vectors.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-T#011",
    leafKey: "A1.2-T#011",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.2-T",
    title:
      "Subtopic: vectors in R^n, including higher-dimensional coordinates and component notation.",
    contentType: "definition",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-D#012",
    leafKey: "A1.2-D#012",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.2-D",
    title:
      "Definitions: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-H#013",
    leafKey: "A1.2-H#013",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.2-H",
    title:
      "Theorem/proposition family: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n.",
    contentType: "theorem",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-C#014",
    leafKey: "A1.2-C#014",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.2-C",
    title:
      "Worked examples: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-T#015",
    leafKey: "A1.3-T#015",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.3-T",
    title:
      "Topic: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-T#016",
    leafKey: "A1.3-T#016",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.3-T",
    title:
      "Subtopic: two-dimensional analytic geometry with coordinates and displacement vectors.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-T#017",
    leafKey: "A1.3-T#017",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.3-T",
    title:
      "Subtopic: three-dimensional analytic geometry with position vectors and coordinate displacement.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-T#018",
    leafKey: "A1.3-T#018",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.3-T",
    title:
      "Subtopic: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance.",
    contentType: "definition",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-D#019",
    leafKey: "A1.3-D#019",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.3-D",
    title:
      "Definitions: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-C#020",
    leafKey: "A1.3-C#020",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.3-C",
    title:
      "Worked examples: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-T#021",
    leafKey: "A1.4-T#021",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.4-T",
    title:
      "Topic: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-T#022",
    leafKey: "A1.4-T#022",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.4-T",
    title:
      "Subtopic: lines in R^2, including parametric vector form and Cartesian form conversion.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-T#023",
    leafKey: "A1.4-T#023",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.4-T",
    title:
      "Subtopic: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-T#024",
    leafKey: "A1.4-T#024",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.4-T",
    title:
      "Subtopic: lines through two given points in R^n, using point-difference direction vectors.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-D#025",
    leafKey: "A1.4-D#025",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.4-D",
    title:
      "Definitions: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-C#026",
    leafKey: "A1.4-C#026",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.4-C",
    title:
      "Worked examples: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-T#027",
    leafKey: "A1.5-T#027",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.5-T",
    title:
      "Topic: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-T#028",
    leafKey: "A1.5-T#028",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.5-T",
    title:
      "Subtopic: linear combination and span as the language for constructing planes.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-T#029",
    leafKey: "A1.5-T#029",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.5-T",
    title: "Subtopic: parametric vector form of a plane.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-T#030",
    leafKey: "A1.5-T#030",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.5-T",
    title: "Subtopic: Cartesian form of a plane in R^3.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-D#031",
    leafKey: "A1.5-D#031",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.5-D",
    title:
      "Definitions: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-H#032",
    leafKey: "A1.5-H#032",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.5-H",
    title:
      "Theorem: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin.",
    contentType: "theorem",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-C#033",
    leafKey: "A1.5-C#033",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.5-C",
    title:
      "Worked examples: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.6-A#034",
    leafKey: "A1.6-A#034",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.6-A",
    title:
      "Application: Maple vector syntax for creating vectors, vector operations, lines, and planes.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.6-C#035",
    leafKey: "A1.6-C#035",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.6-C",
    title:
      "Worked examples: use Maple-style commands to calculate vector arithmetic and geometry outputs.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.P-Q#036",
    leafKey: "A1.P-Q#036",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A1",
    code: "A1.P-Q",
    title:
      "Practice categories: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.1-T#037",
    leafKey: "A2.1-T#037",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.1-T",
    title: "Topic: vector norm as length in R^n and geometric distance.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.1-C#038",
    leafKey: "A2.1-C#038",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.1-C",
    title: "Worked examples: compute vector lengths; interpret length geometrically.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.2-T#039",
    leafKey: "A2.2-T#039",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.2-T",
    title:
      "Topic: dot product definition, arithmetic properties, and angle interpretation.",
    contentType: "definition",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.2-D#040",
    leafKey: "A2.2-D#040",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.2-D",
    title:
      "Definitions: dot product of two vectors in R^n; angle between non-zero vectors.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.2-H#041",
    leafKey: "A2.2-H#041",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.2-H",
    title:
      "Theorem/proposition family: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.2-C#042",
    leafKey: "A2.2-C#042",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.2-C",
    title:
      "Worked examples: calculate dot products; use dot product to find angles; verify dot product identities.",
    contentType: "computation",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-T#043",
    leafKey: "A2.3-T#043",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.3-T",
    title:
      "Topic: orthogonal vectors, projections, resolving components, and distances to lines.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-T#044",
    leafKey: "A2.3-T#044",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.3-T",
    title: "Subtopic: applications of the dot product to orthogonality and projection.",
    contentType: "application",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-T#045",
    leafKey: "A2.3-T#045",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.3-T",
    title: "Subtopic: orthogonality of vectors and basis-vector orthogonality.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-T#046",
    leafKey: "A2.3-T#046",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.3-T",
    title:
      "Subtopic: distance between a point and a line in R^3 via perpendicular components.",
    contentType: "application",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-D#047",
    leafKey: "A2.3-D#047",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.3-D",
    title:
      "Definitions: orthogonality; scalar projection; vector projection; point-line distance in R^3.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-H#048",
    leafKey: "A2.3-H#048",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.3-H",
    title:
      "Theorem/proposition family: projection uniqueness as the vector parallel to b whose residual is orthogonal to b.",
    contentType: "theorem",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-C#049",
    leafKey: "A2.3-C#049",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.3-C",
    title:
      "Worked examples: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-T#050",
    leafKey: "A2.4-T#050",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.4-T",
    title:
      "Topic: cross product definition, properties, orientation, and geometric meaning.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-T#051",
    leafKey: "A2.4-T#051",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.4-T",
    title: "Subtopic: arithmetic properties of the cross product.",
    contentType: "theorem",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-T#052",
    leafKey: "A2.4-T#052",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.4-T",
    title:
      "Subtopic: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle.",
    contentType: "theorem",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-T#053",
    leafKey: "A2.4-T#053",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.4-T",
    title: "Subtopic: areas of parallelograms and triangles from cross products.",
    contentType: "application",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-D#054",
    leafKey: "A2.4-D#054",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.4-D",
    title: "Definitions: cross product in R^3; right-hand orientation; area vector.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-H#055",
    leafKey: "A2.4-H#055",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.4-H",
    title:
      "Theorem/proposition family: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae.",
    contentType: "theorem",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-C#056",
    leafKey: "A2.4-C#056",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.4-C",
    title:
      "Worked examples: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.5-T#057",
    leafKey: "A2.5-T#057",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.5-T",
    title: "Topic: scalar triple product and signed/absolute volume.",
    contentType: "application",
    widgetKey: "scalar-triple-volume",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.5-D#058",
    leafKey: "A2.5-D#058",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.5-D",
    title: "Definitions: scalar triple product; parallelepiped volume.",
    contentType: "definition",
    widgetKey: "scalar-triple-volume",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.5-C#059",
    leafKey: "A2.5-C#059",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.5-C",
    title:
      "Worked examples: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity.",
    contentType: "computation",
    widgetKey: "scalar-triple-volume",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-T#060",
    leafKey: "A2.6-T#060",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.6-T",
    title:
      "Topic: normal vectors, Cartesian plane equations, and point-plane distances.",
    contentType: "definition",
    widgetKey: "point-plane-distance",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-T#061",
    leafKey: "A2.6-T#061",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.6-T",
    title:
      "Subtopic: equations of planes in R^3 from points, normal vectors, and spanning directions.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-T#062",
    leafKey: "A2.6-T#062",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.6-T",
    title: "Subtopic: distance between a point and a plane in R^3.",
    contentType: "application",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-D#063",
    leafKey: "A2.6-D#063",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.6-D",
    title:
      "Definitions: plane equation via normal vector; distance from point to plane.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-C#064",
    leafKey: "A2.6-C#064",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.6-C",
    title:
      "Worked examples: construct plane equations from points/vectors; convert plane data; compute point-plane distance.",
    contentType: "computation",
    widgetKey: "point-plane-distance",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.7-A#065",
    leafKey: "A2.7-A#065",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.7-A",
    title:
      "Application: Maple commands for dot products, cross products, projections, plane equations, and distances.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.7-C#066",
    leafKey: "A2.7-C#066",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.7-C",
    title: "Worked examples: Maple-assisted vector geometry computations.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.P-Q#067",
    leafKey: "A2.P-Q#067",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A2",
    code: "A2.P-Q",
    title:
      "Practice categories: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.1-T#068",
    leafKey: "A3.1-T#068",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.1-T",
    title:
      "Topic: review of number systems N, Z, Q, R, C and the motivation for extending number systems.",
    contentType: "definition",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.1-D#069",
    leafKey: "A3.1-D#069",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.1-D",
    title:
      "Definitions: nested number systems; closure motivation for complex numbers.",
    contentType: "definition",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.2-T#070",
    leafKey: "A3.2-T#070",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.2-T",
    title: "Topic: imaginary unit and standard complex form.",
    contentType: "definition",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.2-D#071",
    leafKey: "A3.2-D#071",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.2-D",
    title: "Definitions: i with i^2 = -1; complex number a + bi.",
    contentType: "definition",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.2-C#072",
    leafKey: "A3.2-C#072",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.2-C",
    title: "Worked examples: identify real and imaginary parts; rewrite powers of i.",
    contentType: "computation",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.3-T#073",
    leafKey: "A3.3-T#073",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.3-T",
    title:
      "Topic: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules.",
    contentType: "definition",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.3-H#074",
    leafKey: "A3.3-H#074",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.3-H",
    title:
      "Theorem/proposition family: [X] addition and multiplication laws for complex numbers.",
    contentType: "theorem",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.3-C#075",
    leafKey: "A3.3-C#075",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.3-C",
    title:
      "Worked examples: simplify complex arithmetic; divide by complex numbers using conjugates.",
    contentType: "computation",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.4-D#076",
    leafKey: "A3.4-D#076",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.4-D",
    title:
      "Definitions: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities.",
    contentType: "definition",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.4-H#077",
    leafKey: "A3.4-H#077",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.4-H",
    title:
      "Theorem/proposition family: equality of complex numbers by equality of real and imaginary parts.",
    contentType: "theorem",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.4-C#078",
    leafKey: "A3.4-C#078",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.4-C",
    title:
      "Worked examples: manipulate conjugates; solve equations using real/imaginary parts.",
    contentType: "computation",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.5-T#079",
    leafKey: "A3.5-T#079",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.5-T",
    title: "Topic: the Argand diagram and complex numbers as plane points/vectors.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.5-D#080",
    leafKey: "A3.5-D#080",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.5-D",
    title: "Definitions: Argand diagram; real axis; imaginary axis.",
    contentType: "definition",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.5-C#081",
    leafKey: "A3.5-C#081",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.5-C",
    title:
      "Worked examples: plot complex numbers and geometric operations in the complex plane.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.6-D#082",
    leafKey: "A3.6-D#082",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.6-D",
    title:
      "Definitions: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument.",
    contentType: "definition",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.6-C#083",
    leafKey: "A3.6-C#083",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.6-C",
    title:
      "Worked examples: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices.",
    contentType: "computation",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.7-H#084",
    leafKey: "A3.7-H#084",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.7-H",
    title:
      "Theorem/formula family: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity.",
    contentType: "theorem",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.7-C#085",
    leafKey: "A3.7-C#085",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.7-C",
    title:
      "Worked examples: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots.",
    contentType: "computation",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.8-A#086",
    leafKey: "A3.8-A#086",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.8-A",
    title:
      "Application: derive and use trigonometric identities from complex exponentials/polar form.",
    contentType: "application",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.8-C#087",
    leafKey: "A3.8-C#087",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.8-C",
    title:
      "Worked examples: express powers of sine/cosine; derive multiple-angle identities.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.9-A#088",
    leafKey: "A3.9-A#088",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.9-A",
    title: "Application: complex loci as circles, lines, rays, sectors, and regions.",
    contentType: "application",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.9-C#089",
    leafKey: "A3.9-C#089",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.9-C",
    title:
      "Worked examples: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-T#090",
    leafKey: "A3.10-T#090",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.10-T",
    title:
      "Topic: roots, factors, polynomial division/factorisation, and real-coefficient constraints.",
    contentType: "definition",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-T#091",
    leafKey: "A3.10-T#091",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.10-T",
    title: "Subtopic: roots and factors of polynomials.",
    contentType: "definition",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-T#092",
    leafKey: "A3.10-T#092",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.10-T",
    title: "Subtopic: factorisation of polynomials with real coefficients.",
    contentType: "theorem",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-H#093",
    leafKey: "A3.10-H#093",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.10-H",
    title:
      "Theorem/proposition family: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors.",
    contentType: "theorem",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-C#094",
    leafKey: "A3.10-C#094",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.10-C",
    title:
      "Worked examples: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs.",
    contentType: "computation",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.11-P#095",
    leafKey: "A3.11-P#095",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.11-P",
    title:
      "Proof topic: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns.",
    contentType: "proof",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.11-C#096",
    leafKey: "A3.11-C#096",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.11-C",
    title: "Worked examples: prove formulae by induction.",
    contentType: "computation",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.12-H#097",
    leafKey: "A3.12-H#097",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.12-H",
    title:
      "Theorem: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use.",
    contentType: "theorem",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.12-C#098",
    leafKey: "A3.12-C#098",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.12-C",
    title:
      "Worked examples: expand binomials; identify coefficients; use binomial theorem in complex-number calculations.",
    contentType: "computation",
    widgetKey: "complex-roots-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.13-A#099",
    leafKey: "A3.13-A#099",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.13-A",
    title:
      "Application: Maple syntax for complex arithmetic, polar form, roots, and plotting.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.P-Q#100",
    leafKey: "A3.P-Q#100",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A3",
    code: "A3.P-Q",
    title:
      "Practice categories: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.1-T#101",
    leafKey: "A4.1-T#101",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.1-T",
    title: "Topic: linear equations, unknowns, coefficients, and solution sets.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.1-D#102",
    leafKey: "A4.1-D#102",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.1-D",
    title: "Definitions: linear equation; solution; system of equations.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.1-C#103",
    leafKey: "A4.1-C#103",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.1-C",
    title:
      "Worked examples: classify and solve small systems; interpret solution sets.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.2-D#104",
    leafKey: "A4.2-D#104",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.2-D",
    title:
      "Definitions: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.2-C#105",
    leafKey: "A4.2-C#105",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.2-C",
    title: "Worked examples: translate between systems and augmented matrices.",
    contentType: "computation",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.3-D#106",
    leafKey: "A4.3-D#106",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.3-D",
    title:
      "Definitions: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems.",
    contentType: "definition",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.3-H#107",
    leafKey: "A4.3-H#107",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.3-H",
    title:
      "Theorem/proposition family: elementary row operations preserve the solution set of a linear system.",
    contentType: "theorem",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.3-C#108",
    leafKey: "A4.3-C#108",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.3-C",
    title: "Worked examples: apply row operations while preserving solution sets.",
    contentType: "computation",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.4-D#109",
    leafKey: "A4.4-D#109",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.4-D",
    title:
      "Definitions: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution.",
    contentType: "definition",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.4-T#110",
    leafKey: "A4.4-T#110",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.4-T",
    title:
      "Subtopic: Gaussian elimination from an augmented matrix to row-echelon form.",
    contentType: "computation",
    widgetKey: "parameter-gaussian-trainer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.4-T#111",
    leafKey: "A4.4-T#111",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.4-T",
    title: "Subtopic: transformation to reduced row-echelon form.",
    contentType: "computation",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.4-C#112",
    leafKey: "A4.4-C#112",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.4-C",
    title:
      "Worked examples: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems.",
    contentType: "computation",
    widgetKey: "parameter-gaussian-trainer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.5-H#113",
    leafKey: "A4.5-H#113",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.5-H",
    title:
      "Theorem/proposition family: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions.",
    contentType: "theorem",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.5-C#114",
    leafKey: "A4.5-C#114",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.5-C",
    title: "Worked examples: diagnose consistency from echelon form.",
    contentType: "computation",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.6-T#115",
    leafKey: "A4.6-T#115",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.6-T",
    title: "Topic: parameter-dependent right-hand sides and consistency conditions.",
    contentType: "definition",
    widgetKey: "parameter-gaussian-trainer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.6-C#116",
    leafKey: "A4.6-C#116",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.6-C",
    title: "Worked examples: find conditions on b for solvability.",
    contentType: "computation",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.7-H#117",
    leafKey: "A4.7-H#117",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.7-H",
    title:
      "Theorem/proposition family: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution.",
    contentType: "theorem",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.7-C#118",
    leafKey: "A4.7-C#118",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.7-C",
    title:
      "Worked examples: express general solution sets and relate Ax = b to Ax = 0.",
    contentType: "computation",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.8-A#119",
    leafKey: "A4.8-A#119",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.8-A",
    title:
      "Applications: geometry, chemical engineering mixture/balance problems, and economics/input-output problems.",
    contentType: "application",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.8-C#120",
    leafKey: "A4.8-C#120",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.8-C",
    title:
      "Worked examples: model real scenarios as linear systems and interpret solution parameters.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.9-A#121",
    leafKey: "A4.9-A#121",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.9-A",
    title:
      "Application: Maple commands for augmented matrices, row reduction, and solving systems.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.P-Q#122",
    leafKey: "A4.P-Q#122",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A4",
    code: "A4.P-Q",
    title:
      "Practice categories: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-D#123",
    leafKey: "A5.1-D#123",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.1-D",
    title:
      "Definitions: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix.",
    contentType: "definition",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-T#124",
    leafKey: "A5.1-T#124",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.1-T",
    title: "Subtopic: matrix multiplication and compatible dimensions.",
    contentType: "computation",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-T#125",
    leafKey: "A5.1-T#125",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.1-T",
    title: "Subtopic: matrix arithmetic and systems of linear equations.",
    contentType: "application",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-H#126",
    leafKey: "A5.1-H#126",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.1-H",
    title:
      "Theorem/proposition family: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid.",
    contentType: "theorem",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-C#127",
    leafKey: "A5.1-C#127",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.1-C",
    title:
      "Worked examples: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products.",
    contentType: "computation",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.2-D#128",
    leafKey: "A5.2-D#128",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.2-D",
    title:
      "Definitions: transpose of a matrix; symmetric matrix; skew-symmetric matrix.",
    contentType: "definition",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.2-T#129",
    leafKey: "A5.2-T#129",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.2-T",
    title:
      "Subtopic: uses of transposes in dot products, products, and symmetry checks.",
    contentType: "application",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.2-H#130",
    leafKey: "A5.2-H#130",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.2-H",
    title:
      "Theorem/proposition family: transpose of a transpose; transpose properties for sums, scalar multiples, and products.",
    contentType: "theorem",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.2-C#131",
    leafKey: "A5.2-C#131",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.2-C",
    title: "Worked examples: calculate transposes; use transpose identities.",
    contentType: "computation",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-D#132",
    leafKey: "A5.3-D#132",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.3-D",
    title:
      "Definitions: inverse of a matrix; left inverse; right inverse; invertible/singular matrix.",
    contentType: "definition",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-T#133",
    leafKey: "A5.3-T#133",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.3-T",
    title:
      "Subtopic: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product.",
    contentType: "theorem",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-T#134",
    leafKey: "A5.3-T#134",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.3-T",
    title: "Subtopic: calculating the inverse of a matrix by row-reducing (A | I).",
    contentType: "computation",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-T#135",
    leafKey: "A5.3-T#135",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.3-T",
    title: "Subtopic: inverse of a 2 x 2 matrix.",
    contentType: "theorem",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-T#136",
    leafKey: "A5.3-T#136",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.3-T",
    title:
      "Subtopic: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable.",
    contentType: "application",
    widgetKey: "parameter-gaussian-trainer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-H#137",
    leafKey: "A5.3-H#137",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.3-H",
    title:
      "Theorems/proposition family: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b.",
    contentType: "theorem",
    widgetKey: "parameter-gaussian-trainer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-C#138",
    leafKey: "A5.3-C#138",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.3-C",
    title:
      "Worked examples: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses.",
    contentType: "computation",
    widgetKey: "parameter-gaussian-trainer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-D#139",
    leafKey: "A5.4-D#139",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.4-D",
    title:
      "Definitions: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used.",
    contentType: "definition",
    widgetKey: "scalar-triple-volume",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-T#140",
    leafKey: "A5.4-T#140",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.4-T",
    title:
      "Subtopic: definition of a determinant through minors and recursive expansion.",
    contentType: "definition",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-T#141",
    leafKey: "A5.4-T#141",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.4-T",
    title:
      "Subtopic: properties of determinants, including row-operation effects and determinant of a product.",
    contentType: "theorem",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-T#142",
    leafKey: "A5.4-T#142",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.4-T",
    title:
      "Subtopic: efficient numerical evaluation of determinants using row-echelon form.",
    contentType: "computation",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-T#143",
    leafKey: "A5.4-T#143",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.4-T",
    title:
      "Subtopic: determinants and solutions of Ax = b, including determinant tests for invertibility.",
    contentType: "application",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-H#144",
    leafKey: "A5.4-H#144",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.4-H",
    title:
      "Theorem/proposition family: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse.",
    contentType: "theorem",
    widgetKey: "matrix-inverse-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-C#145",
    leafKey: "A5.4-C#145",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.4-C",
    title:
      "Worked examples: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems.",
    contentType: "computation",
    widgetKey: "parameter-gaussian-trainer",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.5-A#146",
    leafKey: "A5.5-A#146",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.5-A",
    title:
      "Application: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.P-Q#147",
    leafKey: "A5.P-Q#147",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "A5",
    code: "A5.P-Q",
    title:
      "Practice categories: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C0.1-A#148",
    leafKey: "C0.1-A#148",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C0",
    code: "C0.1-A",
    title:
      "Application: calculus preface guidance on pacing, lecture/tutorial use, online tutorials, representative problem selection, [H] harder material, [X] MATH1141 material, [V] video-solution markers, and Maple expectations.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "reviewed-reference"
  },
  {
    id: "C0.1-A#149",
    leafKey: "C0.1-A#149",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C0",
    code: "C0.1-A",
    title:
      "Application: calculus syllabus and problem-marker system, including [R] basic problems, [H] harder problems, [X] MATH1141-only problems, and [V] video solution markers.",
    contentType: "application",
    widgetKey: "active-recall",
    qualityStatus: "reviewed-reference"
  },
  {
    id: "C0.2-C#150",
    leafKey: "C0.2-C#150",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C0",
    code: "C0.2-C",
    title:
      "Worked examples: selected-answer back matter for Calculus Chapters 1-10 as validation data for generated practice questions and solution checking.",
    contentType: "computation",
    widgetKey: "active-recall",
    qualityStatus: "reviewed-reference"
  },
  {
    id: "C0.2-A#151",
    leafKey: "C0.2-A#151",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C0",
    code: "C0.2-A",
    title:
      "Application: calculus index terms as search metadata and coverage cross-check anchors for the app's content library.",
    contentType: "application",
    widgetKey: "active-recall",
    qualityStatus: "reviewed-reference"
  },
  {
    id: "C1.1-D#152",
    leafKey: "C1.1-D#152",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.1-D",
    title:
      "Definitions: natural, integer, rational, real intervals and set notation; subset relation.",
    contentType: "definition",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.1-C#153",
    leafKey: "C1.1-C#153",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.1-C",
    title: "Worked examples: classify numbers; use interval and set-builder notation.",
    contentType: "computation",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.2-T#154",
    leafKey: "C1.2-T#154",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.2-T",
    title:
      "Topic: algebraic inequalities, sign charts, rational inequalities, and interval solutions.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.2-C#155",
    leafKey: "C1.2-C#155",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.2-C",
    title:
      "Worked examples: solve polynomial and rational inequalities; express solution sets.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.3-D#156",
    leafKey: "C1.3-D#156",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.3-D",
    title: "Definitions: absolute value as distance and piecewise rule.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.3-H#157",
    leafKey: "C1.3-H#157",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.3-H",
    title:
      "Theorem/proposition family: absolute-value algebra and inequality properties used to solve absolute-value problems.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.3-C#158",
    leafKey: "C1.3-C#158",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.3-C",
    title: "Worked examples: solve absolute-value inequalities and equations.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.4-D#159",
    leafKey: "C1.4-D#159",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.4-D",
    title:
      "Definitions: function, domain, codomain, range, real-valued function, composition.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.4-C#160",
    leafKey: "C1.4-C#160",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.4-C",
    title:
      "Worked examples: determine domains/ranges; compose functions; evaluate and sketch functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.5-D#161",
    leafKey: "C1.5-D#161",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.5-D",
    title: "Definitions: polynomial function; rational function.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.5-C#162",
    leafKey: "C1.5-C#162",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.5-C",
    title:
      "Worked examples: identify domains, zeros, asymptotic restrictions, and basic graph features.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.6-T#163",
    leafKey: "C1.6-T#163",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.6-T",
    title:
      "Topic: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.6-H#164",
    leafKey: "C1.6-H#164",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.6-H",
    title:
      "Theorem/formula family: standard trig identities and transformations, with angles measured in radians for calculus.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.6-C#165",
    leafKey: "C1.6-C#165",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.6-C",
    title:
      "Worked examples: compute exact trig values; transform trig expressions; solve basic trig equations.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.7-T#166",
    leafKey: "C1.7-T#166",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.7-T",
    title:
      "Topic: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.8-D#167",
    leafKey: "C1.8-D#167",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.8-D",
    title: "Definitions: implicit relation and implicitly defined function.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.8-C#168",
    leafKey: "C1.8-C#168",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.8-C",
    title:
      "Worked examples: interpret curves defined by equations; identify when a relation locally acts as a function.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.9-D#169",
    leafKey: "C1.9-D#169",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.9-D",
    title: "Definitions: intuitive and formal continuity at a point and on a domain.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.9-C#170",
    leafKey: "C1.9-C#170",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.9-C",
    title:
      "Worked examples: determine continuity of elementary and piecewise functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.10-A#171",
    leafKey: "C1.10-A#171",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.10-A",
    title:
      "Application: Maple syntax for functions, inequalities, plotting, and symbolic manipulation.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.P-Q#172",
    leafKey: "C1.P-Q#172",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C1",
    code: "C1.P-Q",
    title:
      "Practice categories: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-D#173",
    leafKey: "C2.1-D#173",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.1-D",
    title: "Definitions: limit as x tends to infinity; large-x behaviour.",
    contentType: "definition",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#174",
    leafKey: "C2.1-T#174",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.1-T",
    title: "Subtopic: basic rules for limits at infinity.",
    contentType: "theorem",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#175",
    leafKey: "C2.1-T#175",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.1-T",
    title: "Subtopic: the pinching theorem at infinity.",
    contentType: "theorem",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#176",
    leafKey: "C2.1-T#176",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.1-T",
    title:
      "Subtopic: limits of the form f(x)/g(x), especially rational-function growth comparisons.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#177",
    leafKey: "C2.1-T#177",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.1-T",
    title:
      "Subtopic: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods.",
    contentType: "computation",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#178",
    leafKey: "C2.1-T#178",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.1-T",
    title: "Subtopic: indeterminate forms and how to transform them before evaluation.",
    contentType: "definition",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-H#179",
    leafKey: "C2.1-H#179",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.1-H",
    title:
      "Theorem/proposition family: basic limit rules; pinching theorem; indeterminate-form handling.",
    contentType: "theorem",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-C#180",
    leafKey: "C2.1-C#180",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.1-C",
    title:
      "Worked examples: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.2-D#181",
    leafKey: "C2.2-D#181",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.2-D",
    title:
      "Definition: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers.",
    contentType: "definition",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.2-C#182",
    leafKey: "C2.2-C#182",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.2-C",
    title: "Worked examples: interpret epsilon/M bands geometrically.",
    contentType: "computation",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.3-P#183",
    leafKey: "C2.3-P#183",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.3-P",
    title:
      "Proof topic: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon.",
    contentType: "proof",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.3-C#184",
    leafKey: "C2.3-C#184",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.3-C",
    title:
      "Worked examples: construct epsilon/M proofs for rational and reciprocal functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.4-P#185",
    leafKey: "C2.4-P#185",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.4-P",
    title: "Proof topic: MATH1141-only proofs of limit laws.",
    contentType: "proof",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.4-H#186",
    leafKey: "C2.4-H#186",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.4-H",
    title:
      "Theorems: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws.",
    contentType: "theorem",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-D#187",
    leafKey: "C2.5-D#187",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.5-D",
    title:
      "Definitions: left-hand limit; right-hand limit; two-sided limit; continuity via limits.",
    contentType: "definition",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-T#188",
    leafKey: "C2.5-T#188",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.5-T",
    title: "Subtopic: left-hand, right-hand and two-sided limits.",
    contentType: "definition",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-T#189",
    leafKey: "C2.5-T#189",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.5-T",
    title: "Subtopic: limits and continuous functions.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-T#190",
    leafKey: "C2.5-T#190",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.5-T",
    title: "Subtopic: rules for limits at a point.",
    contentType: "theorem",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-H#191",
    leafKey: "C2.5-H#191",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.5-H",
    title:
      "Theorems/proposition family: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-C#192",
    leafKey: "C2.5-C#192",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.5-C",
    title:
      "Worked examples: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity.",
    contentType: "computation",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.6-A#193",
    leafKey: "C2.6-A#193",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.6-A",
    title: "Application: Maple limit syntax and graph-supported limit exploration.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.P-Q#194",
    leafKey: "C2.P-Q#194",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C2",
    code: "C2.P-Q",
    title:
      "Practice categories: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.1-H#195",
    leafKey: "C3.1-H#195",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C3",
    code: "C3.1-H",
    title:
      "Theorem/proposition family: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.1-C#196",
    leafKey: "C3.1-C#196",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C3",
    code: "C3.1-C",
    title: "Worked examples: prove or classify continuity of combined functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.2-D#197",
    leafKey: "C3.2-D#197",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C3",
    code: "C3.2-D",
    title: "Definitions: continuity on open, closed, and half-open intervals.",
    contentType: "definition",
    widgetKey: "active-recall",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.2-C#198",
    leafKey: "C3.2-C#198",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C3",
    code: "C3.2-C",
    title:
      "Worked examples: determine interval continuity for piecewise and restricted-domain functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.3-H#199",
    leafKey: "C3.3-H#199",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C3",
    code: "C3.3-H",
    title: "Theorem: intermediate value theorem and existence of roots/solutions.",
    contentType: "theorem",
    widgetKey: "continuity-ivt",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.3-C#200",
    leafKey: "C3.3-C#200",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C3",
    code: "C3.3-C",
    title:
      "Worked examples: prove existence of solutions; locate roots using sign changes and continuity.",
    contentType: "computation",
    widgetKey: "continuity-ivt",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.4-H#201",
    leafKey: "C3.4-H#201",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C3",
    code: "C3.4-H",
    title:
      "Theorem/corollary family: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.4-C#202",
    leafKey: "C3.4-C#202",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C3",
    code: "C3.4-C",
    title: "Worked examples: identify why hypotheses matter; find guaranteed extrema.",
    contentType: "computation",
    widgetKey: "continuity-ivt",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.P-Q#203",
    leafKey: "C3.P-Q#203",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C3",
    code: "C3.P-Q",
    title:
      "Practice categories: continuity combinations, interval continuity, IVT, maximum-minimum theorem.",
    contentType: "computation",
    widgetKey: "continuity-ivt",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.1-D#204",
    leafKey: "C4.1-D#204",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.1-D",
    title:
      "Definitions: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability.",
    contentType: "definition",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.1-C#205",
    leafKey: "C4.1-C#205",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.1-C",
    title:
      "Worked examples: compute derivatives from first principles; interpret tangent slopes.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.2-H#206",
    leafKey: "C4.2-H#206",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.2-H",
    title:
      "Theorems/formula family: constant, power, sum, product, quotient, and chain rules.",
    contentType: "theorem",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.2-C#207",
    leafKey: "C4.2-C#207",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.2-C",
    title:
      "Worked examples: differentiate algebraic, trig, composite, product, and quotient expressions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.3-P#208",
    leafKey: "C4.3-P#208",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.3-P",
    title:
      "Proof topic: proofs of results in Section 4.2; derivations of rules from the derivative definition.",
    contentType: "proof",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.3-H#209",
    leafKey: "C4.3-H#209",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.3-H",
    title:
      "Theorem/proposition family: derivative of sin x from first principles and rational-power derivative rules where proved.",
    contentType: "theorem",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.4-T#210",
    leafKey: "C4.4-T#210",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.4-T",
    title: "Topic: differentiating implicitly defined relations.",
    contentType: "definition",
    widgetKey: "implicit-differentiation",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.4-C#211",
    leafKey: "C4.4-C#211",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.4-C",
    title:
      "Worked examples: find dy/dx from implicit equations; tangent lines to implicit curves.",
    contentType: "computation",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.5-H#212",
    leafKey: "C4.5-H#212",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.5-H",
    title:
      "Theorem/corollary family: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation.",
    contentType: "theorem",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.5-C#213",
    leafKey: "C4.5-C#213",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.5-C",
    title:
      "Worked examples: test differentiability and continuity of piecewise/split functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.6-T#214",
    leafKey: "C4.6-T#214",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.6-T",
    title:
      "Topic: derivatives and function approximation; linear approximation and local tangent-line approximation.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.6-C#215",
    leafKey: "C4.6-C#215",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.6-C",
    title: "Worked examples: approximate function values using derivatives.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.7-A#216",
    leafKey: "C4.7-A#216",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.7-A",
    title:
      "Application: derivatives and rates of change, including related-rate style interpretations.",
    contentType: "application",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.7-C#217",
    leafKey: "C4.7-C#217",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.7-C",
    title:
      "Worked examples: translate physical/geometric rate statements into derivative equations.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.8-D#218",
    leafKey: "C4.8-D#218",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.8-D",
    title:
      "Definitions: local maximum, local minimum and stationary points; critical point where introduced.",
    contentType: "definition",
    widgetKey: "mvt-optimization",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.8-H#219",
    leafKey: "C4.8-H#219",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.8-H",
    title:
      "Theorem/formula family: derivative-zero necessary condition for interior extrema.",
    contentType: "theorem",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.8-C#220",
    leafKey: "C4.8-C#220",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.8-C",
    title:
      "Worked examples: find and classify stationary points at an introductory level.",
    contentType: "computation",
    widgetKey: "mvt-optimization",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.9-A#221",
    leafKey: "C4.9-A#221",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.9-A",
    title:
      "Application: Maple derivative syntax, implicit differentiation, and plotting derivatives.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.P-Q#222",
    leafKey: "C4.P-Q#222",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C4",
    code: "C4.P-Q",
    title:
      "Practice categories: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.1-H#223",
    leafKey: "C5.1-H#223",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.1-H",
    title: "Theorem: mean value theorem with continuity/differentiability hypotheses.",
    contentType: "theorem",
    widgetKey: "mvt-optimization",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.1-C#224",
    leafKey: "C5.1-C#224",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.1-C",
    title: "Worked examples: verify hypotheses and find/interpret MVT points.",
    contentType: "computation",
    widgetKey: "mvt-optimization",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.2-P#225",
    leafKey: "C5.2-P#225",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.2-P",
    title: "Proof topic: Rolle-style auxiliary function proof.",
    contentType: "proof",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.2-H#226",
    leafKey: "C5.2-H#226",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.2-H",
    title: "Theorem: Rolle's theorem as the proof engine where used.",
    contentType: "theorem",
    widgetKey: "mvt-optimization",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.3-A#227",
    leafKey: "C5.3-A#227",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.3-A",
    title: "Application: proving inequalities by bounding derivatives.",
    contentType: "application",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.3-C#228",
    leafKey: "C5.3-C#228",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.3-C",
    title: "Worked examples: choose functions and intervals to prove inequalities.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.4-A#229",
    leafKey: "C5.4-A#229",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.4-A",
    title: "Application: derivative-based approximation error bounds.",
    contentType: "application",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.4-C#230",
    leafKey: "C5.4-C#230",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.4-C",
    title: "Worked examples: bound approximation errors.",
    contentType: "computation",
    widgetKey: "mvt-optimization",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.5-H#231",
    leafKey: "C5.5-H#231",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.5-H",
    title:
      "Theorem/formula family: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant.",
    contentType: "theorem",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.5-C#232",
    leafKey: "C5.5-C#232",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.5-C",
    title: "Worked examples: determine monotonicity from f'.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.6-D#233",
    leafKey: "C5.6-D#233",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.6-D",
    title: "Definitions: concavity and inflection behaviour where introduced.",
    contentType: "definition",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.6-H#234",
    leafKey: "C5.6-H#234",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.6-H",
    title:
      "Theorem/lemma family: second derivative and applications; second derivative test; derivative-sign lemma used in the proof.",
    contentType: "theorem",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.6-C#235",
    leafKey: "C5.6-C#235",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.6-C",
    title: "Worked examples: classify stationary points; use concavity.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.7-D#236",
    leafKey: "C5.7-D#236",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.7-D",
    title: "Definitions: global maximum/minimum; local extrema; critical point.",
    contentType: "definition",
    widgetKey: "mvt-optimization",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.7-H#237",
    leafKey: "C5.7-H#237",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.7-H",
    title:
      "Theorem: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.7-C#238",
    leafKey: "C5.7-C#238",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.7-C",
    title: "Worked examples: optimization on closed intervals and open domains.",
    contentType: "computation",
    widgetKey: "mvt-optimization",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.8-A#239",
    leafKey: "C5.8-A#239",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.8-A",
    title: "Application: use derivative/MVT reasoning to bound the number of roots.",
    contentType: "application",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.8-C#240",
    leafKey: "C5.8-C#240",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.8-C",
    title: "Worked examples: prove functions have at most/exactly a number of zeros.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.9-D#241",
    leafKey: "C5.9-D#241",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.9-D",
    title: "Definitions: antiderivative and family of primitives.",
    contentType: "definition",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.9-H#242",
    leafKey: "C5.9-H#242",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.9-H",
    title:
      "Theorem: any two antiderivatives of a continuous function on an interval differ by a constant.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.9-C#243",
    leafKey: "C5.9-C#243",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.9-C",
    title: "Worked examples: find basic antiderivatives before formal integration.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.10-H#244",
    leafKey: "C5.10-H#244",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.10-H",
    title:
      "Theorem: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions.",
    contentType: "theorem",
    widgetKey: "mvt-optimization",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.10-C#245",
    leafKey: "C5.10-C#245",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.10-C",
    title:
      "Worked examples: evaluate limits using L'Hopital and identify invalid uses.",
    contentType: "computation",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.P-Q#246",
    leafKey: "C5.P-Q#246",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C5",
    code: "C5.P-Q",
    title:
      "Practice categories: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.1-T#247",
    leafKey: "C6.1-T#247",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.1-T",
    title: "Topic: undoing functions and graphical intuition for inverses.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.2-D#248",
    leafKey: "C6.2-D#248",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.2-D",
    title: "Definitions: one-to-one/injective function and horizontal-line test.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.2-H#249",
    leafKey: "C6.2-H#249",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.2-H",
    title:
      "Theorem/proposition family: horizontal line test; monotone increasing or decreasing functions are one-to-one.",
    contentType: "theorem",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.2-C#250",
    leafKey: "C6.2-C#250",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.2-C",
    title: "Worked examples: test one-to-one behaviour and restrict domains.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.3-D#251",
    leafKey: "C6.3-D#251",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.3-D",
    title:
      "Definitions: inverse function, inverse domain/range relationship, composition identity.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.3-H#252",
    leafKey: "C6.3-H#252",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.3-H",
    title:
      "Theorem: a one-to-one function has a unique inverse with swapped domain/range and composition identities.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.3-C#253",
    leafKey: "C6.3-C#253",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.3-C",
    title: "Worked examples: find inverse formulae and graph inverse functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.4-H#254",
    leafKey: "C6.4-H#254",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.4-H",
    title:
      "Theorem: derivative of an inverse function and hypotheses for local inverse behaviour.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.4-C#255",
    leafKey: "C6.4-C#255",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.4-C",
    title:
      "Worked examples: compute inverse derivatives without explicitly finding the inverse.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.5-D#256",
    leafKey: "C6.5-D#256",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.5-D",
    title: "Definitions: arcsin, arccos, arctan and their restricted domains/ranges.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.5-H#257",
    leafKey: "C6.5-H#257",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.5-H",
    title:
      "Theorem/formula family: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.5-C#258",
    leafKey: "C6.5-C#258",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.5-C",
    title:
      "Worked examples: evaluate inverse trig expressions and differentiate inverse trig functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.6-A#259",
    leafKey: "C6.6-A#259",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.6-A",
    title: "Application: Maple inverse-function and inverse-trig syntax.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.P-Q#260",
    leafKey: "C6.P-Q#260",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C6",
    code: "C6.P-Q",
    title:
      "Practice categories: injectivity, inverse functions, inverse derivatives, inverse trig, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-T#261",
    leafKey: "C7.1-T#261",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.1-T",
    title:
      "Topic: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes.",
    contentType: "application",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-D#262",
    leafKey: "C7.1-D#262",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.1-D",
    title:
      "Definitions: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features.",
    contentType: "definition",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-T#263",
    leafKey: "C7.1-T#263",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.1-T",
    title: "Subtopic: checklist for sketching curves from a Cartesian equation.",
    contentType: "application",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-T#264",
    leafKey: "C7.1-T#264",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.1-T",
    title: "Subtopic: oblique asymptotes and long-run linear behaviour.",
    contentType: "definition",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-C#265",
    leafKey: "C7.1-C#265",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.1-C",
    title: "Worked examples: sketch Cartesian curves from calculus data.",
    contentType: "computation",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-D#266",
    leafKey: "C7.2-D#266",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.2-D",
    title: "Definitions: parametric curve; parameter; parametrisation of conics.",
    contentType: "definition",
    widgetKey: "parameter-gaussian-trainer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-T#267",
    leafKey: "C7.2-T#267",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.2-T",
    title: "Subtopic: parametrisation of conic sections.",
    contentType: "definition",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-T#268",
    leafKey: "C7.2-T#268",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.2-T",
    title: "Subtopic: calculus and parametric curves.",
    contentType: "application",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-H#269",
    leafKey: "C7.2-H#269",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.2-H",
    title:
      "Theorem/proposition family: dy/dx and higher derivative relationships for parametric curves.",
    contentType: "theorem",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-A#270",
    leafKey: "C7.2-A#270",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.2-A",
    title: "Application: cycloid and curve of fastest descent context.",
    contentType: "application",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-C#271",
    leafKey: "C7.2-C#271",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.2-C",
    title:
      "Worked examples: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-D#272",
    leafKey: "C7.3-D#272",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.3-D",
    title: "Definitions: polar coordinates; polar curve r=f(theta).",
    contentType: "definition",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-T#273",
    leafKey: "C7.3-T#273",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.3-T",
    title: "Subtopic: basic sketches of polar curves.",
    contentType: "application",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-T#274",
    leafKey: "C7.3-T#274",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.3-T",
    title: "Subtopic: sketching polar curves using calculus.",
    contentType: "application",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-H#275",
    leafKey: "C7.3-H#275",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.3-H",
    title:
      "Theorem/formula family: Cartesian-polar conversion and calculus features for polar curves.",
    contentType: "theorem",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-C#276",
    leafKey: "C7.3-C#276",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.3-C",
    title:
      "Worked examples: sketch basic polar curves; use calculus to analyze polar curves.",
    contentType: "computation",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.4-A#277",
    leafKey: "C7.4-A#277",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.4-A",
    title: "Application: Maple plotting for Cartesian, parametric, and polar curves.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.P-Q#278",
    leafKey: "C7.P-Q#278",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C7",
    code: "C7.P-Q",
    title:
      "Practice categories: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-D#279",
    leafKey: "C8.1-D#279",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.1-D",
    title:
      "Definitions: area under a curve; partition; Riemann sum; Riemann integral; integrability.",
    contentType: "definition",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-T#280",
    leafKey: "C8.1-T#280",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.1-T",
    title: "Subtopic: area of regions with curved boundaries.",
    contentType: "application",
    widgetKey: "curve-sketching",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-T#281",
    leafKey: "C8.1-T#281",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.1-T",
    title: "Subtopic: approximations of area using Riemann sums.",
    contentType: "computation",
    widgetKey: "riemann-sum",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-T#282",
    leafKey: "C8.1-T#282",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.1-T",
    title:
      "Subtopic: definition of area under the graph of a function and the Riemann integral.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-C#283",
    leafKey: "C8.1-C#283",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.1-C",
    title:
      "Worked examples: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition.",
    contentType: "computation",
    widgetKey: "riemann-sum",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.2-H#284",
    leafKey: "C8.2-H#284",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.2-H",
    title:
      "Theorem: bounded piecewise continuous functions on a closed interval are Riemann integrable.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.2-C#285",
    leafKey: "C8.2-C#285",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.2-C",
    title: "Worked examples: evaluate definite integrals as limits of Riemann sums.",
    contentType: "computation",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.3-D#286",
    leafKey: "C8.3-D#286",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.3-D",
    title: "Definitions: signed area and orientation relative to the x-axis.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.3-C#287",
    leafKey: "C8.3-C#287",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.3-C",
    title:
      "Worked examples: compute net signed area and separate positive/negative contributions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.4-H#288",
    leafKey: "C8.4-H#288",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.4-H",
    title:
      "Theorem/proposition family: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals.",
    contentType: "theorem",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.4-C#289",
    leafKey: "C8.4-C#289",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.4-C",
    title: "Worked examples: simplify integrals using properties.",
    contentType: "computation",
    widgetKey: "integration-technique",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.5-H#290",
    leafKey: "C8.5-H#290",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.5-H",
    title: "Theorem: first fundamental theorem of calculus for accumulation functions.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.5-C#291",
    leafKey: "C8.5-C#291",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.5-C",
    title: "Worked examples: differentiate functions defined by integrals.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.6-H#292",
    leafKey: "C8.6-H#292",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.6-H",
    title: "Theorem: second fundamental theorem of calculus/evaluation theorem.",
    contentType: "theorem",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.6-H#293",
    leafKey: "C8.6-H#293",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.6-H",
    title:
      "Corollary: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration.",
    contentType: "theorem",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.6-C#294",
    leafKey: "C8.6-C#294",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.6-C",
    title: "Worked examples: evaluate definite integrals using antiderivatives.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.7-D#295",
    leafKey: "C8.7-D#295",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.7-D",
    title: "Definitions: indefinite integral and constant of integration.",
    contentType: "definition",
    widgetKey: "integration-technique",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.7-H#296",
    leafKey: "C8.7-H#296",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.7-H",
    title: "Theorem/proposition family: linearity rules for indefinite integrals.",
    contentType: "theorem",
    widgetKey: "line-plane-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.7-C#297",
    leafKey: "C8.7-C#297",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.7-C",
    title: "Worked examples: use basic antiderivative rules.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.8-H#298",
    leafKey: "C8.8-H#298",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.8-H",
    title:
      "Theorem/proposition family: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities.",
    contentType: "theorem",
    widgetKey: "integration-technique",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.8-C#299",
    leafKey: "C8.8-C#299",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.8-C",
    title:
      "Worked examples: choose substitutions; change limits; evaluate substituted integrals.",
    contentType: "computation",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.9-H#300",
    leafKey: "C8.9-H#300",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.9-H",
    title: "Theorem/formula family: integration by parts formula.",
    contentType: "theorem",
    widgetKey: "integration-technique",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.9-C#301",
    leafKey: "C8.9-C#301",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.9-C",
    title: "Worked examples: choose u and dv; repeated parts.",
    contentType: "computation",
    widgetKey: "integration-technique",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.10-D#302",
    leafKey: "C8.10-D#302",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.10-D",
    title:
      "Definitions: improper integral over infinite intervals and with infinite discontinuities.",
    contentType: "definition",
    widgetKey: "integration-technique",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.10-H#303",
    leafKey: "C8.10-H#303",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.10-H",
    title: "Theorem/proposition family: convergence and divergence of p-integrals.",
    contentType: "theorem",
    widgetKey: "integration-technique",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.10-C#304",
    leafKey: "C8.10-C#304",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.10-C",
    title: "Worked examples: determine convergence/divergence by limits.",
    contentType: "computation",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.11-H#305",
    leafKey: "C8.11-H#305",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.11-H",
    title: "Theorems: comparison and limit-comparison tests for improper integrals.",
    contentType: "theorem",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.11-C#306",
    leafKey: "C8.11-C#306",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.11-C",
    title: "Worked examples: prove convergence/divergence using comparison.",
    contentType: "computation",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.12-A#307",
    leafKey: "C8.12-A#307",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.12-A",
    title:
      "Application: functions defined by variable-limit integrals and their derivatives/properties.",
    contentType: "application",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.12-C#308",
    leafKey: "C8.12-C#308",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.12-C",
    title: "Worked examples: analyze accumulation functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.13-A#309",
    leafKey: "C8.13-A#309",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.13-A",
    title:
      "Application: Maple definite/indefinite integration and plotting integral functions.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.P-Q#310",
    leafKey: "C8.P-Q#310",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C8",
    code: "C8.P-Q",
    title:
      "Practice categories: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.1-T#311",
    leafKey: "C9.1-T#311",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.1-T",
    title: "Topic: power laws and logarithm laws as calculus prerequisites.",
    contentType: "definition",
    widgetKey: "log-exp",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.2-D#312",
    leafKey: "C9.2-D#312",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.2-D",
    title:
      "Definitions: natural logarithm via integral/area viewpoint where introduced; domain/range.",
    contentType: "definition",
    widgetKey: "integration-technique",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.2-H#313",
    leafKey: "C9.2-H#313",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.2-H",
    title:
      "Theorem/proposition family: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.2-C#314",
    leafKey: "C9.2-C#314",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.2-C",
    title:
      "Worked examples: simplify logarithms and differentiate/integrate ln-related expressions.",
    contentType: "computation",
    widgetKey: "log-exp",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.3-D#315",
    leafKey: "C9.3-D#315",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.3-D",
    title: "Definitions: exponential as inverse of ln; e^x.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.3-H#316",
    leafKey: "C9.3-H#316",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.3-H",
    title:
      "Theorem/proposition family: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.3-C#317",
    leafKey: "C9.3-C#317",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.3-C",
    title: "Worked examples: differentiate and integrate exponentials.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.4-D#318",
    leafKey: "C9.4-D#318",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.4-D",
    title:
      "Definitions: exponentials and logarithms with other bases, including irrational powers and log_b(x).",
    contentType: "definition",
    widgetKey: "log-exp",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.4-H#319",
    leafKey: "C9.4-H#319",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.4-H",
    title:
      "Theorem/proposition family: a^x and log_a(x) definitions, laws, change of base, and differentiation rules.",
    contentType: "theorem",
    widgetKey: "proof-step-fill",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.4-C#320",
    leafKey: "C9.4-C#320",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.4-C",
    title:
      "Worked examples: change base and differentiate other-base exponential/log functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.5-C#321",
    leafKey: "C9.5-C#321",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.5-C",
    title: "Worked examples: integrate forms leading to ln|u|.",
    contentType: "computation",
    widgetKey: "integration-technique",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.6-C#322",
    leafKey: "C9.6-C#322",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.6-C",
    title:
      "Worked examples: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions.",
    contentType: "computation",
    widgetKey: "log-exp",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.7-A#323",
    leafKey: "C9.7-A#323",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.7-A",
    title:
      "Application: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials.",
    contentType: "application",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.7-C#324",
    leafKey: "C9.7-C#324",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.7-C",
    title: "Worked examples: evaluate indeterminate power limits.",
    contentType: "computation",
    widgetKey: "limit-explorer",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.P-Q#325",
    leafKey: "C9.P-Q#325",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "C9",
    code: "C9.P-Q",
    title:
      "Practice categories: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.1-D#326",
    leafKey: "C10.1-D#326",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.1-D",
    title:
      "Definitions: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.1-H#327",
    leafKey: "C10.1-H#327",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.1-H",
    title:
      "Theorem/proposition family: basic cosh/sinh properties and graph behaviour.",
    contentType: "theorem",
    widgetKey: "hyperbolic",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.1-C#328",
    leafKey: "C10.1-C#328",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.1-C",
    title: "Worked examples: evaluate and graph sinh/cosh.",
    contentType: "computation",
    widgetKey: "hyperbolic",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.2-D#329",
    leafKey: "C10.2-D#329",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.2-D",
    title: "Definitions: tanh, coth, sech, csch.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.2-C#330",
    leafKey: "C10.2-C#330",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.2-C",
    title: "Worked examples: manipulate and evaluate hyperbolic functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.3-H#331",
    leafKey: "C10.3-H#331",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.3-H",
    title:
      "Theorem/formula family: hyperbolic identities and analogies/differences from trig identities.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.3-C#332",
    leafKey: "C10.3-C#332",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.3-C",
    title: "Worked examples: prove and use hyperbolic identities.",
    contentType: "computation",
    widgetKey: "hyperbolic",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.4-H#333",
    leafKey: "C10.4-H#333",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.4-H",
    title:
      "Theorem/formula family: hyperbolic derivatives and integrals table for hyperbolic functions.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.4-C#334",
    leafKey: "C10.4-C#334",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.4-C",
    title: "Worked examples: differentiate and integrate hyperbolic expressions.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.5-D#335",
    leafKey: "C10.5-D#335",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.5-D",
    title: "Definitions: inverse hyperbolic functions and logarithmic forms.",
    contentType: "definition",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.5-H#336",
    leafKey: "C10.5-H#336",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.5-H",
    title:
      "Theorem/proposition family: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions.",
    contentType: "theorem",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.5-C#337",
    leafKey: "C10.5-C#337",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.5-C",
    title:
      "Worked examples: evaluate, rewrite, and differentiate inverse hyperbolic functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.6-C#338",
    leafKey: "C10.6-C#338",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.6-C",
    title:
      "Worked examples: recognize integrals that produce inverse hyperbolic functions.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.7-T#339",
    leafKey: "C10.7-T#339",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.7-T",
    title:
      "Topic: consolidated identity, derivative, integral, and inverse formula reference.",
    contentType: "definition",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.8-A#340",
    leafKey: "C10.8-A#340",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.8-A",
    title: "Application: catenary as a hyperbolic-cosine model.",
    contentType: "application",
    widgetKey: "hyperbolic",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.8-H#341",
    leafKey: "C10.8-H#341",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.8-H",
    title:
      "Theorem/lemma family: catenary equation theorem and supporting arc-length/differential-equation lemmas.",
    contentType: "theorem",
    widgetKey: "hyperbolic",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.9-A#342",
    leafKey: "C10.9-A#342",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.9-A",
    title:
      "Application: Maple syntax for hyperbolic functions and inverse hyperbolic functions.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.P-Q#343",
    leafKey: "C10.P-Q#343",
    topicId: "00000002-0000-4000-8000-000000000017",
    chapterCode: "C10",
    code: "C10.P-Q",
    title:
      "Practice categories: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "R1-Q#344",
    leafKey: "R1-Q#344",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R1-Q",
    title:
      "Inequalities and absolute values: sketch regions, solve polynomial/rational/absolute inequalities.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R2-Q#345",
    leafKey: "R2-Q#345",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R2-Q",
    title:
      "Trigonometry: exact values, compound/double-angle formulae, amplitude/period, single-sine form.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R3-Q#346",
    leafKey: "R3-Q#346",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R3-Q",
    title:
      "Functions: domain/range, graph sketching, split functions, tangent identity.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R4-Q#347",
    leafKey: "R4-Q#347",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R4-Q",
    title:
      "Limits of rational functions: evaluate finite and infinite rational limits.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R5-Q#348",
    leafKey: "R5-Q#348",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R5-Q",
    title:
      "Simple differentiation: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R6-Q#349",
    leafKey: "R6-Q#349",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R6-Q",
    title: "Tangents and normals: compute tangent/normal equations from derivatives.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R7-Q#350",
    leafKey: "R7-Q#350",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R7-Q",
    title: "Stationary points: locate and classify stationary points.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R8-Q#351",
    leafKey: "R8-Q#351",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R8-Q",
    title: "Integration: basic antiderivatives and definite integrals.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R9-Q#352",
    leafKey: "R9-Q#352",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R9-Q",
    title: "Integration by substitution: choose substitutions and evaluate.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R10-Q#353",
    leafKey: "R10-Q#353",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R10-Q",
    title: "Area and volume: areas under/between curves and volumes where included.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R11-Q#354",
    leafKey: "R11-Q#354",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R11-Q",
    title: "Logarithms: simplify and solve logarithmic expressions/equations.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R12-Q#355",
    leafKey: "R12-Q#355",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R12-Q",
    title: "Remainder theorem: use polynomial division/remainders.",
    contentType: "theorem",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R13-Q#356",
    leafKey: "R13-Q#356",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R13-Q",
    title: "Binomial theorem: expand and identify binomial coefficients/terms.",
    contentType: "theorem",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  },
  {
    id: "R14-C#357",
    leafKey: "R14-C#357",
    topicId: "00000002-0000-4000-8000-000000000018",
    chapterCode: "R1",
    code: "R14-C",
    title:
      "Answers for Revision Questions: revision problem sheet answers for all 32 questions as validation data for generated warmups and remediation.",
    contentType: "computation",
    widgetKey: "revision-gauntlet",
    qualityStatus: "exam-ready"
  }
];
