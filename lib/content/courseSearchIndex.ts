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
    id: "A1.1-T#001",
    leafKey: "A1.1-T#001",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.1-T",
    title:
      "Topic: scalar versus vector quantities; magnitude and direction; geometric vector notation.",
    contentType: "definition",
    widgetKey: "a1-scalar-vector",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.1-T#002",
    leafKey: "A1.1-T#002",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.1-T",
    title:
      "Subtopic: geometric vectors as the notes' first model of vectors before the algebraic R^n definition.",
    contentType: "definition",
    widgetKey: "a1-scalar-vector",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.1-T#003",
    leafKey: "A1.1-T#003",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.1-T",
    title:
      "Subtopic: two-dimensional vector quantities, bearings, component resolution, and displacement applications.",
    contentType: "application",
    widgetKey: "a1-scalar-vector",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.1-D#004",
    leafKey: "A1.1-D#004",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.1-D",
    title:
      "Definitions: zero vector; vector equality; vector addition; alternate parallelogram addition; negative of a vector; vector subtraction; scalar multiplication.",
    contentType: "definition",
    widgetKey: "a1-scalar-vector",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.1-C#005",
    leafKey: "A1.1-C#005",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.1-C",
    title:
      "Worked examples: simplify vector expressions; prove geometric vector identities; divide segments in a fixed ratio; prove triangle medians are concurrent; resolve two-dimensional displacement and bearing problems.",
    contentType: "computation",
    widgetKey: "a1-scalar-vector",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-T#006",
    leafKey: "A1.2-T#006",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.2-T",
    title:
      "Topic: coordinate vectors in R^2 and R^n; column-vector notation; components; algebraic vector operations.",
    contentType: "definition",
    widgetKey: "a1-vector-arithmetic",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-T#007",
    leafKey: "A1.2-T#007",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.2-T",
    title:
      "Subtopic: vectors in R^2 and agreement between coordinate vectors and geometric vectors.",
    contentType: "definition",
    widgetKey: "a1-vector-arithmetic",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-T#008",
    leafKey: "A1.2-T#008",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.2-T",
    title:
      "Subtopic: vectors in R^n, including higher-dimensional coordinates and component notation.",
    contentType: "definition",
    widgetKey: "a1-vector-arithmetic",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-D#009",
    leafKey: "A1.2-D#009",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.2-D",
    title:
      "Definitions: R^n; componentwise vector addition; scalar multiplication; zero vector in R^n; vector equality in R^n.",
    contentType: "definition",
    widgetKey: "a1-vector-arithmetic",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-H#010",
    leafKey: "A1.2-H#010",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.2-H",
    title:
      "Theorem/proposition family: algebraic component operations agree with geometric vector operations in R^2; vector addition and scalar multiplication laws in R^n.",
    contentType: "theorem",
    widgetKey: "a1-vector-arithmetic",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.2-C#011",
    leafKey: "A1.2-C#011",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.2-C",
    title:
      "Worked examples: identify elements of R^n; add/subtract component vectors; scalar multiples; compare component vectors.",
    contentType: "computation",
    widgetKey: "a1-vector-arithmetic",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-T#012",
    leafKey: "A1.3-T#012",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.3-T",
    title:
      "Topic: analytic geometry in two, three, and n dimensions; position vectors; coordinate displacement.",
    contentType: "definition",
    widgetKey: "a1-distance",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-T#013",
    leafKey: "A1.3-T#013",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.3-T",
    title:
      "Subtopic: two-dimensional analytic geometry with coordinates and displacement vectors.",
    contentType: "definition",
    widgetKey: "a1-distance",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-T#014",
    leafKey: "A1.3-T#014",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.3-T",
    title:
      "Subtopic: three-dimensional analytic geometry with position vectors and coordinate displacement.",
    contentType: "definition",
    widgetKey: "a1-distance",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-T#015",
    leafKey: "A1.3-T#015",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.3-T",
    title:
      "Subtopic: n-dimensional analytic geometry, parallel vectors, standard basis vectors, length, and distance.",
    contentType: "definition",
    widgetKey: "a1-distance",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-D#016",
    leafKey: "A1.3-D#016",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.3-D",
    title:
      "Definitions: parallel non-zero vectors; standard basis vectors; coordinate vector between points; vector length/norm; distance between points.",
    contentType: "definition",
    widgetKey: "a1-distance",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.3-C#017",
    leafKey: "A1.3-C#017",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.3-C",
    title:
      "Worked examples: test parallelism; express vectors in the standard basis; find coordinate displacement; compute lengths and distances in R^n.",
    contentType: "computation",
    widgetKey: "a1-distance",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-T#018",
    leafKey: "A1.4-T#018",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.4-T",
    title:
      "Topic: lines through the origin, translated lines, parametric vector form, Cartesian form, and lines through two points.",
    contentType: "definition",
    widgetKey: "a1-lines",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-T#019",
    leafKey: "A1.4-T#019",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.4-T",
    title:
      "Subtopic: lines in R^2, including parametric vector form and Cartesian form conversion.",
    contentType: "definition",
    widgetKey: "a1-lines",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-T#020",
    leafKey: "A1.4-T#020",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.4-T",
    title:
      "Subtopic: lines in R^3, including parametric vector equations and Cartesian/symmetric descriptions where valid.",
    contentType: "definition",
    widgetKey: "a1-lines",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-T#021",
    leafKey: "A1.4-T#021",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.4-T",
    title:
      "Subtopic: lines through two given points in R^n, using point-difference direction vectors.",
    contentType: "definition",
    widgetKey: "a1-lines",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-D#022",
    leafKey: "A1.4-D#022",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.4-D",
    title:
      "Definitions: span of a non-zero vector; line in R^n as a point plus scalar multiple of a direction vector.",
    contentType: "definition",
    widgetKey: "a1-lines",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.4-C#023",
    leafKey: "A1.4-C#023",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.4-C",
    title:
      "Worked examples: draw spanned lines in R^2; write parametric lines in R^2/R^3/R^4; convert between parametric and Cartesian forms; find lines through two points; find medians; test line parallelism/intersection.",
    contentType: "computation",
    widgetKey: "a1-lines",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-T#024",
    leafKey: "A1.5-T#024",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.5-T",
    title:
      "Topic: planes through the origin and translated planes; spanning vectors; parametric and Cartesian plane forms.",
    contentType: "definition",
    widgetKey: "a1-span",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-T#025",
    leafKey: "A1.5-T#025",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.5-T",
    title:
      "Subtopic: linear combination and span as the language for constructing planes.",
    contentType: "definition",
    widgetKey: "a1-span",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-T#026",
    leafKey: "A1.5-T#026",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.5-T",
    title: "Subtopic: parametric vector form of a plane.",
    contentType: "definition",
    widgetKey: "a1-span",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-T#027",
    leafKey: "A1.5-T#027",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.5-T",
    title: "Subtopic: Cartesian form of a plane in R^3.",
    contentType: "definition",
    widgetKey: "a1-span",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-D#028",
    leafKey: "A1.5-D#028",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.5-D",
    title:
      "Definitions: linear combination; span of two vectors; plane through the origin; parametric vector form of a plane.",
    contentType: "definition",
    widgetKey: "a1-span",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-H#029",
    leafKey: "A1.5-H#029",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.5-H",
    title:
      "Theorem: in R^3, the span of two non-zero non-parallel vectors is a plane through the origin.",
    contentType: "theorem",
    widgetKey: "a1-span",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.5-C#030",
    leafKey: "A1.5-C#030",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.5-C",
    title:
      "Worked examples: express vectors as linear combinations; test membership in a span; build parametric planes; convert to Cartesian plane equations.",
    contentType: "computation",
    widgetKey: "a1-span",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.6-A#031",
    leafKey: "A1.6-A#031",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.6-A",
    title:
      "Application: Maple vector syntax for creating vectors, vector operations, lines, and planes.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.6-C#032",
    leafKey: "A1.6-C#032",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.6-C",
    title:
      "Worked examples: use Maple-style commands to calculate vector arithmetic and geometry outputs.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A1.P-Q#033",
    leafKey: "A1.P-Q#033",
    topicId: "00000002-0000-4000-8000-000000000001",
    chapterCode: "A1",
    code: "A1.P-Q",
    title:
      "Practice categories: vector arithmetic, geometry proofs, R^n operations, line equations, plane equations, Maple-assisted vector questions.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.1-T#034",
    leafKey: "A2.1-T#034",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.1-T",
    title: "Topic: vector norm as length in R^n and geometric distance.",
    contentType: "definition",
    widgetKey: "a2-length",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.1-C#035",
    leafKey: "A2.1-C#035",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.1-C",
    title: "Worked examples: compute vector lengths; interpret length geometrically.",
    contentType: "computation",
    widgetKey: "a2-length",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.2-T#036",
    leafKey: "A2.2-T#036",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.2-T",
    title:
      "Topic: dot product definition, arithmetic properties, and angle interpretation.",
    contentType: "definition",
    widgetKey: "a2-dot-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.2-D#037",
    leafKey: "A2.2-D#037",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.2-D",
    title:
      "Definitions: dot product of two vectors in R^n; angle between non-zero vectors.",
    contentType: "definition",
    widgetKey: "a2-dot-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.2-H#038",
    leafKey: "A2.2-H#038",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.2-H",
    title:
      "Theorem/proposition family: dot product arithmetic laws; cosine rule for triangles; cosine-angle relation; Cauchy-Schwarz inequality; Minkowski/triangle inequality.",
    contentType: "theorem",
    widgetKey: "a2-dot-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.2-C#039",
    leafKey: "A2.2-C#039",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.2-C",
    title:
      "Worked examples: calculate dot products; use dot product to find angles; verify dot product identities.",
    contentType: "computation",
    widgetKey: "a2-dot-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-T#040",
    leafKey: "A2.3-T#040",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.3-T",
    title:
      "Topic: orthogonal vectors, projections, resolving components, and distances to lines.",
    contentType: "definition",
    widgetKey: "a2-projection",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-T#041",
    leafKey: "A2.3-T#041",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.3-T",
    title: "Subtopic: applications of the dot product to orthogonality and projection.",
    contentType: "application",
    widgetKey: "a2-projection",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-T#042",
    leafKey: "A2.3-T#042",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.3-T",
    title: "Subtopic: orthogonality of vectors and basis-vector orthogonality.",
    contentType: "definition",
    widgetKey: "a2-projection",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-T#043",
    leafKey: "A2.3-T#043",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.3-T",
    title:
      "Subtopic: distance between a point and a line in R^3 via perpendicular components.",
    contentType: "application",
    widgetKey: "a2-projection",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-D#044",
    leafKey: "A2.3-D#044",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.3-D",
    title:
      "Definitions: orthogonality; scalar projection; vector projection; point-line distance in R^3.",
    contentType: "definition",
    widgetKey: "a2-projection",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-H#045",
    leafKey: "A2.3-H#045",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.3-H",
    title:
      "Theorem/proposition family: projection uniqueness as the vector parallel to b whose residual is orthogonal to b.",
    contentType: "theorem",
    widgetKey: "a2-projection",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.3-C#046",
    leafKey: "A2.3-C#046",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.3-C",
    title:
      "Worked examples: test orthogonality; compute projections; decompose vectors into parallel/perpendicular parts; find distance from a point to a line.",
    contentType: "computation",
    widgetKey: "a2-projection",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-T#047",
    leafKey: "A2.4-T#047",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.4-T",
    title:
      "Topic: cross product definition, properties, orientation, and geometric meaning.",
    contentType: "definition",
    widgetKey: "a2-cross-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-T#048",
    leafKey: "A2.4-T#048",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.4-T",
    title: "Subtopic: arithmetic properties of the cross product.",
    contentType: "theorem",
    widgetKey: "a2-cross-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-T#049",
    leafKey: "A2.4-T#049",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.4-T",
    title:
      "Subtopic: geometric interpretation of the cross product as a perpendicular vector with magnitude tied to sine of the angle.",
    contentType: "theorem",
    widgetKey: "a2-cross-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-T#050",
    leafKey: "A2.4-T#050",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.4-T",
    title: "Subtopic: areas of parallelograms and triangles from cross products.",
    contentType: "application",
    widgetKey: "a2-cross-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-D#051",
    leafKey: "A2.4-D#051",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.4-D",
    title: "Definitions: cross product in R^3; right-hand orientation; area vector.",
    contentType: "definition",
    widgetKey: "a2-cross-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-H#052",
    leafKey: "A2.4-H#052",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.4-H",
    title:
      "Theorem/proposition family: cross product arithmetic properties; standard-basis cross products; perpendicularity; magnitude relation; area formulae.",
    contentType: "theorem",
    widgetKey: "a2-cross-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.4-C#053",
    leafKey: "A2.4-C#053",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.4-C",
    title:
      "Worked examples: compute cross products; find vectors perpendicular to two vectors; calculate parallelogram and triangle areas.",
    contentType: "computation",
    widgetKey: "a2-cross-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.5-T#054",
    leafKey: "A2.5-T#054",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.5-T",
    title: "Topic: scalar triple product and signed/absolute volume.",
    contentType: "application",
    widgetKey: "a2-triple-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.5-D#055",
    leafKey: "A2.5-D#055",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.5-D",
    title: "Definitions: scalar triple product; parallelepiped volume.",
    contentType: "definition",
    widgetKey: "a2-triple-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.5-C#056",
    leafKey: "A2.5-C#056",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.5-C",
    title:
      "Worked examples: compute scalar triple products; find volumes of parallelepipeds; detect coplanarity.",
    contentType: "computation",
    widgetKey: "a2-triple-product",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-T#057",
    leafKey: "A2.6-T#057",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.6-T",
    title:
      "Topic: normal vectors, Cartesian plane equations, and point-plane distances.",
    contentType: "definition",
    widgetKey: "a2-plane",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-T#058",
    leafKey: "A2.6-T#058",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.6-T",
    title:
      "Subtopic: equations of planes in R^3 from points, normal vectors, and spanning directions.",
    contentType: "definition",
    widgetKey: "a2-plane",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-T#059",
    leafKey: "A2.6-T#059",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.6-T",
    title: "Subtopic: distance between a point and a plane in R^3.",
    contentType: "application",
    widgetKey: "a2-plane",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-D#060",
    leafKey: "A2.6-D#060",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.6-D",
    title:
      "Definitions: plane equation via normal vector; distance from point to plane.",
    contentType: "definition",
    widgetKey: "a2-plane",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.6-C#061",
    leafKey: "A2.6-C#061",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.6-C",
    title:
      "Worked examples: construct plane equations from points/vectors; convert plane data; compute point-plane distance.",
    contentType: "computation",
    widgetKey: "a2-plane",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.7-A#062",
    leafKey: "A2.7-A#062",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.7-A",
    title:
      "Application: Maple commands for dot products, cross products, projections, plane equations, and distances.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.7-C#063",
    leafKey: "A2.7-C#063",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.7-C",
    title: "Worked examples: Maple-assisted vector geometry computations.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A2.P-Q#064",
    leafKey: "A2.P-Q#064",
    topicId: "00000002-0000-4000-8000-000000000002",
    chapterCode: "A2",
    code: "A2.P-Q",
    title:
      "Practice categories: lengths, dot products, projections, cross products, areas, scalar triple products, volumes, planes, distances, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.1-T#065",
    leafKey: "A3.1-T#065",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.1-T",
    title:
      "Topic: review of number systems N, Z, Q, R, C and the motivation for extending number systems.",
    contentType: "definition",
    widgetKey: "a3-number-systems",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.1-D#066",
    leafKey: "A3.1-D#066",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.1-D",
    title:
      "Definitions: nested number systems; closure motivation for complex numbers.",
    contentType: "definition",
    widgetKey: "a3-number-systems",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.2-T#067",
    leafKey: "A3.2-T#067",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.2-T",
    title: "Topic: imaginary unit and standard complex form.",
    contentType: "definition",
    widgetKey: "a3-intro",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.2-D#068",
    leafKey: "A3.2-D#068",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.2-D",
    title: "Definitions: i with i^2 = -1; complex number a + bi.",
    contentType: "definition",
    widgetKey: "a3-intro",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.2-C#069",
    leafKey: "A3.2-C#069",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.2-C",
    title: "Worked examples: identify real and imaginary parts; rewrite powers of i.",
    contentType: "computation",
    widgetKey: "a3-intro",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.3-T#070",
    leafKey: "A3.3-T#070",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.3-T",
    title:
      "Topic: rules of arithmetic for complex numbers: addition, subtraction, multiplication, division, and field-like rules.",
    contentType: "definition",
    widgetKey: "a3-arithmetic",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.3-H#071",
    leafKey: "A3.3-H#071",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.3-H",
    title:
      "Theorem/proposition family: [X] addition and multiplication laws for complex numbers.",
    contentType: "theorem",
    widgetKey: "a3-arithmetic",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.3-C#072",
    leafKey: "A3.3-C#072",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.3-C",
    title:
      "Worked examples: simplify complex arithmetic; divide by complex numbers using conjugates.",
    contentType: "computation",
    widgetKey: "a3-arithmetic",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.4-D#073",
    leafKey: "A3.4-D#073",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.4-D",
    title:
      "Definitions: real parts, imaginary parts and complex conjugates; Re(z), Im(z), complex conjugate, conjugate identities.",
    contentType: "definition",
    widgetKey: "a3-conjugate",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.4-H#074",
    leafKey: "A3.4-H#074",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.4-H",
    title:
      "Theorem/proposition family: equality of complex numbers by equality of real and imaginary parts.",
    contentType: "theorem",
    widgetKey: "a3-conjugate",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.4-C#075",
    leafKey: "A3.4-C#075",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.4-C",
    title:
      "Worked examples: manipulate conjugates; solve equations using real/imaginary parts.",
    contentType: "computation",
    widgetKey: "a3-conjugate",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.5-T#076",
    leafKey: "A3.5-T#076",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.5-T",
    title: "Topic: the Argand diagram and complex numbers as plane points/vectors.",
    contentType: "definition",
    widgetKey: "a3-argand",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.5-D#077",
    leafKey: "A3.5-D#077",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.5-D",
    title: "Definitions: Argand diagram; real axis; imaginary axis.",
    contentType: "definition",
    widgetKey: "a3-argand",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.5-C#078",
    leafKey: "A3.5-C#078",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.5-C",
    title:
      "Worked examples: plot complex numbers and geometric operations in the complex plane.",
    contentType: "computation",
    widgetKey: "a3-argand",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.6-D#079",
    leafKey: "A3.6-D#079",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.6-D",
    title:
      "Definitions: modulus |z|; argument Arg(z); polar form r(cos theta + i sin theta); principal argument.",
    contentType: "definition",
    widgetKey: "a3-polar",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.6-C#080",
    leafKey: "A3.6-C#080",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.6-C",
    title:
      "Worked examples: convert Cartesian to polar form; determine modulus and argument; handle quadrant choices.",
    contentType: "computation",
    widgetKey: "a3-polar",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.7-H#081",
    leafKey: "A3.7-H#081",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.7-H",
    title:
      "Theorem/formula family: properties and applications of polar form; arithmetic of polar forms; multiplication/division in polar form; powers of complex numbers; De Moivre's theorem; roots of complex numbers; roots of unity.",
    contentType: "theorem",
    widgetKey: "a3-powers",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.7-C#082",
    leafKey: "A3.7-C#082",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.7-C",
    title:
      "Worked examples: multiply/divide polar complex numbers; compute powers; find roots of unity and general nth roots.",
    contentType: "computation",
    widgetKey: "a3-powers",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.8-A#083",
    leafKey: "A3.8-A#083",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.8-A",
    title:
      "Application: derive and use trigonometric identities from complex exponentials/polar form.",
    contentType: "application",
    widgetKey: "a3-trig",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.8-C#084",
    leafKey: "A3.8-C#084",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.8-C",
    title:
      "Worked examples: express powers of sine/cosine; derive multiple-angle identities.",
    contentType: "computation",
    widgetKey: "a3-trig",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.9-A#085",
    leafKey: "A3.9-A#085",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.9-A",
    title: "Application: complex loci as circles, lines, rays, sectors, and regions.",
    contentType: "application",
    widgetKey: "a3-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.9-C#086",
    leafKey: "A3.9-C#086",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.9-C",
    title:
      "Worked examples: sketch sets defined by modulus/argument inequalities; interpret multiplication as rotation and scaling.",
    contentType: "computation",
    widgetKey: "a3-loci",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-T#087",
    leafKey: "A3.10-T#087",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.10-T",
    title:
      "Topic: roots, factors, polynomial division/factorisation, and real-coefficient constraints.",
    contentType: "definition",
    widgetKey: "a3-roots",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-T#088",
    leafKey: "A3.10-T#088",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.10-T",
    title: "Subtopic: roots and factors of polynomials.",
    contentType: "definition",
    widgetKey: "a3-roots",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-T#089",
    leafKey: "A3.10-T#089",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.10-T",
    title: "Subtopic: factorisation of polynomials with real coefficients.",
    contentType: "theorem",
    widgetKey: "a3-roots",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-H#090",
    leafKey: "A3.10-H#090",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.10-H",
    title:
      "Theorem/proposition family: remainder theorem; factor theorem; fundamental theorem of algebra; factorisation theorem over C; conjugate-root theorem for real polynomials; real polynomial factorisation into linear and quadratic factors.",
    contentType: "theorem",
    widgetKey: "a3-roots",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.10-C#091",
    leafKey: "A3.10-C#091",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.10-C",
    title:
      "Worked examples: factor complex polynomials; use known roots; find real quadratic factors from conjugate pairs.",
    contentType: "computation",
    widgetKey: "a3-roots",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.11-P#092",
    leafKey: "A3.11-P#092",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.11-P",
    title:
      "Proof topic: appendix note on proof by induction; induction base case, induction hypothesis, induction step, and common algebraic induction patterns.",
    contentType: "proof",
    widgetKey: "a3-induction",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.11-C#093",
    leafKey: "A3.11-C#093",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.11-C",
    title: "Worked examples: prove formulae by induction.",
    contentType: "computation",
    widgetKey: "a3-induction",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.12-H#094",
    leafKey: "A3.12-H#094",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.12-H",
    title:
      "Theorem: appendix binomial theorem for non-negative integer powers, including coefficient notation and complex-number use.",
    contentType: "theorem",
    widgetKey: "a3-binomial",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.12-C#095",
    leafKey: "A3.12-C#095",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.12-C",
    title:
      "Worked examples: expand binomials; identify coefficients; use binomial theorem in complex-number calculations.",
    contentType: "computation",
    widgetKey: "a3-binomial",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.13-A#096",
    leafKey: "A3.13-A#096",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.13-A",
    title:
      "Application: Maple syntax for complex arithmetic, polar form, roots, and plotting.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A3.P-Q#097",
    leafKey: "A3.P-Q#097",
    topicId: "00000002-0000-4000-8000-000000000003",
    chapterCode: "A3",
    code: "A3.P-Q",
    title:
      "Practice categories: arithmetic, conjugates, Argand diagrams, polar form, powers/roots, trig identities, loci, complex polynomials, induction, binomial theorem, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.1-T#098",
    leafKey: "A4.1-T#098",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.1-T",
    title: "Topic: linear equations, unknowns, coefficients, and solution sets.",
    contentType: "definition",
    widgetKey: "a4-two-line-system",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.1-D#099",
    leafKey: "A4.1-D#099",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.1-D",
    title: "Definitions: linear equation; solution; system of equations.",
    contentType: "definition",
    widgetKey: "a4-two-line-system",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.1-C#100",
    leafKey: "A4.1-C#100",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.1-C",
    title:
      "Worked examples: classify and solve small systems; interpret solution sets.",
    contentType: "computation",
    widgetKey: "a4-two-line-system",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.2-D#101",
    leafKey: "A4.2-D#101",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.2-D",
    title:
      "Definitions: systems of linear equations and matrix notation; coefficient matrix; augmented matrix; matrix equation representation.",
    contentType: "definition",
    widgetKey: "a4-matrix-notation",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.2-C#102",
    leafKey: "A4.2-C#102",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.2-C",
    title: "Worked examples: translate between systems and augmented matrices.",
    contentType: "computation",
    widgetKey: "a4-matrix-notation",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.3-D#103",
    leafKey: "A4.3-D#103",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.3-D",
    title:
      "Definitions: row interchange; adding a multiple of one row/equation to another; multiplying a row/equation by a non-zero scalar; equivalent systems.",
    contentType: "definition",
    widgetKey: "a4-row-ops",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.3-H#104",
    leafKey: "A4.3-H#104",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.3-H",
    title:
      "Theorem/proposition family: elementary row operations preserve the solution set of a linear system.",
    contentType: "theorem",
    widgetKey: "a4-row-ops",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.3-C#105",
    leafKey: "A4.3-C#105",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.3-C",
    title: "Worked examples: apply row operations while preserving solution sets.",
    contentType: "computation",
    widgetKey: "a4-row-ops",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.4-D#106",
    leafKey: "A4.4-D#106",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.4-D",
    title:
      "Definitions: solving systems of equations; row-echelon form; reduced row-echelon form; pivot; free variable; back-substitution.",
    contentType: "definition",
    widgetKey: "a4-gaussian",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.4-T#107",
    leafKey: "A4.4-T#107",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.4-T",
    title:
      "Subtopic: Gaussian elimination from an augmented matrix to row-echelon form.",
    contentType: "computation",
    widgetKey: "a4-gaussian",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.4-T#108",
    leafKey: "A4.4-T#108",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.4-T",
    title: "Subtopic: transformation to reduced row-echelon form.",
    contentType: "computation",
    widgetKey: "a4-gaussian",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.4-C#109",
    leafKey: "A4.4-C#109",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.4-C",
    title:
      "Worked examples: Gaussian elimination; transform to RREF; use back-substitution; solve unique, infinite, and inconsistent systems.",
    contentType: "computation",
    widgetKey: "a4-gaussian",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.5-H#110",
    leafKey: "A4.5-H#110",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.5-H",
    title:
      "Theorem/proposition family: deducing solubility from row-echelon form; echelon conditions for no solution, unique solution, and infinitely many solutions.",
    contentType: "theorem",
    widgetKey: "a4-solubility",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.5-C#111",
    leafKey: "A4.5-C#111",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.5-C",
    title: "Worked examples: diagnose consistency from echelon form.",
    contentType: "computation",
    widgetKey: "a4-solubility",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.6-T#112",
    leafKey: "A4.6-T#112",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.6-T",
    title: "Topic: parameter-dependent right-hand sides and consistency conditions.",
    contentType: "definition",
    widgetKey: "a4-general-solution",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.6-C#113",
    leafKey: "A4.6-C#113",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.6-C",
    title: "Worked examples: find conditions on b for solvability.",
    contentType: "computation",
    widgetKey: "a4-general-solution",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.7-H#114",
    leafKey: "A4.7-H#114",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.7-H",
    title:
      "Theorem/proposition family: general properties of the solution of Ax = b; homogeneous-system closure under linear combinations; difference of two particular solutions solves Ax = 0; general solution as particular solution plus homogeneous solution.",
    contentType: "theorem",
    widgetKey: "a4-homogeneous",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.7-C#115",
    leafKey: "A4.7-C#115",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.7-C",
    title:
      "Worked examples: express general solution sets and relate Ax = b to Ax = 0.",
    contentType: "computation",
    widgetKey: "a4-homogeneous",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.8-A#116",
    leafKey: "A4.8-A#116",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.8-A",
    title:
      "Applications: geometry, chemical engineering mixture/balance problems, and economics/input-output problems.",
    contentType: "application",
    widgetKey: "a4-application",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.8-C#117",
    leafKey: "A4.8-C#117",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.8-C",
    title:
      "Worked examples: model real scenarios as linear systems and interpret solution parameters.",
    contentType: "computation",
    widgetKey: "a4-application",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.9-A#118",
    leafKey: "A4.9-A#118",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.9-A",
    title:
      "Application: Maple commands for augmented matrices, row reduction, and solving systems.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A4.P-Q#119",
    leafKey: "A4.P-Q#119",
    topicId: "00000002-0000-4000-8000-000000000004",
    chapterCode: "A4",
    code: "A4.P-Q",
    title:
      "Practice categories: systems, augmented matrices, row operations, Gaussian elimination, RREF, consistency, parameter systems, applications, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-D#120",
    leafKey: "A5.1-D#120",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.1-D",
    title:
      "Definitions: matrix size/order; equality, addition and multiplication by a scalar; matrix multiplication; identity matrix; zero matrix.",
    contentType: "definition",
    widgetKey: "a5-multiply",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-T#121",
    leafKey: "A5.1-T#121",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.1-T",
    title: "Subtopic: matrix multiplication and compatible dimensions.",
    contentType: "computation",
    widgetKey: "a5-multiply",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-T#122",
    leafKey: "A5.1-T#122",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.1-T",
    title: "Subtopic: matrix arithmetic and systems of linear equations.",
    contentType: "application",
    widgetKey: "a5-multiply",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-H#123",
    leafKey: "A5.1-H#123",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.1-H",
    title:
      "Theorem/proposition family: matrix addition and scalar multiplication laws; matrix multiplication properties; non-commutativity of matrix multiplication; distributive/associative laws where valid.",
    contentType: "theorem",
    widgetKey: "a5-multiply",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.1-C#124",
    leafKey: "A5.1-C#124",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.1-C",
    title:
      "Worked examples: perform matrix arithmetic; verify compatible dimensions; express systems as matrix products.",
    contentType: "computation",
    widgetKey: "a5-multiply",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.2-D#125",
    leafKey: "A5.2-D#125",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.2-D",
    title:
      "Definitions: transpose of a matrix; symmetric matrix; skew-symmetric matrix.",
    contentType: "definition",
    widgetKey: "a5-transpose",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.2-T#126",
    leafKey: "A5.2-T#126",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.2-T",
    title:
      "Subtopic: uses of transposes in dot products, products, and symmetry checks.",
    contentType: "application",
    widgetKey: "a5-transpose",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.2-H#127",
    leafKey: "A5.2-H#127",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.2-H",
    title:
      "Theorem/proposition family: transpose of a transpose; transpose properties for sums, scalar multiples, and products.",
    contentType: "theorem",
    widgetKey: "a5-transpose",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.2-C#128",
    leafKey: "A5.2-C#128",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.2-C",
    title: "Worked examples: calculate transposes; use transpose identities.",
    contentType: "computation",
    widgetKey: "a5-transpose",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-D#129",
    leafKey: "A5.3-D#129",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.3-D",
    title:
      "Definitions: inverse of a matrix; left inverse; right inverse; invertible/singular matrix.",
    contentType: "definition",
    widgetKey: "a5-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-T#130",
    leafKey: "A5.3-T#130",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.3-T",
    title:
      "Subtopic: useful properties of inverses, including square-matrix requirement, inverse of inverse, and inverse of a product.",
    contentType: "theorem",
    widgetKey: "a5-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-T#131",
    leafKey: "A5.3-T#131",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.3-T",
    title: "Subtopic: calculating the inverse of a matrix by row-reducing (A | I).",
    contentType: "computation",
    widgetKey: "a5-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-T#132",
    leafKey: "A5.3-T#132",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.3-T",
    title: "Subtopic: inverse of a 2 x 2 matrix.",
    contentType: "theorem",
    widgetKey: "a5-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-T#133",
    leafKey: "A5.3-T#133",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.3-T",
    title:
      "Subtopic: inverses and solution of Ax = b, including when inverse methods are valid and when Gaussian elimination is preferable.",
    contentType: "application",
    widgetKey: "a5-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-H#134",
    leafKey: "A5.3-H#134",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.3-H",
    title:
      "Theorems/proposition family: left and right inverse agreement; invertibility iff reducible to identity; elementary-row-operation matrices; row-reduction inverse algorithm; left/right inverses become two-sided inverses; invertibility iff Ax=0 has only x=0; invertibility iff Ax=b has a unique solution for every b.",
    contentType: "theorem",
    widgetKey: "a5-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.3-C#135",
    leafKey: "A5.3-C#135",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.3-C",
    title:
      "Worked examples: test invertibility; compute inverses by row reduction; use 2 x 2 inverse formula; solve systems with inverses.",
    contentType: "computation",
    widgetKey: "a5-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-D#136",
    leafKey: "A5.4-D#136",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.4-D",
    title:
      "Definitions: determinant; 2 x 2 determinant; row-column minor; recursive n x n determinant definition; signed area/volume interpretation where used.",
    contentType: "definition",
    widgetKey: "a5-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-T#137",
    leafKey: "A5.4-T#137",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.4-T",
    title:
      "Subtopic: definition of a determinant through minors and recursive expansion.",
    contentType: "definition",
    widgetKey: "a5-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-T#138",
    leafKey: "A5.4-T#138",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.4-T",
    title:
      "Subtopic: properties of determinants, including row-operation effects and determinant of a product.",
    contentType: "theorem",
    widgetKey: "a5-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-T#139",
    leafKey: "A5.4-T#139",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.4-T",
    title:
      "Subtopic: efficient numerical evaluation of determinants using row-echelon form.",
    contentType: "computation",
    widgetKey: "a5-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-T#140",
    leafKey: "A5.4-T#140",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.4-T",
    title:
      "Subtopic: determinants and solutions of Ax = b, including determinant tests for invertibility.",
    contentType: "application",
    widgetKey: "a5-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-H#141",
    leafKey: "A5.4-H#141",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.4-H",
    title:
      "Theorem/proposition family: determinant properties; row-operation effects; determinant of equivalent row-echelon forms; determinant of triangular/echelon matrices; determinant of products; determinant criteria for invertibility; determinant of an inverse.",
    contentType: "theorem",
    widgetKey: "a5-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.4-C#142",
    leafKey: "A5.4-C#142",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.4-C",
    title:
      "Worked examples: compute determinants directly and by row reduction; use determinants to decide invertibility; solve or classify systems.",
    contentType: "computation",
    widgetKey: "a5-determinant",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.5-A#143",
    leafKey: "A5.5-A#143",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.5-A",
    title:
      "Application: Maple syntax for matrix arithmetic, transpose, inverse, determinant, and solving systems.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "A5.P-Q#144",
    leafKey: "A5.P-Q#144",
    topicId: "00000002-0000-4000-8000-000000000005",
    chapterCode: "A5",
    code: "A5.P-Q",
    title:
      "Practice categories: matrix operations, products, transpose, inverse, determinants, systems, applications, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.1-D#145",
    leafKey: "C1.1-D#145",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.1-D",
    title:
      "Definitions: natural, integer, rational, real intervals and set notation; subset relation.",
    contentType: "definition",
    widgetKey: "c1-intervals",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.1-C#146",
    leafKey: "C1.1-C#146",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.1-C",
    title: "Worked examples: classify numbers; use interval and set-builder notation.",
    contentType: "computation",
    widgetKey: "c1-intervals",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.2-T#147",
    leafKey: "C1.2-T#147",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.2-T",
    title:
      "Topic: algebraic inequalities, sign charts, rational inequalities, and interval solutions.",
    contentType: "definition",
    widgetKey: "c1-inequalities",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.2-C#148",
    leafKey: "C1.2-C#148",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.2-C",
    title:
      "Worked examples: solve polynomial and rational inequalities; express solution sets.",
    contentType: "computation",
    widgetKey: "c1-inequalities",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.3-D#149",
    leafKey: "C1.3-D#149",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.3-D",
    title: "Definitions: absolute value as distance and piecewise rule.",
    contentType: "definition",
    widgetKey: "c1-absolute-value",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.3-H#150",
    leafKey: "C1.3-H#150",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.3-H",
    title:
      "Theorem/proposition family: absolute-value algebra and inequality properties used to solve absolute-value problems.",
    contentType: "theorem",
    widgetKey: "c1-absolute-value",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.3-C#151",
    leafKey: "C1.3-C#151",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.3-C",
    title: "Worked examples: solve absolute-value inequalities and equations.",
    contentType: "computation",
    widgetKey: "c1-absolute-value",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.4-D#152",
    leafKey: "C1.4-D#152",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.4-D",
    title:
      "Definitions: function, domain, codomain, range, real-valued function, composition.",
    contentType: "definition",
    widgetKey: "c1-function-test",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.4-C#153",
    leafKey: "C1.4-C#153",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.4-C",
    title:
      "Worked examples: determine domains/ranges; compose functions; evaluate and sketch functions.",
    contentType: "computation",
    widgetKey: "c1-function-test",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.5-D#154",
    leafKey: "C1.5-D#154",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.5-D",
    title: "Definitions: polynomial function; rational function.",
    contentType: "definition",
    widgetKey: "c1-rational",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.5-C#155",
    leafKey: "C1.5-C#155",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.5-C",
    title:
      "Worked examples: identify domains, zeros, asymptotic restrictions, and basic graph features.",
    contentType: "computation",
    widgetKey: "c1-rational",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.6-T#156",
    leafKey: "C1.6-T#156",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.6-T",
    title:
      "Topic: sine/cosine/tangent and reciprocal trig functions, periodicity, identities, and exact values.",
    contentType: "definition",
    widgetKey: "c1-trig",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.6-H#157",
    leafKey: "C1.6-H#157",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.6-H",
    title:
      "Theorem/formula family: standard trig identities and transformations, with angles measured in radians for calculus.",
    contentType: "theorem",
    widgetKey: "c1-trig",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.6-C#158",
    leafKey: "C1.6-C#158",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.6-C",
    title:
      "Worked examples: compute exact trig values; transform trig expressions; solve basic trig equations.",
    contentType: "computation",
    widgetKey: "c1-trig",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.7-T#159",
    leafKey: "C1.7-T#159",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.7-T",
    title:
      "Topic: algebraic, trigonometric, exponential/logarithmic preview, and combinations of elementary functions.",
    contentType: "definition",
    widgetKey: "c1-transform",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.8-D#160",
    leafKey: "C1.8-D#160",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.8-D",
    title: "Definitions: implicit relation and implicitly defined function.",
    contentType: "definition",
    widgetKey: "c1-implicit",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.8-C#161",
    leafKey: "C1.8-C#161",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.8-C",
    title:
      "Worked examples: interpret curves defined by equations; identify when a relation locally acts as a function.",
    contentType: "computation",
    widgetKey: "c1-implicit",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.9-D#162",
    leafKey: "C1.9-D#162",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.9-D",
    title: "Definitions: intuitive and formal continuity at a point and on a domain.",
    contentType: "definition",
    widgetKey: "c1-continuity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.9-C#163",
    leafKey: "C1.9-C#163",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.9-C",
    title:
      "Worked examples: determine continuity of elementary and piecewise functions.",
    contentType: "computation",
    widgetKey: "c1-continuity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.10-A#164",
    leafKey: "C1.10-A#164",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.10-A",
    title:
      "Application: Maple syntax for functions, inequalities, plotting, and symbolic manipulation.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C1.P-Q#165",
    leafKey: "C1.P-Q#165",
    topicId: "00000002-0000-4000-8000-000000000006",
    chapterCode: "C1",
    code: "C1.P-Q",
    title:
      "Practice categories: sets, inequalities, absolute values, functions, graphs, trig, continuity, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-D#166",
    leafKey: "C2.1-D#166",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.1-D",
    title: "Definitions: limit as x tends to infinity; large-x behaviour.",
    contentType: "definition",
    widgetKey: "c2-limit-infinity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#167",
    leafKey: "C2.1-T#167",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.1-T",
    title: "Subtopic: basic rules for limits at infinity.",
    contentType: "theorem",
    widgetKey: "c2-limit-infinity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#168",
    leafKey: "C2.1-T#168",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.1-T",
    title: "Subtopic: the pinching theorem at infinity.",
    contentType: "theorem",
    widgetKey: "c2-limit-infinity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#169",
    leafKey: "C2.1-T#169",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.1-T",
    title:
      "Subtopic: limits of the form f(x)/g(x), especially rational-function growth comparisons.",
    contentType: "computation",
    widgetKey: "c2-limit-infinity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#170",
    leafKey: "C2.1-T#170",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.1-T",
    title:
      "Subtopic: limits of the form f(x)-g(x), especially rationalisation and dominant-term methods.",
    contentType: "computation",
    widgetKey: "c2-limit-infinity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-T#171",
    leafKey: "C2.1-T#171",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.1-T",
    title: "Subtopic: indeterminate forms and how to transform them before evaluation.",
    contentType: "definition",
    widgetKey: "c2-limit-infinity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-H#172",
    leafKey: "C2.1-H#172",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.1-H",
    title:
      "Theorem/proposition family: basic limit rules; pinching theorem; indeterminate-form handling.",
    contentType: "theorem",
    widgetKey: "c2-limit-infinity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.1-C#173",
    leafKey: "C2.1-C#173",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.1-C",
    title:
      "Worked examples: limits of rational functions; limits involving roots/differences; use pinching; identify indeterminate forms.",
    contentType: "computation",
    widgetKey: "c2-limit-infinity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.2-D#174",
    leafKey: "C2.2-D#174",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.2-D",
    title:
      "Definition: definition of lim f(x) as x tends to infinity using epsilon-M quantifiers.",
    contentType: "definition",
    widgetKey: "c2-epsilon-m",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.2-C#175",
    leafKey: "C2.2-C#175",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.2-C",
    title: "Worked examples: interpret epsilon/M bands geometrically.",
    contentType: "computation",
    widgetKey: "c2-epsilon-m",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.3-P#176",
    leafKey: "C2.3-P#176",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.3-P",
    title:
      "Proof topic: proving that lim f(x)=L using the limit definition; choosing M in response to epsilon.",
    contentType: "proof",
    widgetKey: "c2-epsilon-delta",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.3-C#177",
    leafKey: "C2.3-C#177",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.3-C",
    title:
      "Worked examples: construct epsilon/M proofs for rational and reciprocal functions.",
    contentType: "computation",
    widgetKey: "c2-epsilon-delta",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.4-P#178",
    leafKey: "C2.4-P#178",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.4-P",
    title: "Proof topic: MATH1141-only proofs of limit laws.",
    contentType: "proof",
    widgetKey: "c2-limit-laws",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.4-H#179",
    leafKey: "C2.4-H#179",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.4-H",
    title:
      "Theorems: sum, difference, scalar multiple, product, quotient, and order-preserving limit laws.",
    contentType: "theorem",
    widgetKey: "c2-limit-laws",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-D#180",
    leafKey: "C2.5-D#180",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.5-D",
    title:
      "Definitions: left-hand limit; right-hand limit; two-sided limit; continuity via limits.",
    contentType: "definition",
    widgetKey: "c2-limit-point",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-T#181",
    leafKey: "C2.5-T#181",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.5-T",
    title: "Subtopic: left-hand, right-hand and two-sided limits.",
    contentType: "definition",
    widgetKey: "c2-limit-point",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-T#182",
    leafKey: "C2.5-T#182",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.5-T",
    title: "Subtopic: limits and continuous functions.",
    contentType: "theorem",
    widgetKey: "c2-limit-point",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-T#183",
    leafKey: "C2.5-T#183",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.5-T",
    title: "Subtopic: rules for limits at a point.",
    contentType: "theorem",
    widgetKey: "c2-limit-point",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-H#184",
    leafKey: "C2.5-H#184",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.5-H",
    title:
      "Theorems/proposition family: pointwise limit rules; continuous-composition limit rule; pinching theorem at a point; continuous-function substitution.",
    contentType: "theorem",
    widgetKey: "c2-limit-point",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.5-C#185",
    leafKey: "C2.5-C#185",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.5-C",
    title:
      "Worked examples: evaluate point limits; compare one-sided limits; use algebraic simplification and continuity.",
    contentType: "computation",
    widgetKey: "c2-limit-point",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.6-A#186",
    leafKey: "C2.6-A#186",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.6-A",
    title: "Application: Maple limit syntax and graph-supported limit exploration.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C2.P-Q#187",
    leafKey: "C2.P-Q#187",
    topicId: "00000002-0000-4000-8000-000000000007",
    chapterCode: "C2",
    code: "C2.P-Q",
    title:
      "Practice categories: limits at infinity, epsilon/M proofs, one-sided limits, continuity limits, limit laws, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.1-H#188",
    leafKey: "C3.1-H#188",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C3",
    code: "C3.1-H",
    title:
      "Theorem/proposition family: sums, products, quotients, scalar multiples, and compositions of continuous functions remain continuous under valid hypotheses.",
    contentType: "theorem",
    widgetKey: "c3-combining",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.1-C#189",
    leafKey: "C3.1-C#189",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C3",
    code: "C3.1-C",
    title: "Worked examples: prove or classify continuity of combined functions.",
    contentType: "computation",
    widgetKey: "c3-combining",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.2-D#190",
    leafKey: "C3.2-D#190",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C3",
    code: "C3.2-D",
    title: "Definitions: continuity on open, closed, and half-open intervals.",
    contentType: "definition",
    widgetKey: "c3-interval-continuity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.2-C#191",
    leafKey: "C3.2-C#191",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C3",
    code: "C3.2-C",
    title:
      "Worked examples: determine interval continuity for piecewise and restricted-domain functions.",
    contentType: "computation",
    widgetKey: "c3-interval-continuity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.3-H#192",
    leafKey: "C3.3-H#192",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C3",
    code: "C3.3-H",
    title: "Theorem: intermediate value theorem and existence of roots/solutions.",
    contentType: "theorem",
    widgetKey: "c3-ivt",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.3-C#193",
    leafKey: "C3.3-C#193",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C3",
    code: "C3.3-C",
    title:
      "Worked examples: prove existence of solutions; locate roots using sign changes and continuity.",
    contentType: "computation",
    widgetKey: "c3-ivt",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.4-H#194",
    leafKey: "C3.4-H#194",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C3",
    code: "C3.4-H",
    title:
      "Theorem/corollary family: maximum-minimum theorem; continuous functions on closed bounded intervals attain maximum and minimum values and are bounded.",
    contentType: "theorem",
    widgetKey: "c3-extreme-value",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.4-C#195",
    leafKey: "C3.4-C#195",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C3",
    code: "C3.4-C",
    title: "Worked examples: identify why hypotheses matter; find guaranteed extrema.",
    contentType: "computation",
    widgetKey: "c3-extreme-value",
    qualityStatus: "exam-ready"
  },
  {
    id: "C3.P-Q#196",
    leafKey: "C3.P-Q#196",
    topicId: "00000002-0000-4000-8000-000000000008",
    chapterCode: "C3",
    code: "C3.P-Q",
    title:
      "Practice categories: continuity combinations, interval continuity, IVT, maximum-minimum theorem.",
    contentType: "computation",
    widgetKey: "continuity-ivt",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.1-D#197",
    leafKey: "C4.1-D#197",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.1-D",
    title:
      "Definitions: gradients of tangents and derivatives; tangent gradient; derivative as limit of difference quotient; differentiability.",
    contentType: "definition",
    widgetKey: "c4-secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.1-C#198",
    leafKey: "C4.1-C#198",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.1-C",
    title:
      "Worked examples: compute derivatives from first principles; interpret tangent slopes.",
    contentType: "computation",
    widgetKey: "c4-secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.2-H#199",
    leafKey: "C4.2-H#199",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.2-H",
    title:
      "Theorems/formula family: constant, power, sum, product, quotient, and chain rules.",
    contentType: "theorem",
    widgetKey: "c4-rules",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.2-C#200",
    leafKey: "C4.2-C#200",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.2-C",
    title:
      "Worked examples: differentiate algebraic, trig, composite, product, and quotient expressions.",
    contentType: "computation",
    widgetKey: "c4-rules",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.3-P#201",
    leafKey: "C4.3-P#201",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.3-P",
    title:
      "Proof topic: proofs of results in Section 4.2; derivations of rules from the derivative definition.",
    contentType: "proof",
    widgetKey: "c4-product-rule-proof",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.3-H#202",
    leafKey: "C4.3-H#202",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.3-H",
    title:
      "Theorem/proposition family: derivative of sin x from first principles and rational-power derivative rules where proved.",
    contentType: "theorem",
    widgetKey: "c4-product-rule-proof",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.4-T#203",
    leafKey: "C4.4-T#203",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.4-T",
    title: "Topic: differentiating implicitly defined relations.",
    contentType: "definition",
    widgetKey: "c4-implicit-diff",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.4-C#204",
    leafKey: "C4.4-C#204",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.4-C",
    title:
      "Worked examples: find dy/dx from implicit equations; tangent lines to implicit curves.",
    contentType: "computation",
    widgetKey: "c4-implicit-diff",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.5-H#205",
    leafKey: "C4.5-H#205",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.5-H",
    title:
      "Theorem/corollary family: differentiability implies continuity; discontinuity implies non-differentiability; split-function differentiability criterion with matching one-sided polynomial pieces; spline motivation.",
    contentType: "theorem",
    widgetKey: "c4-split",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.5-C#206",
    leafKey: "C4.5-C#206",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.5-C",
    title:
      "Worked examples: test differentiability and continuity of piecewise/split functions.",
    contentType: "computation",
    widgetKey: "c4-split",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.6-T#207",
    leafKey: "C4.6-T#207",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.6-T",
    title:
      "Topic: derivatives and function approximation; linear approximation and local tangent-line approximation.",
    contentType: "definition",
    widgetKey: "c4-linear-approx",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.6-C#208",
    leafKey: "C4.6-C#208",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.6-C",
    title: "Worked examples: approximate function values using derivatives.",
    contentType: "computation",
    widgetKey: "c4-linear-approx",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.7-A#209",
    leafKey: "C4.7-A#209",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.7-A",
    title:
      "Application: derivatives and rates of change, including related-rate style interpretations.",
    contentType: "application",
    widgetKey: "c4-rates",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.7-C#210",
    leafKey: "C4.7-C#210",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.7-C",
    title:
      "Worked examples: translate physical/geometric rate statements into derivative equations.",
    contentType: "computation",
    widgetKey: "c4-rates",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.8-D#211",
    leafKey: "C4.8-D#211",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.8-D",
    title:
      "Definitions: local maximum, local minimum and stationary points; critical point where introduced.",
    contentType: "definition",
    widgetKey: "c4-stationary",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.8-H#212",
    leafKey: "C4.8-H#212",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.8-H",
    title:
      "Theorem/formula family: derivative-zero necessary condition for interior extrema.",
    contentType: "theorem",
    widgetKey: "c4-stationary",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.8-C#213",
    leafKey: "C4.8-C#213",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.8-C",
    title:
      "Worked examples: find and classify stationary points at an introductory level.",
    contentType: "computation",
    widgetKey: "c4-stationary",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.9-A#214",
    leafKey: "C4.9-A#214",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.9-A",
    title:
      "Application: Maple derivative syntax, implicit differentiation, and plotting derivatives.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C4.P-Q#215",
    leafKey: "C4.P-Q#215",
    topicId: "00000002-0000-4000-8000-000000000009",
    chapterCode: "C4",
    code: "C4.P-Q",
    title:
      "Practice categories: derivatives, rules, implicit differentiation, split functions, approximations, rates, stationary points, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.1-H#216",
    leafKey: "C5.1-H#216",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.1-H",
    title: "Theorem: mean value theorem with continuity/differentiability hypotheses.",
    contentType: "theorem",
    widgetKey: "c5-mvt",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.1-C#217",
    leafKey: "C5.1-C#217",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.1-C",
    title: "Worked examples: verify hypotheses and find/interpret MVT points.",
    contentType: "computation",
    widgetKey: "c5-mvt",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.2-P#218",
    leafKey: "C5.2-P#218",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.2-P",
    title: "Proof topic: Rolle-style auxiliary function proof.",
    contentType: "proof",
    widgetKey: "c5-mvt-proof",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.2-H#219",
    leafKey: "C5.2-H#219",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.2-H",
    title: "Theorem: Rolle's theorem as the proof engine where used.",
    contentType: "theorem",
    widgetKey: "c5-mvt-proof",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.3-A#220",
    leafKey: "C5.3-A#220",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.3-A",
    title: "Application: proving inequalities by bounding derivatives.",
    contentType: "application",
    widgetKey: "c5-mvt-inequality",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.3-C#221",
    leafKey: "C5.3-C#221",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.3-C",
    title: "Worked examples: choose functions and intervals to prove inequalities.",
    contentType: "computation",
    widgetKey: "c5-mvt-inequality",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.4-A#222",
    leafKey: "C5.4-A#222",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.4-A",
    title: "Application: derivative-based approximation error bounds.",
    contentType: "application",
    widgetKey: "c5-error-bound",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.4-C#223",
    leafKey: "C5.4-C#223",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.4-C",
    title: "Worked examples: bound approximation errors.",
    contentType: "computation",
    widgetKey: "c5-error-bound",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.5-H#224",
    leafKey: "C5.5-H#224",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.5-H",
    title:
      "Theorem/formula family: sign of a derivative; positive derivative implies increasing; negative derivative implies decreasing; zero derivative on interval implies constant.",
    contentType: "theorem",
    widgetKey: "c5-sign-derivative",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.5-C#225",
    leafKey: "C5.5-C#225",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.5-C",
    title: "Worked examples: determine monotonicity from f'.",
    contentType: "computation",
    widgetKey: "c5-sign-derivative",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.6-D#226",
    leafKey: "C5.6-D#226",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.6-D",
    title: "Definitions: concavity and inflection behaviour where introduced.",
    contentType: "definition",
    widgetKey: "c5-concavity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.6-H#227",
    leafKey: "C5.6-H#227",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.6-H",
    title:
      "Theorem/lemma family: second derivative and applications; second derivative test; derivative-sign lemma used in the proof.",
    contentType: "theorem",
    widgetKey: "c5-concavity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.6-C#228",
    leafKey: "C5.6-C#228",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.6-C",
    title: "Worked examples: classify stationary points; use concavity.",
    contentType: "computation",
    widgetKey: "c5-concavity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.7-D#229",
    leafKey: "C5.7-D#229",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.7-D",
    title: "Definitions: global maximum/minimum; local extrema; critical point.",
    contentType: "definition",
    widgetKey: "c5-critical-points",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.7-H#230",
    leafKey: "C5.7-H#230",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.7-H",
    title:
      "Theorem: global extrema of continuous functions on closed intervals occur at critical points in the closed-interval sense.",
    contentType: "theorem",
    widgetKey: "c5-critical-points",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.7-C#231",
    leafKey: "C5.7-C#231",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.7-C",
    title: "Worked examples: optimization on closed intervals and open domains.",
    contentType: "computation",
    widgetKey: "c5-critical-points",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.8-A#232",
    leafKey: "C5.8-A#232",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.8-A",
    title: "Application: use derivative/MVT reasoning to bound the number of roots.",
    contentType: "application",
    widgetKey: "c5-counting-zeros",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.8-C#233",
    leafKey: "C5.8-C#233",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.8-C",
    title: "Worked examples: prove functions have at most/exactly a number of zeros.",
    contentType: "computation",
    widgetKey: "c5-counting-zeros",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.9-D#234",
    leafKey: "C5.9-D#234",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.9-D",
    title: "Definitions: antiderivative and family of primitives.",
    contentType: "definition",
    widgetKey: "c5-antiderivative",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.9-H#235",
    leafKey: "C5.9-H#235",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.9-H",
    title:
      "Theorem: any two antiderivatives of a continuous function on an interval differ by a constant.",
    contentType: "theorem",
    widgetKey: "c5-antiderivative",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.9-C#236",
    leafKey: "C5.9-C#236",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.9-C",
    title: "Worked examples: find basic antiderivatives before formal integration.",
    contentType: "computation",
    widgetKey: "c5-antiderivative",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.10-H#237",
    leafKey: "C5.10-H#237",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.10-H",
    title:
      "Theorem: L'Hopital's rule for 0/0 and infinity/infinity forms under valid conditions.",
    contentType: "theorem",
    widgetKey: "c5-lhopital",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.10-C#238",
    leafKey: "C5.10-C#238",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.10-C",
    title:
      "Worked examples: evaluate limits using L'Hopital and identify invalid uses.",
    contentType: "computation",
    widgetKey: "c5-lhopital",
    qualityStatus: "exam-ready"
  },
  {
    id: "C5.P-Q#239",
    leafKey: "C5.P-Q#239",
    topicId: "00000002-0000-4000-8000-000000000010",
    chapterCode: "C5",
    code: "C5.P-Q",
    title:
      "Practice categories: MVT, proof, inequalities, error bounds, monotonicity, second derivative, optimization, zeros, antiderivatives, L'Hopital.",
    contentType: "computation",
    widgetKey: "function-inequality-refresher",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.1-T#240",
    leafKey: "C6.1-T#240",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.1-T",
    title: "Topic: undoing functions and graphical intuition for inverses.",
    contentType: "definition",
    widgetKey: "c6-solving-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.2-D#241",
    leafKey: "C6.2-D#241",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.2-D",
    title: "Definitions: one-to-one/injective function and horizontal-line test.",
    contentType: "definition",
    widgetKey: "c6-one-to-one",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.2-H#242",
    leafKey: "C6.2-H#242",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.2-H",
    title:
      "Theorem/proposition family: horizontal line test; monotone increasing or decreasing functions are one-to-one.",
    contentType: "theorem",
    widgetKey: "c6-one-to-one",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.2-C#243",
    leafKey: "C6.2-C#243",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.2-C",
    title: "Worked examples: test one-to-one behaviour and restrict domains.",
    contentType: "computation",
    widgetKey: "c6-one-to-one",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.3-D#244",
    leafKey: "C6.3-D#244",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.3-D",
    title:
      "Definitions: inverse function, inverse domain/range relationship, composition identity.",
    contentType: "definition",
    widgetKey: "c6-inverse-reflection",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.3-H#245",
    leafKey: "C6.3-H#245",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.3-H",
    title:
      "Theorem: a one-to-one function has a unique inverse with swapped domain/range and composition identities.",
    contentType: "theorem",
    widgetKey: "c6-inverse-reflection",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.3-C#246",
    leafKey: "C6.3-C#246",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.3-C",
    title: "Worked examples: find inverse formulae and graph inverse functions.",
    contentType: "computation",
    widgetKey: "c6-inverse-reflection",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.4-H#247",
    leafKey: "C6.4-H#247",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.4-H",
    title:
      "Theorem: derivative of an inverse function and hypotheses for local inverse behaviour.",
    contentType: "theorem",
    widgetKey: "c6-inverse-theorem",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.4-C#248",
    leafKey: "C6.4-C#248",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.4-C",
    title:
      "Worked examples: compute inverse derivatives without explicitly finding the inverse.",
    contentType: "computation",
    widgetKey: "c6-inverse-theorem",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.5-D#249",
    leafKey: "C6.5-D#249",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.5-D",
    title: "Definitions: arcsin, arccos, arctan and their restricted domains/ranges.",
    contentType: "definition",
    widgetKey: "c6-inverse-trig",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.5-H#250",
    leafKey: "C6.5-H#250",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.5-H",
    title:
      "Theorem/formula family: applications to the trigonometric functions; derivatives and identities for inverse trigonometric functions.",
    contentType: "theorem",
    widgetKey: "c6-inverse-trig",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.5-C#251",
    leafKey: "C6.5-C#251",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.5-C",
    title:
      "Worked examples: evaluate inverse trig expressions and differentiate inverse trig functions.",
    contentType: "computation",
    widgetKey: "c6-inverse-trig",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.6-A#252",
    leafKey: "C6.6-A#252",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.6-A",
    title: "Application: Maple inverse-function and inverse-trig syntax.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C6.P-Q#253",
    leafKey: "C6.P-Q#253",
    topicId: "00000002-0000-4000-8000-000000000011",
    chapterCode: "C6",
    code: "C6.P-Q",
    title:
      "Practice categories: injectivity, inverse functions, inverse derivatives, inverse trig, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-T#254",
    leafKey: "C7.1-T#254",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.1-T",
    title:
      "Topic: graph-sketching checklist, intercepts, symmetry, asymptotes, monotonicity, concavity, and oblique asymptotes.",
    contentType: "application",
    widgetKey: "c7-cartesian",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-D#255",
    leafKey: "C7.1-D#255",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.1-D",
    title:
      "Definitions: vertical/horizontal/oblique asymptote; turning point; concavity-related sketch features.",
    contentType: "definition",
    widgetKey: "c7-cartesian",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-T#256",
    leafKey: "C7.1-T#256",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.1-T",
    title: "Subtopic: checklist for sketching curves from a Cartesian equation.",
    contentType: "application",
    widgetKey: "c7-cartesian",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-T#257",
    leafKey: "C7.1-T#257",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.1-T",
    title: "Subtopic: oblique asymptotes and long-run linear behaviour.",
    contentType: "definition",
    widgetKey: "c7-cartesian",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.1-C#258",
    leafKey: "C7.1-C#258",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.1-C",
    title: "Worked examples: sketch Cartesian curves from calculus data.",
    contentType: "computation",
    widgetKey: "c7-cartesian",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-D#259",
    leafKey: "C7.2-D#259",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.2-D",
    title: "Definitions: parametric curve; parameter; parametrisation of conics.",
    contentType: "definition",
    widgetKey: "c7-parametric",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-T#260",
    leafKey: "C7.2-T#260",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.2-T",
    title: "Subtopic: parametrisation of conic sections.",
    contentType: "definition",
    widgetKey: "c7-parametric",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-T#261",
    leafKey: "C7.2-T#261",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.2-T",
    title: "Subtopic: calculus and parametric curves.",
    contentType: "application",
    widgetKey: "c7-parametric",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-H#262",
    leafKey: "C7.2-H#262",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.2-H",
    title:
      "Theorem/proposition family: dy/dx and higher derivative relationships for parametric curves.",
    contentType: "theorem",
    widgetKey: "c7-parametric",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-A#263",
    leafKey: "C7.2-A#263",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.2-A",
    title: "Application: cycloid and curve of fastest descent context.",
    contentType: "application",
    widgetKey: "c7-parametric",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.2-C#264",
    leafKey: "C7.2-C#264",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.2-C",
    title:
      "Worked examples: sketch parametric curves; derive tangent slopes; work with conic parametrisations and cycloids.",
    contentType: "computation",
    widgetKey: "c7-parametric",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-D#265",
    leafKey: "C7.3-D#265",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.3-D",
    title: "Definitions: polar coordinates; polar curve r=f(theta).",
    contentType: "definition",
    widgetKey: "c7-polar",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-T#266",
    leafKey: "C7.3-T#266",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.3-T",
    title: "Subtopic: basic sketches of polar curves.",
    contentType: "application",
    widgetKey: "c7-polar",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-T#267",
    leafKey: "C7.3-T#267",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.3-T",
    title: "Subtopic: sketching polar curves using calculus.",
    contentType: "application",
    widgetKey: "c7-polar",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-H#268",
    leafKey: "C7.3-H#268",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.3-H",
    title:
      "Theorem/formula family: Cartesian-polar conversion and calculus features for polar curves.",
    contentType: "theorem",
    widgetKey: "c7-polar",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.3-C#269",
    leafKey: "C7.3-C#269",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.3-C",
    title:
      "Worked examples: sketch basic polar curves; use calculus to analyze polar curves.",
    contentType: "computation",
    widgetKey: "c7-polar",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.4-A#270",
    leafKey: "C7.4-A#270",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.4-A",
    title: "Application: Maple plotting for Cartesian, parametric, and polar curves.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C7.P-Q#271",
    leafKey: "C7.P-Q#271",
    topicId: "00000002-0000-4000-8000-000000000012",
    chapterCode: "C7",
    code: "C7.P-Q",
    title:
      "Practice categories: Cartesian sketching, asymptotes, parametric curves, conics, cycloid, polar coordinates, polar calculus, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-D#272",
    leafKey: "C8.1-D#272",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.1-D",
    title:
      "Definitions: area under a curve; partition; Riemann sum; Riemann integral; integrability.",
    contentType: "definition",
    widgetKey: "c8-riemann",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-T#273",
    leafKey: "C8.1-T#273",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.1-T",
    title: "Subtopic: area of regions with curved boundaries.",
    contentType: "application",
    widgetKey: "c8-riemann",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-T#274",
    leafKey: "C8.1-T#274",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.1-T",
    title: "Subtopic: approximations of area using Riemann sums.",
    contentType: "computation",
    widgetKey: "c8-riemann",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-T#275",
    leafKey: "C8.1-T#275",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.1-T",
    title:
      "Subtopic: definition of area under the graph of a function and the Riemann integral.",
    contentType: "definition",
    widgetKey: "c8-riemann",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.1-C#276",
    leafKey: "C8.1-C#276",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.1-C",
    title:
      "Worked examples: approximate area with rectangles; compare left/right/midpoint-style sums; interpret integral definition.",
    contentType: "computation",
    widgetKey: "c8-riemann",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.2-H#277",
    leafKey: "C8.2-H#277",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.2-H",
    title:
      "Theorem: bounded piecewise continuous functions on a closed interval are Riemann integrable.",
    contentType: "theorem",
    widgetKey: "c8-darboux",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.2-C#278",
    leafKey: "C8.2-C#278",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.2-C",
    title: "Worked examples: evaluate definite integrals as limits of Riemann sums.",
    contentType: "computation",
    widgetKey: "c8-darboux",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.3-D#279",
    leafKey: "C8.3-D#279",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.3-D",
    title: "Definitions: signed area and orientation relative to the x-axis.",
    contentType: "definition",
    widgetKey: "c8-signed-area",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.3-C#280",
    leafKey: "C8.3-C#280",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.3-C",
    title:
      "Worked examples: compute net signed area and separate positive/negative contributions.",
    contentType: "computation",
    widgetKey: "c8-signed-area",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.4-H#281",
    leafKey: "C8.4-H#281",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.4-H",
    title:
      "Theorem/proposition family: basic properties of the Riemann integral; linearity, interval additivity, comparison, and bounds for definite integrals.",
    contentType: "theorem",
    widgetKey: "c8-additivity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.4-C#282",
    leafKey: "C8.4-C#282",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.4-C",
    title: "Worked examples: simplify integrals using properties.",
    contentType: "computation",
    widgetKey: "c8-additivity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.5-H#283",
    leafKey: "C8.5-H#283",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.5-H",
    title: "Theorem: first fundamental theorem of calculus for accumulation functions.",
    contentType: "theorem",
    widgetKey: "c8-ftc1",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.5-C#284",
    leafKey: "C8.5-C#284",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.5-C",
    title: "Worked examples: differentiate functions defined by integrals.",
    contentType: "computation",
    widgetKey: "c8-ftc1",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.6-H#285",
    leafKey: "C8.6-H#285",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.6-H",
    title: "Theorem: second fundamental theorem of calculus/evaluation theorem.",
    contentType: "theorem",
    widgetKey: "c8-ftc2",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.6-H#286",
    leafKey: "C8.6-H#286",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.6-H",
    title:
      "Corollary: integrating a derivative recovers f(x)-f(a), linking differentiation, integration, and constants of integration.",
    contentType: "theorem",
    widgetKey: "c8-ftc2",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.6-C#287",
    leafKey: "C8.6-C#287",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.6-C",
    title: "Worked examples: evaluate definite integrals using antiderivatives.",
    contentType: "computation",
    widgetKey: "c8-ftc2",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.7-D#288",
    leafKey: "C8.7-D#288",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.7-D",
    title: "Definitions: indefinite integral and constant of integration.",
    contentType: "definition",
    widgetKey: "c8-indefinite",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.7-H#289",
    leafKey: "C8.7-H#289",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.7-H",
    title: "Theorem/proposition family: linearity rules for indefinite integrals.",
    contentType: "theorem",
    widgetKey: "c8-indefinite",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.7-C#290",
    leafKey: "C8.7-C#290",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.7-C",
    title: "Worked examples: use basic antiderivative rules.",
    contentType: "computation",
    widgetKey: "c8-indefinite",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.8-H#291",
    leafKey: "C8.8-H#291",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.8-H",
    title:
      "Theorem/proposition family: substitution rule for indefinite integrals; change of variables formula for definite integrals; constant-shift integral identities.",
    contentType: "theorem",
    widgetKey: "c8-substitution",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.8-C#292",
    leafKey: "C8.8-C#292",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.8-C",
    title:
      "Worked examples: choose substitutions; change limits; evaluate substituted integrals.",
    contentType: "computation",
    widgetKey: "c8-substitution",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.9-H#293",
    leafKey: "C8.9-H#293",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.9-H",
    title: "Theorem/formula family: integration by parts formula.",
    contentType: "theorem",
    widgetKey: "c8-by-parts",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.9-C#294",
    leafKey: "C8.9-C#294",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.9-C",
    title: "Worked examples: choose u and dv; repeated parts.",
    contentType: "computation",
    widgetKey: "c8-by-parts",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.10-D#295",
    leafKey: "C8.10-D#295",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.10-D",
    title:
      "Definitions: improper integral over infinite intervals and with infinite discontinuities.",
    contentType: "definition",
    widgetKey: "c8-improper",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.10-H#296",
    leafKey: "C8.10-H#296",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.10-H",
    title: "Theorem/proposition family: convergence and divergence of p-integrals.",
    contentType: "theorem",
    widgetKey: "c8-improper",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.10-C#297",
    leafKey: "C8.10-C#297",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.10-C",
    title: "Worked examples: determine convergence/divergence by limits.",
    contentType: "computation",
    widgetKey: "c8-improper",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.11-H#298",
    leafKey: "C8.11-H#298",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.11-H",
    title: "Theorems: comparison and limit-comparison tests for improper integrals.",
    contentType: "theorem",
    widgetKey: "c8-comparison",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.11-C#299",
    leafKey: "C8.11-C#299",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.11-C",
    title: "Worked examples: prove convergence/divergence using comparison.",
    contentType: "computation",
    widgetKey: "c8-comparison",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.12-A#300",
    leafKey: "C8.12-A#300",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.12-A",
    title:
      "Application: functions defined by variable-limit integrals and their derivatives/properties.",
    contentType: "application",
    widgetKey: "c8-integral-function",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.12-C#301",
    leafKey: "C8.12-C#301",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.12-C",
    title: "Worked examples: analyze accumulation functions.",
    contentType: "computation",
    widgetKey: "c8-integral-function",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.13-A#302",
    leafKey: "C8.13-A#302",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.13-A",
    title:
      "Application: Maple definite/indefinite integration and plotting integral functions.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C8.P-Q#303",
    leafKey: "C8.P-Q#303",
    topicId: "00000002-0000-4000-8000-000000000013",
    chapterCode: "C8",
    code: "C8.P-Q",
    title:
      "Practice categories: Riemann sums, signed area, integral properties, FTC, indefinite integrals, substitution, parts, improper integrals, comparison tests, integral-defined functions, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.1-T#304",
    leafKey: "C9.1-T#304",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.1-T",
    title: "Topic: power laws and logarithm laws as calculus prerequisites.",
    contentType: "definition",
    widgetKey: "c9-powers-logs",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.2-D#305",
    leafKey: "C9.2-D#305",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.2-D",
    title:
      "Definitions: natural logarithm via integral/area viewpoint where introduced; domain/range.",
    contentType: "definition",
    widgetKey: "c9-natural-log",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.2-H#306",
    leafKey: "C9.2-H#306",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.2-H",
    title:
      "Theorem/proposition family: natural logarithm function properties, logarithm laws, monotonicity, derivative, and integral links.",
    contentType: "theorem",
    widgetKey: "c9-natural-log",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.2-C#307",
    leafKey: "C9.2-C#307",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.2-C",
    title:
      "Worked examples: simplify logarithms and differentiate/integrate ln-related expressions.",
    contentType: "computation",
    widgetKey: "c9-natural-log",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.3-D#308",
    leafKey: "C9.3-D#308",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.3-D",
    title: "Definitions: exponential as inverse of ln; e^x.",
    contentType: "definition",
    widgetKey: "c9-exponential",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.3-H#309",
    leafKey: "C9.3-H#309",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.3-H",
    title:
      "Theorem/proposition family: exponential function properties, inverse relation with ln, derivative/integral, and laws of e^x.",
    contentType: "theorem",
    widgetKey: "c9-exponential",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.3-C#310",
    leafKey: "C9.3-C#310",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.3-C",
    title: "Worked examples: differentiate and integrate exponentials.",
    contentType: "computation",
    widgetKey: "c9-exponential",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.4-D#311",
    leafKey: "C9.4-D#311",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.4-D",
    title:
      "Definitions: exponentials and logarithms with other bases, including irrational powers and log_b(x).",
    contentType: "definition",
    widgetKey: "c9-other-bases",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.4-H#312",
    leafKey: "C9.4-H#312",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.4-H",
    title:
      "Theorem/proposition family: a^x and log_a(x) definitions, laws, change of base, and differentiation rules.",
    contentType: "theorem",
    widgetKey: "c9-other-bases",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.4-C#313",
    leafKey: "C9.4-C#313",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.4-C",
    title:
      "Worked examples: change base and differentiate other-base exponential/log functions.",
    contentType: "computation",
    widgetKey: "c9-other-bases",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.5-C#314",
    leafKey: "C9.5-C#314",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.5-C",
    title: "Worked examples: integrate forms leading to ln|u|.",
    contentType: "computation",
    widgetKey: "c9-integration-ln",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.6-C#315",
    leafKey: "C9.6-C#315",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.6-C",
    title:
      "Worked examples: use logs to differentiate products, quotients, powers, and variable-base/variable-exponent expressions.",
    contentType: "computation",
    widgetKey: "c9-log-diff",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.7-A#316",
    leafKey: "C9.7-A#316",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.7-A",
    title:
      "Application: indeterminate forms with powers; convert 0^0, 1^infinity, and infinity^0 style limits using logs/exponentials.",
    contentType: "application",
    widgetKey: "c9-indeterminate",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.7-C#317",
    leafKey: "C9.7-C#317",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.7-C",
    title: "Worked examples: evaluate indeterminate power limits.",
    contentType: "computation",
    widgetKey: "c9-indeterminate",
    qualityStatus: "exam-ready"
  },
  {
    id: "C9.P-Q#318",
    leafKey: "C9.P-Q#318",
    topicId: "00000002-0000-4000-8000-000000000014",
    chapterCode: "C9",
    code: "C9.P-Q",
    title:
      "Practice categories: log laws, ln/exp derivatives and integrals, other bases, logarithmic differentiation, indeterminate powers.",
    contentType: "computation",
    widgetKey: "secant-tangent",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.1-D#319",
    leafKey: "C10.1-D#319",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.1-D",
    title:
      "Definitions: hyperbolic sine and cosine functions, sinh x and cosh x, from exponentials.",
    contentType: "definition",
    widgetKey: "c10-sinh-cosh",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.1-H#320",
    leafKey: "C10.1-H#320",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.1-H",
    title:
      "Theorem/proposition family: basic cosh/sinh properties and graph behaviour.",
    contentType: "theorem",
    widgetKey: "c10-sinh-cosh",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.1-C#321",
    leafKey: "C10.1-C#321",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.1-C",
    title: "Worked examples: evaluate and graph sinh/cosh.",
    contentType: "computation",
    widgetKey: "c10-sinh-cosh",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.2-D#322",
    leafKey: "C10.2-D#322",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.2-D",
    title: "Definitions: tanh, coth, sech, csch.",
    contentType: "definition",
    widgetKey: "c10-other",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.2-C#323",
    leafKey: "C10.2-C#323",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.2-C",
    title: "Worked examples: manipulate and evaluate hyperbolic functions.",
    contentType: "computation",
    widgetKey: "c10-other",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.3-H#324",
    leafKey: "C10.3-H#324",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.3-H",
    title:
      "Theorem/formula family: hyperbolic identities and analogies/differences from trig identities.",
    contentType: "theorem",
    widgetKey: "c10-identity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.3-C#325",
    leafKey: "C10.3-C#325",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.3-C",
    title: "Worked examples: prove and use hyperbolic identities.",
    contentType: "computation",
    widgetKey: "c10-identity",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.4-H#326",
    leafKey: "C10.4-H#326",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.4-H",
    title:
      "Theorem/formula family: hyperbolic derivatives and integrals table for hyperbolic functions.",
    contentType: "theorem",
    widgetKey: "c10-derivative",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.4-C#327",
    leafKey: "C10.4-C#327",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.4-C",
    title: "Worked examples: differentiate and integrate hyperbolic expressions.",
    contentType: "computation",
    widgetKey: "c10-derivative",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.5-D#328",
    leafKey: "C10.5-D#328",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.5-D",
    title: "Definitions: inverse hyperbolic functions and logarithmic forms.",
    contentType: "definition",
    widgetKey: "c10-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.5-H#329",
    leafKey: "C10.5-H#329",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.5-H",
    title:
      "Theorem/proposition family: logarithmic identities for inverse hyperbolic functions and derivatives of inverse hyperbolic functions.",
    contentType: "theorem",
    widgetKey: "c10-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.5-C#330",
    leafKey: "C10.5-C#330",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.5-C",
    title:
      "Worked examples: evaluate, rewrite, and differentiate inverse hyperbolic functions.",
    contentType: "computation",
    widgetKey: "c10-inverse",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.6-C#331",
    leafKey: "C10.6-C#331",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.6-C",
    title:
      "Worked examples: recognize integrals that produce inverse hyperbolic functions.",
    contentType: "computation",
    widgetKey: "c10-integration",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.7-T#332",
    leafKey: "C10.7-T#332",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.7-T",
    title:
      "Topic: consolidated identity, derivative, integral, and inverse formula reference.",
    contentType: "definition",
    widgetKey: "c10-comparison",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.8-A#333",
    leafKey: "C10.8-A#333",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.8-A",
    title: "Application: catenary as a hyperbolic-cosine model.",
    contentType: "application",
    widgetKey: "c10-catenary",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.8-H#334",
    leafKey: "C10.8-H#334",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.8-H",
    title:
      "Theorem/lemma family: catenary equation theorem and supporting arc-length/differential-equation lemmas.",
    contentType: "theorem",
    widgetKey: "c10-catenary",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.9-A#335",
    leafKey: "C10.9-A#335",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.9-A",
    title:
      "Application: Maple syntax for hyperbolic functions and inverse hyperbolic functions.",
    contentType: "application",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "C10.P-Q#336",
    leafKey: "C10.P-Q#336",
    topicId: "00000002-0000-4000-8000-000000000015",
    chapterCode: "C10",
    code: "C10.P-Q",
    title:
      "Practice categories: hyperbolic definitions, identities, derivatives, integrals, inverse hyperbolic functions, catenary, Maple.",
    contentType: "computation",
    widgetKey: "maple-sandbox",
    qualityStatus: "exam-ready"
  },
  {
    id: "R1-Q#337",
    leafKey: "R1-Q#337",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R1-Q",
    title:
      "Inequalities and absolute values: sketch regions, solve polynomial/rational/absolute inequalities.",
    contentType: "computation",
    widgetKey: "revision-inequality-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R2-Q#338",
    leafKey: "R2-Q#338",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R2-Q",
    title:
      "Trigonometry: exact values, compound/double-angle formulae, amplitude/period, single-sine form.",
    contentType: "computation",
    widgetKey: "revision-trig-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R3-Q#339",
    leafKey: "R3-Q#339",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R3-Q",
    title:
      "Functions: domain/range, graph sketching, split functions, tangent identity.",
    contentType: "computation",
    widgetKey: "revision-functions-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R4-Q#340",
    leafKey: "R4-Q#340",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R4-Q",
    title:
      "Limits of rational functions: evaluate finite and infinite rational limits.",
    contentType: "computation",
    widgetKey: "revision-rational-limit-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R5-Q#341",
    leafKey: "R5-Q#341",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R5-Q",
    title:
      "Simple differentiation: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions.",
    contentType: "computation",
    widgetKey: "revision-differentiation-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R6-Q#342",
    leafKey: "R6-Q#342",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R6-Q",
    title: "Tangents and normals: compute tangent/normal equations from derivatives.",
    contentType: "computation",
    widgetKey: "revision-tangent-normal-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R7-Q#343",
    leafKey: "R7-Q#343",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R7-Q",
    title: "Stationary points: locate and classify stationary points.",
    contentType: "computation",
    widgetKey: "revision-stationary-points-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R8-Q#344",
    leafKey: "R8-Q#344",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R8-Q",
    title: "Integration: basic antiderivatives and definite integrals.",
    contentType: "computation",
    widgetKey: "revision-integration-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R9-Q#345",
    leafKey: "R9-Q#345",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R9-Q",
    title: "Integration by substitution: choose substitutions and evaluate.",
    contentType: "computation",
    widgetKey: "revision-substitution-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R10-Q#346",
    leafKey: "R10-Q#346",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R10-Q",
    title: "Area and volume: areas under/between curves and volumes where included.",
    contentType: "computation",
    widgetKey: "revision-area-volume-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R11-Q#347",
    leafKey: "R11-Q#347",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R11-Q",
    title: "Logarithms: simplify and solve logarithmic expressions/equations.",
    contentType: "computation",
    widgetKey: "revision-logarithms-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R12-Q#348",
    leafKey: "R12-Q#348",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R12-Q",
    title: "Remainder theorem: use polynomial division/remainders.",
    contentType: "theorem",
    widgetKey: "revision-remainder-theorem-simulator",
    qualityStatus: "exam-ready"
  },
  {
    id: "R13-Q#349",
    leafKey: "R13-Q#349",
    topicId: "00000002-0000-4000-8000-000000000016",
    chapterCode: "R1",
    code: "R13-Q",
    title: "Binomial theorem: expand and identify binomial coefficients/terms.",
    contentType: "theorem",
    widgetKey: "revision-binomial-theorem-simulator",
    qualityStatus: "exam-ready"
  }
];
