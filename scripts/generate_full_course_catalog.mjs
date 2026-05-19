import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { format, resolveConfig } from "prettier";
import { A1_AUTHORED_OVERLAYS } from "./content_overlays/a1.mjs";
import { A2_AUTHORED_OVERLAYS } from "./content_overlays/a2.mjs";
import { A3_AUTHORED_OVERLAYS } from "./content_overlays/a3.mjs";
import { A4_AUTHORED_OVERLAYS } from "./content_overlays/a4.mjs";
import { A5_AUTHORED_OVERLAYS } from "./content_overlays/a5.mjs";
import { C1_AUTHORED_OVERLAYS } from "./content_overlays/c1.mjs";
import { C2_AUTHORED_OVERLAYS } from "./content_overlays/c2.mjs";
import { C3_AUTHORED_OVERLAYS } from "./content_overlays/c3.mjs";
import { C4_AUTHORED_OVERLAYS } from "./content_overlays/c4.mjs";
import { C5_AUTHORED_OVERLAYS, c5QuestionScenario } from "./content_overlays/c5.mjs";
import { C6_AUTHORED_OVERLAYS, c6QuestionScenario } from "./content_overlays/c6.mjs";
import { C7_AUTHORED_OVERLAYS, c7QuestionScenario } from "./content_overlays/c7.mjs";
import { C8_AUTHORED_OVERLAYS, c8QuestionScenario } from "./content_overlays/c8.mjs";
import { C9_AUTHORED_OVERLAYS, c9QuestionScenario } from "./content_overlays/c9.mjs";
import { C10_AUTHORED_OVERLAYS, c10QuestionScenario } from "./content_overlays/c10.mjs";
import { R1_AUTHORED_OVERLAYS, r1QuestionScenario } from "./content_overlays/r1.mjs";

const CREATED_AT = "2026-05-19T00:00:00.000Z";
const root = process.cwd();
const inventoryPath = join(root, "content_inventory.md");
const outputPath = join(root, "lib/content/fullCourseCatalog.ts");
const indexOutputPath = join(root, "lib/content/fullCourseIndex.ts");
const shellIndexOutputPath = join(root, "lib/content/courseShellIndex.ts");
const searchIndexOutputPath = join(root, "lib/content/courseSearchIndex.ts");
const bundleDir = join(root, "lib/content/chapterBundles");
const publicContentDir = join(root, "public/content");
const publicBundleDir = join(root, "public/content/chapterBundles");
const qualityManifestPath = join(root, "lib/content/fullCourseQualityManifest.json");
const leafPattern =
  /^- \[ \]\s+([^:]+):\s+(.+?)\s+\{\s*contentType:\s*"([^"]+)",\s*interactivityCandidate:\s*"([^"]+)",\s*priority:\s*([123])\s*\}$/;
const A1_QUESTION_SCENARIOS = {
  "A1.1": [
    (entry) =>
      a1Latex({
        entry,
        acceptedLatex: ["\\mathbf{a}+\\mathbf{b}", "\\mathbf{b}+\\mathbf{a}"],
        promptLatex: "2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}",
        promptMarkdown:
          "Simplify $2(\\mathbf{a}-\\mathbf{b})+3\\mathbf{b}-\\mathbf{a}$. Type the simplified vector expression in LaTeX.",
        solutionLatex: "\\mathbf{a}+\\mathbf{b}",
        solutionMarkdown:
          "Expand to $2\\mathbf{a}-2\\mathbf{b}+3\\mathbf{b}-\\mathbf{a}$, then collect like vector terms to get $\\mathbf{a}+\\mathbf{b}$."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [3, 4],
        promptLatex: "3\\mathbf{i}+4\\mathbf{j}",
        promptMarkdown:
          "A displacement is 3 metres east and 4 metres north. Enter its component vector.",
        solutionLatex: "(3,4)",
        solutionMarkdown:
          "With east as the first component and north as the second, the displacement is $(3,4)$."
      }),
    (entry, id) =>
      a1Mcq({
        entry,
        id,
        correctMarkdown: "A vector quantity needs both magnitude and direction.",
        distractors: [
          "A vector is completely determined by its magnitude.",
          "A vector must always start at the origin."
        ],
        promptLatex: "\\|\\mathbf{a}\\|",
        promptMarkdown:
          "Choose the statement that correctly separates a vector from its magnitude.",
        solutionLatex: "\\mathbf{a}\\ne\\|\\mathbf{a}\\|",
        solutionMarkdown:
          "$\\mathbf{a}$ is the directed vector, while $\\|\\mathbf{a}\\|$ is only its size."
      }),
    (entry) =>
      a1Step({
        entry,
        promptLatex: "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
        promptMarkdown:
          "Fill the key expressions in the vector proof that the triangle medians meet at the centroid.",
        steps: [
          {
            acceptedLatex: [
              "\\frac{1}{2}(\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{b}+\\mathbf{c})/2"
            ],
            hintMarkdown:
              "The midpoint of the side from $\\mathbf{b}$ to $\\mathbf{c}$ averages the endpoints.",
            promptMarkdown:
              "Position vector of the midpoint of the side joining $\\mathbf{b}$ and $\\mathbf{c}$."
          },
          {
            acceptedLatex: [
              "\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
              "(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})/3"
            ],
            hintMarkdown:
              "Move two-thirds of the way from a vertex to the opposite midpoint.",
            promptMarkdown: "Position vector of the common centroid."
          }
        ],
        solutionLatex: "\\mathbf{g}=\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})",
        solutionMarkdown:
          "Each median contains the point $\\frac{1}{3}(\\mathbf{a}+\\mathbf{b}+\\mathbf{c})$, so the medians are concurrent."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [3, 1],
        promptLatex: "5\\mathbf{i}-2\\mathbf{i}+\\mathbf{j}",
        promptMarkdown:
          "A path moves 5 units east, 2 units west, and 1 unit north. Enter the net displacement vector.",
        solutionLatex: "(3,1)",
        solutionMarkdown:
          "East-west components combine to $5-2=3$, and the north component is 1, so the net vector is $(3,1)$."
      })
  ],
  "A1.2": [
    (entry) =>
      a1Latex({
        entry,
        acceptedLatex: ["(-5,-6,11)", "\\left(-5,-6,11\\right)"],
        promptLatex: "3(1,-2,3)-2(4,0,-1)",
        promptMarkdown:
          "For $\\mathbf{u}=(1,-2,3)$ and $\\mathbf{v}=(4,0,-1)$, type $3\\mathbf{u}-2\\mathbf{v}$ using angle-bracket vector input.",
        solutionLatex: "(-5,-6,11)",
        solutionMarkdown:
          "$3\\mathbf{u}=(3,-6,9)$ and $2\\mathbf{v}=(8,0,-2)$, so $3\\mathbf{u}-2\\mathbf{v}=(-5,-6,11)$."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [-1, 4, 4],
        promptLatex: "(2,-1,4)+(-3,5,0)",
        promptMarkdown: "Enter the component vector $(2,-1,4)+(-3,5,0)$.",
        solutionLatex: "(-1,4,4)",
        solutionMarkdown: "Add matching components: $(2-3,-1+5,4+0)=(-1,4,4)$."
      }),
    (entry, id) =>
      a1Mcq({
        entry,
        id,
        correctMarkdown:
          "Vectors in $\\mathbb{R}^n$ are added component by component, and the dimensions must match.",
        distractors: [
          "Vectors can be added whenever their lengths have the same magnitude.",
          "To add vectors in $\\mathbb{R}^n$, multiply corresponding components."
        ],
        promptLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
        promptMarkdown:
          "Choose the correct rule for vector addition in $\\mathbb{R}^n$.",
        solutionLatex: "\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ldots,u_n+v_n)",
        solutionMarkdown:
          "Addition is defined componentwise and only between vectors with the same number of components."
      }),
    (entry) =>
      a1Step({
        entry,
        promptLatex:
          "\\lambda(\\mathbf{u}+\\mathbf{v})=\\lambda\\mathbf{u}+\\lambda\\mathbf{v}",
        promptMarkdown:
          "Fill the componentwise proof of distributivity in $\\mathbb{R}^n$.",
        steps: [
          {
            acceptedLatex: ["\\lambda(u_i+v_i)"],
            hintMarkdown:
              "Look at the $i$th component after adding $\\mathbf{u}$ and $\\mathbf{v}$.",
            promptMarkdown:
              "The $i$th component of $\\lambda(\\mathbf{u}+\\mathbf{v})$."
          },
          {
            acceptedLatex: ["\\lambda u_i+\\lambda v_i"],
            hintMarkdown: "Use distributivity of real numbers on the component.",
            promptMarkdown:
              "The equivalent $i$th component after distributing $\\lambda$."
          }
        ],
        solutionLatex: "\\lambda(u_i+v_i)=\\lambda u_i+\\lambda v_i",
        solutionMarkdown:
          "Corresponding components match for every $i$, so the vectors are equal."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [4, -2, 8],
        promptLatex: "2(2,-1,4)",
        promptMarkdown: "Enter $2(2,-1,4)$.",
        solutionLatex: "(4,-2,8)",
        solutionMarkdown:
          "Scalar multiplication multiplies every component, giving $(4,-2,8)$."
      })
  ],
  "A1.3": [
    (entry) =>
      a1Latex({
        entry,
        acceptedLatex: ["\\mathbf{q}-\\mathbf{p}"],
        promptLatex: "\\overrightarrow{PQ}",
        promptMarkdown:
          "If $P$ has position vector $\\mathbf{p}$ and $Q$ has position vector $\\mathbf{q}$, type the formula for $\\overrightarrow{PQ}$.",
        solutionLatex: "\\mathbf{q}-\\mathbf{p}",
        solutionMarkdown:
          "Displacement is endpoint minus start point, so $\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}$."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [3, 2, -4],
        promptLatex: "(4,0,-1)-(1,-2,3)",
        promptMarkdown:
          "For $P=(1,-2,3)$ and $Q=(4,0,-1)$, enter $\\overrightarrow{PQ}$.",
        solutionLatex: "(3,2,-4)",
        solutionMarkdown: "$\\overrightarrow{PQ}=Q-P=(4,0,-1)-(1,-2,3)=(3,2,-4)$."
      }),
    (entry, id) =>
      a1Mcq({
        entry,
        id,
        correctMarkdown:
          "The displacement from $P$ to $Q$ is endpoint minus start point.",
        distractors: [
          "The displacement from $P$ to $Q$ is $\\mathbf{p}-\\mathbf{q}$.",
          "Distance and displacement are the same object."
        ],
        promptLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
        promptMarkdown:
          "Choose the correct analytic-geometry convention for displacement.",
        solutionLatex: "\\overrightarrow{PQ}=\\mathbf{q}-\\mathbf{p}",
        solutionMarkdown:
          "The vector points from the start point to the endpoint, so the endpoint coordinates come first."
      }),
    (entry) =>
      a1Numeric({
        entry,
        expected: 5,
        promptLatex: "\\|(1,-2,2,4)\\|",
        promptMarkdown: "Compute the length of $(1,-2,2,4)$.",
        solutionLatex: "\\sqrt{1^2+(-2)^2+2^2+4^2}=5",
        solutionMarkdown: "The length is $\\sqrt{1+4+4+16}=\\sqrt{25}=5$."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [4, -3, 6],
        promptLatex: "(5,-1,4)-(1,2,-2)",
        promptMarkdown: "Enter the displacement from $P=(1,2,-2)$ to $Q=(5,-1,4)$.",
        solutionLatex: "(4,-3,6)",
        solutionMarkdown: "$Q-P=(5-1,-1-2,4-(-2))=(4,-3,6)$."
      })
  ],
  "A1.4": [
    (entry) =>
      a1Latex({
        entry,
        acceptedLatex: ["\\mathbf{x}=(1,2,0)+t(3,-1,4)", "(x,y,z)=(1,2,0)+t(3,-1,4)"],
        promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
        promptMarkdown:
          "Type a vector equation for the line through $(1,2,0)$ with direction $(3,-1,4)$.",
        solutionLatex: "\\mathbf{x}=(1,2,0)+t(3,-1,4)",
        solutionMarkdown:
          "Use point plus scalar multiple of direction: $\\mathbf{x}=(1,2,0)+t(3,-1,4)$."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [3, -2, 0, 2],
        promptLatex: "(4,-2,2,5)-(1,0,2,3)",
        promptMarkdown:
          "Enter a direction vector for the line through $P=(1,0,2,3)$ and $Q=(4,-2,2,5)$.",
        solutionLatex: "(3,-2,0,2)",
        solutionMarkdown: "A direction vector is $Q-P=(3,-2,0,2)$."
      }),
    (entry, id) =>
      a1Mcq({
        entry,
        id,
        correctMarkdown:
          "A vector equation for a line needs one point and one non-zero direction vector.",
        distractors: [
          "A vector equation for a line needs two independent direction vectors.",
          "A vector equation for a line needs a normal vector only."
        ],
        promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
        promptMarkdown:
          "Choose the data needed for a parametric vector equation of a line.",
        solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
        solutionMarkdown:
          "A line is a translated one-vector span, so it uses one point and one non-zero direction."
      }),
    (entry) =>
      a1Numeric({
        entry,
        expected: 4,
        promptLatex: "(x,y)=(1,2)+t(3,-6)",
        promptMarkdown: "Converting $(x,y)=(1,2)+t(3,-6)$ gives $2x+y=d$. Enter $d$.",
        solutionLatex: "2x+y=4",
        solutionMarkdown:
          "Eliminate $t$: $t=\\frac{x-1}{3}=\\frac{2-y}{6}$, so $2x+y=4$."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [3, -1, 4],
        promptLatex: "(1,2,0)+t(3,-1,4)",
        promptMarkdown:
          "For the line $\\mathbf{x}=(1,2,0)+t(3,-1,4)$, enter its direction vector.",
        solutionLatex: "(3,-1,4)",
        solutionMarkdown:
          "The coefficient of the parameter $t$ is the direction vector."
      })
  ],
  "A1.5": [
    (entry) =>
      a1Latex({
        entry,
        acceptedLatex: [
          "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
          "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,-1)"
        ],
        promptLatex: "\\mathbf{x}=\\mathbf{a}+s\\mathbf{u}+t\\mathbf{v}",
        promptMarkdown:
          "Type a parametric vector equation for the plane through $(1,0,2)$ with spanning vectors $(1,1,0)$ and $(0,2,-1)$.",
        solutionLatex: "\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)",
        solutionMarkdown:
          "A plane uses one point and two non-parallel directions: $\\mathbf{x}=(1,0,2)+s(1,1,0)+t(0,2,-1)$."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [2, 1, 1],
        promptLatex: "(3,2,1)-(1,1,0)",
        promptMarkdown:
          "For $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$ as a plane direction vector.",
        solutionLatex: "(2,1,1)",
        solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$."
      }),
    (entry, id) =>
      a1Mcq({
        entry,
        id,
        correctMarkdown:
          "Two non-zero non-parallel spanning vectors sweep out a plane through the origin.",
        distractors: [
          "Any two non-zero vectors always span a plane.",
          "A plane in $\\mathbb{R}^3$ must be described by one parameter."
        ],
        promptLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
        promptMarkdown:
          "Choose the correct condition for two vectors to span a plane through the origin in $\\mathbb{R}^3$.",
        solutionLatex: "\\operatorname{span}\\{\\mathbf{u},\\mathbf{v}\\}",
        solutionMarkdown:
          "The two spanning vectors must be non-zero and not scalar multiples of each other."
      }),
    (entry) =>
      a1Numeric({
        entry,
        expected: 5,
        promptLatex: "(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)",
        promptMarkdown:
          "Eliminating parameters from $(x,y,z)=(1,0,2)+s(1,1,0)+t(0,2,1)$ gives $x-y+2z=d$. Enter $d$.",
        solutionLatex: "x-y+2z=5",
        solutionMarkdown: "Use $s=x-1$ and $t=z-2$ in $y=s+2t$ to get $x-y+2z=5$."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [-1, 3, 2],
        promptLatex: "(0,4,2)-(1,1,0)",
        promptMarkdown:
          "For $A=(1,1,0)$ and $C=(0,4,2)$, enter $\\overrightarrow{AC}$.",
        solutionLatex: "(-1,3,2)",
        solutionMarkdown: "$\\overrightarrow{AC}=C-A=(-1,3,2)$."
      })
  ],
  "A1.6": [
    (entry) =>
      a1Latex({
        entry,
        acceptedLatex: ["\\mathbf{u}+\\mathbf{v}"],
        promptLatex: "\\mathbf{u}+\\mathbf{v}",
        promptMarkdown:
          "A Maple-style command adds vectors $\\mathbf{u}$ and $\\mathbf{v}$. Type the mathematical operation it should represent.",
        solutionLatex: "\\mathbf{u}+\\mathbf{v}",
        solutionMarkdown:
          "The command is only a software representation of the mathematical operation $\\mathbf{u}+\\mathbf{v}$."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [1, 0, 11],
        promptLatex: "(1,2,3)+2(0,-1,4)",
        promptMarkdown:
          "Use component arithmetic to check the Maple-style calculation $(1,2,3)+2(0,-1,4)$. Enter the resulting vector.",
        solutionLatex: "(1,0,11)",
        solutionMarkdown: "$2(0,-1,4)=(0,-2,8)$, so the result is $(1,0,11)$."
      }),
    (entry, id) =>
      a1Mcq({
        entry,
        id,
        correctMarkdown:
          "Software is useful for checking arithmetic after the vector setup is clear.",
        distractors: [
          "Software removes the need to state the vector equation.",
          "Software output should be copied without checking dimensions."
        ],
        promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
        promptMarkdown:
          "Choose the best role for Maple-style commands in A1 vector geometry.",
        solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
        solutionMarkdown:
          "Use software to check the arithmetic, but still write the mathematical line or plane setup."
      })
  ],
  "A1.P": [
    (entry) =>
      a1Latex({
        entry,
        acceptedLatex: [
          "\\mathbf{x}=\\mathbf{a}+s\\overrightarrow{AB}+t\\overrightarrow{AC}",
          "\\mathbf{x}=\\mathbf{a}+s(\\mathbf{b}-\\mathbf{a})+t(\\mathbf{c}-\\mathbf{a})"
        ],
        promptLatex:
          "\\mathbf{x}=\\mathbf{a}+s(\\mathbf{b}-\\mathbf{a})+t(\\mathbf{c}-\\mathbf{a})",
        promptMarkdown:
          "Type the standard vector setup for the plane through three non-collinear points $A$, $B$, and $C$.",
        solutionLatex:
          "\\mathbf{x}=\\mathbf{a}+s(\\mathbf{b}-\\mathbf{a})+t(\\mathbf{c}-\\mathbf{a})",
        solutionMarkdown:
          "Use one point as the base and two point-difference vectors as independent directions."
      }),
    (entry) =>
      a1Vector({
        entry,
        expected: [2, 1, 1],
        promptLatex: "(3,2,1)-(1,1,0)",
        promptMarkdown:
          "In a plane-through-points problem with $A=(1,1,0)$ and $B=(3,2,1)$, enter $\\overrightarrow{AB}$.",
        solutionLatex: "(2,1,1)",
        solutionMarkdown: "$\\overrightarrow{AB}=B-A=(2,1,1)$."
      }),
    (entry, id) =>
      a1Mcq({
        entry,
        id,
        correctMarkdown:
          "First identify whether the problem is vector arithmetic, a proof, a line, a plane, or a software check.",
        distractors: [
          "Start every A1 problem by finding a determinant.",
          "Skip the vector setup and type only a final number."
        ],
        promptLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
        promptMarkdown: "Choose the best first move for mixed Chapter 1 practice.",
        solutionLatex: "\\mathbf{x}=\\mathbf{a}+t\\mathbf{d}",
        solutionMarkdown:
          "Correct method selection is the main A1 review skill before calculation begins."
      })
  ]
};
const A2_QUESTION_SCENARIOS = {
  "A2.1": [
    (entry) =>
      a2Latex({
        entry,
        acceptedLatex: ["\\sqrt{29}"],
        promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
        promptMarkdown:
          "For $P=(1,2,-1)$ and $Q=(4,-2,1)$, type the exact distance in LaTeX.",
        solutionLatex: "\\sqrt{29}",
        solutionMarkdown:
          "The displacement is $(3,-4,2)$, so the distance is $\\sqrt{3^2+(-4)^2+2^2}=\\sqrt{29}$."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 7,
        promptLatex: "\\|(2,-3,6)\\|",
        promptMarkdown: "Compute the length of $(2,-3,6)$.",
        solutionLatex: "7",
        solutionMarkdown: "$\\sqrt{2^2+(-3)^2+6^2}=\\sqrt{49}=7$."
      }),
    (entry, id) =>
      a2Mcq({
        entry,
        id,
        correctMarkdown:
          "Distance between points is the norm of their displacement vector.",
        distractors: [
          "Distance is found by adding the point coordinates before taking a norm.",
          "Distance is a vector pointing from the first point to the second."
        ],
        promptLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
        promptMarkdown: "Choose the correct interpretation of point distance.",
        solutionLatex: "d(P,Q)=\\|\\mathbf{q}-\\mathbf{p}\\|",
        solutionMarkdown:
          "Distance is a scalar, computed as the length of endpoint minus start point."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 13,
        promptLatex: "\\|(3,4,12)\\|",
        promptMarkdown: "Compute $\\|(3,4,12)\\|$.",
        solutionLatex: "13",
        solutionMarkdown: "$\\sqrt{9+16+144}=13$."
      }),
    (entry) =>
      a2Vector({
        entry,
        expected: [3, -4, 2],
        promptLatex: "(4,-2,1)-(1,2,-1)",
        promptMarkdown:
          "Enter the displacement vector from $P=(1,2,-1)$ to $Q=(4,-2,1)$.",
        solutionLatex: "(3,-4,2)",
        solutionMarkdown: "$Q-P=(3,-4,2)$."
      })
  ],
  "A2.2": [
    (entry) =>
      a2Latex({
        entry,
        acceptedLatex: ["\\frac{4}{3\\sqrt{5}}"],
        promptLatex:
          "\\cos\\theta=\\frac{\\mathbf{u}\\cdot\\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}",
        promptMarkdown:
          "For $\\mathbf{u}=(1,2,2)$ and $\\mathbf{v}=(2,0,1)$, type $\\cos\\theta$.",
        solutionLatex: "\\frac{4}{3\\sqrt{5}}",
        solutionMarkdown:
          "$\\mathbf{u}\\cdot\\mathbf{v}=4$, $\\|\\mathbf{u}\\|=3$, and $\\|\\mathbf{v}\\|=\\sqrt5$, so $\\cos\\theta=\\frac{4}{3\\sqrt5}$."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: -7,
        promptLatex: "(3,-1,4)\\cdot(2,5,-2)",
        promptMarkdown: "Calculate $(3,-1,4)\\cdot(2,5,-2)$.",
        solutionLatex: "-7",
        solutionMarkdown: "$3\\cdot2+(-1)\\cdot5+4\\cdot(-2)=6-5-8=-7$."
      }),
    (entry, id) =>
      a2Mcq({
        entry,
        id,
        correctMarkdown:
          "For non-zero vectors, a zero dot product means the angle is $90^\\circ$.",
        distractors: [
          "A zero dot product means one vector must be the zero vector.",
          "A positive dot product always means the vectors are parallel."
        ],
        promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}=0",
        promptMarkdown: "Choose the correct dot-product angle interpretation.",
        solutionLatex: "\\mathbf{u}\\perp\\mathbf{v}",
        solutionMarkdown:
          "For non-zero vectors, $\\mathbf{u}\\cdot\\mathbf{v}=0$ is the orthogonality test."
      }),
    (entry) =>
      a2Step({
        entry,
        promptLatex:
          "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
        promptMarkdown: "Fill the key objects in the Cauchy-Schwarz inequality.",
        steps: [
          {
            acceptedLatex: ["|\\mathbf{u}\\cdot\\mathbf{v}|"],
            hintMarkdown: "The left side is the absolute value of the dot product.",
            promptMarkdown: "Left side of Cauchy-Schwarz."
          },
          {
            acceptedLatex: ["\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|"],
            hintMarkdown: "The right side is the product of the two lengths.",
            promptMarkdown: "Right side of Cauchy-Schwarz."
          }
        ],
        solutionLatex:
          "|\\mathbf{u}\\cdot\\mathbf{v}|\\leq\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|",
        solutionMarkdown:
          "Cauchy-Schwarz bounds the absolute dot product by the product of vector lengths."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 0,
        promptLatex: "(1,1,0)\\cdot(1,-1,2)",
        promptMarkdown: "Compute $(1,1,0)\\cdot(1,-1,2)$.",
        solutionLatex: "0",
        solutionMarkdown: "$1-1+0=0$, so the vectors are perpendicular."
      })
  ],
  "A2.3": [
    (entry) =>
      a2Latex({
        entry,
        acceptedLatex: [
          "\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}"
        ],
        promptLatex: "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}",
        promptMarkdown:
          "Type the vector projection formula for projecting $\\mathbf{a}$ onto non-zero $\\mathbf{b}$.",
        solutionLatex:
          "\\operatorname{proj}_{\\mathbf{b}}\\mathbf{a}=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}\\mathbf{b}",
        solutionMarkdown:
          "Choose the coefficient so the residual is perpendicular to $\\mathbf{b}$."
      }),
    (entry) =>
      a2Vector({
        entry,
        expected: [0.6, 1.2, 0],
        promptLatex: "\\operatorname{proj}_{(1,2,0)}(3,0,1)",
        promptMarkdown:
          "Enter $\\operatorname{proj}_{(1,2,0)}(3,0,1)$ as decimal components.",
        solutionLatex: "\\left(\\frac35,\\frac65,0\\right)",
        solutionMarkdown:
          "The coefficient is $\\frac{(3,0,1)\\cdot(1,2,0)}{(1,2,0)\\cdot(1,2,0)}=\\frac35$, so the projection is $(0.6,1.2,0)$."
      }),
    (entry, id) =>
      a2Mcq({
        entry,
        id,
        correctMarkdown:
          "A point-line distance is the length of the component perpendicular to the line direction.",
        distractors: [
          "A point-line distance is the length of the projection onto the line direction.",
          "A point-line distance is found by dotting the point coordinates with the line point."
        ],
        promptLatex:
          "\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
        promptMarkdown: "Choose the correct point-line distance principle.",
        solutionLatex:
          "d=\\left\\|\\mathbf{a}-\\operatorname{proj}_{\\mathbf{d}}\\mathbf{a}\\right\\|",
        solutionMarkdown:
          "Remove the parallel component; the remaining perpendicular component gives the distance."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 2,
        promptLatex: "\\operatorname{dist}((1,2,2),\\mathbf{x}=(1,0,0)+t(0,1,0))",
        promptMarkdown:
          "Find the distance from $(1,2,2)$ to the line through $(1,0,0)$ with direction $(0,1,0)$.",
        solutionLatex: "2",
        solutionMarkdown:
          "The offset is $(0,2,2)$, its projection on the line direction is $(0,2,0)$, and the perpendicular part has length 2."
      }),
    (entry) =>
      a2Step({
        entry,
        promptLatex: "(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0",
        promptMarkdown: "Fill the derivation of the projection coefficient.",
        steps: [
          {
            acceptedLatex: ["(\\mathbf{a}-\\lambda\\mathbf{b})\\cdot\\mathbf{b}=0"],
            hintMarkdown: "The residual must be orthogonal to the direction.",
            promptMarkdown: "Orthogonality equation for the projection residual."
          },
          {
            acceptedLatex: [
              "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}"
            ],
            hintMarkdown: "Solve the dot-product equation for the scalar coefficient.",
            promptMarkdown: "Projection coefficient."
          }
        ],
        solutionLatex:
          "\\lambda=\\frac{\\mathbf{a}\\cdot\\mathbf{b}}{\\mathbf{b}\\cdot\\mathbf{b}}",
        solutionMarkdown:
          "The projection coefficient is forced by the perpendicular-residual condition."
      })
  ],
  "A2.4": [
    (entry) =>
      a2Latex({
        entry,
        acceptedLatex: [
          "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})"
        ],
        promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
        promptMarkdown: "Type the anti-commutativity rule for the cross product.",
        solutionLatex: "\\mathbf{u}\\times\\mathbf{v}=-(\\mathbf{v}\\times\\mathbf{u})",
        solutionMarkdown:
          "The order of a cross product controls orientation; reversing the order changes the sign."
      }),
    (entry) =>
      a2Vector({
        entry,
        expected: [5, -4, 1],
        promptLatex: "(1,2,3)\\times(0,1,4)",
        promptMarkdown: "Enter $(1,2,3)\\times(0,1,4)$.",
        solutionLatex: "(5,-4,1)",
        solutionMarkdown:
          "The component calculation gives $(2\\cdot4-3\\cdot1,3\\cdot0-1\\cdot4,1\\cdot1-2\\cdot0)=(5,-4,1)$."
      }),
    (entry, id) =>
      a2Mcq({
        entry,
        id,
        correctMarkdown:
          "The magnitude of $\\mathbf{u}\\times\\mathbf{v}$ is the parallelogram area.",
        distractors: [
          "The dot product magnitude is the parallelogram area.",
          "The cross product is defined in exactly the same way in every $\\mathbb{R}^n$."
        ],
        promptLatex: "\\|\\mathbf{u}\\times\\mathbf{v}\\|",
        promptMarkdown:
          "Choose the correct geometric meaning of cross-product magnitude.",
        solutionLatex: "\\text{area}=\\|\\mathbf{u}\\times\\mathbf{v}\\|",
        solutionMarkdown:
          "The cross-product magnitude is the area scale from the sine of the angle between the vectors."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 2.291287847,
        promptLatex: "\\frac12\\|(1,2,0)\\times(0,1,2)\\|",
        promptMarkdown:
          "Enter the triangle area for side vectors $(1,2,0)$ and $(0,1,2)$ as a decimal.",
        solutionLatex: "\\frac{\\sqrt{21}}{2}",
        solutionMarkdown:
          "The cross product is $(4,-2,1)$, so the triangle area is $\\frac12\\sqrt{21}\\approx2.291287847$."
      }),
    (entry) =>
      a2Step({
        entry,
        promptLatex: "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0",
        promptMarkdown: "Fill the perpendicularity checks for a cross product.",
        steps: [
          {
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=0"],
            hintMarkdown: "The cross product is perpendicular to the first vector.",
            promptMarkdown: "Dot check with the first vector."
          },
          {
            acceptedLatex: ["(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0"],
            hintMarkdown: "The cross product is perpendicular to the second vector.",
            promptMarkdown: "Dot check with the second vector."
          }
        ],
        solutionLatex:
          "(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{u}=(\\mathbf{u}\\times\\mathbf{v})\\cdot\\mathbf{v}=0",
        solutionMarkdown: "A correct cross product is normal to both input vectors."
      })
  ],
  "A2.5": [
    (entry) =>
      a2Latex({
        entry,
        acceptedLatex: ["\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})"],
        promptLatex: "[\\mathbf{a},\\mathbf{b},\\mathbf{c}]",
        promptMarkdown:
          "Type the scalar triple product of $\\mathbf{a}$, $\\mathbf{b}$, and $\\mathbf{c}$.",
        solutionLatex: "\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
        solutionMarkdown:
          "Dot one vector with the cross product of the other two to get signed volume."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: -5,
        promptLatex: "(1,0,2)\\cdot((0,1,1)\\times(2,1,0))",
        promptMarkdown:
          "Compute the signed scalar triple product for $(1,0,2)$, $(0,1,1)$, and $(2,1,0)$.",
        solutionLatex: "-5",
        solutionMarkdown:
          "$(0,1,1)\\times(2,1,0)=(-1,2,-2)$, and dotting with $(1,0,2)$ gives $-5$."
      }),
    (entry, id) =>
      a2Mcq({
        entry,
        id,
        correctMarkdown:
          "The absolute value of the scalar triple product is parallelepiped volume.",
        distractors: [
          "The scalar triple product is a vector perpendicular to a plane.",
          "A negative scalar triple product means the volume is negative."
        ],
        promptLatex: "|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
        promptMarkdown: "Choose the correct volume interpretation.",
        solutionLatex: "V=|\\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})|",
        solutionMarkdown:
          "The sign records orientation; ordinary volume uses absolute value."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 5,
        promptLatex: "|-5|",
        promptMarkdown:
          "If the scalar triple product is $-5$, enter the parallelepiped volume.",
        solutionLatex: "5",
        solutionMarkdown: "Volume is the absolute value, so $|-5|=5$."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 0,
        promptLatex: "(1,0,0)\\cdot((0,1,0)\\times(2,3,0))",
        promptMarkdown:
          "Compute the scalar triple product for $(1,0,0)$, $(0,1,0)$, and $(2,3,0)$.",
        solutionLatex: "0",
        solutionMarkdown:
          "All three vectors lie in the $xy$-plane, so the scalar triple product is 0."
      })
  ],
  "A2.6": [
    (entry) =>
      a2Latex({
        entry,
        acceptedLatex: ["3x-y+2z=1"],
        promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
        promptMarkdown:
          "Type the Cartesian equation for the plane through $(1,2,0)$ with normal $(3,-1,2)$.",
        solutionLatex: "3x-y+2z=1",
        solutionMarkdown: "$(3,-1,2)\\cdot((x,y,z)-(1,2,0))=0$ expands to $3x-y+2z=1$."
      }),
    (entry) =>
      a2Vector({
        entry,
        expected: [2, -2, 1],
        promptLatex: "(1,1,0)\\times(0,1,2)",
        promptMarkdown:
          "Enter a normal vector to the plane spanned by $(1,1,0)$ and $(0,1,2)$.",
        solutionLatex: "(2,-2,1)",
        solutionMarkdown:
          "The cross product of two in-plane directions is a normal vector."
      }),
    (entry, id) =>
      a2Mcq({
        entry,
        id,
        correctMarkdown: "The coefficients in $ax+by+cz=d$ form a normal vector.",
        distractors: [
          "The coefficients in $ax+by+cz=d$ form a direction vector in the plane.",
          "A Cartesian plane equation has no normal vector."
        ],
        promptLatex: "ax+by+cz=d",
        promptMarkdown:
          "Choose the correct normal-vector reading for a Cartesian plane.",
        solutionLatex: "\\mathbf{n}=(a,b,c)",
        solutionMarkdown:
          "The normal vector is perpendicular to every direction vector in the plane."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 0.666666667,
        promptLatex: "\\operatorname{dist}((1,2,3),2x-y+2z=4)",
        promptMarkdown:
          "Enter the distance from $(1,2,3)$ to $2x-y+2z=4$ as a decimal.",
        solutionLatex: "\\frac{2}{3}",
        solutionMarkdown:
          "The numerator is $|2-2+6-4|=2$ and the normal length is 3, so the distance is $\\frac23$."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 1,
        promptLatex: "\\operatorname{dist}((0,1,2),x+2y+2z=3)",
        promptMarkdown: "Compute the distance from $(0,1,2)$ to $x+2y+2z=3$.",
        solutionLatex: "1",
        solutionMarkdown:
          "The numerator is $|0+2+4-3|=3$ and the normal length is 3, so the distance is 1."
      })
  ],
  "A2.7": [
    (entry) =>
      a2Latex({
        entry,
        acceptedLatex: ["\\mathbf{u}\\cdot\\mathbf{v}"],
        promptLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
        promptMarkdown:
          "A Maple-style dot-product command should represent which mathematical operation?",
        solutionLatex: "\\mathbf{u}\\cdot\\mathbf{v}",
        solutionMarkdown:
          "Software checks the scalar dot product after the mathematical setup is clear."
      }),
    (entry) =>
      a2Vector({
        entry,
        expected: [2, -2, 1],
        promptLatex: "(1,1,0)\\times(0,1,2)",
        promptMarkdown:
          "Use component arithmetic to check the Maple-style cross product $(1,1,0)\\times(0,1,2)$. Enter the result.",
        solutionLatex: "(2,-2,1)",
        solutionMarkdown: "The checked cross product is $(2,-2,1)$."
      }),
    (entry, id) =>
      a2Mcq({
        entry,
        id,
        correctMarkdown:
          "Use software as an arithmetic check after selecting dot, cross, triple product, projection, or distance.",
        distractors: [
          "Use software output without writing the vector formula.",
          "Use dot products for every A2 geometry computation."
        ],
        promptLatex: "\\mathbf{u}\\times\\mathbf{v}",
        promptMarkdown: "Choose the correct role of Maple-style support in A2.",
        solutionLatex: "\\mathbf{u}\\times\\mathbf{v}",
        solutionMarkdown:
          "The exam skill is choosing the right vector product; software can check the arithmetic."
      })
  ],
  "A2.P": [
    (entry) =>
      a2Latex({
        entry,
        acceptedLatex: [
          "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
          "(\\mathbf{x}-\\mathbf{a})\\cdot\\mathbf{n}=0"
        ],
        promptLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
        promptMarkdown:
          "Type the point-normal setup for a plane through point $\\mathbf{a}$ with normal $\\mathbf{n}$.",
        solutionLatex: "\\mathbf{n}\\cdot(\\mathbf{x}-\\mathbf{a})=0",
        solutionMarkdown:
          "A point-normal plane equation says the offset from the point is perpendicular to the normal."
      }),
    (entry) =>
      a2Numeric({
        entry,
        expected: 5,
        promptLatex: "|(1,0,2)\\cdot((0,1,1)\\times(2,1,0))|",
        promptMarkdown:
          "A scalar triple product is $-5$. Enter the corresponding volume.",
        solutionLatex: "5",
        solutionMarkdown:
          "Volume is the absolute value of the signed scalar triple product."
      }),
    (entry, id) =>
      a2Mcq({
        entry,
        id,
        correctMarkdown:
          "Dot product handles angles and projections; cross product handles normals and areas; scalar triple product handles volume.",
        distractors: [
          "Dot product handles areas and volumes directly.",
          "Cross product handles projections in $\\mathbb{R}^n$."
        ],
        promptLatex:
          "\\mathbf{u}\\cdot\\mathbf{v},\\quad \\mathbf{u}\\times\\mathbf{v},\\quad \\mathbf{a}\\cdot(\\mathbf{b}\\times\\mathbf{c})",
        promptMarkdown: "Choose the best A2 product-selection summary.",
        solutionLatex:
          "\\text{dot: angles/projections},\\ \\text{cross: normals/areas},\\ \\text{triple: volume}",
        solutionMarkdown:
          "A2 exam fluency starts with choosing the correct vector product."
      })
  ]
};
const A3_QUESTION_SCENARIOS = {
  "A3.1": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["\\mathbb{C}"],
        promptLatex:
          "\\mathbb{N}\\subset\\mathbb{Z}\\subset\\mathbb{Q}\\subset\\mathbb{R}\\subset\\mathbb{C}",
        promptMarkdown:
          "Type the smallest usual number system that must contain $2+3i$.",
        solutionLatex: "\\mathbb{C}",
        solutionMarkdown:
          "$2+3i$ has non-zero imaginary part, so it is a complex non-real number."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 2,
        promptLatex: "x^2+1=0",
        promptMarkdown: "How many complex roots does $x^2+1=0$ have? Enter the count.",
        solutionLatex: "2",
        solutionMarkdown: "The roots are $i$ and $-i$, so there are 2 complex roots."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "Complex numbers extend the real numbers so equations such as $x^2+1=0$ have solutions.",
        distractors: [
          "Complex numbers remove real numbers from the number system.",
          "Complex numbers are used only for plotting and not for algebra."
        ],
        promptLatex: "i^2=-1",
        promptMarkdown: "Choose the correct reason for introducing complex numbers.",
        solutionLatex: "i^2=-1",
        solutionMarkdown:
          "The imaginary unit gives solutions to equations that have no real solution."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["i,-i", "-i,i"],
        promptLatex: "x^2=-1",
        promptMarkdown:
          "Type the two complex solutions of $x^2=-1$, separated by a comma.",
        solutionLatex: "i,-i",
        solutionMarkdown: "By definition $i^2=-1$, and $(-i)^2=-1$ as well."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["a+0i"],
        promptLatex: "a\\in\\mathbb{R}",
        promptMarkdown: "Type a real number $a$ as a complex number in $a+bi$ form.",
        solutionLatex: "a+0i",
        solutionMarkdown: "Every real number is complex with imaginary coefficient 0."
      })
  ],
  "A3.2": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["2+2i"],
        promptLatex: "3i^2-2i^3+5",
        promptMarkdown: "Simplify $3i^2-2i^3+5$ in standard form.",
        solutionLatex: "2+2i",
        solutionMarkdown: "Use $i^2=-1$ and $i^3=-i$: $3(-1)-2(-i)+5=2+2i$."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 7,
        promptLatex: "\\operatorname{Im}(-4+7i)",
        promptMarkdown: "Enter $\\operatorname{Im}(-4+7i)$.",
        solutionLatex: "7",
        solutionMarkdown: "The imaginary part is the coefficient of $i$, so it is 7."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown: "The imaginary part of $a+bi$ is $b$.",
        distractors: [
          "The imaginary part of $a+bi$ is $bi$.",
          "The imaginary part of $a+bi$ is $a$."
        ],
        promptLatex: "z=a+bi",
        promptMarkdown: "Choose the correct definition of imaginary part.",
        solutionLatex: "\\operatorname{Im}(a+bi)=b",
        solutionMarkdown:
          "The imaginary part is a real coefficient, not the whole imaginary term."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 1,
        promptLatex: "i^{37}",
        promptMarkdown:
          "Reduce the exponent of $i^{37}$ modulo 4. Enter the remainder.",
        solutionLatex: "1",
        solutionMarkdown: "Since $37=4\\cdot9+1$, $i^{37}=i^1=i$."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["-i"],
        promptLatex: "i^{27}",
        promptMarkdown: "Simplify $i^{27}$.",
        solutionLatex: "-i",
        solutionMarkdown: "Since $27\\equiv3\\pmod4$, $i^{27}=i^3=-i$."
      })
  ],
  "A3.3": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["14-5i"],
        promptLatex: "(2+3i)(1-4i)",
        promptMarkdown: "Compute $(2+3i)(1-4i)$ in standard form.",
        solutionLatex: "14-5i",
        solutionMarkdown: "Expand and use $i^2=-1$: $2-8i+3i-12i^2=14-5i$."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["\\frac{1}{2}+\\frac{5}{2}i"],
        promptLatex: "\\frac{3+2i}{1-i}",
        promptMarkdown: "Write $\\frac{3+2i}{1-i}$ in standard form.",
        solutionLatex: "\\frac{1}{2}+\\frac{5}{2}i",
        solutionMarkdown:
          "Multiply by $1+i$ over $1+i$ to get $\\frac{1+5i}{2}=\\frac12+\\frac52 i$."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "To divide by $a+bi$, multiply numerator and denominator by $a-bi$.",
        distractors: [
          "To divide by $a+bi$, multiply numerator and denominator by $a+bi$.",
          "To divide complex numbers, divide real parts and imaginary parts separately."
        ],
        promptLatex: "\\overline{a+bi}=a-bi",
        promptMarkdown: "Choose the correct complex-division move.",
        solutionLatex: "\\frac{1}{a+bi}=\\frac{a-bi}{a^2+b^2}",
        solutionMarkdown: "The conjugate makes the denominator real."
      }),
    (entry) =>
      a3Step({
        entry,
        promptLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
        promptMarkdown: "Fill the multiplication formula for complex numbers.",
        steps: [
          {
            acceptedLatex: ["ac-bd"],
            hintMarkdown: "Use $i^2=-1$ for the real part.",
            promptMarkdown: "Real part of $(a+bi)(c+di)$."
          },
          {
            acceptedLatex: ["ad+bc"],
            hintMarkdown: "Collect the coefficient of $i$.",
            promptMarkdown: "Imaginary coefficient of $(a+bi)(c+di)$."
          }
        ],
        solutionLatex: "(a+bi)(c+di)=(ac-bd)+(ad+bc)i",
        solutionMarkdown:
          "Expand, replace $i^2$ by $-1$, then collect real and imaginary terms."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["4+2i"],
        promptLatex: "(1+5i)+(3-3i)",
        promptMarkdown: "Compute $(1+5i)+(3-3i)$.",
        solutionLatex: "4+2i",
        solutionMarkdown: "Add real parts and imaginary coefficients separately."
      })
  ],
  "A3.4": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["3+4i"],
        promptLatex: "\\overline{3-4i}",
        promptMarkdown: "Find $\\overline{3-4i}$.",
        solutionLatex: "3+4i",
        solutionMarkdown: "Conjugation changes the sign of the imaginary part."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 25,
        promptLatex: "(3-4i)(3+4i)",
        promptMarkdown: "Compute $(3-4i)(3+4i)$.",
        solutionLatex: "25",
        solutionMarkdown: "This is $3^2+4^2=25$."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "Two complex numbers are equal exactly when their real parts and imaginary parts match.",
        distractors: [
          "Two complex numbers are equal when their moduli match.",
          "Two complex numbers are equal when their imaginary parts match only."
        ],
        promptLatex: "a+bi=c+di",
        promptMarkdown: "Choose the correct complex equality test.",
        solutionLatex: "a=c\\text{ and }b=d",
        solutionMarkdown: "Equality in standard form is component equality."
      }),
    (entry) =>
      a3Step({
        entry,
        promptLatex: "z+\\overline{z}=2\\operatorname{Re}(z)",
        promptMarkdown: "Fill the real-part identity for $z=a+bi$.",
        steps: [
          {
            acceptedLatex: ["a-bi"],
            hintMarkdown: "Conjugation changes the sign on $bi$.",
            promptMarkdown: "Conjugate of $a+bi$."
          },
          {
            acceptedLatex: ["2a"],
            hintMarkdown: "Add $a+bi$ and $a-bi$.",
            promptMarkdown: "Value of $z+\\overline{z}$."
          }
        ],
        solutionLatex: "z+\\overline{z}=2a=2\\operatorname{Re}(z)",
        solutionMarkdown: "The imaginary parts cancel, leaving twice the real part."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 3,
        promptLatex: "z+\\overline{z}=6",
        promptMarkdown: "If $z+\\overline{z}=6$, enter $\\operatorname{Re}(z)$.",
        solutionLatex: "3",
        solutionMarkdown:
          "Since $z+\\overline{z}=2\\operatorname{Re}(z)$, the real part is 3."
      })
  ],
  "A3.5": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["(-2,3)"],
        promptLatex: "-2+3i",
        promptMarkdown: "Type the Argand point for $-2+3i$ as an ordered pair.",
        solutionLatex: "(-2,3)",
        solutionMarkdown:
          "The Argand point is $(\\operatorname{Re}z,\\operatorname{Im}z)=(-2,3)$."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["-1+2i"],
        promptLatex: "i(2+i)",
        promptMarkdown: "Compute $i(2+i)$.",
        solutionLatex: "-1+2i",
        solutionMarkdown: "$i(2+i)=2i+i^2=-1+2i$, a $90^\\circ$ rotation of $(2,1)$."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "Conjugation reflects a point in the real axis on the Argand diagram.",
        distractors: [
          "Conjugation reflects a point in the imaginary axis.",
          "Conjugation rotates every point by $90^\\circ$."
        ],
        promptLatex: "\\overline{a+bi}=a-bi",
        promptMarkdown: "Choose the Argand-diagram meaning of conjugation.",
        solutionLatex: "(a,b)\\mapsto(a,-b)",
        solutionMarkdown:
          "The real coordinate stays fixed and the imaginary coordinate changes sign."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 5,
        promptLatex: "|3+4i|",
        promptMarkdown: "Enter the distance of $3+4i$ from the origin.",
        solutionLatex: "5",
        solutionMarkdown: "The Argand distance from the origin is $\\sqrt{3^2+4^2}=5$."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["(4,2)"],
        promptLatex: "(1+5i)+(3-3i)",
        promptMarkdown: "Type the Argand point for $(1+5i)+(3-3i)$.",
        solutionLatex: "(4,2)",
        solutionMarkdown: "The sum is $4+2i$, which corresponds to $(4,2)$."
      })
  ],
  "A3.6": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})"],
        promptLatex: "1+i",
        promptMarkdown: "Type a polar form for $1+i$.",
        solutionLatex: "\\sqrt{2}(\\cos\\frac{\\pi}{4}+i\\sin\\frac{\\pi}{4})",
        solutionMarkdown:
          "The modulus is $\\sqrt2$ and the argument is $\\frac{\\pi}{4}$."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 1.414213562,
        promptLatex: "|1+i|",
        promptMarkdown: "Enter $|1+i|$ as a decimal.",
        solutionLatex: "\\sqrt{2}",
        solutionMarkdown: "$|1+i|=\\sqrt{1^2+1^2}=\\sqrt2$."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "The signs of real and imaginary parts determine the correct argument quadrant.",
        distractors: [
          "The equation $\\tan\\theta=b/a$ always gives the final principal argument without quadrant checks.",
          "The modulus determines the argument."
        ],
        promptLatex: "\\tan\\theta=\\frac{b}{a}",
        promptMarkdown: "Choose the correct warning when converting to polar form.",
        solutionLatex: "\\theta\\text{ must be in the correct quadrant}",
        solutionMarkdown:
          "The tangent ratio gives a reference angle; the point decides the quadrant."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})"],
        promptLatex: "-1+i",
        promptMarkdown: "Type a polar form for $-1+i$.",
        solutionLatex: "\\sqrt{2}(\\cos\\frac{3\\pi}{4}+i\\sin\\frac{3\\pi}{4})",
        solutionMarkdown:
          "The point is in quadrant II, so the argument is $\\frac{3\\pi}{4}$."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 2,
        promptLatex: "|-2i|",
        promptMarkdown: "Enter $|-2i|$.",
        solutionLatex: "2",
        solutionMarkdown: "The modulus of $0-2i$ is $\\sqrt{0^2+(-2)^2}=2$."
      })
  ],
  "A3.7": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["\\cos3\\theta+i\\sin3\\theta"],
        promptLatex: "(\\cos\\theta+i\\sin\\theta)^3",
        promptMarkdown:
          "Use De Moivre's theorem to simplify $(\\cos\\theta+i\\sin\\theta)^3$.",
        solutionLatex: "\\cos3\\theta+i\\sin3\\theta",
        solutionMarkdown: "De Moivre multiplies the argument by 3."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 3,
        promptLatex: "z^3=1",
        promptMarkdown: "How many cube roots of unity are there?",
        solutionLatex: "3",
        solutionMarkdown: "A non-zero complex number has 3 distinct cube roots."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown: "In polar multiplication, moduli multiply and arguments add.",
        distractors: [
          "In polar multiplication, moduli add and arguments multiply.",
          "In polar multiplication, both moduli and arguments are squared."
        ],
        promptLatex: "r_1e^{i\\theta_1}r_2e^{i\\theta_2}",
        promptMarkdown: "Choose the correct polar multiplication rule.",
        solutionLatex: "r_1r_2e^{i(\\theta_1+\\theta_2)}",
        solutionMarkdown: "This is why polar form is preferred for powers and roots."
      }),
    (entry) =>
      a3Step({
        entry,
        promptLatex:
          "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
        promptMarkdown: "Fill the root formula for $n$th roots in polar form.",
        steps: [
          {
            acceptedLatex: ["r^{1/n}"],
            hintMarkdown: "Take the $n$th root of the modulus.",
            promptMarkdown: "Root modulus."
          },
          {
            acceptedLatex: ["\\frac{\\theta+2\\pi k}{n}"],
            hintMarkdown: "Add full turns before dividing the argument.",
            promptMarkdown: "Root argument."
          }
        ],
        solutionLatex:
          "z_k=r^{1/n}\\left(\\cos\\frac{\\theta+2\\pi k}{n}+i\\sin\\frac{\\theta+2\\pi k}{n}\\right)",
        solutionMarkdown: "Use $k=0,\\ldots,n-1$ to get all distinct roots."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["1"],
        promptLatex: "(\\cos0+i\\sin0)^5",
        promptMarkdown: "Simplify $(\\cos0+i\\sin0)^5$.",
        solutionLatex: "1",
        solutionMarkdown: "The base is 1, so the fifth power is 1."
      })
  ],
  "A3.8": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["\\cos^2\\theta-\\sin^2\\theta"],
        promptLatex: "\\cos2\\theta",
        promptMarkdown:
          "Type the real-part identity for $\\cos2\\theta$ obtained from complex numbers.",
        solutionLatex: "\\cos^2\\theta-\\sin^2\\theta",
        solutionMarkdown: "Compare real parts in $(\\cos\\theta+i\\sin\\theta)^2$."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["3\\sin\\theta-4\\sin^3\\theta"],
        promptLatex: "\\sin3\\theta",
        promptMarkdown:
          "Type the identity for $\\sin3\\theta$ in terms of $\\sin\\theta$.",
        solutionLatex: "3\\sin\\theta-4\\sin^3\\theta",
        solutionMarkdown:
          "Compare imaginary parts in the cube and replace $\\cos^2\\theta$ by $1-\\sin^2\\theta$."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "Comparing real parts gives cosine identities; comparing imaginary parts gives sine identities.",
        distractors: [
          "Comparing real parts gives sine identities.",
          "Complex expansions cannot produce trigonometric identities."
        ],
        promptLatex: "e^{i\\theta}=\\cos\\theta+i\\sin\\theta",
        promptMarkdown: "Choose the correct comparison principle.",
        solutionLatex:
          "\\operatorname{Re}\\leftrightarrow\\cos,\\quad \\operatorname{Im}\\leftrightarrow\\sin",
        solutionMarkdown:
          "Euler/polar form stores cosine in the real part and sine in the imaginary part."
      })
  ],
  "A3.9": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["|z-(1+i)|=2"],
        promptLatex: "|z-(1+i)|=2",
        promptMarkdown:
          "Type the locus equation for the circle centred at $1+i$ with radius 2.",
        solutionLatex: "|z-(1+i)|=2",
        solutionMarkdown: "A fixed modulus from a centre is a circle."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 2,
        promptLatex: "|z-(1+i)|=2",
        promptMarkdown: "For $|z-(1+i)|=2$, enter the radius.",
        solutionLatex: "2",
        solutionMarkdown:
          "The number on the right side of the distance equation is the radius."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "$\\arg(z-a)=\\theta$ is a ray from $a$ in direction $\\theta$.",
        distractors: [
          "$\\arg(z-a)=\\theta$ is a circle centred at $a$.",
          "$\\arg(z-a)=\\theta$ is the whole complex plane."
        ],
        promptLatex: "\\arg(z-a)=\\theta",
        promptMarkdown: "Choose the correct geometric meaning of an argument locus.",
        solutionLatex: "\\arg(z-a)=\\theta",
        solutionMarkdown: "Argument fixes direction from the reference point."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["\\frac{\\pi}{4}"],
        promptLatex: "\\arg(z-1)=\\frac{\\pi}{4}",
        promptMarkdown: "For $\\arg(z-1)=\\frac{\\pi}{4}$, type the ray angle.",
        solutionLatex: "\\frac{\\pi}{4}",
        solutionMarkdown:
          "The argument condition fixes a ray at angle $\\frac{\\pi}{4}$ from the point 1."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 2,
        promptLatex: "|2e^{i\\pi/3}|",
        promptMarkdown:
          "Multiplication by $2e^{i\\pi/3}$ scales moduli by what factor?",
        solutionLatex: "2",
        solutionMarkdown: "The modulus of the multiplier is 2."
      })
  ],
  "A3.10": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["(z-i)(z+i)"],
        promptLatex: "z^2+1",
        promptMarkdown: "Factor $z^2+1$ over $\\mathbb{C}$.",
        solutionLatex: "(z-i)(z+i)",
        solutionMarkdown:
          "The roots are $i$ and $-i$, so the complex factorisation is $(z-i)(z+i)$."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["z^2-4z+13"],
        promptLatex: "(z-(2+3i))(z-(2-3i))",
        promptMarkdown: "Find the real quadratic factor with roots $2+3i$ and $2-3i$.",
        solutionLatex: "z^2-4z+13",
        solutionMarkdown: "$(z-2)^2+9=z^2-4z+13$."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "For real-coefficient polynomials, non-real roots occur in conjugate pairs.",
        distractors: [
          "For real-coefficient polynomials, non-real roots occur without restrictions.",
          "The conjugate-root theorem applies only to real roots."
        ],
        promptLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
        promptMarkdown: "Choose the correct conjugate-root theorem statement.",
        solutionLatex: "p(a+bi)=0\\Rightarrow p(a-bi)=0",
        solutionMarkdown:
          "Real coefficients make conjugation preserve the equation $p(z)=0$."
      }),
    (entry) =>
      a3Step({
        entry,
        promptLatex: "p(\\alpha)=0\\iff z-\\alpha\\mid p(z)",
        promptMarkdown: "Fill the factor theorem statement.",
        steps: [
          {
            acceptedLatex: ["p(\\alpha)=0"],
            hintMarkdown: "A root makes the polynomial value zero.",
            promptMarkdown: "Root condition."
          },
          {
            acceptedLatex: ["z-\\alpha"],
            hintMarkdown: "The corresponding linear factor subtracts the root.",
            promptMarkdown: "Corresponding factor."
          }
        ],
        solutionLatex: "p(\\alpha)=0\\iff (z-\\alpha)\\mid p(z)",
        solutionMarkdown:
          "The factor theorem turns roots into linear factors and back again."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 4,
        promptLatex: "z^2-4z+13",
        promptMarkdown:
          "The real quadratic factor from roots $2\\pm3i$ has middle coefficient $-4$. Enter $2\\operatorname{Re}(2+3i)$.",
        solutionLatex: "4",
        solutionMarkdown:
          "$2\\operatorname{Re}(2+3i)=4$, and the factor is $z^2-4z+13$."
      })
  ],
  "A3.11": [
    (entry) =>
      a3Step({
        entry,
        promptLatex: "P(1),\\ P(k)\\Rightarrow P(k+1)",
        promptMarkdown: "Fill the two logical parts after the base case in induction.",
        steps: [
          {
            acceptedLatex: ["P(k)"],
            hintMarkdown: "Assume the statement at a general integer $k$.",
            promptMarkdown: "Induction hypothesis."
          },
          {
            acceptedLatex: ["P(k+1)"],
            hintMarkdown: "Prove the next case using the hypothesis.",
            promptMarkdown: "Induction step target."
          }
        ],
        solutionLatex: "P(1)\\text{ and }P(k)\\Rightarrow P(k+1)",
        solutionMarkdown: "Base case, hypothesis, and induction step form the proof."
      }),
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["\\frac{(k+1)(k+2)}{2}"],
        promptLatex: "\\frac{k(k+1)}{2}+(k+1)",
        promptMarkdown:
          "Simplify $\\frac{k(k+1)}{2}+(k+1)$ for the induction step of the sum formula.",
        solutionLatex: "\\frac{(k+1)(k+2)}{2}",
        solutionMarkdown: "Factor $k+1$ to get $(k+1)(k+2)/2$."
      })
  ],
  "A3.12": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r"],
        promptLatex: "(a+b)^n",
        promptMarkdown:
          "Type the summation side of the binomial theorem for $(a+b)^n$.",
        solutionLatex: "\\sum_{r=0}^n\\binom{n}{r}a^{n-r}b^r",
        solutionMarkdown:
          "The binomial theorem expands by choosing $r$ copies of the second term."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 10,
        promptLatex: "\\binom{5}{3}",
        promptMarkdown: "Enter the coefficient of $x^2y^3$ in $(x+y)^5$.",
        solutionLatex: "10",
        solutionMarkdown: "The coefficient is $\\binom{5}{3}=10$."
      })
  ],
  "A3.13": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["14-5i"],
        promptLatex: "(2+3i)(1-4i)",
        promptMarkdown:
          "A Maple-style complex arithmetic check for $(2+3i)(1-4i)$ should return what standard form?",
        solutionLatex: "14-5i",
        solutionMarkdown:
          "The mathematical product is $14-5i$; software should confirm this value."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 2,
        promptLatex: "|2e^{i\\theta}|",
        promptMarkdown:
          "A polar-form software check shows modulus $2$. Enter the modulus.",
        solutionLatex: "2",
        solutionMarkdown: "The modulus is the radial scale in polar form."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "Use software to check arithmetic after choosing standard, polar, root, or locus form.",
        distractors: [
          "Use software before deciding whether a problem is standard, polar, or geometric.",
          "Use software output without converting it to the requested form."
        ],
        promptLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
        promptMarkdown: "Choose the correct role of Maple-style support in A3.",
        solutionLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
        solutionMarkdown:
          "The exam skill is choosing and explaining the form; software checks arithmetic."
      })
  ],
  "A3.P": [
    (entry) =>
      a3Latex({
        entry,
        acceptedLatex: ["z=r(\\cos\\theta+i\\sin\\theta)"],
        promptLatex: "z^n",
        promptMarkdown:
          "Type the form you should usually use before finding powers or roots of a complex number.",
        solutionLatex: "z=r(\\cos\\theta+i\\sin\\theta)",
        solutionMarkdown:
          "Polar form turns powers and roots into modulus and argument operations."
      }),
    (entry) =>
      a3Numeric({
        entry,
        expected: 4,
        promptLatex: "z^4=w",
        promptMarkdown: "How many fourth roots does a non-zero complex number have?",
        solutionLatex: "4",
        solutionMarkdown: "A non-zero complex number has exactly 4 fourth roots."
      }),
    (entry, id) =>
      a3Mcq({
        entry,
        id,
        correctMarkdown:
          "Use standard form for arithmetic, polar form for powers/roots, Argand form for loci, and factor form for polynomials.",
        distractors: [
          "Use standard form for every complex-number problem.",
          "Use polar form for polynomial factor theorem questions first."
        ],
        promptLatex: "a+bi,\\quad r(\\cos\\theta+i\\sin\\theta)",
        promptMarkdown: "Choose the best A3 form-selection summary.",
        solutionLatex: "\\text{choose the form to match the task}",
        solutionMarkdown: "A3 exam performance depends on switching forms deliberately."
      })
  ]
};

const A4_QUESTION_SCENARIOS = {
  "A4.1": [
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: [
          "\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}"
        ],
        promptLatex: "x-2y=1",
        promptMarkdown:
          "Type a parametric vector form for the solution set of $x-2y=1$.",
        solutionLatex:
          "\\begin{pmatrix}x\\\\y\\end{pmatrix}=\\begin{pmatrix}1\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}2\\\\1\\end{pmatrix}",
        solutionMarkdown: "Let $y=\\lambda$, then $x=2\\lambda+1$."
      }),
    (entry) =>
      a4Numeric({
        entry,
        expected: 0,
        promptLatex: "x+y=3,\\quad x+y=5",
        promptMarkdown:
          "How many solutions does the inconsistent system $x+y=3$, $x+y=5$ have?",
        solutionLatex: "0",
        solutionMarkdown:
          "The two equations are parallel lines with different right-hand sides."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown:
          "Two non-parallel lines in $\\mathbb{R}^2$ give a unique solution.",
        distractors: [
          "Two non-parallel lines in $\\mathbb{R}^2$ give infinitely many solutions.",
          "Two identical equations in $\\mathbb{R}^2$ give no solutions."
        ],
        promptLatex: "\\text{line intersections}",
        promptMarkdown: "Choose the correct geometric classification.",
        solutionLatex: "\\text{unique solution}",
        solutionMarkdown: "A unique solution corresponds to one intersection point."
      }),
    (entry) =>
      a4Step({
        entry,
        promptLatex: "2x_1-3x_2+x_3=20,\\quad 4x_1-6x_2+2x_3=34",
        promptMarkdown:
          "Fill the conclusion after subtracting twice the first equation from the second.",
        steps: [
          {
            acceptedLatex: ["0=-6", "0x_1+0x_2+0x_3=-6"],
            hintMarkdown: "Subtract $2$ times the first equation from the second.",
            promptMarkdown: "New second equation."
          },
          {
            acceptedLatex: ["\\text{no solution}", "\\text{inconsistent}"],
            hintMarkdown: "A false equation means no vector satisfies both equations.",
            promptMarkdown: "System classification."
          }
        ],
        solutionLatex: "0=-6\\Rightarrow\\text{no solution}",
        solutionMarkdown: "A contradiction in the reduced system proves inconsistency."
      }),
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["(2,1)", "\\begin{pmatrix}2\\\\1\\end{pmatrix}"],
        promptLatex: "x+y=3,\\quad x-y=1",
        promptMarkdown: "Solve $x+y=3$, $x-y=1$.",
        solutionLatex: "\\begin{pmatrix}2\\\\1\\end{pmatrix}",
        solutionMarkdown: "Adding equations gives $2x=4$, so $x=2$ and then $y=1$."
      })
  ],
  "A4.2": [
    (entry) =>
      a4Matrix({
        entry,
        expected: [
          [1, 2, -1, 3],
          [2, -1, 4, 5]
        ],
        promptLatex: "x+2y-z=3,\\quad 2x-y+4z=5",
        promptMarkdown: "Enter the augmented matrix for $x+2y-z=3$, $2x-y+4z=5$.",
        solutionLatex: "\\begin{pmatrix}1&2&-1&3\\\\2&-1&4&5\\end{pmatrix}",
        solutionMarkdown:
          "Use columns $x,y,z$ and put the right-hand side in the last column."
      }),
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["Ax=b"],
        promptLatex: "A,\\ x,\\ b",
        promptMarkdown:
          "Type the matrix equation form of a linear system with coefficient matrix $A$.",
        solutionLatex: "Ax=b",
        solutionMarkdown:
          "$A$ stores coefficients, $x$ stores unknowns, and $b$ stores right-hand sides."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown: "Zero coefficients must still be represented in the matrix.",
        distractors: [
          "Zero coefficients can be omitted from a matrix row.",
          "The augmented column is another unknown variable."
        ],
        promptLatex: "(A\\mid b)",
        promptMarkdown: "Choose the correct matrix-notation rule.",
        solutionLatex: "0\\text{ coefficients stay in place}",
        solutionMarkdown: "Keeping zero entries preserves the variable-column order."
      }),
    (entry) =>
      a4Numeric({
        entry,
        expected: 4,
        promptLatex: "A\\in\\mathbb{R}^{3\\times4}",
        promptMarkdown:
          "If a coefficient matrix has 4 columns, how many unknowns are in the system?",
        solutionLatex: "4",
        solutionMarkdown: "Each coefficient column corresponds to one unknown."
      }),
    (entry) =>
      a4Matrix({
        entry,
        expected: [
          [1, 0, 2],
          [3, -1, 0]
        ],
        promptLatex: "\\begin{pmatrix}1&0&2&4\\\\3&-1&0&5\\end{pmatrix}",
        promptMarkdown:
          "Enter only the coefficient matrix from the shown augmented matrix.",
        solutionLatex: "\\begin{pmatrix}1&0&2\\\\3&-1&0\\end{pmatrix}",
        solutionMarkdown: "The last column is the right-hand side, not part of $A$."
      })
  ],
  "A4.3": [
    (entry) =>
      a4Matrix({
        entry,
        expected: [
          [1, 2, 3],
          [0, 1, 2]
        ],
        promptLatex:
          "\\begin{pmatrix}1&2&3\\\\2&5&8\\end{pmatrix},\\quad R_2\\mapsto R_2-2R_1",
        promptMarkdown: "Apply $R_2\\mapsto R_2-2R_1$ and enter the resulting matrix.",
        solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&1&2\\end{pmatrix}",
        solutionMarkdown: "Row 2 becomes $(2,5,8)-2(1,2,3)=(0,1,2)$."
      }),
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["R_2\\mapsto R_2-2R_1", "R_2=R_2-2R_1"],
        promptLatex: "R_2\\mapsto R_2-2R_1",
        promptMarkdown: "Type the row operation that subtracts twice row 1 from row 2.",
        solutionLatex: "R_2\\mapsto R_2-2R_1",
        solutionMarkdown: "The target row is written first, then the replacement rule."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown:
          "Adding a multiple of one row to another is reversible by adding the opposite multiple.",
        distractors: [
          "Adding a multiple of one row to another changes the solution set.",
          "Row operations may be applied only to the coefficient columns."
        ],
        promptLatex: "R_i\\mapsto R_i+\\lambda R_j",
        promptMarkdown: "Choose why this row operation is valid.",
        solutionLatex: "R_i\\mapsto R_i-\\lambda R_j",
        solutionMarkdown: "Reversibility is the reason the solution set is preserved."
      }),
    (entry) =>
      a4Step({
        entry,
        promptLatex: "E_2\\mapsto E_2+\\lambda E_1",
        promptMarkdown:
          "Fill the reversible-equivalence argument for replacing $E_2$ by $E_2+\\lambda E_1$.",
        steps: [
          {
            acceptedLatex: ["E_2+\\lambda E_1"],
            hintMarkdown: "Write the new second equation.",
            promptMarkdown: "Forward replacement."
          },
          {
            acceptedLatex: ["E_2", "E_2+\\lambda E_1-\\lambda E_1"],
            hintMarkdown: "Subtract $\\lambda E_1$ to recover the old equation.",
            promptMarkdown: "Recovered old equation."
          }
        ],
        solutionLatex: "E_2=(E_2+\\lambda E_1)-\\lambda E_1",
        solutionMarkdown:
          "The old and new systems imply each other, so they have the same solution set."
      }),
    (entry) =>
      a4Matrix({
        entry,
        expected: [
          [1, 2, 3],
          [0, 1, 1]
        ],
        promptLatex:
          "\\begin{pmatrix}1&2&3\\\\0&5&5\\end{pmatrix},\\quad R_2\\mapsto \\frac{1}{5}R_2",
        promptMarkdown:
          "Apply $R_2\\mapsto \\frac15R_2$ and enter the resulting matrix.",
        solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&1&1\\end{pmatrix}",
        solutionMarkdown:
          "Multiplying a row by a non-zero scalar preserves the solution set."
      })
  ],
  "A4.4": [
    (entry) =>
      a4Matrix({
        entry,
        expected: [
          [1, 2, 3],
          [0, -1, -3],
          [0, 0, -4]
        ],
        promptLatex: "\\begin{pmatrix}1&2&3\\\\2&3&3\\\\1&3&2\\end{pmatrix}",
        promptMarkdown:
          "Enter the echelon form obtained by $R_2\\mapsto R_2-2R_1$, $R_3\\mapsto R_3-R_1$, then $R_3\\mapsto R_3+R_2$.",
        solutionLatex: "\\begin{pmatrix}1&2&3\\\\0&-1&-3\\\\0&0&-4\\end{pmatrix}",
        solutionMarkdown: "The pivots move to the right as the rows go downward."
      }),
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["(-7,7,-4)", "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}"],
        promptLatex: "\\begin{pmatrix}1&2&1&3\\\\0&-1&-1&-3\\\\0&0&1&-4\\end{pmatrix}",
        promptMarkdown: "Solve the displayed echelon system by back-substitution.",
        solutionLatex: "\\begin{pmatrix}-7\\\\7\\\\-4\\end{pmatrix}",
        solutionMarkdown: "Read $x_3=-4$, then $x_2=7$, then $x_1=-7$."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown:
          "In RREF every leading entry is 1 and is the only non-zero entry in its column.",
        distractors: [
          "In RREF leading entries may be any non-zero number.",
          "In row-echelon form all entries above every pivot must be zero."
        ],
        promptLatex: "\\operatorname{RREF}",
        promptMarkdown: "Choose the correct RREF condition.",
        solutionLatex: "\\text{pivots are isolated 1s}",
        solutionMarkdown: "RREF adds the isolated-pivot conditions to row-echelon form."
      }),
    (entry) =>
      a4Step({
        entry,
        promptLatex: "\\text{Gaussian elimination}",
        promptMarkdown: "Fill the first two Gaussian elimination decisions.",
        steps: [
          {
            acceptedLatex: ["\\text{pivot column}", "C_1"],
            hintMarkdown:
              "Start from the left and choose the first column that is not all zero.",
            promptMarkdown: "First object chosen by the algorithm."
          },
          {
            acceptedLatex: [
              "\\text{clear below the pivot}",
              "R_i\\mapsto R_i+\\lambda R_p"
            ],
            hintMarkdown: "Use row replacements to make entries below the pivot zero.",
            promptMarkdown: "Main operation after choosing a pivot."
          }
        ],
        solutionLatex: "\\text{choose pivot}\\to\\text{clear below}",
        solutionMarkdown:
          "Repeat the pivot-and-clear process on the lower-right submatrix."
      }),
    (entry) =>
      a4Numeric({
        entry,
        expected: 1,
        promptLatex: "\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}",
        promptMarkdown:
          "How many free variables are in the displayed augmented matrix with three variables?",
        solutionLatex: "1",
        solutionMarkdown: "Columns 1 and 2 are leading; column 3 is non-leading."
      })
  ],
  "A4.5": [
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["0=1", "\\text{no solution}", "\\text{inconsistent}"],
        promptLatex: "\\begin{pmatrix}1&2&3\\\\0&0&1\\end{pmatrix}",
        promptMarkdown:
          "Type the contradiction or classification shown by the second row.",
        solutionLatex: "0=1",
        solutionMarkdown:
          "The augmented column is leading, so the system has no solution."
      }),
    (entry) =>
      a4Numeric({
        entry,
        expected: 1,
        promptLatex: "\\begin{pmatrix}1&0&2&4\\\\0&1&-3&5\\end{pmatrix}",
        promptMarkdown:
          "A consistent system has three variable columns and two pivot columns. How many parameters are needed?",
        solutionLatex: "1",
        solutionMarkdown:
          "The number of parameters equals the number of non-leading variable columns."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown:
          "If the right-hand column is a leading column, the system has no solution.",
        distractors: [
          "If the right-hand column is a leading column, the system has a unique solution.",
          "A free variable always means no solution."
        ],
        promptLatex: "(U\\mid y)",
        promptMarkdown: "Choose the correct solubility rule.",
        solutionLatex: "y\\text{ leading}\\Rightarrow\\text{no solution}",
        solutionMarkdown:
          "A leading augmented column creates a false equation $0=\\alpha$."
      }),
    (entry) =>
      a4Step({
        entry,
        promptLatex: "\\text{consistent echelon form}",
        promptMarkdown: "Fill the classification rule for a consistent echelon form.",
        steps: [
          {
            acceptedLatex: ["\\text{every variable column leading}"],
            hintMarkdown: "No free variables remain.",
            promptMarkdown: "Condition for a unique solution."
          },
          {
            acceptedLatex: [
              "\\text{a non-leading variable column}",
              "\\text{free variable}"
            ],
            hintMarkdown: "At least one variable is free.",
            promptMarkdown: "Condition for infinitely many solutions."
          }
        ],
        solutionLatex:
          "\\text{all variables leading}\\Rightarrow\\text{unique};\\quad\\text{free variable}\\Rightarrow\\infty",
        solutionMarkdown:
          "First rule out inconsistency, then distinguish unique from infinite."
      }),
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["\\text{unique solution}"],
        promptLatex: "\\begin{pmatrix}1&0&2\\\\0&1&3\\end{pmatrix}",
        promptMarkdown:
          "Type the classification of this consistent two-variable echelon system.",
        solutionLatex: "\\text{unique solution}",
        solutionMarkdown:
          "Both variable columns are leading and the augmented column is not leading."
      })
  ],
  "A4.6": [
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["b_2=2b_1", "b_2-2b_1=0"],
        promptLatex: "2x+3y=b_1,\\quad4x+6y=b_2",
        promptMarkdown:
          "Find the condition on $b_1,b_2$ for the system to be consistent.",
        solutionLatex: "b_2=2b_1",
        solutionMarkdown:
          "The second row becomes $0=b_2-2b_1$, so consistency requires $b_2=2b_1$."
      }),
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: [
          "\\begin{pmatrix}b_1/2\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}-3/2\\\\1\\end{pmatrix}"
        ],
        promptLatex: "2x+3y=b_1,\\quad b_2=2b_1",
        promptMarkdown:
          "Assuming the consistency condition holds, type the solution set.",
        solutionLatex:
          "\\begin{pmatrix}b_1/2\\\\0\\end{pmatrix}+\\lambda\\begin{pmatrix}-3/2\\\\1\\end{pmatrix}",
        solutionMarkdown: "Let $y=\\lambda$ and solve $2x+3\\lambda=b_1$."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown:
          "A zero coefficient row with symbolic right-hand side gives a condition on $b$.",
        distractors: [
          "A zero coefficient row with symbolic right-hand side is always ignored.",
          "Symbolic right-hand sides prevent row reduction."
        ],
        promptLatex: "0=b_2-2b_1",
        promptMarkdown: "Choose the correct interpretation of this symbolic row.",
        solutionLatex: "b_2-2b_1=0",
        solutionMarkdown:
          "The system is consistent only when the symbolic right-hand side is zero."
      }),
    (entry) =>
      a4Step({
        entry,
        promptLatex: "(A\\mid b)",
        promptMarkdown:
          "Fill the two outcomes after row reducing a parameter right-hand-side system.",
        steps: [
          {
            acceptedLatex: ["0=b_2-2b_1"],
            hintMarkdown: "A zero coefficient row becomes a condition.",
            promptMarkdown: "Consistency row."
          },
          {
            acceptedLatex: ["y=\\lambda", "x_2=\\lambda"],
            hintMarkdown: "The non-leading variable becomes a parameter.",
            promptMarkdown: "Free-variable assignment."
          }
        ],
        solutionLatex: "b_2-2b_1=0,\\quad y=\\lambda",
        solutionMarkdown: "Conditions come before the parametric solution."
      }),
    (entry) =>
      a4Numeric({
        entry,
        expected: 8,
        promptLatex: "b_2=2b_1,\\quad b_1=4",
        promptMarkdown: "If $b_1=4$ in the condition $b_2=2b_1$, what is $b_2$?",
        solutionLatex: "8",
        solutionMarkdown: "Substitute $b_1=4$ into $b_2=2b_1$."
      })
  ],
  "A4.7": [
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["x_p+\\lambda_1v_1+\\lambda_2v_2"],
        promptLatex: "x=x_p+x_h",
        promptMarkdown:
          "Type the general solution form when the homogeneous solution has directions $v_1,v_2$.",
        solutionLatex: "x=x_p+\\lambda_1v_1+\\lambda_2v_2",
        solutionMarkdown:
          "A particular solution plus all homogeneous directions gives all solutions."
      }),
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["A(v-w)=0"],
        promptLatex: "Av=b,\\quad Aw=b",
        promptMarkdown:
          "If $Av=b$ and $Aw=b$, type the homogeneous equation satisfied by $v-w$.",
        solutionLatex: "A(v-w)=0",
        solutionMarkdown: "$A(v-w)=Av-Aw=b-b=0$."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown:
          "All solutions of a consistent system are one particular solution plus homogeneous solutions.",
        distractors: [
          "Homogeneous solutions are added only when the original system is inconsistent.",
          "The difference of two solutions of $Ax=b$ is another solution of $Ax=b$."
        ],
        promptLatex: "x=x_p+x_h",
        promptMarkdown: "Choose the correct general-solution principle.",
        solutionLatex: "x_p+\\ker A",
        solutionMarkdown:
          "The homogeneous part describes the directions through the particular solution."
      }),
    (entry) =>
      a4Step({
        entry,
        promptLatex: "Av=0,\\quad Aw=0",
        promptMarkdown: "Fill the closure proof for homogeneous solutions.",
        steps: [
          {
            acceptedLatex: ["A(v+w)=0"],
            hintMarkdown: "Use linearity of matrix multiplication.",
            promptMarkdown: "Equation satisfied by $v+w$."
          },
          {
            acceptedLatex: ["A(\\lambda v)=0"],
            hintMarkdown: "Pull the scalar through $A$.",
            promptMarkdown: "Equation satisfied by $\\lambda v$."
          }
        ],
        solutionLatex: "A(v+w)=0,\\quad A(\\lambda v)=0",
        solutionMarkdown:
          "Homogeneous solution sets are closed under addition and scalar multiplication."
      }),
    (entry) =>
      a4Numeric({
        entry,
        expected: 2,
        promptLatex: "x=x_p+s v_1+t v_2",
        promptMarkdown:
          "How many homogeneous direction vectors appear in $x=x_p+s v_1+t v_2$?",
        solutionLatex: "2",
        solutionMarkdown: "There is one direction vector for each free parameter shown."
      })
  ],
  "A4.8": [
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["x+y=7,2x+5y=19"],
        promptLatex: "x+y=7,\\quad2x+5y=19",
        promptMarkdown:
          "Type the linear system for 7 total products using 19 units of material when A uses 2 units and B uses 5 units.",
        solutionLatex: "x+y=7,\\quad2x+5y=19",
        solutionMarkdown:
          "$x,y$ count the two products; one equation counts products and one counts material."
      }),
    (entry) =>
      a4Numeric({
        entry,
        expected: 1.666666667,
        promptLatex: "x+y=7,\\quad2x+5y=19",
        promptMarkdown: "Solve the model and enter the value of $y$ as a decimal.",
        solutionLatex: "\\frac{5}{3}",
        solutionMarkdown: "Substitute $x=7-y$ into $2x+5y=19$ to get $y=5/3$."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown:
          "After solving, interpret signs, units, and feasibility in the original context.",
        distractors: [
          "Any algebraic solution is automatically physically feasible.",
          "Application problems do not require defining unknowns."
        ],
        promptLatex: "Ax=b",
        promptMarkdown: "Choose the correct application-problem habit.",
        solutionLatex: "\\text{interpret the solution}",
        solutionMarkdown:
          "The final answer must make sense in the model, not only in algebra."
      }),
    (entry) =>
      a4Matrix({
        entry,
        expected: [
          [1, 1, 7],
          [2, 5, 19]
        ],
        promptLatex: "x+y=7,\\quad2x+5y=19",
        promptMarkdown: "Enter the augmented matrix for the product model.",
        solutionLatex: "\\begin{pmatrix}1&1&7\\\\2&5&19\\end{pmatrix}",
        solutionMarkdown: "The two rows correspond to total products and material use."
      }),
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["v=\\lambda_1u_1+\\lambda_2u_2"],
        promptLatex: "v\\in\\operatorname{span}(u_1,u_2)",
        promptMarkdown:
          "Type the equation used to test whether $v$ lies in the span of $u_1,u_2$.",
        solutionLatex: "v=\\lambda_1u_1+\\lambda_2u_2",
        solutionMarkdown:
          "Equating components turns the geometry question into a linear system."
      })
  ],
  "A4.9": [
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["\\texttt{ReducedRowEchelonForm}(\\%)"],
        promptLatex: "\\operatorname{RREF}",
        promptMarkdown:
          "Type the Maple-style command to reduce the previous output to RREF.",
        solutionLatex: "\\texttt{ReducedRowEchelonForm}(\\%)",
        solutionMarkdown: "The percent symbol refers to the previous Maple output."
      }),
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["\\texttt{GaussianElimination}(A)"],
        promptLatex: "A\\to U",
        promptMarkdown:
          "Type the Maple-style command that computes an echelon form of $A$.",
        solutionLatex: "\\texttt{GaussianElimination}(A)",
        solutionMarkdown: "Use Gaussian elimination before backward substitution."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown:
          "Maple can augment matrices, but it does not remember the visual partition as mathematical meaning.",
        distractors: [
          "Maple treats the augmented bar as an extra equation.",
          "Maple cannot row-reduce matrices with symbolic entries."
        ],
        promptLatex: "<A\\mid b>",
        promptMarkdown: "Choose the correct Maple warning.",
        solutionLatex: "\\text{Maple is blind to the partition}",
        solutionMarkdown:
          "Students still need to interpret which columns are coefficients and which are right-hand sides."
      })
  ],
  "A4.P": [
    (entry) =>
      a4Latex({
        entry,
        acceptedLatex: ["\\operatorname{REF}\\to\\operatorname{RREF}"],
        promptLatex: "(A\\mid b)",
        promptMarkdown:
          "Type the usual Chapter 4 reduction pathway after forming $(A\\mid b)$.",
        solutionLatex: "\\operatorname{REF}\\to\\operatorname{RREF}",
        solutionMarkdown:
          "Reduce to echelon form to classify, then use RREF or back-substitution to solve."
      }),
    (entry) =>
      a4Numeric({
        entry,
        expected: 0,
        promptLatex: "0=5",
        promptMarkdown:
          "If row reduction produces $0=5$, how many solutions does the system have?",
        solutionLatex: "0",
        solutionMarkdown: "A false row proves inconsistency."
      }),
    (entry, id) =>
      a4Mcq({
        entry,
        id,
        correctMarkdown:
          "After echelon form, check consistency before assigning free variables or back-substituting.",
        distractors: [
          "Always assign a parameter before checking for a contradiction.",
          "A zero row in the coefficient part always means infinitely many solutions."
        ],
        promptLatex: "(U\\mid y)",
        promptMarkdown: "Choose the safest Chapter 4 problem checklist.",
        solutionLatex: "\\text{classify before solving}",
        solutionMarkdown:
          "Consistency is the first decision once echelon form is available."
      })
  ]
};

const A5_QUESTION_SCENARIOS = {
  "A5.1": [
    (entry) =>
      a5Matrix({
        entry,
        expected: [
          [4, 4],
          [4, 4]
        ],
        promptLatex:
          "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}+\\begin{pmatrix}3&2\\\\1&0\\end{pmatrix}",
        promptMarkdown: "Compute the matrix sum.",
        solutionLatex: "\\begin{pmatrix}4&4\\\\4&4\\end{pmatrix}",
        solutionMarkdown: "Add corresponding entries."
      }),
    (entry) =>
      a5Matrix({
        entry,
        expected: [
          [2, 1],
          [4, 3]
        ],
        promptLatex:
          "\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}",
        promptMarkdown: "Compute the matrix product.",
        solutionLatex: "\\begin{pmatrix}2&1\\\\4&3\\end{pmatrix}",
        solutionMarkdown:
          "Use row-column products: the columns of the second matrix are swapped standard basis vectors."
      }),
    (entry, id) =>
      a5Mcq({
        entry,
        id,
        correctMarkdown:
          "If $A$ is $m\\times n$ and $B$ is $n\\times p$, then $AB$ is $m\\times p$.",
        distractors: [
          "If $A$ is $m\\times n$ and $B$ is $p\\times n$, then $AB$ is always defined.",
          "Matrix multiplication is entrywise multiplication of equal-sized matrices."
        ],
        promptLatex: "A\\in M_{m\\times n},\\quad B\\in M_{n\\times p}",
        promptMarkdown: "Choose the correct matrix multiplication dimension rule.",
        solutionLatex: "AB\\in M_{m\\times p}",
        solutionMarkdown:
          "The inner dimensions must match; the outer dimensions give the product size."
      }),
    (entry) =>
      a5Step({
        entry,
        promptLatex: "AB\\neq BA",
        promptMarkdown:
          "Fill a quick non-commutativity check for $A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$ and $B=\\begin{pmatrix}1&0\\\\1&1\\end{pmatrix}$.",
        steps: [
          {
            acceptedLatex: ["\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}"],
            hintMarkdown: "Compute $AB$ by row-column multiplication.",
            promptMarkdown: "Value of $AB$."
          },
          {
            acceptedLatex: ["\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}"],
            hintMarkdown: "Now multiply in the opposite order.",
            promptMarkdown: "Value of $BA$."
          }
        ],
        solutionLatex:
          "AB=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\neq\\begin{pmatrix}1&1\\\\1&2\\end{pmatrix}=BA",
        solutionMarkdown:
          "The products differ, so matrix multiplication is not commutative in general."
      }),
    (entry) =>
      a5Numeric({
        entry,
        expected: 4,
        promptLatex: "A\\in M_{2\\times3},\\quad B\\in M_{3\\times4}",
        promptMarkdown: "If $AB$ exists, how many columns does $AB$ have?",
        solutionLatex: "4",
        solutionMarkdown: "The product has the outer dimensions $2\\times4$."
      })
  ],
  "A5.2": [
    (entry) =>
      a5Matrix({
        entry,
        expected: [
          [1, 4],
          [2, 5],
          [3, 6]
        ],
        promptLatex: "\\left(\\begin{pmatrix}1&2&3\\\\4&5&6\\end{pmatrix}\\right)^T",
        promptMarkdown: "Enter the transpose.",
        solutionLatex: "\\begin{pmatrix}1&4\\\\2&5\\\\3&6\\end{pmatrix}",
        solutionMarkdown: "Rows become columns."
      }),
    (entry) =>
      a5Numeric({
        entry,
        expected: 1,
        promptLatex:
          "\\begin{pmatrix}1&2&3\\end{pmatrix}\\begin{pmatrix}4\\\\0\\\\-1\\end{pmatrix}",
        promptMarkdown: "Compute $a^Tb$ for $a=(1,2,3)$ and $b=(4,0,-1)$.",
        solutionLatex: "1",
        solutionMarkdown: "$1\\cdot4+2\\cdot0+3\\cdot(-1)=1$."
      }),
    (entry, id) =>
      a5Mcq({
        entry,
        id,
        correctMarkdown: "The transpose of a product reverses order: $(AB)^T=B^TA^T$.",
        distractors: [
          "The transpose of a product keeps order: $(AB)^T=A^TB^T$.",
          "The transpose is defined only for square matrices."
        ],
        promptLatex: "(AB)^T",
        promptMarkdown: "Choose the correct transpose product law.",
        solutionLatex: "(AB)^T=B^TA^T",
        solutionMarkdown: "The dimensions work only when the order is reversed."
      }),
    (entry) =>
      a5Step({
        entry,
        promptLatex: "A^T=A",
        promptMarkdown:
          "Fill the symmetry check for $A=\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}$.",
        steps: [
          {
            acceptedLatex: ["\\begin{pmatrix}2&-1\\\\-1&3\\end{pmatrix}"],
            hintMarkdown: "Swap rows and columns.",
            promptMarkdown: "Value of $A^T$."
          },
          {
            acceptedLatex: ["A^T=A", "\\text{symmetric}"],
            hintMarkdown: "Compare the transpose with the original matrix.",
            promptMarkdown: "Classification."
          }
        ],
        solutionLatex: "A^T=A",
        solutionMarkdown: "The matrix equals its transpose, so it is symmetric."
      }),
    (entry) =>
      a5Latex({
        entry,
        acceptedLatex: ["C^TB^TA^T"],
        promptLatex: "(ABC)^T",
        promptMarkdown: "Simplify $(ABC)^T$.",
        solutionLatex: "C^TB^TA^T",
        solutionMarkdown: "Transpose reverses the product order."
      })
  ],
  "A5.3": [
    (entry) =>
      a5Matrix({
        entry,
        expected: [
          [-2, 1],
          [1.5, -0.5]
        ],
        promptLatex: "\\left(\\begin{pmatrix}1&2\\\\3&4\\end{pmatrix}\\right)^{-1}",
        promptMarkdown: "Use the $2\\times2$ formula to find the inverse.",
        solutionLatex:
          "\\begin{pmatrix}-2&1\\\\\\frac{3}{2}&-\\frac{1}{2}\\end{pmatrix}",
        solutionMarkdown: "The determinant is $-2$, so multiply the adjugate by $-1/2$."
      }),
    (entry) =>
      a5Latex({
        entry,
        acceptedLatex: ["H^{-1}G^{-1}F^{-1}"],
        promptLatex: "(FGH)^{-1}",
        promptMarkdown: "Assuming all inverses exist, simplify $(FGH)^{-1}$.",
        solutionLatex: "H^{-1}G^{-1}F^{-1}",
        solutionMarkdown: "The inverse of a product reverses the order."
      }),
    (entry, id) =>
      a5Mcq({
        entry,
        id,
        correctMarkdown:
          "A square matrix is invertible iff $Ax=0$ has only the zero solution.",
        distractors: [
          "A square matrix is invertible iff $Ax=0$ has a non-zero solution.",
          "Every square matrix has an inverse."
        ],
        promptLatex: "Ax=0",
        promptMarkdown: "Choose the correct invertibility criterion.",
        solutionLatex: "Ax=0\\Rightarrow x=0",
        solutionMarkdown: "A non-trivial homogeneous solution proves singularity."
      }),
    (entry) =>
      a5Step({
        entry,
        promptLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
        promptMarkdown: "Fill the row-reduction inverse algorithm.",
        steps: [
          {
            acceptedLatex: ["(A\\mid I)"],
            hintMarkdown: "Start by augmenting the matrix with the identity.",
            promptMarkdown: "Starting augmented matrix."
          },
          {
            acceptedLatex: ["(I\\mid A^{-1})"],
            hintMarkdown:
              "If the left block becomes the identity, the right block is the inverse.",
            promptMarkdown: "Successful final form."
          }
        ],
        solutionLatex: "(A\\mid I)\\sim(I\\mid A^{-1})",
        solutionMarkdown: "If the left block cannot become $I$, the matrix is singular."
      }),
    (entry) =>
      a5Matrix({
        entry,
        expected: [[-2, 5]],
        promptLatex:
          "\\begin{pmatrix}1&-1\\\\0&1\\end{pmatrix}\\begin{pmatrix}3\\\\5\\end{pmatrix}",
        promptMarkdown:
          "Solve $Ax=b$ by computing $A^{-1}b$ for the displayed $A^{-1}$ and $b$. Enter the solution as one row.",
        solutionLatex: "\\begin{pmatrix}-2\\\\5\\end{pmatrix}",
        solutionMarkdown: "The product gives $x=(-2,5)$."
      })
  ],
  "A5.4": [
    (entry) =>
      a5Numeric({
        entry,
        expected: -4,
        promptLatex: "\\det\\begin{pmatrix}2&-4\\\\-3&4\\end{pmatrix}",
        promptMarkdown: "Evaluate the determinant.",
        solutionLatex: "-4",
        solutionMarkdown: "$2\\cdot4-(-4)(-3)=8-12=-4$."
      }),
    (entry) =>
      a5Numeric({
        entry,
        expected: -9,
        promptLatex: "\\det\\begin{pmatrix}1&0&2\\\\0&3&0\\\\4&0&5\\end{pmatrix}",
        promptMarkdown: "Evaluate the determinant by expanding along the second row.",
        solutionLatex: "-9",
        solutionMarkdown:
          "The only contributing term is $3\\det\\begin{pmatrix}1&2\\\\4&5\\end{pmatrix}=3(-3)$."
      }),
    (entry, id) =>
      a5Mcq({
        entry,
        id,
        correctMarkdown:
          "Adding a multiple of one row to another does not change the determinant.",
        distractors: [
          "Adding a multiple of one row to another multiplies the determinant by that multiple.",
          "Swapping two rows leaves the determinant unchanged."
        ],
        promptLatex: "\\det(A)",
        promptMarkdown: "Choose the correct determinant row-operation rule.",
        solutionLatex:
          "R_i\\mapsto R_i+\\lambda R_j\\Rightarrow\\det\\text{ unchanged}",
        solutionMarkdown: "Row replacement preserves determinant value."
      }),
    (entry) =>
      a5Step({
        entry,
        promptLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
        promptMarkdown: "Fill the determinant-of-inverse derivation.",
        steps: [
          {
            acceptedLatex: ["AA^{-1}=I"],
            hintMarkdown: "Start from the inverse identity.",
            promptMarkdown: "Matrix identity."
          },
          {
            acceptedLatex: ["\\det(A)\\det(A^{-1})=1"],
            hintMarkdown: "Use $\\det(AB)=\\det(A)\\det(B)$ and $\\det(I)=1$.",
            promptMarkdown: "Determinant equation."
          }
        ],
        solutionLatex: "\\det(A^{-1})=\\frac{1}{\\det(A)}",
        solutionMarkdown:
          "Divide by $\\det(A)$ because an invertible matrix has non-zero determinant."
      }),
    (entry) =>
      a5Numeric({
        entry,
        expected: 0,
        promptLatex: "\\det\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}",
        promptMarkdown:
          "Compute the determinant of $\\begin{pmatrix}1&2\\\\2&4\\end{pmatrix}$.",
        solutionLatex: "0",
        solutionMarkdown:
          "The second row is twice the first, so the determinant is zero."
      })
  ],
  "A5.5": [
    (entry) =>
      a5Latex({
        entry,
        acceptedLatex: ["\\texttt{Determinant}(A)"],
        promptLatex: "\\det(A)",
        promptMarkdown: "Type the Maple-style command for the determinant of $A$.",
        solutionLatex: "\\texttt{Determinant}(A)",
        solutionMarkdown: "The LinearAlgebra command is `Determinant(A)`."
      }),
    (entry) =>
      a5Latex({
        entry,
        acceptedLatex: ["\\texttt{MatrixInverse}(A)"],
        promptLatex: "A^{-1}",
        promptMarkdown: "Type the Maple-style command for the inverse of $A$.",
        solutionLatex: "\\texttt{MatrixInverse}(A)",
        solutionMarkdown:
          "Use this only after checking that the matrix is square and invertible."
      }),
    (entry, id) =>
      a5Mcq({
        entry,
        id,
        correctMarkdown:
          "Use Maple to check arithmetic, then still interpret dimensions, invertibility, and determinant criteria.",
        distractors: [
          "Maple output removes the need to check whether a product or inverse is defined.",
          "Maple determinant commands apply to non-square matrices."
        ],
        promptLatex: "\\texttt{with(LinearAlgebra):}",
        promptMarkdown: "Choose the correct Maple workflow habit.",
        solutionLatex: "\\text{check and interpret}",
        solutionMarkdown:
          "Software checks computation; the student still supplies the mathematical conditions."
      })
  ],
  "A5.P": [
    (entry) =>
      a5Latex({
        entry,
        acceptedLatex: ["\\text{dimensions}\\to\\text{operation}\\to\\text{criterion}"],
        promptLatex: "A5\\text{ checklist}",
        promptMarkdown: "Type the first three stages of the A5 checklist.",
        solutionLatex: "\\text{dimensions}\\to\\text{operation}\\to\\text{criterion}",
        solutionMarkdown:
          "Check whether the operation is defined before applying inverse or determinant criteria."
      }),
    (entry) =>
      a5Numeric({
        entry,
        expected: 0,
        promptLatex: "\\det(A)=0",
        promptMarkdown:
          "If $\\det(A)=0$, enter 1 if $A$ is invertible and 0 if it is singular.",
        solutionLatex: "0",
        solutionMarkdown: "A square matrix with zero determinant is singular."
      }),
    (entry, id) =>
      a5Mcq({
        entry,
        id,
        correctMarkdown:
          "Use determinants or row reduction to test invertibility before using inverse formulas.",
        distractors: [
          "Use $A^{-1}$ first, then check whether it existed.",
          "For matrix products, dimensions can be checked after multiplying."
        ],
        promptLatex: "A^{-1}",
        promptMarkdown: "Choose the safest A5 exam habit.",
        solutionLatex: "\\det(A)\\neq0\\text{ or }A\\sim I",
        solutionMarkdown: "Inverse methods require an invertibility check."
      })
  ]
};

const C1_QUESTION_SCENARIOS = {
  "C1.1": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["(-2,3]"],
        promptLatex: "\\{x\\in\\mathbb{R}:-2<x\\leq3\\}",
        promptMarkdown:
          "Write $\\{x\\in\\mathbb{R}:-2<x\\leq3\\}$ in interval notation.",
        solutionLatex: "(-2,3]",
        solutionMarkdown:
          "The lower endpoint is excluded and the upper endpoint is included."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["(-\\infty,-1)\\cup[2,\\infty)"],
        promptLatex: "x<-1\\text{ or }x\\geq2",
        promptMarkdown: "Write $x<-1$ or $x\\geq2$ in interval notation.",
        solutionLatex: "(-\\infty,-1)\\cup[2,\\infty)",
        solutionMarkdown: "The word 'or' becomes union; $\\infty$ is never included."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown: "$[a,b]$ contains both endpoints.",
        distractors: [
          "$(a,b)$ contains both endpoints.",
          "$[a,b)$ excludes $a$ and includes $b$."
        ],
        promptLatex: "[a,b]",
        promptMarkdown: "Choose the correct interval-notation statement.",
        solutionLatex: "a\\leq x\\leq b",
        solutionMarkdown: "Square brackets mean the endpoint is included."
      }),
    (entry) =>
      c1Numeric({
        entry,
        expected: 1,
        promptLatex: "2\\in[1,3]",
        promptMarkdown: "Enter 1 if $2\\in[1,3]$ is true and 0 if it is false.",
        solutionLatex: "1",
        solutionMarkdown: "$2$ lies between $1$ and $3$, inclusive."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\mathbb{Q}"],
        promptLatex: "\\frac{3}{5}",
        promptMarkdown:
          "Type the smallest usual number system among $\\mathbb{N},\\mathbb{Z},\\mathbb{Q},\\mathbb{R}$ containing $\\frac35$.",
        solutionLatex: "\\mathbb{Q}",
        solutionMarkdown: "$\\frac35$ is rational."
      })
  ],
  "C1.2": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["(-\\infty,-2)\\cup(1,\\infty)"],
        promptLatex: "(x-1)(x+2)>0",
        promptMarkdown: "Solve $(x-1)(x+2)>0$.",
        solutionLatex: "(-\\infty,-2)\\cup(1,\\infty)",
        solutionMarkdown:
          "The factors have the same sign outside the roots $-2$ and $1$."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["(-\\infty,-2)\\cup[1,\\infty)"],
        promptLatex: "\\frac{x-1}{x+2}\\geq0",
        promptMarkdown: "Solve $\\frac{x-1}{x+2}\\geq0$.",
        solutionLatex: "(-\\infty,-2)\\cup[1,\\infty)",
        solutionMarkdown:
          "$x=-2$ is excluded and $x=1$ is included because equality is allowed."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown:
          "Zeros of the denominator are sign-chart break points but cannot be included.",
        distractors: [
          "Zeros of the denominator are included whenever the inequality has $\\geq$.",
          "Only numerator zeros matter in rational inequalities."
        ],
        promptLatex: "\\frac{p(x)}{q(x)}\\geq0",
        promptMarkdown: "Choose the correct rational-inequality rule.",
        solutionLatex: "q(x)\\neq0",
        solutionMarkdown: "The denominator controls where the expression is undefined."
      }),
    (entry) =>
      c1Step({
        entry,
        promptLatex: "(x-1)(x+2)>0",
        promptMarkdown: "Fill the sign-chart setup for $(x-1)(x+2)>0$.",
        steps: [
          {
            acceptedLatex: ["-2,1", "1,-2"],
            hintMarkdown: "Set each factor equal to zero.",
            promptMarkdown: "Critical points."
          },
          {
            acceptedLatex: ["(-\\infty,-2)\\cup(1,\\infty)"],
            hintMarkdown: "The product is positive outside the two simple roots.",
            promptMarkdown: "Solution interval."
          }
        ],
        solutionLatex: "(-\\infty,-2)\\cup(1,\\infty)",
        solutionMarkdown: "A sign chart separates the real line at the critical points."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["[-3,3]"],
        promptLatex: "x^2\\leq9",
        promptMarkdown: "Solve $x^2\\leq9$.",
        solutionLatex: "[-3,3]",
        solutionMarkdown: "$x^2\\leq9$ is equivalent to $-3\\leq x\\leq3$."
      })
  ],
  "C1.3": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["(1,5)"],
        promptLatex: "|x-3|<2",
        promptMarkdown: "Solve $|x-3|<2$.",
        solutionLatex: "(1,5)",
        solutionMarkdown: "The expression means $x$ is within distance $2$ of $3$."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["(-\\infty,-1]\\cup[2,\\infty)"],
        promptLatex: "|2x-1|\\geq3",
        promptMarkdown: "Solve $|2x-1|\\geq3$.",
        solutionLatex: "(-\\infty,-1]\\cup[2,\\infty)",
        solutionMarkdown: "Split into $2x-1\\leq-3$ or $2x-1\\geq3$."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown: "$|x-a|$ is the distance between $x$ and $a$.",
        distractors: [
          "$|x-a|$ is always equal to $x-a$.",
          "$|x|<a$ with $a>0$ gives two outer rays."
        ],
        promptLatex: "|x-a|",
        promptMarkdown: "Choose the correct absolute-value interpretation.",
        solutionLatex: "\\text{distance from }a",
        solutionMarkdown:
          "Distance is the safest interpretation for absolute-value inequalities."
      }),
    (entry) =>
      c1Step({
        entry,
        promptLatex: "|2x-1|\\geq3",
        promptMarkdown: "Fill the split for $|2x-1|\\geq3$.",
        steps: [
          {
            acceptedLatex: ["2x-1\\geq3"],
            hintMarkdown: "Use the right-hand outer inequality.",
            promptMarkdown: "First branch."
          },
          {
            acceptedLatex: ["2x-1\\leq-3"],
            hintMarkdown: "Use the left-hand outer inequality.",
            promptMarkdown: "Second branch."
          }
        ],
        solutionLatex: "x\\geq2\\text{ or }x\\leq-1",
        solutionMarkdown:
          "Greater-than absolute-value inequalities split into two outer cases."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["-7,3", "3,-7"],
        promptLatex: "|x+2|=5",
        promptMarkdown:
          "Solve $|x+2|=5$ and type the two solutions separated by a comma.",
        solutionLatex: "-7,3",
        solutionMarkdown: "Split into $x+2=5$ and $x+2=-5$."
      })
  ],
  "C1.4": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["(x+1)^2"],
        promptLatex: "f(x)=x^2,\\quad g(x)=x+1",
        promptMarkdown: "Find $(f\\circ g)(x)$.",
        solutionLatex: "(x+1)^2",
        solutionMarkdown: "Substitute $g(x)$ into $f$."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["[1,3)\\cup(3,\\infty)"],
        promptLatex: "f(x)=\\frac{\\sqrt{x-1}}{x-3}",
        promptMarkdown: "Find the domain of $f(x)=\\frac{\\sqrt{x-1}}{x-3}$.",
        solutionLatex: "[1,3)\\cup(3,\\infty)",
        solutionMarkdown: "Require $x\\geq1$ and exclude $x=3$."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown:
          "A function assigns exactly one output to each input in its domain.",
        distractors: [
          "A function can assign two outputs to one input if both outputs are real.",
          "The codomain must equal the range."
        ],
        promptLatex: "f:A\\to B",
        promptMarkdown: "Choose the correct definition of a function.",
        solutionLatex: "x\\mapsto f(x)",
        solutionMarkdown: "Single-valuedness is part of the definition."
      }),
    (entry) =>
      c1Numeric({
        entry,
        expected: 25,
        promptLatex: "f(x)=x^2,\\quad g(x)=x+1",
        promptMarkdown: "Compute $(f\\circ g)(4)$.",
        solutionLatex: "25",
        solutionMarkdown: "$g(4)=5$ and $f(5)=25$."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["[0,\\infty)"],
        promptLatex: "f(x)=x^2,\\quad x\\in\\mathbb{R}",
        promptMarkdown: "Find the range of $f:\\mathbb{R}\\to\\mathbb{R}$, $f(x)=x^2$.",
        solutionLatex: "[0,\\infty)",
        solutionMarkdown:
          "Squares are non-negative and every non-negative value is attained."
      })
  ],
  "C1.5": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\mathbb{R}\\setminus\\{-2,2\\}"],
        promptLatex: "f(x)=\\frac{x+1}{x^2-4}",
        promptMarkdown: "Find the domain of $f(x)=\\frac{x+1}{x^2-4}$.",
        solutionLatex: "\\mathbb{R}\\setminus\\{-2,2\\}",
        solutionMarkdown: "Exclude the zeros of $x^2-4=(x-2)(x+2)$."
      }),
    (entry) =>
      c1Numeric({
        entry,
        expected: 1,
        promptLatex: "f(x)=\\frac{x-1}{x+2}",
        promptMarkdown: "Enter the zero of $f(x)=\\frac{x-1}{x+2}$.",
        solutionLatex: "1",
        solutionMarkdown: "The zero comes from the numerator equation $x-1=0$."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown:
          "A rational function has the form $p(x)/q(x)$ with $q(x)\\neq0$.",
        distractors: [
          "A rational function allows the denominator to be zero at isolated points.",
          "Every function involving a square root is rational."
        ],
        promptLatex: "\\frac{p(x)}{q(x)}",
        promptMarkdown: "Choose the correct rational-function statement.",
        solutionLatex: "q(x)\\neq0",
        solutionMarkdown: "Denominator restrictions are part of the domain."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["-2"],
        promptLatex: "f(x)=\\frac{x-1}{x+2}",
        promptMarkdown: "Type the excluded $x$ value for $f(x)=\\frac{x-1}{x+2}$.",
        solutionLatex: "-2",
        solutionMarkdown: "The denominator is zero at $x=-2$."
      }),
    (entry) =>
      c1Numeric({
        entry,
        expected: 3,
        promptLatex: "p(x)=2x^3-x+1",
        promptMarkdown: "Enter the degree of $p(x)=2x^3-x+1$.",
        solutionLatex: "3",
        solutionMarkdown: "The highest power of $x$ with non-zero coefficient is $3$."
      })
  ],
  "C1.6": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\frac{1}{2}"],
        promptLatex: "\\sin\\frac{\\pi}{6}",
        promptMarkdown: "Compute $\\sin(\\pi/6)$.",
        solutionLatex: "\\frac{1}{2}",
        solutionMarkdown: "This is a standard exact trig value."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: [
          "\\frac{\\pi}{6},\\frac{5\\pi}{6}",
          "\\frac{5\\pi}{6},\\frac{\\pi}{6}"
        ],
        promptLatex: "\\sin x=\\frac12,\\quad 0\\leq x\\leq2\\pi",
        promptMarkdown: "Solve $\\sin x=\\frac12$ on $0\\leq x\\leq2\\pi$.",
        solutionLatex: "\\frac{\\pi}{6},\\frac{5\\pi}{6}",
        solutionMarkdown: "Sine is positive in quadrants I and II."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown:
          "Sine and cosine have period $2\\pi$; tangent has period $\\pi$.",
        distractors: [
          "Sine, cosine, and tangent all have period $2\\pi$.",
          "Tangent has period $2\\pi$ and cosine has period $\\pi$."
        ],
        promptLatex: "\\sin x,\\cos x,\\tan x",
        promptMarkdown: "Choose the correct period statement.",
        solutionLatex: "2\\pi,2\\pi,\\pi",
        solutionMarkdown: "This period distinction matters when solving trig equations."
      }),
    (entry) =>
      c1Step({
        entry,
        promptLatex: "\\frac{1-\\cos^2x}{\\sin x}",
        promptMarkdown:
          "Fill the identity simplification for $\\frac{1-\\cos^2x}{\\sin x}$.",
        steps: [
          {
            acceptedLatex: ["\\sin^2x"],
            hintMarkdown: "Use $\\sin^2x+\\cos^2x=1$.",
            promptMarkdown: "Replacement for $1-\\cos^2x$."
          },
          {
            acceptedLatex: ["\\sin x"],
            hintMarkdown: "Cancel one factor of $\\sin x$ when $\\sin x\\neq0$.",
            promptMarkdown: "Simplified expression."
          }
        ],
        solutionLatex: "\\sin x",
        solutionMarkdown: "The identity reduces the expression before cancellation."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\frac{\\sin x}{\\cos x}"],
        promptLatex: "\\tan x",
        promptMarkdown: "Type $\\tan x$ in terms of sine and cosine.",
        solutionLatex: "\\frac{\\sin x}{\\cos x}",
        solutionMarkdown: "The quotient identity is $\\tan x=\\sin x/\\cos x$."
      })
  ],
  "C1.7": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\text{elementary}"],
        promptLatex: "\\sqrt{x^2+1}+\\sin x",
        promptMarkdown:
          "Type whether $\\sqrt{x^2+1}+\\sin x$ is elementary or non-elementary.",
        solutionLatex: "\\text{elementary}",
        solutionMarkdown:
          "It is built from polynomials, roots, trig functions, and addition."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\sqrt{x}", "x^{1/2}"],
        promptLatex: "x^{1/2}",
        promptMarkdown: "Type $x^{1/2}$ using root notation.",
        solutionLatex: "\\sqrt{x}",
        solutionMarkdown: "The square-root function is an elementary function."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown:
          "Elementary functions are built by finite combinations and compositions of the standard function library.",
        distractors: [
          "Only polynomial functions are elementary.",
          "A quotient of polynomials is not elementary."
        ],
        promptLatex: "\\text{elementary functions}",
        promptMarkdown: "Choose the correct elementary-function description.",
        solutionLatex: "\\text{finite combinations and compositions}",
        solutionMarkdown:
          "Rational, trig, exponential, logarithmic, root, and inverse trig functions are in the standard library."
      }),
    (entry) =>
      c1Numeric({
        entry,
        expected: 1,
        promptLatex: "f(x)=|x^2-1|",
        promptMarkdown: "Enter 1 if $f(x)=|x^2-1|$ is elementary and 0 if it is not.",
        solutionLatex: "1",
        solutionMarkdown: "Absolute value composed with a polynomial is elementary."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["e^x"],
        promptLatex: "\\exp x",
        promptMarkdown: "Type $\\exp x$ in standard exponential notation.",
        solutionLatex: "e^x",
        solutionMarkdown:
          "The exponential function is studied in detail later but belongs to the elementary family."
      })
  ],
  "C1.8": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["y=\\pm\\sqrt{1-x^2}", "\\pm\\sqrt{1-x^2}"],
        promptLatex: "x^2+y^2=1",
        promptMarkdown: "Solve $x^2+y^2=1$ for $y$.",
        solutionLatex: "y=\\pm\\sqrt{1-x^2}",
        solutionMarkdown: "Move $x^2$ to the right and take both square-root branches."
      }),
    (entry) =>
      c1Numeric({
        entry,
        expected: 0,
        promptLatex: "x^2+y^2=1",
        promptMarkdown:
          "Enter 1 if the full circle defines one function $y=f(x)$ on $[-1,1]$, and 0 if it does not.",
        solutionLatex: "0",
        solutionMarkdown: "For many $x$ values there are two possible $y$ values."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown:
          "An implicit relation may define local branches even when it is not one global function.",
        distractors: [
          "Every equation $F(x,y)=0$ defines a single function $y=f(x)$.",
          "Implicit relations cannot be graphed."
        ],
        promptLatex: "F(x,y)=0",
        promptMarkdown: "Choose the correct implicit-function statement.",
        solutionLatex: "\\text{local branches may exist}",
        solutionMarkdown:
          "The circle is the standard example: upper and lower branches are separate functions."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\sqrt{1-x^2}"],
        promptLatex: "x^2+y^2=1,\\quad y\\geq0",
        promptMarkdown: "Type the upper branch of the unit circle.",
        solutionLatex: "\\sqrt{1-x^2}",
        solutionMarkdown: "The upper branch uses the positive square root."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["[-1,1]"],
        promptLatex: "y=\\sqrt{1-x^2}",
        promptMarkdown: "Type the domain of the upper unit-circle branch.",
        solutionLatex: "[-1,1]",
        solutionMarkdown: "Require $1-x^2\\geq0$."
      })
  ],
  "C1.9": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\lim_{x\\to a}f(x)=f(a)"],
        promptLatex: "\\text{continuity at }a",
        promptMarkdown: "Type the equality required for continuity at $a$.",
        solutionLatex: "\\lim_{x\\to a}f(x)=f(a)",
        solutionMarkdown: "The value and the limiting value must both exist and agree."
      }),
    (entry) =>
      c1Numeric({
        entry,
        expected: 0,
        promptLatex: "f(x)=\\frac{x^2-1}{x-1},\\quad x=1",
        promptMarkdown:
          "Enter 1 if $f(x)=\\frac{x^2-1}{x-1}$ is continuous at $x=1$, and 0 if it is not.",
        solutionLatex: "0",
        solutionMarkdown: "The formula is undefined at $x=1$."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown:
          "A piecewise function is continuous at a join when the left limit, right limit, and function value agree.",
        distractors: [
          "A piecewise function is continuous at every join automatically.",
          "Continuity requires only that the function value exists."
        ],
        promptLatex: "x=a",
        promptMarkdown: "Choose the correct piecewise-continuity check.",
        solutionLatex: "\\lim_{x\\to a^-}f(x)=f(a)=\\lim_{x\\to a^+}f(x)",
        solutionMarkdown: "Both one-sided behaviours and the actual value matter."
      }),
    (entry) =>
      c1Step({
        entry,
        promptLatex: "f(x)=x^2\\ (x<1),\\quad f(x)=kx\\ (x\\geq1)",
        promptMarkdown:
          "Fill the continuity condition at $x=1$ for the displayed piecewise function.",
        steps: [
          {
            acceptedLatex: ["1"],
            hintMarkdown: "Evaluate the left rule $x^2$ at $1$.",
            promptMarkdown: "Left-hand limit."
          },
          {
            acceptedLatex: ["k=1", "1"],
            hintMarkdown: "Set the right-hand value $k$ equal to the left limit.",
            promptMarkdown: "Condition on $k$."
          }
        ],
        solutionLatex: "k=1",
        solutionMarkdown: "The two pieces meet continuously only when $k=1$."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\mathbb{R}\\setminus\\{1\\}"],
        promptLatex: "f(x)=\\frac{x^2-1}{x-1}",
        promptMarkdown: "Type the set where $f(x)=\\frac{x^2-1}{x-1}$ is continuous.",
        solutionLatex: "\\mathbb{R}\\setminus\\{1\\}",
        solutionMarkdown:
          "A rational function is continuous where its denominator is non-zero."
      })
  ],
  "C1.10": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\texttt{plot}(x^2-1,x=-3..3)"],
        promptLatex: "y=x^2-1",
        promptMarkdown:
          "Type a Maple-style command to plot $y=x^2-1$ on $-3\\leq x\\leq3$.",
        solutionLatex: "\\texttt{plot}(x^2-1,x=-3..3)",
        solutionMarkdown:
          "A plot command should include the expression and an $x$ range."
      }),
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: ["\\texttt{solve}(x^2-1=0,x)"],
        promptLatex: "x^2-1=0",
        promptMarkdown: "Type a Maple-style command to solve $x^2-1=0$ for $x$.",
        solutionLatex: "\\texttt{solve}(x^2-1=0,x)",
        solutionMarkdown: "Use `solve` for algebraic equations."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown:
          "Maple output should be checked against domains, restrictions, and graph behaviour.",
        distractors: [
          "Maple output replaces the need to state domain restrictions.",
          "Plotting is only useful after derivatives are introduced."
        ],
        promptLatex: "\\texttt{solve},\\ \\texttt{plot}",
        promptMarkdown: "Choose the correct Maple habit for C1.",
        solutionLatex: "\\text{check restrictions}",
        solutionMarkdown:
          "C1 Maple work supports, but does not replace, domain and inequality reasoning."
      })
  ],
  "C1.P": [
    (entry) =>
      c1Latex({
        entry,
        acceptedLatex: [
          "\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}"
        ],
        promptLatex: "C1\\text{ checklist}",
        promptMarkdown: "Type the C1 practice checklist.",
        solutionLatex:
          "\\text{domain}\\to\\text{algebra}\\to\\text{graph}\\to\\text{continuity}",
        solutionMarkdown: "This is the order that prevents hidden domain mistakes."
      }),
    (entry) =>
      c1Numeric({
        entry,
        expected: 1,
        promptLatex: "\\frac{x^2-1}{x-1}=x+1\\quad(x\\neq1)",
        promptMarkdown:
          "Enter 1 if the restriction $x\\neq1$ must be kept after cancellation, and 0 otherwise.",
        solutionLatex: "1",
        solutionMarkdown: "Cancelling factors does not restore excluded inputs."
      }),
    (entry, id) =>
      c1Mcq({
        entry,
        id,
        correctMarkdown:
          "Before using a formula in calculus, check the domain and any excluded points.",
        distractors: [
          "After simplifying an expression, old domain restrictions can always be discarded.",
          "Continuity can be checked without knowing where a function is defined."
        ],
        promptLatex: "\\operatorname{Dom}(f)",
        promptMarkdown: "Choose the safest C1 exam habit.",
        solutionLatex: "\\text{check the domain first}",
        solutionMarkdown:
          "Domain awareness carries into limits, derivatives, and integrals."
      })
  ]
};

const C2_QUESTION_SCENARIOS = {
  "C2.1": [
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["2"],
        promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}",
        promptMarkdown: "Evaluate $\\lim_{x\\to\\infty}\\frac{2x^2+1}{x^2-3}$.",
        solutionLatex: "2",
        solutionMarkdown:
          "The numerator and denominator have the same degree, so the limit is the ratio of leading coefficients."
      }),
    (entry) =>
      c2Numeric({
        entry,
        expected: 0,
        promptLatex: "\\lim_{x\\to\\infty}\\frac{5}{x}",
        promptMarkdown: "Evaluate $\\lim_{x\\to\\infty}\\frac5x$.",
        solutionLatex: "0",
        solutionMarkdown: "A constant divided by $x$ tends to $0$ as $x$ grows."
      }),
    (entry, id) =>
      c2Mcq({
        entry,
        id,
        correctMarkdown:
          "For a rational function with equal top and bottom degree, the limit is the ratio of leading coefficients.",
        distractors: [
          "For equal degrees, the limit is always $0$.",
          "For equal degrees, add the leading coefficients."
        ],
        promptLatex: "\\frac{a_nx^n+\\cdots}{b_nx^n+\\cdots}",
        promptMarkdown: "Choose the correct rational-limit rule at infinity.",
        solutionLatex: "\\frac{a_n}{b_n}",
        solutionMarkdown: "Divide top and bottom by $x^n$; lower powers vanish."
      }),
    (entry) =>
      c2Step({
        entry,
        promptLatex: "\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)",
        promptMarkdown:
          "Fill the rationalisation steps for $\\lim_{x\\to\\infty}(\\sqrt{x^2+x}-x)$.",
        steps: [
          {
            acceptedLatex: ["\\frac{x}{\\sqrt{x^2+x}+x}", "x/(\\sqrt{x^2+x}+x)"],
            hintMarkdown: "Multiply by the conjugate and simplify the numerator.",
            promptMarkdown: "Expression after rationalising."
          },
          {
            acceptedLatex: ["\\frac{1}{2}", "1/2"],
            hintMarkdown: "Divide numerator and denominator by $x$.",
            promptMarkdown: "Limit value."
          }
        ],
        solutionLatex: "\\frac12",
        solutionMarkdown:
          "Rationalising gives $\\frac{x}{\\sqrt{x^2+x}+x}=\\frac{1}{\\sqrt{1+1/x}+1}$, whose limit is $\\frac12$."
      }),
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["0"],
        promptLatex: "-\\frac1x\\le f(x)\\le\\frac1x",
        promptMarkdown:
          "If $-\\frac1x\\le f(x)\\le\\frac1x$ for sufficiently large $x$, find $\\lim_{x\\to\\infty}f(x)$.",
        solutionLatex: "0",
        solutionMarkdown:
          "Both bounding functions tend to $0$, so the pinching theorem gives the limit."
      })
  ],
  "C2.2": [
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["|f(x)-L|<\\epsilon"],
        promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
        promptMarkdown:
          "In the epsilon-M definition, type the output condition that must hold after $x>M$.",
        solutionLatex: "|f(x)-L|<\\epsilon",
        solutionMarkdown:
          "The graph must lie inside the vertical $\\epsilon$-band around $L$."
      }),
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["x>M"],
        promptLatex: "\\forall\\epsilon>0\\ \\exists M",
        promptMarkdown:
          "Type the threshold condition on $x$ in the epsilon-M definition.",
        solutionLatex: "x>M",
        solutionMarkdown:
          "The definition controls the tail of the graph to the right of $M$."
      }),
    (entry, id) =>
      c2Mcq({
        entry,
        id,
        correctMarkdown:
          "For every epsilon greater than zero, there is an M such that $x>M$ forces $f(x)$ inside the epsilon band.",
        distractors: [
          "There is one fixed epsilon that works for every limit.",
          "The value $M$ must be the same for all choices of epsilon."
        ],
        promptLatex: "\\epsilon\\text{-}M",
        promptMarkdown: "Choose the correct meaning of the formal definition.",
        solutionLatex:
          "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
        solutionMarkdown:
          "The tolerance is chosen first; the threshold may depend on that tolerance."
      }),
    (entry) =>
      c2Step({
        entry,
        promptLatex: "\\lim_{x\\to\\infty}f(x)=L",
        promptMarkdown: "Fill the quantifier structure for the epsilon-M definition.",
        steps: [
          {
            acceptedLatex: ["\\epsilon>0"],
            hintMarkdown: "The tolerance is chosen before the threshold.",
            promptMarkdown: "First chosen quantity."
          },
          {
            acceptedLatex: ["M"],
            hintMarkdown: "The threshold may depend on $\\epsilon$.",
            promptMarkdown: "Threshold quantity."
          }
        ],
        solutionLatex:
          "\\forall\\epsilon>0\\ \\exists M\\ \\forall x>M:\\ |f(x)-L|<\\epsilon",
        solutionMarkdown:
          "The order is tolerance first, threshold second, then every sufficiently large $x$."
      }),
    (entry) =>
      c2Numeric({
        entry,
        expected: 10,
        promptLatex: "\\frac1x<0.1",
        promptMarkdown:
          "For $f(x)=1/x$ and $\\epsilon=0.1$, enter a suitable threshold $M$.",
        solutionLatex: "10",
        solutionMarkdown: "The condition $1/x<0.1$ is guaranteed when $x>10$."
      })
  ],
  "C2.3": [
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["M>\\frac{1}{\\epsilon}", "M=\\frac{1}{\\epsilon}"],
        promptLatex: "\\lim_{x\\to\\infty}\\frac1x=0",
        promptMarkdown:
          "For the proof of $\\lim_{x\\to\\infty}\\frac1x=0$, type a suitable condition on $M$.",
        solutionLatex: "M>\\frac1\\epsilon",
        solutionMarkdown: "If $x>M>1/\\epsilon$, then $1/x<\\epsilon$."
      }),
    (entry) =>
      c2Numeric({
        entry,
        expected: 100,
        promptLatex: "\\epsilon=0.01,\\quad f(x)=\\frac1x",
        promptMarkdown:
          "For $f(x)=1/x$ and $\\epsilon=0.01$, enter the standard threshold $M$.",
        solutionLatex: "100",
        solutionMarkdown: "Choose $M=1/\\epsilon=100$."
      }),
    (entry, id) =>
      c2Mcq({
        entry,
        id,
        correctMarkdown:
          "Work backwards from $|f(x)-L|<\\epsilon$, then present the proof forwards from 'let $\\epsilon>0$'.",
        distractors: [
          "Start by choosing a numerical value for epsilon.",
          "Assume the limit is true and quote a graph."
        ],
        promptLatex: "|f(x)-L|<\\epsilon",
        promptMarkdown: "Choose the reliable epsilon-M proof habit.",
        solutionLatex: "\\text{work backwards, write forwards}",
        solutionMarkdown:
          "The scratch work finds a threshold; the final proof verifies it."
      }),
    (entry) =>
      c2Step({
        entry,
        promptLatex: "\\lim_{x\\to\\infty}\\frac1x=0",
        promptMarkdown: "Fill the key inequalities in the proof that $1/x\\to0$.",
        steps: [
          {
            acceptedLatex: ["\\frac{1}{x}<\\epsilon", "1/x<\\epsilon"],
            hintMarkdown: "For $x>0$, the absolute value is just $1/x$.",
            promptMarkdown: "Target inequality."
          },
          {
            acceptedLatex: ["x>\\frac{1}{\\epsilon}", "x>1/\\epsilon"],
            hintMarkdown: "Solve the target inequality for $x$.",
            promptMarkdown: "Sufficient condition on $x$."
          }
        ],
        solutionLatex: "M=\\frac1\\epsilon",
        solutionMarkdown:
          "Let $\\epsilon>0$ and choose $M=1/\\epsilon$. Then $x>M$ implies $1/x<\\epsilon$."
      }),
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["0"],
        promptLatex: "\\lim_{x\\to\\infty}\\frac1{x^2}",
        promptMarkdown: "Evaluate $\\lim_{x\\to\\infty}\\frac1{x^2}$.",
        solutionLatex: "0",
        solutionMarkdown:
          "The reciprocal square tends to zero; an epsilon-M proof can use $M>1/\\sqrt{\\epsilon}$."
      })
  ],
  "C2.4": [
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)+g(x))=L+M"],
        promptLatex: "f(x)\\to L,\\quad g(x)\\to M",
        promptMarkdown:
          "Type the sum law conclusion when $f(x)\\to L$ and $g(x)\\to M$ as $x\\to\\infty$.",
        solutionLatex: "\\lim_{x\\to\\infty}(f(x)+g(x))=L+M",
        solutionMarkdown:
          "The sum law follows by splitting the error into two small pieces."
      }),
    (entry) =>
      c2Numeric({
        entry,
        expected: 5,
        promptLatex: "\\lim f(x)=2,\\quad \\lim g(x)=3",
        promptMarkdown:
          "If $\\lim f(x)=2$ and $\\lim g(x)=3$, enter $\\lim(f(x)+g(x))$.",
        solutionLatex: "5",
        solutionMarkdown: "The sum limit is $2+3=5$."
      }),
    (entry, id) =>
      c2Mcq({
        entry,
        id,
        correctMarkdown:
          "Use $\\epsilon/2$ for each term, then take the larger threshold.",
        distractors: [
          "Use the same $M$ without checking both functions.",
          "Use $2\\epsilon$ for each term and hope the total is smaller than $\\epsilon$."
        ],
        promptLatex: "|f+g-(L+M)|",
        promptMarkdown: "Choose the standard proof move for the sum law.",
        solutionLatex: "\\frac\\epsilon2+\\frac\\epsilon2=\\epsilon",
        solutionMarkdown:
          "The triangle inequality reduces the proof to two separate limit estimates."
      }),
    (entry) =>
      c2Step({
        entry,
        promptLatex: "|f(x)+g(x)-(L+M)|",
        promptMarkdown: "Fill the proof split for the sum law.",
        steps: [
          {
            acceptedLatex: ["|f(x)-L|+|g(x)-M|"],
            hintMarkdown: "Apply the triangle inequality.",
            promptMarkdown: "Upper bound after splitting."
          },
          {
            acceptedLatex: ["\\epsilon"],
            hintMarkdown: "Each part is made less than $\\epsilon/2$.",
            promptMarkdown: "Final total error."
          }
        ],
        solutionLatex: "|f(x)-L|+|g(x)-M|<\\epsilon",
        solutionMarkdown:
          "Choose the maximum of the two thresholds so both estimates hold."
      })
  ],
  "C2.5": [
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: [
          "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
          "\\lim_{x\\to a^-}f(x)=L=\\lim_{x\\to a^+}f(x)"
        ],
        promptLatex: "\\lim_{x\\to a}f(x)",
        promptMarkdown:
          "Type the one-sided equality condition required for a two-sided limit to exist.",
        solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
        solutionMarkdown:
          "The two-sided limit exists only when left and right limiting values agree."
      }),
    (entry) =>
      c2Numeric({
        entry,
        expected: 2,
        promptLatex: "\\lim_{x\\to1}(x^2+1)",
        promptMarkdown: "Evaluate $\\lim_{x\\to1}(x^2+1)$.",
        solutionLatex: "2",
        solutionMarkdown: "The polynomial is continuous, so substitute $x=1$."
      }),
    (entry, id) =>
      c2Mcq({
        entry,
        id,
        correctMarkdown:
          "A two-sided limit exists only when left and right limits exist and are equal.",
        distractors: [
          "A two-sided limit exists whenever the function value exists.",
          "A two-sided limit only needs the right-hand limit."
        ],
        promptLatex: "\\lim_{x\\to a}f(x)",
        promptMarkdown: "Choose the correct two-sided limit condition.",
        solutionLatex: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)",
        solutionMarkdown:
          "The function value at $a$ is relevant to continuity, not to existence of the limit by itself."
      }),
    (entry) =>
      c2Step({
        entry,
        promptLatex: "\\lim_{x\\to1}\\frac{x^2-1}{x-1}",
        promptMarkdown:
          "Fill the removable-discontinuity calculation for $\\lim_{x\\to1}\\frac{x^2-1}{x-1}$.",
        steps: [
          {
            acceptedLatex: ["x+1"],
            hintMarkdown: "Factor $x^2-1$ and cancel for $x\\ne1$.",
            promptMarkdown: "Simplified nearby expression."
          },
          {
            acceptedLatex: ["2"],
            hintMarkdown: "Now take the limit of $x+1$ at $x=1$.",
            promptMarkdown: "Limit value."
          }
        ],
        solutionLatex: "2",
        solutionMarkdown:
          "Although the original expression is undefined at $1$, the limit of the simplified nearby expression is $2$."
      }),
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["0"],
        promptLatex: "\\lim_{x\\to0}x\\sin\\frac1x",
        promptMarkdown: "Use pinching to evaluate $\\lim_{x\\to0}x\\sin(1/x)$.",
        solutionLatex: "0",
        solutionMarkdown:
          "Since $-|x|\\le x\\sin(1/x)\\le |x|$, both bounds tend to $0$."
      })
  ],
  "C2.6": [
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["\\texttt{limit}(1/x,x=\\texttt{infinity})"],
        promptLatex: "\\lim_{x\\to\\infty}\\frac1x",
        promptMarkdown:
          "Type a Maple-style command for $\\lim_{x\\to\\infty}\\frac1x$.",
        solutionLatex: "\\texttt{limit}(1/x,x=\\texttt{infinity})",
        solutionMarkdown:
          "Use `infinity` for the direction $x\\to\\infty$ in this local Maple-style syntax."
      }),
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: ["\\texttt{limit}(f(x),x=a,\\texttt{left})"],
        promptLatex: "\\lim_{x\\to a^-}f(x)",
        promptMarkdown: "Type a Maple-style command for a left-hand limit at $a$.",
        solutionLatex: "\\texttt{limit}(f(x),x=a,\\texttt{left})",
        solutionMarkdown:
          "One-sided commands must state the side of approach explicitly."
      }),
    (entry, id) =>
      c2Mcq({
        entry,
        id,
        correctMarkdown:
          "Maple output must still be interpreted with one-sided, domain, and graph checks.",
        distractors: [
          "A Maple limit output automatically proves continuity.",
          "Graphing replaces the need to simplify an indeterminate form."
        ],
        promptLatex: "\\texttt{limit}",
        promptMarkdown: "Choose the correct software-checking habit for C2.",
        solutionLatex: "\\text{check one-sided behaviour and domains}",
        solutionMarkdown:
          "Software is a check; the exam answer needs the mathematical reason."
      })
  ],
  "C2.P": [
    (entry) =>
      c2Latex({
        entry,
        acceptedLatex: [
          "\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}"
        ],
        promptLatex: "C2\\text{ checklist}",
        promptMarkdown: "Type the C2 practice checklist.",
        solutionLatex:
          "\\text{form}\\to\\text{method}\\to\\text{hypotheses}\\to\\text{answer}",
        solutionMarkdown:
          "Classifying the limit form first prevents invalid theorem use."
      }),
    (entry) =>
      c2Numeric({
        entry,
        expected: 0,
        promptLatex: "\\lim_{x\\to\\infty}\\frac1x",
        promptMarkdown: "Evaluate $\\lim_{x\\to\\infty}\\frac1x$.",
        solutionLatex: "0",
        solutionMarkdown: "The reciprocal tends to $0$."
      }),
    (entry, id) =>
      c2Mcq({
        entry,
        id,
        correctMarkdown: "Identify the indeterminate form before applying limit laws.",
        distractors: [
          "Apply quotient laws even when the denominator limit is zero.",
          "Treat $\\infty-\\infty$ as exactly $0$."
        ],
        promptLatex: "\\infty-\\infty",
        promptMarkdown: "Choose the safest C2 exam habit.",
        solutionLatex: "\\text{transform before evaluating}",
        solutionMarkdown:
          "Indeterminate forms are prompts to simplify, rationalise, factor, or pinch."
      })
  ]
};

const C3_QUESTION_SCENARIOS = {
  "C3.1": [
    (entry) =>
      c3Latex({
        entry,
        acceptedLatex: ["g(a)\\ne0", "g(a)\\neq0"],
        promptLatex: "\\frac{f}{g}\\text{ continuous at }a",
        promptMarkdown:
          "If $f$ and $g$ are continuous at $a$, type the extra condition needed for $f/g$ to be continuous at $a$.",
        solutionLatex: "g(a)\\ne0",
        solutionMarkdown:
          "The quotient rule for continuity requires the denominator value to be non-zero."
      }),
    (entry) =>
      c3Numeric({
        entry,
        expected: 1,
        promptLatex: "r(x)=\\frac{x^2+1}{x-2},\\quad x=1",
        promptMarkdown:
          "Enter 1 if $r(x)=\\frac{x^2+1}{x-2}$ is continuous at $x=1$, and 0 otherwise.",
        solutionLatex: "1",
        solutionMarkdown:
          "The numerator and denominator are continuous, and the denominator is $-1$ at $x=1$."
      }),
    (entry, id) =>
      c3Mcq({
        entry,
        id,
        correctMarkdown:
          "If $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\\circ f$ is continuous at $a$.",
        distractors: [
          "A composition is continuous whenever the outside function is continuous at $a$.",
          "A composition is continuous only when both functions are polynomials."
        ],
        promptLatex: "g\\circ f",
        promptMarkdown: "Choose the correct composition-continuity condition.",
        solutionLatex: "g\\text{ continuous at }f(a)",
        solutionMarkdown:
          "The output $f(a)$ becomes the input where the outside function must be continuous."
      }),
    (entry) =>
      c3Step({
        entry,
        promptLatex: "f(x)=e^{ax+b}\\ (x\\ge0),\\quad f(x)=\\cos x\\ (x<0)",
        promptMarkdown:
          "Fill the join check for continuity at $0$ for the displayed piecewise function.",
        steps: [
          {
            acceptedLatex: ["1"],
            hintMarkdown: "The left-hand rule is $\\cos x$.",
            promptMarkdown: "Left-hand limit at $0$."
          },
          {
            acceptedLatex: ["e^b", "e^{b}"],
            hintMarkdown: "The right-hand rule and value use $e^{ax+b}$ at $x=0$.",
            promptMarkdown: "Right-hand limit and value."
          },
          {
            acceptedLatex: ["b=0"],
            hintMarkdown: "Solve $e^b=1$.",
            promptMarkdown: "Continuity condition."
          }
        ],
        solutionLatex: "b=0",
        solutionMarkdown: "Continuity requires $1=e^b$, so $b=0$; $a$ is unrestricted."
      }),
    (entry) =>
      c3Latex({
        entry,
        acceptedLatex: ["\\cos a\\ne0", "\\cos a\\neq0"],
        promptLatex: "\\tan x=\\frac{\\sin x}{\\cos x}",
        promptMarkdown:
          "At a point $a$, type the condition that lets the quotient rule prove $\\tan x$ is continuous there.",
        solutionLatex: "\\cos a\\ne0",
        solutionMarkdown:
          "Since $\\tan x=\\sin x/\\cos x$, the denominator must be non-zero."
      })
  ],
  "C3.2": [
    (entry) =>
      c3Latex({
        entry,
        acceptedLatex: ["\\lim_{x\\to a^+}f(x)=f(a)"],
        promptLatex: "[a,b]",
        promptMarkdown:
          "Type the left-endpoint continuity condition for a function on $[a,b]$.",
        solutionLatex: "\\lim_{x\\to a^+}f(x)=f(a)",
        solutionMarkdown:
          "At the left endpoint of a closed interval, approach from inside the interval."
      }),
    (entry) =>
      c3Numeric({
        entry,
        expected: 1,
        promptLatex: "f(x)=|x|,\\quad x=0",
        promptMarkdown: "Enter 1 if $f(x)=|x|$ is continuous at $0$, and 0 otherwise.",
        solutionLatex: "1",
        solutionMarkdown: "$|x|$ tends to $0$ from both sides and $f(0)=0$."
      }),
    (entry, id) =>
      c3Mcq({
        entry,
        id,
        correctMarkdown:
          "Continuity on $[a,b]$ means continuity on $(a,b)$ plus right-continuity at $a$ and left-continuity at $b$.",
        distractors: [
          "Continuity on $[a,b]$ only checks the two endpoints.",
          "Continuity on $[a,b]$ uses two-sided limits at both endpoints."
        ],
        promptLatex: "[a,b]",
        promptMarkdown: "Choose the correct closed-interval continuity statement.",
        solutionLatex: "\\text{continuous on }(a,b)\\text{ and one-sided at endpoints}",
        solutionMarkdown:
          "Endpoint limits are one-sided because the interval contains points only on one side."
      }),
    (entry) =>
      c3Step({
        entry,
        promptLatex: "f(x)=\\frac{x^2-16}{x-4}\\ (x\\ne4),\\quad f(4)=k",
        promptMarkdown:
          "Fill the removable-continuity check for $f(x)=\\frac{x^2-16}{x-4}$ with $f(4)=k$.",
        steps: [
          {
            acceptedLatex: ["x+4"],
            hintMarkdown: "Factor $x^2-16$ and cancel $x-4$ for nearby $x$.",
            promptMarkdown: "Simplified nearby expression."
          },
          {
            acceptedLatex: ["8"],
            hintMarkdown: "Evaluate the simplified expression at $x=4$.",
            promptMarkdown: "Limit value."
          },
          {
            acceptedLatex: ["k=8", "8"],
            hintMarkdown: "Set the defined value equal to the limiting value.",
            promptMarkdown: "Required value of $k$."
          }
        ],
        solutionLatex: "k=8",
        solutionMarkdown:
          "The removable discontinuity is filled by choosing $k$ equal to the limiting value $8$."
      }),
    (entry) =>
      c3Latex({
        entry,
        acceptedLatex: ["(-\\infty,2)\\cup(2,\\infty)"],
        promptLatex: "f(x)=\\frac1{x-2}",
        promptMarkdown:
          "Type the interval set on which $f(x)=\\frac1{x-2}$ is continuous.",
        solutionLatex: "(-\\infty,2)\\cup(2,\\infty)",
        solutionMarkdown:
          "A rational function is continuous wherever its denominator is non-zero."
      })
  ],
  "C3.3": [
    (entry) =>
      c3Latex({
        entry,
        acceptedLatex: [
          "\\exists c\\in[a,b]:f(c)=z",
          "\\exists c\\in[a,b]\\text{ such that }f(c)=z"
        ],
        promptLatex: "f\\text{ continuous on }[a,b]",
        promptMarkdown:
          "Type the IVT conclusion when $z$ lies between $f(a)$ and $f(b)$.",
        solutionLatex: "\\exists c\\in[a,b]:f(c)=z",
        solutionMarkdown:
          "IVT guarantees at least one input in the closed interval where the function takes the intermediate value."
      }),
    (entry) =>
      c3Numeric({
        entry,
        expected: 1,
        promptLatex: "f(x)=x^3-5x+3,\\quad [0,1]",
        promptMarkdown:
          "Enter 1 if IVT proves $x^3-5x+3$ has a zero in $[0,1]$, and 0 otherwise.",
        solutionLatex: "1",
        solutionMarkdown: "The polynomial is continuous, $f(0)=3$, and $f(1)=-1$."
      }),
    (entry, id) =>
      c3Mcq({
        entry,
        id,
        correctMarkdown:
          "The function must be continuous on a closed interval, and the target value must lie between the endpoint values.",
        distractors: [
          "The function only needs to be defined at the endpoints.",
          "The target value must equal one of the endpoint values."
        ],
        promptLatex: "\\text{IVT}",
        promptMarkdown: "Choose the correct IVT hypothesis package.",
        solutionLatex:
          "f\\text{ continuous on }[a,b],\\ z\\text{ between }f(a)\\text{ and }f(b)",
        solutionMarkdown:
          "Continuity on the whole closed interval is the non-negotiable hypothesis."
      }),
    (entry) =>
      c3Step({
        entry,
        promptLatex: "e^x=2\\cos x",
        promptMarkdown:
          "Fill the IVT setup for proving $e^x=2\\cos x$ has a positive solution.",
        steps: [
          {
            acceptedLatex: ["e^x-2\\cos x", "g(x)=e^x-2\\cos x"],
            hintMarkdown: "Move all terms to one side.",
            promptMarkdown: "Continuous function to test."
          },
          {
            acceptedLatex: ["-1"],
            hintMarkdown: "Evaluate $e^0-2\\cos0$.",
            promptMarkdown: "Value at $0$."
          },
          {
            acceptedLatex: ["e^{\\pi/2}", "e^{\\frac{\\pi}{2}}"],
            hintMarkdown: "Evaluate at $\\pi/2$, where $\\cos(\\pi/2)=0$.",
            promptMarkdown: "Value at $\\pi/2$."
          }
        ],
        solutionLatex: "g(0)=-1,\\quad g(\\pi/2)=e^{\\pi/2}>0",
        solutionMarkdown: "The sign change on $[0,\\pi/2]$ gives a root by IVT."
      }),
    (entry) =>
      c3Latex({
        entry,
        acceptedLatex: ["f(c)=c"],
        promptLatex: "g(x)=f(x)-x",
        promptMarkdown:
          "For the fixed-point IVT argument with $g(x)=f(x)-x$, type the final conclusion.",
        solutionLatex: "f(c)=c",
        solutionMarkdown: "A zero of $g$ means $f(c)-c=0$, so $f(c)=c$."
      })
  ],
  "C3.4": [
    (entry) =>
      c3Latex({
        entry,
        acceptedLatex: ["f(c)\\le f(x)\\le f(d)"],
        promptLatex: "f\\text{ continuous on }[a,b]",
        promptMarkdown: "Type the maximum-minimum theorem inequality conclusion.",
        solutionLatex: "f(c)\\le f(x)\\le f(d)",
        solutionMarkdown:
          "For all $x\\in[a,b]$, the attained minimum value is no larger than $f(x)$ and the attained maximum value is no smaller."
      }),
    (entry) =>
      c3Numeric({
        entry,
        expected: -9,
        promptLatex: "f(x)=x^2-10x+16,\\quad [1,10]",
        promptMarkdown:
          "Enter the absolute minimum value of $f(x)=x^2-10x+16$ on $[1,10]$.",
        solutionLatex: "-9",
        solutionMarkdown: "The vertex is at $x=5$ and $f(5)=-9$."
      }),
    (entry, id) =>
      c3Mcq({
        entry,
        id,
        correctMarkdown:
          "A continuous function on a closed interval attains both an absolute maximum and an absolute minimum.",
        distractors: [
          "A continuous function on any open interval attains both extrema.",
          "A function on a closed interval attains both extrema even if it is discontinuous."
        ],
        promptLatex: "[a,b]",
        promptMarkdown: "Choose the maximum-minimum theorem statement.",
        solutionLatex: "\\text{continuous on a closed interval}",
        solutionMarkdown: "Both continuity and closed-interval hypotheses are required."
      }),
    (entry) =>
      c3Step({
        entry,
        promptLatex: "f(x)=x+1\\text{ on }(0,1)",
        promptMarkdown: "Fill why $f(x)=x+1$ on $(0,1)$ does not attain a maximum.",
        steps: [
          {
            acceptedLatex: ["2"],
            hintMarkdown: "As $x\\to1^-$, $x+1$ approaches this value.",
            promptMarkdown: "Least upper target value."
          },
          {
            acceptedLatex: ["\\text{not attained}", "\\text{no maximum}"],
            hintMarkdown: "The endpoint $1$ is not in the interval.",
            promptMarkdown: "Reason the maximum-minimum conclusion fails."
          }
        ],
        solutionLatex: "2\\text{ is not attained on }(0,1)",
        solutionMarkdown:
          "The interval is open, so the maximum-minimum theorem does not apply."
      }),
    (entry) =>
      c3Numeric({
        entry,
        expected: 16,
        promptLatex: "f(x)=x^2-10x+16,\\quad [1,10]",
        promptMarkdown:
          "Enter the absolute maximum value of $f(x)=x^2-10x+16$ on $[1,10]$.",
        solutionLatex: "16",
        solutionMarkdown:
          "The endpoint values are $f(1)=7$ and $f(10)=16$, so the maximum value is $16$."
      })
  ],
  "C3.P": [
    (entry) =>
      c3Latex({
        entry,
        acceptedLatex: ["\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}"],
        promptLatex: "C3\\text{ checklist}",
        promptMarkdown: "Type the C3 theorem-use checklist.",
        solutionLatex: "\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}",
        solutionMarkdown:
          "C3 questions are won by checking the theorem hypotheses before quoting the result."
      }),
    (entry) =>
      c3Numeric({
        entry,
        expected: 1,
        promptLatex: "f(1)=-1,\\quad f(2)=1",
        promptMarkdown:
          "Enter 1 if a continuous function with $f(1)=-1$ and $f(2)=1$ has a zero in $[1,2]$, and 0 otherwise.",
        solutionLatex: "1",
        solutionMarkdown:
          "By IVT, $0$ lies between the endpoint values, so a zero exists."
      }),
    (entry, id) =>
      c3Mcq({
        entry,
        id,
        correctMarkdown:
          "Use IVT for guaranteed intermediate values and maximum-minimum for guaranteed extrema.",
        distractors: [
          "Use maximum-minimum theorem to prove every root exists.",
          "Use IVT to prove a maximum value is attained."
        ],
        promptLatex: "\\text{C3 theorem choice}",
        promptMarkdown: "Choose the correct theorem-selection habit.",
        solutionLatex: "\\text{match theorem to conclusion}",
        solutionMarkdown:
          "Intermediate values and extrema are different conclusion types."
      }),
    (entry) =>
      c3Step({
        entry,
        promptLatex: "f(a)<0<f(b)",
        promptMarkdown: "Fill the root-existence theorem structure.",
        steps: [
          {
            acceptedLatex: ["\\text{continuous on }[a,b]"],
            hintMarkdown: "State the interval-continuity hypothesis.",
            promptMarkdown: "Hypothesis."
          },
          {
            acceptedLatex: ["0"],
            hintMarkdown: "The target value for a root.",
            promptMarkdown: "Intermediate value."
          },
          {
            acceptedLatex: ["f(c)=0"],
            hintMarkdown: "A zero means the function value is zero.",
            promptMarkdown: "Conclusion."
          }
        ],
        solutionLatex: "\\exists c\\in[a,b]:f(c)=0",
        solutionMarkdown: "Once the hypotheses are checked, IVT supplies the root."
      }),
    (entry) =>
      c3Latex({
        entry,
        acceptedLatex: ["|f(x)|\\le M"],
        promptLatex: "f\\text{ continuous on }[a,b]",
        promptMarkdown:
          "Type the boundedness conclusion for a continuous function on $[a,b]$.",
        solutionLatex: "|f(x)|\\le M",
        solutionMarkdown:
          "The boundedness corollary follows from applying maximum-minimum to $|f|$."
      })
  ]
};

const C4_QUESTION_SCENARIOS = {
  "C4.1": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}"],
        promptLatex: "f'(x)",
        promptMarkdown: "Type the first-principles definition of $f'(x)$.",
        solutionLatex: "\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
        solutionMarkdown:
          "The derivative is the limit of the difference quotient when that limit exists."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: 12,
        promptLatex: "f(x)=x^3,\\quad x=2",
        promptMarkdown: "For $f(x)=x^3$, enter the tangent gradient at $x=2$.",
        solutionLatex: "12",
        solutionMarkdown: "From first principles, $f'(x)=3x^2$, so $f'(2)=12$."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown:
          "The difference quotient is the gradient of a secant; its limit is the tangent gradient.",
        distractors: [
          "The difference quotient is the equation of the tangent line.",
          "The derivative exists whenever the function value exists."
        ],
        promptLatex: "\\frac{f(x+h)-f(x)}{h}",
        promptMarkdown: "Choose the correct geometric interpretation.",
        solutionLatex: "\\text{secant gradient}\\to\\text{tangent gradient}",
        solutionMarkdown: "As $h\\to0$, the secant point approaches the tangent point."
      }),
    (entry) =>
      c4Step({
        entry,
        promptLatex: "f(x)=x^2",
        promptMarkdown: "Fill the first-principles derivative of $x^2$.",
        steps: [
          {
            acceptedLatex: ["\\frac{(x+h)^2-x^2}{h}"],
            hintMarkdown:
              "Substitute $f(x+h)$ and $f(x)$ into the difference quotient.",
            promptMarkdown: "Difference quotient."
          },
          {
            acceptedLatex: ["2x+h"],
            hintMarkdown: "Expand and cancel before taking the limit.",
            promptMarkdown: "Simplified quotient for $h\\ne0$."
          },
          {
            acceptedLatex: ["2x"],
            hintMarkdown: "Now let $h\\to0$.",
            promptMarkdown: "Derivative."
          }
        ],
        solutionLatex: "2x",
        solutionMarkdown: "$\\frac{(x+h)^2-x^2}{h}=2x+h$, so the limit is $2x$."
      }),
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["y-4=\\frac{1}{8}(x-16)", "y=\\frac{1}{8}(x-16)+4"],
        promptLatex: "f(x)=\\sqrt{x},\\quad x=16",
        promptMarkdown: "Type the tangent line to $f(x)=\\sqrt{x}$ at $x=16$.",
        solutionLatex: "y-4=\\frac18(x-16)",
        solutionMarkdown:
          "Rationalising the difference quotient gives gradient $1/8$ at the point $(16,4)$."
      })
  ],
  "C4.2": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["7(\\sin x+1)^6\\cos x"],
        promptLatex: "y=(\\sin x+1)^7",
        promptMarkdown: "Differentiate $y=(\\sin x+1)^7$.",
        solutionLatex: "7(\\sin x+1)^6\\cos x",
        solutionMarkdown:
          "Use the chain rule with outside derivative $7u^6$ and inside derivative $\\cos x$."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: 75,
        promptLatex: "f(x)=x^3,\\quad x=5",
        promptMarkdown: "For $f(x)=x^3$, enter the tangent gradient at $x=5$.",
        solutionLatex: "75",
        solutionMarkdown: "$f'(x)=3x^2$, so $f'(5)=75$."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown: "The product rule is $(fg)'=f'g+fg'$.",
        distractors: [
          "The product rule is $(fg)'=f'g'$.",
          "The product rule is $(fg)'=f'+g'$."
        ],
        promptLatex: "(fg)'",
        promptMarkdown: "Choose the correct product rule.",
        solutionLatex: "f'g+fg'",
        solutionMarkdown: "Differentiate one factor at a time and add the two terms."
      }),
    (entry) =>
      c4Step({
        entry,
        promptLatex: "f(x)=x(x^2-4)^{1/2}",
        promptMarkdown:
          "Fill the product and chain rule pieces for $f(x)=x(x^2-4)^{1/2}$.",
        steps: [
          {
            acceptedLatex: ["(x^2-4)^{1/2}"],
            hintMarkdown: "Differentiate the first factor $x$ and leave the second.",
            promptMarkdown: "First product-rule term."
          },
          {
            acceptedLatex: ["x(x^2-4)^{-1/2}"],
            hintMarkdown:
              "Differentiate $(x^2-4)^{1/2}$ using the chain rule, then multiply by $x$.",
            promptMarkdown: "Second product-rule term."
          }
        ],
        solutionLatex: "(x^2-4)^{1/2}+x^2(x^2-4)^{-1/2}",
        solutionMarkdown:
          "The product rule supplies one term from each factor, and the second term includes the chain-rule factor $2x$."
      }),
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["\\sec^2x", "\\sec^2 x"],
        promptLatex: "\\frac{d}{dx}\\tan x",
        promptMarkdown: "Type $\\frac{d}{dx}\\tan x$.",
        solutionLatex: "\\sec^2x",
        solutionMarkdown:
          "Differentiate $\\tan x=\\sin x/\\cos x$ with the quotient rule."
      })
  ],
  "C4.3": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["\\lim_{h\\to0}\\frac{\\sin h}{h}=1"],
        promptLatex: "\\frac{d}{dx}\\sin x",
        promptMarkdown:
          "Type the standard limit used in the proof that $\\frac{d}{dx}\\sin x=\\cos x$.",
        solutionLatex: "\\lim_{h\\to0}\\frac{\\sin h}{h}=1",
        solutionMarkdown:
          "The sine derivative proof combines this limit with the angle-sum formula."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: 5,
        promptLatex: "\\frac{d}{dx}x^5",
        promptMarkdown: "Enter the coefficient in $\\frac{d}{dx}x^5=5x^4$.",
        solutionLatex: "5",
        solutionMarkdown: "The power rule gives $\\frac{d}{dx}x^n=nx^{n-1}$."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown:
          "Add and subtract $f(x)g(x+h)$ so the product difference splits into two derivative quotients.",
        distractors: [
          "Cancel $f(x+h)$ with $f(x)$ before splitting.",
          "Assume $g(x+h)=g(x)$ before taking the limit."
        ],
        promptLatex: "\\frac{(fg)(x+h)-(fg)(x)}{h}",
        promptMarkdown: "Choose the product-rule proof move.",
        solutionLatex: "+f(x)g(x+h)-f(x)g(x+h)",
        solutionMarkdown:
          "The inserted middle term separates the change in $f$ from the change in $g$."
      })
  ],
  "C4.4": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["-\\frac{x}{y}"],
        promptLatex: "x^2+y^2=1",
        promptMarkdown: "Find $\\frac{dy}{dx}$ from $x^2+y^2=1$.",
        solutionLatex: "-\\frac{x}{y}",
        solutionMarkdown: "Implicit differentiation gives $2x+2y\\frac{dy}{dx}=0$."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: -0.75,
        promptLatex: "\\frac{dy}{dx}=-\\frac{x}{y},\\quad (x,y)=(3,4)",
        promptMarkdown:
          "For $x^2+y^2=25$, enter $\\frac{dy}{dx}$ at $(3,4)$ as a decimal.",
        solutionLatex: "-\\frac34",
        solutionMarkdown: "The derivative is $-x/y$, so at $(3,4)$ the slope is $-3/4$."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown:
          "Every time a $y$ expression is differentiated with respect to $x$, the chain rule contributes $dy/dx$.",
        distractors: [
          "Treat $y$ as a constant when differentiating with respect to $x$.",
          "Differentiate $y^2$ as $2y$ with no chain-rule factor."
        ],
        promptLatex: "\\frac{d}{dx}g(y)",
        promptMarkdown: "Choose the key implicit-differentiation rule.",
        solutionLatex: "g'(y)\\frac{dy}{dx}",
        solutionMarkdown: "Implicit differentiation treats $y$ as a function of $x$."
      }),
    (entry) =>
      c4Step({
        entry,
        promptLatex: "x^2-xy+y^2=6",
        promptMarkdown: "Fill the implicit differentiation steps for $x^2-xy+y^2=6$.",
        steps: [
          {
            acceptedLatex: ["2x-y-x\\frac{dy}{dx}+2y\\frac{dy}{dx}=0"],
            hintMarkdown: "Use the product rule on $xy$ and the chain rule on $y^2$.",
            promptMarkdown: "Differentiated equation."
          },
          {
            acceptedLatex: ["\\frac{y-2x}{2y-x}"],
            hintMarkdown: "Collect the $dy/dx$ terms and solve.",
            promptMarkdown: "Expression for $dy/dx$."
          }
        ],
        solutionLatex: "\\frac{dy}{dx}=\\frac{y-2x}{2y-x}",
        solutionMarkdown:
          "The $dy/dx$ terms have coefficient $-x+2y$, and the remaining term is $2x-y$."
      }),
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["y=2"],
        promptLatex: "x^3+y^3=3(x+y),\\quad (1,2)",
        promptMarkdown: "Type the tangent line to $x^3+y^3=3(x+y)$ at $(1,2)$.",
        solutionLatex: "y=2",
        solutionMarkdown:
          "Implicit differentiation gives slope $0$ at $(1,2)$, so the tangent is horizontal."
      })
  ],
  "C4.5": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: [
          "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a"
        ],
        promptLatex: "\\text{differentiability and continuity}",
        promptMarkdown:
          "Type the theorem relating differentiability and continuity at $a$.",
        solutionLatex:
          "f\\text{ differentiable at }a\\Rightarrow f\\text{ continuous at }a",
        solutionMarkdown: "Differentiability is stronger than continuity."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: 0,
        promptLatex: "f(x)=|x|,\\quad x=0",
        promptMarkdown:
          "Enter 1 if $f(x)=|x|$ is differentiable at $0$, and 0 otherwise.",
        solutionLatex: "0",
        solutionMarkdown:
          "The left and right difference-quotient limits are $-1$ and $1$."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown:
          "Continuity at a point does not guarantee differentiability there.",
        distractors: [
          "Every continuous function is differentiable.",
          "Every non-differentiable function is discontinuous."
        ],
        promptLatex: "|x|\\text{ at }0",
        promptMarkdown: "Choose the correct continuity/differentiability statement.",
        solutionLatex: "\\text{continuous need not mean differentiable}",
        solutionMarkdown:
          "$|x|$ is the standard continuous-but-not-differentiable example."
      }),
    (entry) =>
      c4Step({
        entry,
        promptLatex: "f(x)=\\sin x\\ (x\\ge0),\\quad f(x)=x^2+bx+c\\ (x<0)",
        promptMarkdown:
          "Fill the split-function conditions for differentiability at $0$.",
        steps: [
          {
            acceptedLatex: ["c=0"],
            hintMarkdown: "First match the function values at the split point.",
            promptMarkdown: "Continuity condition."
          },
          {
            acceptedLatex: ["b=1"],
            hintMarkdown:
              "Match the left derivative to the right derivative $\\cos0=1$.",
            promptMarkdown: "Derivative matching condition."
          }
        ],
        solutionLatex: "b=1,\\quad c=0",
        solutionMarkdown:
          "A differentiable split function must first be continuous, then have matching one-sided derivatives."
      }),
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["p'(a)=q'(a)"],
        promptLatex: "f(x)=p(x)\\ (x\\ge a),\\quad f(x)=q(x)\\ (x<a)",
        promptMarkdown:
          "After continuity at $a$ is checked, type the derivative-matching condition for a split function.",
        solutionLatex: "p'(a)=q'(a)",
        solutionMarkdown:
          "For differentiable pieces, matching one-sided derivatives at the join gives differentiability."
      })
  ],
  "C4.6": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["f(a)+f'(a)(x-a)"],
        promptLatex: "f(x)\\approx",
        promptMarkdown: "Type the linear approximation to $f(x)$ near $x=a$.",
        solutionLatex: "f(a)+f'(a)(x-a)",
        solutionMarkdown:
          "This is the tangent-line approximation to the graph near $a$."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: 3.0001666667,
        promptLatex: "\\sqrt{9.001}\\approx3+\\frac{1}{6000}",
        promptMarkdown:
          "Enter the tangent-line approximation $3+\\frac{1}{6000}$ as a decimal.",
        solutionLatex: "3.0001666667",
        solutionMarkdown: "Using $f(x)=\\sqrt{x}$ at $a=9$ gives $3+(9.001-9)/6$."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown:
          "Choose a nearby input where $f(a)$ and $f'(a)$ are easy to compute, then use the tangent line.",
        distractors: [
          "Always approximate by rounding the input and ignoring the derivative.",
          "Use a tangent line at the target input before knowing the exact value."
        ],
        promptLatex: "f(x)\\approx f(a)+f'(a)(x-a)",
        promptMarkdown: "Choose the reliable linear-approximation workflow.",
        solutionLatex: "\\text{nearby clean input plus tangent line}",
        solutionMarkdown:
          "The derivative adds first-order correction to the rough nearby value."
      }),
    (entry) =>
      c4Step({
        entry,
        promptLatex: "\\sqrt[3]{8.01}",
        promptMarkdown: "Fill the tangent approximation for $\\sqrt[3]{8.01}$ at $8$.",
        steps: [
          {
            acceptedLatex: ["\\frac{1}{12}"],
            hintMarkdown: "For $f(x)=x^{1/3}$, evaluate $f'(8)$.",
            promptMarkdown: "Derivative value at $8$."
          },
          {
            acceptedLatex: ["2+\\frac{0.01}{12}"],
            hintMarkdown: "Use $f(8)+f'(8)(8.01-8)$.",
            promptMarkdown: "Linear approximation."
          }
        ],
        solutionLatex: "2+\\frac{0.01}{12}",
        solutionMarkdown: "$f(8)=2$ and $f'(8)=1/12$, so the correction is $0.01/12$."
      }),
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["y-f(a)=f'(a)(x-a)"],
        promptLatex: "\\text{tangent at }a",
        promptMarkdown: "Type the point-gradient tangent-line equation at $x=a$.",
        solutionLatex: "y-f(a)=f'(a)(x-a)",
        solutionMarkdown:
          "The tangent line is the linear model used for local approximation."
      })
  ],
  "C4.7": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}"],
        promptLatex: "V=V(r),\\quad r=r(t)",
        promptMarkdown:
          "Type the chain-rule relation connecting $dV/dt$, $dV/dr$, and $dr/dt$.",
        solutionLatex: "\\frac{dV}{dt}=\\frac{dV}{dr}\\frac{dr}{dt}",
        solutionMarkdown: "Volume changes with time through the changing radius."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: 9600,
        promptLatex: "V=\\frac43\\pi r^3,\\quad \\frac{dr}{dt}=6,\\quad r=20",
        promptMarkdown:
          "For the balloon example, enter the coefficient of $\\pi$ in $\\frac{dV}{dt}$.",
        solutionLatex: "9600\\pi",
        solutionMarkdown:
          "$\\frac{dV}{dt}=4\\pi r^2\\frac{dr}{dt}=4\\pi(20)^2(6)=9600\\pi$."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown:
          "Define variables, write known rates, write the relation, differentiate with respect to time, then substitute.",
        distractors: [
          "Substitute all numbers first, then differentiate constants.",
          "Differentiate with respect to the wrong variable and ignore units."
        ],
        promptLatex: "\\text{related rates}",
        promptMarkdown: "Choose the correct related-rates workflow.",
        solutionLatex: "\\text{variables}\\to\\text{relation}\\to\\frac{d}{dt}",
        solutionMarkdown: "Substitution comes after differentiating the relation."
      }),
    (entry) =>
      c4Step({
        entry,
        promptLatex: "s^2=x^2+y^2",
        promptMarkdown:
          "Fill the moving-points related-rate calculation for $x=30$, $y=40$, $dx/dt=5$, $dy/dt=10$.",
        steps: [
          {
            acceptedLatex: ["50"],
            hintMarkdown: "Use the $30$-$40$-$50$ triangle.",
            promptMarkdown: "Distance $s$ at the instant."
          },
          {
            acceptedLatex: ["11"],
            hintMarkdown: "Use $s\\frac{ds}{dt}=x\\frac{dx}{dt}+y\\frac{dy}{dt}$.",
            promptMarkdown: "Value of $ds/dt$."
          }
        ],
        solutionLatex: "\\frac{ds}{dt}=11",
        solutionMarkdown: "$50\\frac{ds}{dt}=30(5)+40(10)$, so $ds/dt=11$."
      }),
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["\\frac{\\sqrt3}{2}ar"],
        promptLatex: "A=\\frac{\\sqrt3}{4}a^2,\\quad \\frac{da}{dt}=r",
        promptMarkdown:
          "For an equilateral triangle with side $a$ increasing at rate $r$, type $dA/dt$.",
        solutionLatex: "\\frac{\\sqrt3}{2}ar",
        solutionMarkdown:
          "Differentiate $A=\\frac{\\sqrt3}{4}a^2$ with respect to time."
      })
  ],
  "C4.8": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["f'(c)=0"],
        promptLatex: "\\text{interior differentiable local extremum}",
        promptMarkdown:
          "Type the derivative conclusion at an interior differentiable local extremum $c$.",
        solutionLatex: "f'(c)=0",
        solutionMarkdown:
          "The tangent is horizontal at an interior differentiable local maximum or minimum."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: 3,
        promptLatex: "f'(x)=20x^2(x+2)(x-3)",
        promptMarkdown:
          "Enter the number of stationary points from $f'(x)=20x^2(x+2)(x-3)$.",
        solutionLatex: "3",
        solutionMarkdown: "The zeros are $x=-2$, $x=0$, and $x=3$."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown:
          "$f'(c)=0$ is necessary for an interior differentiable local extremum, but it is not sufficient.",
        distractors: [
          "Every stationary point is a local maximum or minimum.",
          "Local extrema can never occur where the derivative is zero."
        ],
        promptLatex: "f'(c)=0",
        promptMarkdown: "Choose the correct stationary-point warning.",
        solutionLatex: "\\text{necessary, not sufficient}",
        solutionMarkdown:
          "C4 finds candidates; later chapters classify them systematically."
      }),
    (entry) =>
      c4Step({
        entry,
        promptLatex: "f(x)=4x^5-5x^4-40x^3-2",
        promptMarkdown: "Fill the stationary-point calculation.",
        steps: [
          {
            acceptedLatex: ["20x^2(x+2)(x-3)"],
            hintMarkdown: "Differentiate and factor.",
            promptMarkdown: "Factored derivative."
          },
          {
            acceptedLatex: ["-2,0,3", "0,-2,3", "-2,3,0"],
            hintMarkdown: "Set each factor equal to zero.",
            promptMarkdown: "Stationary $x$-values."
          }
        ],
        solutionLatex: "x=-2,0,3",
        solutionMarkdown:
          "Stationary points are where the derivative exists and equals zero."
      }),
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["f(c)\\le f(x)"],
        promptLatex: "\\text{local minimum at }c",
        promptMarkdown: "Type the local-minimum inequality near $c$.",
        solutionLatex: "f(c)\\le f(x)",
        solutionMarkdown: "A local minimum is no larger than nearby function values."
      })
  ],
  "C4.9": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: ["\\texttt{diff}(x^3*exp(5*x),x)"],
        promptLatex: "\\frac{d}{dx}(x^3e^{5x})",
        promptMarkdown: "Type a Maple-style command for $\\frac{d}{dx}(x^3e^{5x})$.",
        solutionLatex: "\\texttt{diff}(x^3*exp(5*x),x)",
        solutionMarkdown: "Use `diff(expression,x)` for a first derivative."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: 2,
        promptLatex: "\\texttt{diff}(f(x),x\\$2)",
        promptMarkdown:
          "In Maple-style syntax, what derivative order does `x$2` request?",
        solutionLatex: "2",
        solutionMarkdown: "`x$2` requests the second derivative with respect to $x$."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown:
          "Use Maple output as a computational check, then still identify the derivative rule and simplify.",
        distractors: [
          "Maple output replaces the need to understand the chain rule.",
          "Maple cannot compute higher derivatives."
        ],
        promptLatex: "\\texttt{diff}",
        promptMarkdown: "Choose the correct Maple habit for C4.",
        solutionLatex: "\\text{check and interpret}",
        solutionMarkdown:
          "The app remains local-first; symbolic commands support, but do not replace, reasoning."
      })
  ],
  "C4.P": [
    (entry) =>
      c4Latex({
        entry,
        acceptedLatex: [
          "\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}"
        ],
        promptLatex: "C4\\text{ checklist}",
        promptMarkdown: "Type the C4 practice checklist.",
        solutionLatex:
          "\\text{definition}\\to\\text{rule}\\to\\text{context}\\to\\text{check}",
        solutionMarkdown:
          "C4 mixes first principles, derivative rules, and interpretation."
      }),
    (entry) =>
      c4Numeric({
        entry,
        expected: 1,
        promptLatex: "f\\text{ differentiable at }a",
        promptMarkdown:
          "Enter 1 if differentiability at $a$ implies continuity at $a$, and 0 otherwise.",
        solutionLatex: "1",
        solutionMarkdown: "Differentiability implies continuity."
      }),
    (entry, id) =>
      c4Mcq({
        entry,
        id,
        correctMarkdown:
          "Use first principles only when requested; otherwise choose the relevant rule or interpretation workflow.",
        distractors: [
          "Use first principles for every derivative even when a rule is available.",
          "Ignore units and domain once a derivative has been computed."
        ],
        promptLatex: "\\text{C4 method choice}",
        promptMarkdown: "Choose the safest C4 exam habit.",
        solutionLatex: "\\text{choose method before computing}",
        solutionMarkdown:
          "The required method depends on whether the question asks for proof, computation, tangent, rate, or approximation."
      })
  ]
};

const entries = parseInventory(readFileSync(inventoryPath, "utf8"));
const chapters = buildChapters(entries);
const records = buildRecords(entries, chapters);
const prettierConfig = (await resolveConfig(outputPath)) ?? {};
await writeFormattedTypescript(outputPath, renderCatalog(records), prettierConfig);
await writeFormattedTypescript(
  indexOutputPath,
  renderCourseIndex(records),
  prettierConfig
);
await writeFormattedTypescript(
  shellIndexOutputPath,
  renderCourseShellIndex(records),
  prettierConfig
);
await writeFormattedTypescript(
  searchIndexOutputPath,
  renderCourseSearchIndex(records),
  prettierConfig
);
writeFileSync(
  qualityManifestPath,
  await format(`${JSON.stringify(records.qualityManifest, null, 2)}\n`, {
    ...prettierConfig,
    filepath: qualityManifestPath
  }),
  "utf8"
);
rmSync(bundleDir, { force: true, recursive: true });
mkdirSync(bundleDir, { recursive: true });
rmSync(publicBundleDir, { force: true, recursive: true });
mkdirSync(publicBundleDir, { recursive: true });
mkdirSync(publicContentDir, { recursive: true });
for (const bundle of records.chapterBundles) {
  await writeFormattedTypescript(
    join(bundleDir, `${bundle.chapter.code}.ts`),
    renderChapterBundle(bundle),
    prettierConfig
  );
  writeFileSync(
    join(publicBundleDir, `${bundle.chapter.code}.json`),
    await format(`${JSON.stringify(bundle, null, 2)}\n`, {
      ...prettierConfig,
      parser: "json"
    }),
    "utf8"
  );
}
writeFileSync(
  join(publicContentDir, "bossFights.json"),
  await format(`${JSON.stringify(records.bossFights, null, 2)}\n`, {
    ...prettierConfig,
    parser: "json"
  }),
  "utf8"
);
writeFileSync(
  join(publicContentDir, "questions.json"),
  await format(`${JSON.stringify(records.questions, null, 2)}\n`, {
    ...prettierConfig,
    parser: "json"
  }),
  "utf8"
);
await writeFormattedTypescript(
  join(bundleDir, "index.ts"),
  renderChapterBundleIndex(records.chapterBundles),
  prettierConfig
);

console.log(
  `Generated full-course content with ${records.chapters.length} chapters, ${records.topics.length} topics, ${records.subTopics.length} subtopics, ${records.lessonBlocks.length} lesson blocks, ${records.workedExamples.length} worked examples, ${records.practiceSets.length} practice sets, ${records.questions.length} questions, ${records.questionGroups.length} question groups, ${records.widgetChallenges.length} widget challenges, and ${records.bossFights.length} boss fights.`
);

function parseInventory(markdown) {
  const parsed = [];
  let strand = "";
  let chapter = "";
  let section = "";

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (line === "## Algebra") {
      strand = "algebra";
      continue;
    }

    if (line === "## Calculus") {
      strand = "calculus";
      continue;
    }

    if (line.startsWith("## Revision")) {
      strand = "revision";
      continue;
    }

    if (line.startsWith("### ")) {
      chapter = line.replace(/^###\s+/, "");
      continue;
    }

    if (line.startsWith("#### ")) {
      section = line.replace(/^####\s+/, "");
      continue;
    }

    const match = line.match(leafPattern);
    if (!match || !strand) {
      continue;
    }

    const codeAndLabel = match[1] ?? "";
    const firstSpaceIndex = codeAndLabel.indexOf(" ");
    const code =
      firstSpaceIndex === -1 ? codeAndLabel : codeAndLabel.slice(0, firstSpaceIndex);
    const label =
      firstSpaceIndex === -1 ? "" : codeAndLabel.slice(firstSpaceIndex + 1).trim();

    const leafIndex = parsed.length + 1;

    parsed.push({
      leafKey: `${code}#${String(leafIndex).padStart(3, "0")}`,
      strand,
      chapter,
      chapterCode: chapter.split(" ")[0]?.replace(/\.$/, "") ?? code.split(".")[0],
      section,
      sectionCode: section.split(" ")[0]?.replace(/\.$/, "") ?? code,
      code,
      label,
      description: match[2] ?? "",
      contentType: match[3] ?? "",
      interactivityCandidate: match[4] ?? "",
      priority: Number(match[5] ?? 1)
    });
  }

  return parsed;
}

function buildChapters(entries) {
  const byChapter = new Map();
  for (const entry of entries) {
    if (!byChapter.has(entry.chapterCode)) {
      byChapter.set(entry.chapterCode, {
        code: entry.chapterCode,
        title: stripCode(entry.chapter),
        strand: entry.strand,
        order: byChapter.size + 1,
        entries: []
      });
    }
    byChapter.get(entry.chapterCode).entries.push(entry);
  }
  return [...byChapter.values()];
}

function buildRecords(entries, chapters) {
  const chapterIdByCode = new Map();
  const topicIdByCode = new Map();
  const subTopicIdByLeafKey = new Map();
  const questionIdsByLeafKey = new Map();
  const topicIdsByChapterCode = new Map();
  const subTopicIdsByChapterCode = new Map();

  const generatedChapters = chapters.map((chapter, index) => {
    const id = uuid(1, index + 1);
    const topicId = uuid(2, index + 1);
    chapterIdByCode.set(chapter.code, id);
    topicIdByCode.set(chapter.code, topicId);
    topicIdsByChapterCode.set(chapter.code, [topicId]);
    subTopicIdsByChapterCode.set(chapter.code, []);
    return {
      id,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      code: chapter.code,
      strand: chapter.strand,
      title: chapter.title,
      order: index + 1,
      topicIds: [topicId],
      sourceRefs: [sourceRef(chapter.code, chapter.code)],
      summary: `Full-course study track for ${chapter.title}.`
    };
  });

  const topics = chapters.map((chapter, index) => {
    const topicId = topicIdByCode.get(chapter.code);
    const previous = chapters[index - 1];
    const prerequisiteTopicIds =
      previous && previous.strand === chapter.strand
        ? [topicIdByCode.get(previous.code)].filter(Boolean)
        : [];

    return {
      id: topicId,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      code: chapter.code,
      strand: chapter.strand,
      course: "shared",
      title: chapter.title,
      summary: summariseChapter(chapter),
      order: index + 1,
      prerequisiteTopicIds,
      subTopicIds: [],
      sourceRefs: [sourceRef(chapter.code, chapter.code)],
      masteryUnlockThreshold: 70,
      isExtension: chapter.code.includes("0")
    };
  });

  const subTopics = entries.map((entry, index) => {
    const id = uuid(3, index + 1);
    const authoredOverlay = authoredOverlayFor(entry);
    subTopicIdByLeafKey.set(entry.leafKey, id);
    const chapterSubTopics = subTopicIdsByChapterCode.get(entry.chapterCode) ?? [];
    chapterSubTopics.push(id);
    subTopicIdsByChapterCode.set(entry.chapterCode, chapterSubTopics);
    return {
      id,
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      topicId: topicIdByCode.get(entry.chapterCode),
      code: entry.code,
      title: `${entry.label || "Study item"}: ${shortTitle(entry.description)}`,
      order: index + 1,
      contentType: entry.contentType,
      interactivityCandidate: entry.interactivityCandidate,
      priority: entry.priority,
      sourceRefs: [sourceRef(entry.sectionCode, entry.code)],
      questionIds: [],
      lessonMarkdown: beginnerLessonBody(entry, authoredOverlay?.lessonBodyMarkdown)
    };
  });

  const questions = [];
  const answerHelp = [];
  for (const [entryIndex, entry] of entries.entries()) {
    const count = questionCount(entry.priority);
    const ids = [];
    for (let questionIndex = 0; questionIndex < count; questionIndex += 1) {
      const id = uuid(7, entryIndex * 10 + questionIndex + 1);
      ids.push(id);
      const built = buildQuestion(entry, id, entryIndex, questionIndex);
      questions.push(built.question);
      answerHelp.push(built.answerHelp);
    }
    questionIdsByLeafKey.set(entry.leafKey, ids);
  }

  const lessonBlocks = entries.map((entry, index) => {
    const authoredOverlay = authoredOverlayFor(entry);
    return {
      id: uuid(4, index + 1),
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      chapterId: chapterIdByCode.get(entry.chapterCode),
      topicId: topicIdByCode.get(entry.chapterCode),
      subTopicId: subTopicIdByLeafKey.get(entry.leafKey),
      inventoryCode: entry.code,
      kind: lessonKind(entry.contentType),
      title: authoredOverlay?.lessonTitle ?? `${entry.code} ${entry.label}`,
      bodyMarkdown: beginnerLessonBody(entry, authoredOverlay?.lessonBodyMarkdown),
      bodyLatex: authoredOverlay?.lessonBodyLatex ?? latexAnchor(entry),
      sourceRefs: [sourceRef(entry.sectionCode, entry.code)],
      coverageStatus: "covered",
      widgetKey: widgetKeyFor(entry),
      questionIds: questionIdsByLeafKey.get(entry.leafKey) ?? []
    };
  });

  const workedExamples = entries.map((entry, index) => {
    const authoredOverlay = authoredOverlayFor(entry);
    const authoredExample = authoredOverlay?.workedExample;
    return {
      id: uuid(5, index + 1),
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      chapterId: chapterIdByCode.get(entry.chapterCode),
      topicId: topicIdByCode.get(entry.chapterCode),
      subTopicId: subTopicIdByLeafKey.get(entry.leafKey),
      inventoryCode: entry.code,
      title: authoredExample?.title ?? `Worked example for ${entry.code}`,
      promptMarkdown: beginnerExamplePrompt(entry, authoredExample?.promptMarkdown),
      stepsMarkdown: beginnerWorkedSteps(entry, authoredExample?.stepsMarkdown),
      conclusionMarkdown:
        authoredExample?.conclusionMarkdown ?? beginnerExampleConclusion(entry),
      sourceRefs: [sourceRef(entry.sectionCode, entry.code)]
    };
  });

  const practiceSets = entries.map((entry, index) => ({
    id: uuid(6, index + 1),
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    chapterId: chapterIdByCode.get(entry.chapterCode),
    topicId: topicIdByCode.get(entry.chapterCode),
    subTopicId: subTopicIdByLeafKey.get(entry.leafKey),
    inventoryCode: entry.code,
    title: `Practice set: ${entry.code}`,
    questionIds: questionIdsByLeafKey.get(entry.leafKey) ?? [],
    srsEligible: true,
    sourceRefs: [sourceRef(entry.sectionCode, entry.code)]
  }));

  for (const topic of topics) {
    topic.subTopicIds = subTopicIdsByChapterCode.get(topic.code) ?? [];
  }

  subTopics.forEach((subTopic, index) => {
    const entry = entries[index];
    subTopic.questionIds = entry ? (questionIdsByLeafKey.get(entry.leafKey) ?? []) : [];
  });

  const bossFights = buildBossFights(chapters, topicIdByCode, questions);
  const questionGroups = buildQuestionGroups(chapters, topicIdByCode, questions);
  const widgetChallenges = buildWidgetChallenges(chapters, topicIdByCode);
  const latexInputExamples = buildLatexInputExamples();
  const qualityEntries = entries.map((entry) => {
    const authoredOverlay = authoredOverlayFor(entry);
    const questionIds = questionIdsByLeafKey.get(entry.leafKey) ?? [];
    const leafQuestions = questions.filter((question) =>
      questionIds.includes(question.id)
    );

    return {
      leafKey: entry.leafKey,
      code: entry.code,
      chapterCode: entry.chapterCode,
      sectionCode: entry.sectionCode,
      status: qualityStatusFor(entry),
      questionIds,
      questionKinds: leafQuestions.map((question) => question.kind),
      questionCount: questionIds.length,
      widgetKey: widgetKeyFor(entry),
      authoredOverlay: Boolean(authoredOverlay),
      authoredReview: authoredOverlay?.reviewStatus,
      authoredQuestionCount: leafQuestions.filter((question) =>
        question.tags.includes(`authored-${entry.chapterCode.toLowerCase()}-practice`)
      ).length,
      nonMcqCount: leafQuestions.filter((question) => question.kind !== "mcq").length,
      requiredNonMcqCount: requiredNonMcqCount(entry.priority),
      bossEligibleQuestionIds: leafQuestions
        .filter((question) => isBossEligibleQuestion(question))
        .map((question) => question.id)
    };
  });
  const chapterBundles = buildChapterBundles({
    answerHelp,
    bossFights,
    chapters: generatedChapters,
    lessonBlocks,
    practiceSets,
    qualityEntries,
    questionGroups,
    questions,
    subTopics,
    topics,
    widgetChallenges,
    workedExamples,
    latexInputExamples
  });

  return {
    chapters: generatedChapters,
    topics,
    subTopics,
    lessonBlocks,
    workedExamples,
    practiceSets,
    questions,
    questionGroups,
    bossFights,
    widgetChallenges,
    answerHelp,
    latexInputExamples,
    qualityEntries,
    qualityManifest: {
      generatedAt: CREATED_AT,
      totals: qualityTotals(qualityEntries, bossFights, questions),
      entries: qualityEntries,
      bossFights: bossFights.map((fight) => ({
        id: fight.id,
        key: fight.key,
        chapterCode: fight.key.replace(/-boss$/, "").toUpperCase(),
        questionIds: fight.questionIds,
        generatedRecallQuestionIds: fight.questionIds.filter((questionId) => {
          const question = questions.find((item) => item.id === questionId);
          return question?.tags.includes("generated-role-recall") ?? true;
        })
      })),
      widgetChallenges: widgetChallenges.map((challenge) => ({
        id: challenge.id,
        chapterCode: challenge.chapterCode,
        widgetKey: challenge.widgetKey,
        title: challenge.title
      }))
    },
    chapterBundles,
    inventoryEntries: entries.map((entry, index) => ({
      leafKey: entry.leafKey,
      code: entry.code,
      chapterCode: entry.chapterCode,
      sectionCode: entry.sectionCode,
      strand: entry.strand,
      title: `${entry.label}: ${entry.description}`,
      contentType: entry.contentType,
      interactivityCandidate: entry.interactivityCandidate,
      priority: entry.priority,
      widgetKey: widgetKeyFor(entry),
      questionCount: questionCount(entry.priority),
      qualityStatus: qualityStatusFor(entry),
      authoredOverlay: Boolean(authoredOverlayFor(entry)),
      topicId: topicIdByCode.get(entry.chapterCode),
      subTopicId: uuid(3, index + 1),
      lessonBlockId: uuid(4, index + 1),
      workedExampleId: uuid(5, index + 1),
      practiceSetId: uuid(6, index + 1),
      questionIds: questionIdsByLeafKey.get(entry.leafKey) ?? []
    }))
  };
}

function buildQuestion(entry, id, entryIndex, questionIndex) {
  if (entry.chapterCode === "A1") {
    return buildA1Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "A2") {
    return buildA2Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "A3") {
    return buildA3Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "A4") {
    return buildA4Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "A5") {
    return buildA5Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C1") {
    return buildC1Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C2") {
    return buildC2Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C3") {
    return buildC3Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C4") {
    return buildC4Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C5") {
    return buildC5Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C6") {
    return buildC6Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C7") {
    return buildC7Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C8") {
    return buildC8Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C9") {
    return buildC9Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "C10") {
    return buildC10Question(entry, id, entryIndex, questionIndex);
  }

  if (entry.chapterCode === "R1") {
    return buildR1Question(entry, id, entryIndex, questionIndex);
  }

  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-${questionIndex + 1}`;
  const distractorOneId = `${optionBase}-${questionIndex + 2}`;
  const distractorTwoId = `${optionBase}-${questionIndex + 3}`;
  const kind = questionKindFor(entry, questionIndex);
  const validation = validationFor(entry, kind, questionIndex);
  const prompt = promptFor(entry, kind, questionIndex);
  const solutionLatex =
    validation.kind === "latex"
      ? validation.acceptedLatex[0]
      : validation.kind === "numeric"
        ? String(validation.expected)
        : validation.kind === "vector"
          ? `(${validation.expected.join(",")})`
          : validation.kind === "matrix"
            ? "\\begin{bmatrix}1&0\\\\0&1\\end{bmatrix}"
            : latexAnchor(entry);

  const question = {
    id,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: uuid(2, chapterOrder(entry.chapterCode)),
    subTopicId: uuid(3, entryIndex + 1),
    kind,
    difficulty: entry.priority,
    promptMarkdown: inputWording(prompt.markdown),
    promptLatex: prompt.latex,
    options:
      kind === "mcq"
        ? [
            {
              id: correctOptionId,
              label: "A",
              bodyMarkdown: correctOption(entry, questionIndex)
            },
            {
              id: distractorOneId,
              label: "B",
              bodyMarkdown:
                "Use a memorised final answer without checking the hypotheses or notation."
            },
            {
              id: distractorTwoId,
              label: "C",
              bodyMarkdown:
                "Treat the leaf as optional background and skip the worked-example step."
            }
          ]
        : undefined,
    validation:
      kind === "mcq"
        ? {
            kind: "mcq",
            correctOptionIds: [correctOptionId]
          }
        : validation,
    hints: hintsFor(entry, kind).map(inputWording),
    solutionMarkdown: inputWording(solution(entry, kind)),
    solutionLatex,
    sourceRefs: [sourceRef(entry.sectionCode, entry.code)],
    tags: [
      entry.chapterCode,
      entry.sectionCode,
      entry.contentType,
      entry.code,
      "exam-style"
    ],
    isExtension: entry.priority === 3
  };

  return {
    question,
    answerHelp: {
      id: uuid(10, entryIndex * 10 + questionIndex + 1),
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      questionId: id,
      title: `${entry.code} answer help`,
      examples: answerExamplesFor(kind),
      commonMistakes: commonMistakesFor(entry, kind),
      sourceRefs: [sourceRef(entry.sectionCode, entry.code)]
    }
  };
}

function buildA1Question(entry, id, entryIndex, questionIndex) {
  const scenario = a1QuestionScenario(entry, id, questionIndex);
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-a1-practice",
    titleSuffix: "A1 answer help"
  });
}

function buildA2Question(entry, id, entryIndex, questionIndex) {
  const scenario = a2QuestionScenario(entry, id, questionIndex);
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-a2-practice",
    titleSuffix: "A2 answer help"
  });
}

function buildA3Question(entry, id, entryIndex, questionIndex) {
  const scenario = a3QuestionScenario(entry, id, questionIndex);
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-a3-practice",
    titleSuffix: "A3 answer help"
  });
}

function buildA4Question(entry, id, entryIndex, questionIndex) {
  const scenario = a4QuestionScenario(entry, id, questionIndex);
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-a4-practice",
    titleSuffix: "A4 answer help"
  });
}

function buildA5Question(entry, id, entryIndex, questionIndex) {
  const scenario = a5QuestionScenario(entry, id, questionIndex);
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-a5-practice",
    titleSuffix: "A5 answer help"
  });
}

function buildC1Question(entry, id, entryIndex, questionIndex) {
  const scenario = c1QuestionScenario(entry, id, questionIndex);
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c1-practice",
    titleSuffix: "C1 answer help"
  });
}

function buildC2Question(entry, id, entryIndex, questionIndex) {
  const scenario = c2QuestionScenario(entry, id, questionIndex);
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c2-practice",
    titleSuffix: "C2 answer help"
  });
}

function buildC3Question(entry, id, entryIndex, questionIndex) {
  const scenario = c3QuestionScenario(entry, id, questionIndex);
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c3-practice",
    titleSuffix: "C3 answer help"
  });
}

function buildC4Question(entry, id, entryIndex, questionIndex) {
  const scenario = c4QuestionScenario(entry, id, questionIndex);
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c4-practice",
    titleSuffix: "C4 answer help"
  });
}

function buildC5Question(entry, id, entryIndex, questionIndex) {
  const scenario = c5QuestionScenario(entry, id, questionIndex, {
    latex: c5Latex,
    mcq: c5Mcq,
    numeric: c5Numeric,
    step: c5Step
  });
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c5-practice",
    titleSuffix: "C5 answer help"
  });
}

function buildC6Question(entry, id, entryIndex, questionIndex) {
  const scenario = c6QuestionScenario(entry, id, questionIndex, {
    latex: c6Latex,
    mcq: c6Mcq,
    numeric: c6Numeric,
    step: c6Step
  });
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c6-practice",
    titleSuffix: "C6 answer help"
  });
}

function buildC7Question(entry, id, entryIndex, questionIndex) {
  const scenario = c7QuestionScenario(entry, id, questionIndex, {
    latex: c7Latex,
    mcq: c7Mcq,
    numeric: c7Numeric,
    step: c7Step
  });
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c7-practice",
    titleSuffix: "C7 answer help"
  });
}

function buildC8Question(entry, id, entryIndex, questionIndex) {
  const scenario = c8QuestionScenario(entry, id, questionIndex, {
    latex: c8Latex,
    mcq: c8Mcq,
    numeric: c8Numeric,
    step: c8Step
  });
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c8-practice",
    titleSuffix: "C8 answer help"
  });
}

function buildC9Question(entry, id, entryIndex, questionIndex) {
  const scenario = c9QuestionScenario(entry, id, questionIndex, {
    latex: c9Latex,
    mcq: c9Mcq,
    numeric: c9Numeric,
    step: c9Step
  });
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c9-practice",
    titleSuffix: "C9 answer help"
  });
}

function buildC10Question(entry, id, entryIndex, questionIndex) {
  const scenario = c10QuestionScenario(entry, id, questionIndex, {
    latex: c10Latex,
    mcq: c10Mcq,
    numeric: c10Numeric,
    step: c10Step
  });
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-c10-practice",
    titleSuffix: "C10 answer help"
  });
}

function buildR1Question(entry, id, entryIndex, questionIndex) {
  const scenario = r1QuestionScenario(entry, id, questionIndex, {
    latex: r1Latex,
    mcq: r1Mcq,
    numeric: r1Numeric,
    step: r1Step
  });
  return buildAuthoredChapterQuestion({
    entry,
    id,
    entryIndex,
    questionIndex,
    scenario,
    tag: "authored-r1-practice",
    titleSuffix: "R1 answer help"
  });
}

function buildAuthoredChapterQuestion({
  entry,
  entryIndex,
  id,
  questionIndex,
  scenario,
  tag,
  titleSuffix
}) {
  const question = {
    id,
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    topicId: uuid(2, chapterOrder(entry.chapterCode)),
    subTopicId: uuid(3, entryIndex + 1),
    kind: scenario.kind,
    difficulty: entry.priority,
    promptMarkdown: inputWording(scenario.promptMarkdown),
    promptLatex: scenario.promptLatex,
    options: scenario.options,
    validation: scenario.validation,
    hints: scenario.hints.map(inputWording),
    solutionMarkdown: inputWording(scenario.solutionMarkdown),
    solutionLatex: scenario.solutionLatex,
    sourceRefs: [sourceRef(entry.sectionCode, entry.code)],
    tags: [
      entry.chapterCode,
      entry.sectionCode,
      entry.contentType,
      entry.code,
      "exam-style",
      tag
    ],
    isExtension: entry.priority === 3
  };

  return {
    question,
    answerHelp: {
      id: uuid(10, entryIndex * 10 + questionIndex + 1),
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      questionId: id,
      title: `${entry.code} ${titleSuffix}`,
      examples: answerExamplesFor(scenario.kind),
      commonMistakes: commonMistakesFor(entry, scenario.kind),
      sourceRefs: [sourceRef(entry.sectionCode, entry.code)]
    }
  };
}

function a1QuestionScenario(entry, id, questionIndex) {
  const sectionScenarios =
    A1_QUESTION_SCENARIOS[entry.sectionCode] ?? A1_QUESTION_SCENARIOS["A1.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id);
}

function a2QuestionScenario(entry, id, questionIndex) {
  const sectionScenarios =
    A2_QUESTION_SCENARIOS[entry.sectionCode] ?? A2_QUESTION_SCENARIOS["A2.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id);
}

function a3QuestionScenario(entry, id, questionIndex) {
  const sectionScenarios =
    A3_QUESTION_SCENARIOS[entry.sectionCode] ?? A3_QUESTION_SCENARIOS["A3.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id);
}

function a4QuestionScenario(entry, id, questionIndex) {
  const sectionScenarios =
    A4_QUESTION_SCENARIOS[entry.sectionCode] ?? A4_QUESTION_SCENARIOS["A4.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id);
}

function a5QuestionScenario(entry, id, questionIndex) {
  const sectionScenarios =
    A5_QUESTION_SCENARIOS[entry.sectionCode] ?? A5_QUESTION_SCENARIOS["A5.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id);
}

function c1QuestionScenario(entry, id, questionIndex) {
  const sectionScenarios =
    C1_QUESTION_SCENARIOS[entry.sectionCode] ?? C1_QUESTION_SCENARIOS["C1.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id);
}

function c2QuestionScenario(entry, id, questionIndex) {
  const sectionScenarios =
    C2_QUESTION_SCENARIOS[entry.sectionCode] ?? C2_QUESTION_SCENARIOS["C2.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id);
}

function c3QuestionScenario(entry, id, questionIndex) {
  const sectionScenarios =
    C3_QUESTION_SCENARIOS[entry.sectionCode] ?? C3_QUESTION_SCENARIOS["C3.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id);
}

function c4QuestionScenario(entry, id, questionIndex) {
  const sectionScenarios =
    C4_QUESTION_SCENARIOS[entry.sectionCode] ?? C4_QUESTION_SCENARIOS["C4.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id);
}

function a1Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: a1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a1Vector({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "vector",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "vector",
      expected,
      tolerance: 0.001
    },
    hints: a1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a1Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: a1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a1Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: a1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a1Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: a1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a2Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: a2Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a2Vector({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "vector",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "vector",
      expected,
      tolerance: 0.001
    },
    hints: a2Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a2Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: a2Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a2Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: a2Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a2Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: a2Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a3Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: a3Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a3Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: a3Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a3Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: a3Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a3Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: a3Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a4Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: a4Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a4Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: a4Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a4Matrix({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "matrix",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "matrix",
      expected,
      tolerance: 0.001
    },
    hints: a4Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a4Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: a4Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a4Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: a4Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a5Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: a5Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a5Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: a5Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a5Matrix({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "matrix",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "matrix",
      expected,
      tolerance: 0.001
    },
    hints: a5Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a5Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: a5Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function a5Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: a5Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c1Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c1Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c1Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c1Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c2Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c2Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c2Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c2Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c2Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c2Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c2Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c2Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c3Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c3Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c3Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c3Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c3Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c3Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c3Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c3Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c4Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c4Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c4Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c4Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c4Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c4Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c4Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c4Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c5Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c5Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c5Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c5Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c5Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c5Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c5Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c5Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c6Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c6Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c6Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c6Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c6Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c6Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c6Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c6Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c7Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c7Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c7Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c7Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c7Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c7Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c7Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c7Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c8Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c8Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c8Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c8Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c8Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c8Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c8Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c8Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c9Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c9Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c9Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c9Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c9Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c9Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c9Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c9Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c10Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: c10Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c10Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: c10Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c10Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: c10Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function c10Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: c10Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function r1Latex({
  acceptedLatex,
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "free-form-latex",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "latex",
      acceptedLatex,
      requireEquivalentExpression: false
    },
    hints: r1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function r1Numeric({
  entry,
  expected,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  return {
    kind: "numeric",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "numeric",
      expected,
      tolerance: 0.001
    },
    hints: r1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function r1Mcq({
  correctMarkdown,
  distractors,
  entry,
  id,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown
}) {
  const optionBase = id.replace(/^70000000/, "71000000");
  const correctOptionId = `${optionBase}-a`;
  return {
    kind: "mcq",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    options: [
      {
        id: correctOptionId,
        label: "A",
        bodyMarkdown: correctMarkdown
      },
      {
        id: `${optionBase}-b`,
        label: "B",
        bodyMarkdown: distractors[0]
      },
      {
        id: `${optionBase}-c`,
        label: "C",
        bodyMarkdown: distractors[1]
      }
    ],
    validation: {
      kind: "mcq",
      correctOptionIds: [correctOptionId]
    },
    hints: r1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function r1Step({
  entry,
  promptLatex,
  promptMarkdown,
  solutionLatex,
  solutionMarkdown,
  steps
}) {
  return {
    kind: "step-derivation",
    promptMarkdown: withLeafContext(entry, promptMarkdown),
    promptLatex,
    validation: {
      kind: "step-derivation",
      steps: steps.map((step, index) => ({
        id: uuid(
          12,
          leafNumber(entry) * 100 + sectionOrder(entry.sectionCode) * 10 + index + 1
        ),
        promptMarkdown: step.promptMarkdown,
        acceptedLatex: step.acceptedLatex,
        hintMarkdown: step.hintMarkdown
      }))
    },
    hints: r1Hints(entry),
    solutionMarkdown,
    solutionLatex
  };
}

function withLeafContext(entry, promptMarkdown) {
  return `${entry.code}: ${promptMarkdown}`;
}

function a1Hints(entry) {
  return [
    `Use the A1 method from ${entry.section}: write the vector, line, or plane setup before simplifying.`,
    "Check dimension, direction, and component order before submitting."
  ];
}

function a2Hints(entry) {
  return [
    `Use the A2 method from ${entry.section}: choose dot, projection, cross, scalar triple product, or normal-vector form first.`,
    "Check whether the answer should be a scalar, vector, area, volume, or equation before submitting."
  ];
}

function a3Hints(entry) {
  return [
    `Use the A3 method from ${entry.section}: choose standard form, polar form, an Argand interpretation, or a polynomial factorisation before simplifying.`,
    "For typed answers, use Maple-style input such as sqrt(2), exp(i*pi), or r*(cos(theta)+i*sin(theta)), then check the rendered preview."
  ];
}

function a4Hints(entry) {
  return [
    `Use the A4 method from ${entry.section}: form the system or augmented matrix, row-reduce carefully, then classify before solving.`,
    "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, type calculator-style expressions and check the rendered preview."
  ];
}

function a5Hints(entry) {
  return [
    `Use the A5 method from ${entry.section}: check dimensions first, then choose the matrix, transpose, inverse, or determinant rule.`,
    "For matrix answers, use Maple-style columns such as <<1,3>|<1,2>>; for symbolic answers, use the preview to check inverse, transpose, and determinant notation."
  ];
}

function c1Hints(entry) {
  return [
    `Use the C1 method from ${entry.section}: check the domain first, then apply the algebra, graph, trig, or continuity rule.`,
    "Typed answers should use Maple-style input for intervals, sets, functions, and identities; use the rendered preview before submitting."
  ];
}

function c2Hints(entry) {
  return [
    `Use the C2 method from ${entry.section}: classify the limit form before choosing substitution, algebra, pinching, or an epsilon-M proof.`,
    "For typed answers, use Maple-style input and check the rendered preview; one-sided and infinity-limit notation must show the approach direction."
  ];
}

function c3Hints(entry) {
  return [
    `Use the C3 method from ${entry.section}: check continuity and interval hypotheses before naming the theorem.`,
    "Typed answers should use Maple-style input for theorem conclusions, inequalities, and interval statements; use the rendered preview before submitting."
  ];
}

function c4Hints(entry) {
  return [
    `Use the C4 method from ${entry.section}: decide whether the problem asks for first principles, a derivative rule, implicit differentiation, a rate, or an interpretation.`,
    "Typed answers should use Maple-style input for derivative formulae and tangent equations; use the rendered preview to check fractions, exponents, and dy/dx notation."
  ];
}

function c5Hints(entry) {
  return [
    `Use the C5 method from ${entry.section}: check the theorem hypotheses before using derivative information.`,
    "Typed answers should use Maple-style input for theorem statements, inequalities, extrema conclusions, antiderivatives, and L'Hopital limits; use the rendered preview to catch missing intervals and constants."
  ];
}

function c6Hints(entry) {
  return [
    `Use the C6 method from ${entry.section}: check one-to-one behaviour, domain, and range before writing an inverse.`,
    "Typed answers should use Maple-style input for inverse identities, domain intervals, inverse derivatives, and inverse trig formulae; use the rendered preview to distinguish inverse notation from reciprocals."
  ];
}

function c7Hints(entry) {
  return [
    `Use the C7 method from ${entry.section}: identify the coordinate representation before choosing asymptote, parameter, or polar tools.`,
    "Typed answers should use Maple-style input for asymptotes, derivative formulae, parametrisations, polar conversions, and labelled sketch features; use the rendered preview to check trigonometric notation."
  ];
}

function c8Hints(entry) {
  return [
    `Use the C8 method from ${entry.section}: classify the task as a Riemann sum, area interpretation, FTC calculation, integration technique, or convergence test before computing.`,
    "Typed answers should use Maple-style input for integral notation, antiderivatives, substitution steps, comparison statements, and calculator-style commands; use the rendered preview to catch limits, differentials, and the constant of integration."
  ];
}

function c9Hints(entry) {
  return [
    `Use the C9 method from ${entry.section}: rewrite expressions in terms of natural logarithms and exponentials before differentiating, integrating, or taking limits.`,
    "Typed answers should use Maple-style input for log laws, ln/exp identities, other-base rules, logarithmic differentiation lines, and indeterminate-power transforms; use the rendered preview to check bases, absolute values, and limit directions."
  ];
}

function c10Hints(entry) {
  return [
    `Use the C10 method from ${entry.section}: start from the exponential definitions, the identity cosh^2-sinh^2=1, or the inverse-hyperbolic derivative table.`,
    "Typed answers should use Maple-style input for hyperbolic definitions, identities, inverse forms, derivatives, integrals, and function names; use the rendered preview to check operator names, signs, square roots, and inverse domains."
  ];
}

function r1Hints(entry) {
  return [
    `Use the R1 revision method for ${entry.code}: identify the underlying algebra or calculus skill before trying to match an answer.`,
    "Typed answers should use Maple-style input for intervals, exact values, derivatives, integrals, equations, and expansions; use the rendered preview to check inequalities, roots, powers, and constants of integration."
  ];
}

function sectionOrder(sectionCode) {
  const match = sectionCode.match(/^A\d+\.(\d+)/);
  return match ? Number(match[1]) : 9;
}

function leafNumber(entry) {
  return Number(entry.leafKey.split("#")[1] ?? 0);
}

function questionKindFor(entry, questionIndex) {
  if (questionIndex === 0) {
    return "free-form-latex";
  }

  if (questionIndex === 1) {
    if (isVectorTopic(entry)) return "vector";
    if (isMatrixTopic(entry)) return "matrix";
    return "numeric";
  }

  if (questionIndex === 2) {
    return "mcq";
  }

  if (entry.contentType === "proof" || entry.interactivityCandidate === "step-fill") {
    return "step-derivation";
  }

  if (isVectorTopic(entry)) return "vector";
  if (isMatrixTopic(entry)) return "matrix";
  return "free-form-latex";
}

function validationFor(entry, kind, questionIndex) {
  if (kind === "numeric") {
    return {
      kind: "numeric",
      expected: numericAnswerFor(entry, questionIndex),
      tolerance: 0.001
    };
  }

  if (kind === "vector") {
    return {
      kind: "vector",
      expected: vectorAnswerFor(entry, questionIndex),
      tolerance: 0.001
    };
  }

  if (kind === "matrix") {
    return {
      kind: "matrix",
      expected: matrixAnswerFor(entry, questionIndex),
      tolerance: 0.001
    };
  }

  if (kind === "step-derivation") {
    return {
      kind: "step-derivation",
      steps: [
        {
          id: uuid(12, chapterOrder(entry.chapterCode) * 1000 + questionIndex * 10 + 1),
          promptMarkdown: "State the condition or hypothesis used first.",
          acceptedLatex: ["P", "condition", "hypothesis"],
          hintMarkdown: "Name the condition before applying the result."
        },
        {
          id: uuid(12, chapterOrder(entry.chapterCode) * 1000 + questionIndex * 10 + 2),
          promptMarkdown: "State the conclusion or computed target.",
          acceptedLatex: ["Q", "result", "answer"],
          hintMarkdown: "Finish with the theorem conclusion or final quantity."
        }
      ]
    };
  }

  return {
    kind: "latex",
    acceptedLatex: latexAnswersFor(entry, questionIndex),
    requireEquivalentExpression: true
  };
}

function promptFor(entry, kind, questionIndex) {
  const profile = chapterProfile(entry.chapterCode);
  const base = `${entry.code}: ${entry.description}`;

  if (kind === "numeric") {
    return {
      markdown: `Exam-style computation. ${base} Compute the checkpoint value requested by the scaffold.`,
      latex: `${numericAnswerFor(entry, questionIndex)}`
    };
  }

  if (kind === "vector") {
    return {
      markdown: `Vector answer. ${base} Enter the resulting vector components.`,
      latex: "\\mathbf{u}+\\mathbf{v}"
    };
  }

  if (kind === "matrix") {
    return {
      markdown: `Matrix answer. ${base} Enter a Maple-style matrix such as <<1,3>|<1,2>>.`,
      latex: "A^{-1}A=I"
    };
  }

  if (kind === "step-derivation") {
    return {
      markdown: `Proof step-fill. ${base} Fill the condition and conclusion fields in order.`,
      latex: "P\\Rightarrow Q"
    };
  }

  if (kind === "mcq") {
    return {
      markdown: `Concept discrimination. ${base} Choose the statement that matches the notes and the exam move.`,
      latex: latexAnchor(entry)
    };
  }

  return {
    markdown: `Typed Maple-style answer. ${base} ${profile.examMove}`,
    latex: latexPromptFor(entry)
  };
}

function hintsFor(entry, kind) {
  return [
    `Use the ${entry.contentType} role and the section ${entry.section}.`,
    kind === "mcq"
      ? "Reject any option that skips hypotheses or notation."
      : "Write the formal object first, then simplify or compute."
  ];
}

function numericAnswerFor(entry, questionIndex) {
  return chapterOrder(entry.chapterCode) + entry.priority + questionIndex;
}

function vectorAnswerFor(entry, questionIndex) {
  return [entry.priority, questionIndex + 1, chapterOrder(entry.chapterCode)];
}

function matrixAnswerFor(entry, questionIndex) {
  const value = entry.priority + questionIndex;
  return [
    [1, value],
    [0, 1]
  ];
}

function latexAnswersFor(entry) {
  if (entry.chapterCode.startsWith("A1") || entry.chapterCode.startsWith("A2")) {
    return ["\\mathbf{u}+\\mathbf{v}", "u+v"];
  }
  if (entry.chapterCode === "A3") {
    return ["r(\\cos\\theta+i\\sin\\theta)", "re^{i\\theta}"];
  }
  if (entry.chapterCode === "A4" || entry.chapterCode === "A5") {
    return ["Ax=b", "A^{-1}b"];
  }
  if (entry.chapterCode === "C2" || entry.chapterCode === "C3") {
    return ["L", "\\lim_{x\\to a}f(x)"];
  }
  if (entry.chapterCode === "C4" || entry.chapterCode === "C5") {
    return ["2x", "\\frac{d}{dx}x^2"];
  }
  if (entry.chapterCode === "C8") {
    return ["\\frac{x^2}{2}+C", "x^2/2+C"];
  }
  if (entry.chapterCode === "C9") {
    return ["e^x", "\\ln x"];
  }
  if (entry.chapterCode === "C10") {
    return ["\\cosh^2x-\\sinh^2x", "1"];
  }
  return [latexAnchor(entry), "answer"];
}

function latexPromptFor(entry) {
  if (entry.chapterCode === "C8") return "\\int x\\,dx";
  if (entry.chapterCode === "C4" || entry.chapterCode === "C5")
    return "\\frac{d}{dx}x^2";
  if (entry.chapterCode === "A3") return "z=re^{i\\theta}";
  return latexAnchor(entry);
}

function answerExamplesFor(kind) {
  if (kind === "numeric") return ["3", "-1.25", "sqrt(9)", "exp(0)"];
  if (kind === "vector") return ["<1,-2,3>", "<1,0,4>"];
  if (kind === "matrix") return ["<<1,0>|<0,1>>", "<<1,3>|<1,2>>"];
  if (kind === "step-derivation") return ["condition then result", "P then Q"];
  if (kind === "mcq") return ["Choose one option only."];
  return ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"];
}

function commonMistakesFor(entry, kind) {
  const mistakes = [
    "Dropping the condition or domain restriction.",
    "Giving only a final answer without the method implied by the question."
  ];
  if (kind === "free-form-latex") {
    mistakes.push("Using backslash commands instead of Maple-style input.");
  }
  if (isVectorTopic(entry)) {
    mistakes.push("Mixing vector components with scalar magnitudes.");
  }
  if (isMatrixTopic(entry)) {
    mistakes.push("Forgetting that <<1,3>|<1,2>> lists columns, not rows.");
  }
  return mistakes;
}

function inputWording(text) {
  return text
    .replace(/ordinary LaTeX syntax/g, "Maple-style input")
    .replace(/Typed LaTeX answer/g, "Typed Maple-style answer")
    .replace(/typed as LaTeX/g, "typed with Maple-style input")
    .replace(
      /type answers with ordinary LaTeX syntax/g,
      "type answers with Maple-style input"
    )
    .replace(/in LaTeX tuple form/g, "using angle-bracket vector input")
    .replace(
      /Type the ([^.]+?) in LaTeX tuple form\./g,
      "Type the $1 using angle brackets, for example <1,2,3>."
    )
    .replace(/Type the ([^.]+?) in LaTeX\./g, "Type the $1 using Maple-style input.")
    .replace(/type ([^.]+?) in LaTeX\./g, "type $1 using Maple-style input.")
    .replace(/type the ([^.]+?) in LaTeX\./g, "type the $1 using Maple-style input.")
    .replace(
      /type the exact distance in LaTeX/g,
      "type the exact distance using Maple-style input"
    )
    .replace(
      /For typed answers, enter LaTeX, then use the rendered preview/g,
      "For typed answers, use Maple-style input such as sqrt(x), exp(x), <1,2>, or <<1,3>|<1,2>>, then use the rendered preview"
    )
    .replace(/LaTeX grouping/g, "Maple-style grouping")
    .replace(/LaTeX/g, "Maple-style input");
}

function isVectorTopic(entry) {
  const text =
    `${entry.chapterCode} ${entry.section} ${entry.description}`.toLowerCase();
  return (
    entry.chapterCode === "A1" ||
    entry.chapterCode === "A2" ||
    text.includes("vector") ||
    text.includes("line") ||
    text.includes("plane")
  );
}

function isMatrixTopic(entry) {
  const text =
    `${entry.chapterCode} ${entry.section} ${entry.description}`.toLowerCase();
  return (
    entry.chapterCode === "A4" ||
    entry.chapterCode === "A5" ||
    text.includes("matrix") ||
    text.includes("determinant") ||
    text.includes("row")
  );
}

function isBossEligibleQuestion(question) {
  return question.tags.includes("exam-style") && question.kind !== "step-derivation";
}

function buildBossFights(chapters, topicIdByCode, questions) {
  const bossFights = [];
  for (const [index, chapter] of chapters.entries()) {
    if (chapter.code === "A0" || chapter.code === "C0") {
      continue;
    }
    const chapterQuestions = questions
      .filter(
        (question) =>
          question.tags.includes(chapter.code) && isBossEligibleQuestion(question)
      )
      .slice(0, 10)
      .map((question) => question.id);
    if (chapterQuestions.length < 10) {
      continue;
    }
    const nextChapter = chapters
      .slice(index + 1)
      .find((candidate) => candidate.strand === chapter.strand);
    bossFights.push({
      id: uuid(8, index + 1),
      createdAt: CREATED_AT,
      updatedAt: CREATED_AT,
      key: `${chapter.code.toLowerCase()}-boss`,
      title: `${chapter.code} Boss Fight: ${chapter.title}`,
      description:
        "Ten no-hint exam-style checks drawn from the chapter practice bank.",
      topicId: topicIdByCode.get(chapter.code),
      questionIds: chapterQuestions,
      timeLimitSeconds: 600,
      passingScorePercent: 70,
      unlockTopicIds: nextChapter ? [topicIdByCode.get(nextChapter.code)] : [],
      sourceRefs: [sourceRef(chapter.code, chapter.code)]
    });
  }
  return bossFights;
}

function buildQuestionGroups(chapters, topicIdByCode, questions) {
  return chapters
    .filter((chapter) => chapter.code !== "A0" && chapter.code !== "C0")
    .map((chapter, index) => {
      const chapterQuestions = questions
        .filter(
          (question) =>
            question.tags.includes(chapter.code) && question.tags.includes("exam-style")
        )
        .slice(0, 6)
        .map((question) => question.id);

      return {
        id: uuid(13, index + 1),
        createdAt: CREATED_AT,
        updatedAt: CREATED_AT,
        chapterCode: chapter.code,
        topicId: topicIdByCode.get(chapter.code),
        title: `${chapter.code} mixed exam set`,
        descriptionMarkdown:
          "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
        questionIds: chapterQuestions,
        sourceRefs: [sourceRef(chapter.code, chapter.code)],
        tags: [chapter.code, "exam-style", "mixed-practice"]
      };
    });
}

function buildWidgetChallenges(chapters, topicIdByCode) {
  const challenges = [];

  for (const chapter of chapters) {
    if (chapter.code === "A0" || chapter.code === "C0") {
      continue;
    }

    const keys = [
      ...new Set([
        ...requiredWidgetKeysForChapter(chapter.code),
        ...chapter.entries.map((entry) => widgetKeyFor(entry))
      ])
    ].filter((widgetKey) => widgetKey !== "active-recall");

    if (chapter.code === "R1") {
      keys.unshift("revision-gauntlet");
    }

    const chapterKeys = keys.length > 0 ? keys : ["active-recall"];

    for (const widgetKey of chapterKeys) {
      challenges.push({
        id: uuid(14, challenges.length + 1),
        createdAt: CREATED_AT,
        updatedAt: CREATED_AT,
        chapterCode: chapter.code,
        topicId: topicIdByCode.get(chapter.code),
        widgetKey,
        title: `${chapter.code}: ${widgetTitle(widgetKey)}`,
        promptMarkdown: `Use the ${widgetTitle(widgetKey).toLowerCase()} to connect the visual model to the formal course technique.`,
        successConditionMarkdown:
          "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
        xp: 15,
        sourceRefs: [sourceRef(chapter.code, chapter.code)]
      });
    }
  }

  return challenges;
}

function buildLatexInputExamples() {
  return [
    [
      "fraction",
      "Fraction",
      "(a)/(b)",
      "Use parentheses around grouped numerators and denominators."
    ],
    ["root", "Square root", "sqrt(x)", "Use sqrt(...) for radicals."],
    ["power", "Power", "x^2", "Use ^ for exponents."],
    ["vector", "Vector", "<1,-2,3>", "Use angle brackets for vectors."],
    [
      "matrix",
      "Matrix",
      "<<1,3>|<1,2>>",
      "Use Maple column notation: each <...> is one column."
    ],
    ["trig", "Trigonometry", "sin(x)", "Use function notation for trig functions."],
    [
      "limit",
      "Limit",
      "limit(f(x), x=a)",
      "Use function-style notation when a typed limit is requested."
    ],
    [
      "derivative",
      "Derivative",
      "diff(x^2,x)",
      "Use diff(expression, variable) for derivative notation."
    ],
    [
      "integral",
      "Integral",
      "int(x,x)",
      "Use int(expression, variable) when typing an integral formula."
    ],
    [
      "complex",
      "Complex",
      "r*(cos(theta)+i*sin(theta))",
      "Use i for the imaginary unit."
    ]
  ].map(([category, label, latex, renderedHint], index) => ({
    id: uuid(15, index + 1),
    createdAt: CREATED_AT,
    updatedAt: CREATED_AT,
    category,
    label,
    latex,
    renderedHint
  }));
}

function buildChapterBundles(records) {
  return records.chapters.map((chapter) => {
    const topic = records.topics.find((item) => item.id === chapter.topicIds[0]);
    const questions = records.questions.filter(
      (question) => question.topicId === topic?.id
    );
    return {
      chapter,
      topic,
      subTopics: records.subTopics.filter((subTopic) => subTopic.topicId === topic?.id),
      lessonBlocks: records.lessonBlocks.filter(
        (lesson) => lesson.topicId === topic?.id
      ),
      workedExamples: records.workedExamples.filter(
        (example) => example.topicId === topic?.id
      ),
      practiceSets: records.practiceSets.filter(
        (practiceSet) => practiceSet.topicId === topic?.id
      ),
      questions,
      questionGroups: records.questionGroups.filter(
        (group) => group.topicId === topic?.id
      ),
      widgetChallenges: records.widgetChallenges.filter(
        (challenge) => challenge.topicId === topic?.id
      ),
      answerHelp: records.answerHelp.filter((help) =>
        questions.some((question) => question.id === help.questionId)
      ),
      latexInputExamples: records.latexInputExamples,
      bossFight: records.bossFights.find((fight) => fight.topicId === topic?.id),
      qualityEntries: records.qualityEntries.filter(
        (entry) => entry.chapterCode === chapter.code
      )
    };
  });
}

function qualityTotals(qualityEntries, bossFights, questions) {
  const generatedExamLeaves = qualityEntries.filter(
    (entry) =>
      entry.chapterCode !== "A0" &&
      entry.chapterCode !== "C0" &&
      entry.status === "generated"
  ).length;
  const generatedBossQuestions = bossFights.reduce((count, fight) => {
    return (
      count +
      fight.questionIds.filter((questionId) => {
        const question = questions.find((item) => item.id === questionId);
        return question?.tags.includes("generated-role-recall") ?? true;
      }).length
    );
  }, 0);

  return {
    totalLeaves: qualityEntries.length,
    generatedExamLeaves,
    examReadyLeaves: qualityEntries.filter((entry) => entry.status === "exam-ready")
      .length,
    reviewedReferenceLeaves: qualityEntries.filter(
      (entry) => entry.status === "reviewed-reference"
    ).length,
    a1AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "A1" && entry.authoredOverlay
    ).length,
    a1AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "A1" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    a2AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "A2" && entry.authoredOverlay
    ).length,
    a2AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "A2" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    a3AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "A3" && entry.authoredOverlay
    ).length,
    a3AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "A3" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    a4AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "A4" && entry.authoredOverlay
    ).length,
    a4AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "A4" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    a5AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "A5" && entry.authoredOverlay
    ).length,
    a5AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "A5" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c1AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C1" && entry.authoredOverlay
    ).length,
    c1AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C1" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c2AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C2" && entry.authoredOverlay
    ).length,
    c2AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C2" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c3AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C3" && entry.authoredOverlay
    ).length,
    c3AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C3" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c4AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C4" && entry.authoredOverlay
    ).length,
    c4AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C4" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c5AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C5" && entry.authoredOverlay
    ).length,
    c5AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C5" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c6AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C6" && entry.authoredOverlay
    ).length,
    c6AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C6" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c7AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C7" && entry.authoredOverlay
    ).length,
    c7AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C7" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c8AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C8" && entry.authoredOverlay
    ).length,
    c8AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C8" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c9AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C9" && entry.authoredOverlay
    ).length,
    c9AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C9" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    c10AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "C10" && entry.authoredOverlay
    ).length,
    c10AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "C10" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    r1AuthoredLeaves: qualityEntries.filter(
      (entry) => entry.chapterCode === "R1" && entry.authoredOverlay
    ).length,
    r1AuthoredQuestionLeaves: qualityEntries.filter(
      (entry) =>
        entry.chapterCode === "R1" &&
        entry.authoredQuestionCount === entry.questionCount
    ).length,
    generatedBossQuestions,
    insufficientNonMcqLeaves: qualityEntries.filter(
      (entry) => entry.nonMcqCount < entry.requiredNonMcqCount
    ).length
  };
}

function renderCatalog(records) {
  return `import type { AnswerHelp, BossFight, Chapter, ChapterContentBundle, ContentQualityStatus, LatexInputExample, LessonBlock, PracticeSet, Question, QuestionGroup, SubTopic, Topic, WidgetChallenge, WorkedExample } from "./types";

export interface FullCourseInventoryEntry {
  leafKey: string;
  code: string;
  chapterCode: string;
  sectionCode: string;
  strand: "algebra" | "calculus" | "revision";
  title: string;
  contentType: string;
  interactivityCandidate: string;
  priority: 1 | 2 | 3;
  widgetKey: string;
  questionCount: number;
  qualityStatus: ContentQualityStatus;
  authoredOverlay?: boolean;
  topicId: string;
  subTopicId: string;
  lessonBlockId: string;
  workedExampleId: string;
  practiceSetId: string;
  questionIds: string[];
}

export const fullCourseChapters: Chapter[] = ${json(records.chapters)};

export const fullCourseTopics: Topic[] = ${json(records.topics)};

export const fullCourseSubTopics: SubTopic[] = ${json(records.subTopics)};

export const fullCourseLessonBlocks: LessonBlock[] = ${json(records.lessonBlocks)};

export const fullCourseWorkedExamples: WorkedExample[] = ${json(records.workedExamples)};

export const fullCoursePracticeSets: PracticeSet[] = ${json(records.practiceSets)};

${renderChunkedArrayExport("fullCourseQuestions", "Question", records.questions)}

export const fullCourseQuestionGroups: QuestionGroup[] = ${json(records.questionGroups)};

export const fullCourseBossFights: BossFight[] = ${json(records.bossFights)};

export const fullCourseWidgetChallenges: WidgetChallenge[] = ${json(records.widgetChallenges)};

export const fullCourseAnswerHelp: AnswerHelp[] = ${json(records.answerHelp)};

export const fullCourseLatexInputExamples: LatexInputExample[] = ${json(records.latexInputExamples)};

export const fullCourseInventoryEntries: FullCourseInventoryEntry[] = ${json(records.inventoryEntries)};

export const fullCourseChapterBundles: ChapterContentBundle[] = ${json(records.chapterBundles)};

export const fullCourseQuestionsByTopicId = fullCourseQuestions.reduce<Record<string, Question[]>>((byTopicId, question) => {
  byTopicId[question.topicId] = [...(byTopicId[question.topicId] ?? []), question];
  return byTopicId;
}, {});

export const fullCourseLessonBlocksByTopicId = fullCourseLessonBlocks.reduce<Record<string, LessonBlock[]>>((byTopicId, lesson) => {
  byTopicId[lesson.topicId] = [...(byTopicId[lesson.topicId] ?? []), lesson];
  return byTopicId;
}, {});

export const fullCourseWorkedExamplesByTopicId = fullCourseWorkedExamples.reduce<Record<string, WorkedExample[]>>((byTopicId, example) => {
  byTopicId[example.topicId] = [...(byTopicId[example.topicId] ?? []), example];
  return byTopicId;
}, {});

export const fullCoursePracticeSetsByTopicId = fullCoursePracticeSets.reduce<Record<string, PracticeSet[]>>((byTopicId, practiceSet) => {
  byTopicId[practiceSet.topicId] = [...(byTopicId[practiceSet.topicId] ?? []), practiceSet];
  return byTopicId;
}, {});
`;
}

function renderChunkedArrayExport(name, typeName, items, chunkSize = 200) {
  const pushes = [];
  for (let index = 0; index < items.length; index += chunkSize) {
    pushes.push(
      `${name}.push(...(${json(items.slice(index, index + chunkSize))} as ${typeName}[]));`
    );
  }

  return `export const ${name}: ${typeName}[] = [];
${pushes.join("\n")}
`;
}

function renderCourseIndex(records) {
  const searchIndex = records.inventoryEntries.map((entry) => ({
    id: entry.leafKey,
    leafKey: entry.leafKey,
    topicId: entry.topicId,
    chapterCode: entry.chapterCode,
    code: entry.code,
    title: entry.title,
    contentType: entry.contentType,
    widgetKey: entry.widgetKey,
    qualityStatus: entry.qualityStatus
  }));
  const bossFightIndex = records.bossFights.map((fight) => ({
    id: fight.id,
    key: fight.key,
    topicId: fight.topicId,
    title: fight.title,
    description: fight.description,
    questionCount: fight.questionIds.length,
    timeLimitSeconds: fight.timeLimitSeconds,
    passingScorePercent: fight.passingScorePercent
  }));

  return `import type { BossFight, Chapter, ContentQualityStatus, Topic } from "./types";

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

export interface BossFightIndexEntry {
  id: string;
  key: string;
  topicId: string;
  title: string;
  description: string;
  questionCount: number;
  timeLimitSeconds: number;
  passingScorePercent: number;
}

export const fullCourseChapters: Chapter[] = ${json(records.chapters)};

export const fullCourseTopics: Topic[] = ${json(records.topics)};

export const fullCourseSearchIndex: CourseSearchIndexEntry[] = ${json(searchIndex)};

export const fullCourseBossFightIndex: BossFightIndexEntry[] = ${json(bossFightIndex)};

export const fullCourseBossFights: BossFight[] = ${json(records.bossFights)};
`;
}

function renderCourseShellIndex(records) {
  const bossFightIndex = records.bossFights.map((fight) => ({
    id: fight.id,
    key: fight.key,
    topicId: fight.topicId,
    title: fight.title,
    description: fight.description,
    questionCount: fight.questionIds.length,
    timeLimitSeconds: fight.timeLimitSeconds,
    passingScorePercent: fight.passingScorePercent
  }));

  return `import type { Chapter, Topic } from "./types";

export interface BossFightIndexEntry {
  id: string;
  key: string;
  topicId: string;
  title: string;
  description: string;
  questionCount: number;
  timeLimitSeconds: number;
  passingScorePercent: number;
}

export const fullCourseChapters: Chapter[] = ${json(records.chapters)};

export const fullCourseTopics: Topic[] = ${json(records.topics)};

export const fullCourseBossFightIndex: BossFightIndexEntry[] = ${json(bossFightIndex)};
`;
}

function renderCourseSearchIndex(records) {
  const searchIndex = records.inventoryEntries.map((entry) => ({
    id: entry.leafKey,
    leafKey: entry.leafKey,
    topicId: entry.topicId,
    chapterCode: entry.chapterCode,
    code: entry.code,
    title: entry.title,
    contentType: entry.contentType,
    widgetKey: entry.widgetKey,
    qualityStatus: entry.qualityStatus
  }));

  return `import type { ContentQualityStatus } from "./types";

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

export const fullCourseSearchIndex: CourseSearchIndexEntry[] = ${json(searchIndex)};
`;
}

function renderChapterBundle(bundle) {
  return `import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = ${json(bundle)};
`;
}

function renderChapterBundleIndex(bundles) {
  const cases = bundles
    .map(
      (bundle) =>
        `    case "${bundle.chapter.code}": return import("./${bundle.chapter.code}").then((module) => module.chapterContentBundle);`
    )
    .join("\n");
  return `import type { ChapterContentBundle } from "../types";

export async function loadChapterContentBundle(chapterCode: string): Promise<ChapterContentBundle> {
  switch (chapterCode) {
${cases}
    default: return import("./A1").then((module) => module.chapterContentBundle);
  }
  }
  `;
}

function authoredOverlayFor(entry) {
  return (
    A1_AUTHORED_OVERLAYS[entry.leafKey] ??
    A2_AUTHORED_OVERLAYS[entry.leafKey] ??
    A3_AUTHORED_OVERLAYS[entry.leafKey] ??
    A4_AUTHORED_OVERLAYS[entry.leafKey] ??
    A5_AUTHORED_OVERLAYS[entry.leafKey] ??
    C1_AUTHORED_OVERLAYS[entry.leafKey] ??
    C2_AUTHORED_OVERLAYS[entry.leafKey] ??
    C3_AUTHORED_OVERLAYS[entry.leafKey] ??
    C4_AUTHORED_OVERLAYS[entry.leafKey] ??
    C5_AUTHORED_OVERLAYS[entry.leafKey] ??
    C6_AUTHORED_OVERLAYS[entry.leafKey] ??
    C7_AUTHORED_OVERLAYS[entry.leafKey] ??
    C8_AUTHORED_OVERLAYS[entry.leafKey] ??
    C9_AUTHORED_OVERLAYS[entry.leafKey] ??
    C10_AUTHORED_OVERLAYS[entry.leafKey] ??
    R1_AUTHORED_OVERLAYS[entry.leafKey]
  );
}

function beginnerLessonBody(entry, authoredBody) {
  const profile = chapterProfile(entry.chapterCode);
  const baseBody = (authoredBody ?? lessonBody(entry)).trim();
  return [
    `What this means:\n${baseBody}`,
    `Why this matters:\n${chapterPurpose(entry.chapterCode)}`,
    `How to use it:\n${typeUseGuide(entry.contentType)} ${profile.method}`,
    `Small example to anchor it:\n${chapterMicroExample(entry.chapterCode)}`,
    `Common trap:\n${profile.trap}`,
    `Before you practise:\nSay the idea back in plain English, write the formal anchor ${renderableAnchor(profile.formalAnchor)}, then try the worked example without looking at the solution steps.`
  ].join("\n\n");
}

function lessonBody(entry) {
  const profile = chapterProfile(entry.chapterCode);
  const lead =
    {
      definition:
        "A definition tells you exactly what an object is and which conditions must be true before the word can be used.",
      theorem:
        "A theorem is a tool with hypotheses and a conclusion. You can only use it after checking the hypotheses.",
      proof:
        "A proof explains why a statement follows from earlier facts. The important part is the chain of reasons, not just the final line.",
      computation:
        "A computation is a repeatable method. Set up the notation first, then carry out the algebra one small step at a time.",
      application:
        "An application starts by translating words, diagrams, or graphs into mathematical objects before using a rule."
    }[entry.contentType] ??
    "This lesson introduces a course idea and how it is used in problems.";

  return `${lead} The focus here is ${entry.description} The formal anchor is ${renderableAnchor(profile.formalAnchor)}.`;
}

function typeUseGuide(contentType) {
  return {
    definition:
      "First identify each object in the definition, then check every condition before using the word.",
    theorem:
      "Separate the hypotheses from the conclusion. In an exam answer, name the theorem only after the hypotheses have been verified.",
    proof:
      "Write the starting assumption, the reason for each transformation, and the final conclusion as a connected chain.",
    computation:
      "Write the target quantity, substitute cleanly, and simplify only after the setup is correct.",
    application:
      "Translate the situation into variables, equations, vectors, or a graph before trying to calculate."
  }[contentType];
}

function chapterPurpose(chapterCode) {
  const purposes = {
    A0: "This reference chapter explains how the course material is organised, how answer conventions work, and how to use Maple-style support locally without depending on it for reasoning.",
    A1: "Vectors are the language for quantities with direction. Later algebra, geometry, planes, projections, and physics-style problems all assume you can move between pictures and components.",
    A2: "Vector geometry turns lines, planes, distances, angles, areas, and volumes into dot and cross product calculations.",
    A3: "Complex numbers let algebra and geometry work together. Polar and exponential forms make multiplication, powers, roots, and trigonometric identities much easier.",
    A4: "Linear systems are the course's first systematic way to solve many equations at once and to recognise when a problem has one solution, no solution, or infinitely many solutions.",
    A5: "Matrices package linear transformations and systems into arithmetic. Determinants and inverses tell you when that arithmetic is reversible.",
    C0: "This reference chapter sets notation and study workflow for calculus so limits, derivatives, and integrals use consistent symbols from the beginning.",
    C1: "Functions, domains, inequalities, and trigonometry are the grammar of calculus. Most later errors come from skipping these prerequisites.",
    C2: "Limits describe behaviour near a point or far away. They are the foundation for continuity, derivatives, asymptotes, and improper integrals.",
    C3: "Continuity allows graph intuition to become theorem-based reasoning, especially for existence results such as the intermediate value theorem.",
    C4: "Differentiation measures instantaneous change. It connects symbolic rules, tangent lines, rates, and local behaviour of graphs.",
    C5: "The mean value theorem and derivative applications turn differentiation into a problem-solving engine for inequalities, optimisation, curve behaviour, and approximations.",
    C6: "Inverse functions reverse a relationship. Understanding their domains and derivatives is essential for logarithms, inverse trig, and change-of-variable reasoning.",
    C7: "Curve sketching combines everything known about a function into a readable graph, including Cartesian, parametric, and polar descriptions.",
    C8: "Integration accumulates quantities. The chapter connects area, antiderivatives, substitution, parts, improper integrals, and functions defined by integrals.",
    C9: "Logarithms and exponentials are inverse growth models. Their laws, derivatives, and integrals appear throughout calculus applications.",
    C10: "Hyperbolic functions behave like exponential versions of trigonometry. Their identities and inverses are useful when circular trig analogies are not appropriate.",
    R1: "Revision problems train topic recognition under exam conditions. The aim is to classify the problem, choose the correct course technique, and check the answer form."
  };

  return purposes[chapterCode] ?? purposes.R1;
}

function chapterMicroExample(chapterCode) {
  const examples = {
    A0: "If a selected answer gives $2\\sqrt{3}$, use it to check your final form after you have written your own method.",
    A1: "If $\\mathbf{v}=(3,4)$, the vector is the ordered pair and its magnitude is $\\|\\mathbf{v}\\|=5$.",
    A2: "For a line through $\\mathbf{a}$ with direction $\\mathbf{d}$, start with $\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}$ before substituting points.",
    A3: "For $z=1+i$, write $|z|=\\sqrt2$ and $\\arg z=\\pi/4$ before using powers or roots.",
    A4: "A row-reduced augmented matrix with a row $(0,0\\mid 3)$ means the system is inconsistent.",
    A5: "A $2\\times2$ matrix with determinant $0$ has no inverse, so do not start an inverse calculation until that test is passed.",
    C0: "If a problem writes $f'(a)$, read it as the derivative evaluated at the input $a$, not as a new unrelated function.",
    C1: "For $f(x)=\\sqrt{x-2}$, the domain starts from the condition $x-2\\ge0$, so $x\\ge2$.",
    C2: "For $\\lim_{x\\to2}(x^2+1)$, continuity lets you substitute $x=2$ and get $5$.",
    C3: "If $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$, the intermediate value theorem guarantees a zero between $a$ and $b$.",
    C4: "For $f(x)=x^2$, the derivative $f'(x)=2x$ gives tangent slope $6$ at $x=3$.",
    C5: "On a closed interval, an optimisation problem checks endpoints and all interior critical points before choosing the largest or smallest value.",
    C6: "The graph of $f^{-1}$ is the graph of $f$ reflected in the line $y=x$, but only after $f$ is one-to-one on the chosen domain.",
    C7: "A useful sketch table records domain, intercepts, asymptotes, signs of $f'$, and signs of $f''$ before drawing.",
    C8: "The definite integral $\\int_a^b f(x)\\,dx$ is signed accumulation; split at zeros if the question asks for total geometric area.",
    C9: "Before using $\\ln(ab)=\\ln a+\\ln b$, check that $a>0$ and $b>0$.",
    C10: "Use $\\cosh x=(e^x+e^{-x})/2$ and $\\sinh x=(e^x-e^{-x})/2$ to verify identities from first principles.",
    R1: "If a revision question mixes algebra and calculus, first label the topic, then write the matching rule before calculating."
  };

  return examples[chapterCode] ?? examples.R1;
}

function workedSteps(entry) {
  const profile = chapterProfile(entry.chapterCode);
  return [
    `Identify the target as a ${entry.contentType} task and write the quantity or statement you need to find.`,
    `Write the formal anchor first: ${renderableAnchor(profile.formalAnchor)}.`,
    profile.method,
    `Carry out the algebra or reasoning one line at a time, checking every condition from the lesson.`,
    `Exam check: ${profile.examMove}`
  ];
}

function beginnerExamplePrompt(entry, authoredPrompt) {
  const prompt =
    authoredPrompt ??
    `Handle this ${entry.label.toLowerCase() || "study"} task: ${entry.description}`;
  return `Goal: ${prompt} Read the question for the target object first, then use the steps to see how the method is built.`;
}

function beginnerWorkedSteps(entry, authoredSteps) {
  const profile = chapterProfile(entry.chapterCode);
  const coreSteps = authoredSteps ?? workedSteps(entry);
  return [
    `Read the problem and identify the chapter idea: ${entry.description}`,
    `Write the formal anchor before calculating: ${renderableAnchor(profile.formalAnchor)}.`,
    "Pause before calculating: check dimensions, domains, signs, hypotheses, or endpoints so the method is valid.",
    ...coreSteps,
    "Explain the result in one sentence so the calculation is tied back to the original question.",
    `Check the final line against the common trap: ${profile.trap}`
  ];
}

function beginnerExampleConclusion(entry) {
  const profile = chapterProfile(entry.chapterCode);
  return `The exam move is to ${profile.examMove.charAt(0).toLowerCase()}${profile.examMove.slice(1)} You should now be able to explain why the method applies, not just copy the final answer.`;
}

function solution(entry, kind = "typed") {
  const profile = chapterProfile(entry.chapterCode);
  const answerMode = kind === "free-form-latex" ? "typed Maple-style" : kind;
  return `Use ${entry.code} as a ${entry.contentType} study unit: ${entry.description} Start from ${renderableAnchor(profile.formalAnchor)}, apply the course technique (${profile.method}), and avoid the common trap: ${profile.trap}. This ${answerMode} response is exam-style because it requires the formal condition and the computation or proof role, not just recognition.`;
}

function renderableAnchor(anchor) {
  return /[\\^_=]|\\b(?:lim|int|frac|mathbf|mathbb|det|ln|cosh|sinh)\\b/.test(anchor)
    ? `$${anchor}$`
    : anchor;
}

function correctOption(entry, questionIndex) {
  const profile = chapterProfile(entry.chapterCode);
  const options = [
    `Use it as a ${entry.contentType} unit: ${entry.description}`,
    `Check the hypotheses, notation, and target quantity from ${entry.section} before calculating.`,
    `Apply the course technique: ${profile.method}`,
    `Avoid the common trap: ${profile.trap}`,
    `Use the exam move: ${profile.examMove}`
  ];
  return options[questionIndex % options.length];
}

function qualityStatusFor(entry) {
  if (entry.chapterCode === "A0" || entry.chapterCode === "C0") {
    return "reviewed-reference";
  }

  return "exam-ready";
}

function requiredNonMcqCount(priority) {
  if (priority === 1) return 3;
  if (priority === 2) return 2;
  return 1;
}

function chapterProfile(chapterCode) {
  const profiles = {
    A0: {
      formalAnchor: "course structure and notation",
      method:
        "Use the problem markers, Maple expectations, and selected answers as study logistics.",
      trap: "Treating source logistics as examinable theory instead of workflow guidance.",
      examMove:
        "Use the references to choose representative practice and verify answers."
    },
    A1: {
      formalAnchor: "\\mathbf{u}+\\mathbf{v}",
      method:
        "Resolve vectors into components, perform the operation, then interpret magnitude or direction geometrically.",
      trap: "Confusing a vector with its magnitude.",
      examMove:
        "Translate the geometric statement into component arithmetic before simplifying."
    },
    A2: {
      formalAnchor: "\\mathbf{r}=\\mathbf{a}+\\lambda\\mathbf{d}",
      method:
        "Choose a point and direction or normal vector, then use dot/cross products for distance, area, or orientation.",
      trap: "Using a line direction vector where a plane normal is required.",
      examMove: "State the line or plane equation before substituting coordinates."
    },
    A3: {
      formalAnchor: "z=r(\\cos\\theta+i\\sin\\theta)=re^{i\\theta}",
      method:
        "Move between Cartesian, polar, and exponential forms; use modulus and argument rules before expanding.",
      trap: "Forgetting that arguments are multi-valued modulo 2\\pi.",
      examMove: "Convert to polar/exponential form for powers, roots, and loci."
    },
    A4: {
      formalAnchor: "Ax=b",
      method:
        "Write the augmented matrix, row-reduce systematically, then read consistency and parameters.",
      trap: "Declaring no solution before checking the final row condition.",
      examMove: "Show row operations clearly and classify the solution set."
    },
    A5: {
      formalAnchor: "\\det A\\ne 0\\iff A^{-1}\\text{ exists}",
      method:
        "Use matrix arithmetic, determinant tests, and inverse formulae with dimensions checked first.",
      trap: "Multiplying matrices in an invalid order.",
      examMove: "Check dimensions and determinant conditions before computing."
    },
    C0: {
      formalAnchor: "calculus notation and answer conventions",
      method:
        "Use source references, selected answers, and notation conventions as a study workflow.",
      trap: "Treating answer tables as a substitute for worked reasoning.",
      examMove:
        "Use selected answers to check the final form after completing the method."
    },
    C1: {
      formalAnchor: "f:D\\to\\mathbb{R}",
      method:
        "Identify the domain, algebraic restrictions, signs, and elementary-function rules.",
      trap: "Solving an inequality without checking interval signs.",
      examMove:
        "Write the domain and critical points before manipulating the expression."
    },
    C2: {
      formalAnchor: "\\lim_{x\\to a}f(x)=L",
      method:
        "Simplify the expression, compare one-sided behaviour, and use epsilon-delta structure where required.",
      trap: "Substituting into a discontinuous expression without simplification.",
      examMove:
        "State whether the limit is two-sided, one-sided, infinite, or does not exist."
    },
    C3: {
      formalAnchor: "f\\text{ continuous at }a",
      method:
        "Check value, limit, and equality; use IVT or extreme-value conditions only on the correct interval.",
      trap: "Applying IVT without continuity on a closed interval.",
      examMove: "Name the theorem and verify its hypotheses before using it."
    },
    C4: {
      formalAnchor: "f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}{h}",
      method:
        "Choose the derivative rule, compute cleanly, and interpret the derivative in context.",
      trap: "Differentiating a composite function without the chain rule.",
      examMove: "State the rule and simplify before evaluating at a point."
    },
    C5: {
      formalAnchor: "f'(c)=\\frac{f(b)-f(a)}{b-a}",
      method:
        "Verify theorem hypotheses, analyse derivative signs, and translate optimisation conditions.",
      trap: "Using Rolle or MVT when differentiability fails.",
      examMove: "Check endpoints, critical points, and theorem conditions explicitly."
    },
    C6: {
      formalAnchor: "(f^{-1})'(y)=\\frac{1}{f'(x)}",
      method:
        "Restrict to one-to-one intervals and relate inverse values through the original function.",
      trap: "Forgetting the domain restriction for inverse trig functions.",
      examMove: "Show one-to-one behaviour before differentiating an inverse."
    },
    C7: {
      formalAnchor: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
      method:
        "Combine domain, intercepts, asymptotes, derivative signs, and concavity into a coherent sketch.",
      trap: "Sketching from a graph shape without derivative evidence.",
      examMove: "Build a sign/feature table before drawing the curve."
    },
    C8: {
      formalAnchor: "\\int_a^b f(x)\\,dx",
      method: "Choose FTC, substitution, parts, or comparison before integrating.",
      trap: "Forgetting constants, limits, or convergence checks.",
      examMove: "Name the integration technique and check endpoints or improper limits."
    },
    C9: {
      formalAnchor: "\\ln x\\text{ and }e^x\\text{ are inverses}",
      method:
        "Use log laws and inverse relationships before differentiating or solving.",
      trap: "Applying log laws outside their domains.",
      examMove: "Check positivity/domain before simplifying logarithms."
    },
    C10: {
      formalAnchor: "\\cosh^2x-\\sinh^2x=1",
      method:
        "Use exponential definitions to derive identities, derivatives, integrals, and inverses.",
      trap: "Copying circular trig signs into hyperbolic identities.",
      examMove: "Rewrite in exponentials when an identity or inverse form is unclear."
    },
    R1: {
      formalAnchor: "mixed prerequisite technique",
      method:
        "Identify the topic, choose the matching course technique, and complete the calculation under exam timing.",
      trap: "Jumping to a memorised method before classifying the problem.",
      examMove:
        "Classify, solve, check conditions, and compare with selected-answer form."
    }
  };

  return profiles[chapterCode] ?? profiles.R1;
}

function latexAnchor(entry) {
  if (entry.contentType === "definition") {
    return "x\\in\\mathbb{R}";
  }
  if (entry.contentType === "theorem") {
    return "P\\Rightarrow Q";
  }
  if (entry.contentType === "proof") {
    return "\\therefore Q";
  }
  if (entry.contentType === "application") {
    return "model\\to result";
  }
  return "answer";
}

function widgetKeyFor(entry) {
  const text = `${entry.section} ${entry.description}`.toLowerCase();
  if (entry.chapterCode === "R1") return "revision-gauntlet";
  if (text.includes("maple")) return "maple-sandbox";
  if (text.includes("scalar triple") || text.includes("volume"))
    return "scalar-triple-volume";
  if (text.includes("point-plane") || text.includes("point plane distance"))
    return "point-plane-distance";
  if (text.includes("line") || text.includes("plane")) return "line-plane-explorer";
  if (
    text.includes("complex") ||
    text.includes("argand") ||
    text.includes("binomial") ||
    text.includes("induction")
  )
    return "complex-roots-loci";
  if (
    text.includes("gaussian") ||
    text.includes("elimination") ||
    text.includes("linear system") ||
    text.includes("row-reduction") ||
    text.includes("row reduction") ||
    text.includes("parameter")
  )
    return "parameter-gaussian-trainer";
  if (text.includes("matrix") || text.includes("determinant"))
    return "matrix-inverse-determinant";
  if (
    text.includes("inequal") ||
    text.includes("absolute") ||
    text.includes("function") ||
    text.includes("trig")
  )
    return "function-inequality-refresher";
  if (
    text.includes("continuous") ||
    text.includes("intermediate value") ||
    text.includes("maximum-minimum")
  )
    return "continuity-ivt";
  if (text.includes("limit")) return "limit-explorer";
  if (text.includes("implicit")) return "implicit-differentiation";
  if (text.includes("related rates")) return "related-rates";
  if (text.includes("tangent") || text.includes("derivative")) return "secant-tangent";
  if (
    text.includes("mean value") ||
    text.includes("stationary") ||
    text.includes("critical") ||
    text.includes("l'hopital") ||
    text.includes("error")
  )
    return "mvt-optimization";
  if (text.includes("inverse")) return "inverse-function";
  if (text.includes("curve") || text.includes("parametric") || text.includes("polar"))
    return "curve-sketching";
  if (
    text.includes("integral") ||
    text.includes("integration") ||
    text.includes("riemann")
  )
    return text.includes("riemann") ? "riemann-sum" : "integration-technique";
  if (text.includes("logarith") || text.includes("exponential")) return "log-exp";
  if (text.includes("hyperbolic") || text.includes("catenary")) return "hyperbolic";
  if (entry.interactivityCandidate === "plot") return "function-inequality-refresher";
  if (entry.interactivityCandidate === "drag") return "line-plane-explorer";
  if (entry.interactivityCandidate === "step-fill") return "proof-step-fill";
  return "active-recall";
}

function requiredWidgetKeysForChapter(chapterCode) {
  const required = {
    A1: ["line-plane-explorer", "scalar-triple-volume"],
    A2: ["line-plane-explorer", "scalar-triple-volume", "point-plane-distance"],
    A3: ["complex-roots-loci"],
    A4: ["parameter-gaussian-trainer"],
    A5: ["matrix-inverse-determinant"],
    C1: ["function-inequality-refresher"],
    C2: ["limit-explorer"],
    C3: ["continuity-ivt"],
    C4: ["secant-tangent", "implicit-differentiation"],
    C5: ["mvt-optimization", "related-rates"],
    C6: ["inverse-function"],
    C7: ["curve-sketching"],
    C8: ["integration-technique", "riemann-sum"],
    C9: ["log-exp"],
    C10: ["hyperbolic"],
    R1: ["revision-gauntlet"]
  };

  return required[chapterCode] ?? [];
}

function lessonKind(contentType) {
  if (contentType === "definition") return "definition";
  if (contentType === "theorem") return "theorem";
  if (contentType === "proof") return "proof";
  if (contentType === "application") return "application";
  return "computation";
}

function questionCount(priority) {
  if (priority === 1) return 5;
  if (priority === 2) return 3;
  return 2;
}

function sourceRef(sectionCode, code) {
  return {
    sourceId: "math1a-notes",
    sourceFile: "content/raw/math1a-course-notes.md",
    sectionCode,
    note: code
  };
}

function summariseChapter(chapter) {
  const core = chapter.entries
    .slice(0, 3)
    .map((entry) => entry.description)
    .join(" ");
  return core.length > 240 ? `${core.slice(0, 237)}...` : core;
}

function stripCode(value) {
  return value.replace(/^[A-Z][0-9]+\.?\s+/, "");
}

function widgetTitle(widgetKey) {
  const titles = {
    "active-recall": "Active Recall Checkpoint",
    "complex-roots-loci": "Complex Roots and Loci Lab",
    "continuity-ivt": "Continuity Classifier and IVT Visualiser",
    "curve-sketching": "Curve Sketching Lab",
    "function-inequality-refresher": "Functions and Inequality Refresher",
    hyperbolic: "Hyperbolic Visualiser",
    "implicit-differentiation": "Implicit Differentiation Walk-through",
    "integration-technique": "Integration Technique Trainer",
    "inverse-function": "Inverse Function Visualiser",
    "line-plane-explorer": "Line and Plane Explorer",
    "limit-explorer": "Limit Explorer",
    "log-exp": "Log and Exponential Visualiser",
    "maple-sandbox": "Maple-Style Command Sandbox",
    "matrix-inverse-determinant": "Inverse and Determinant Trainer",
    "mvt-optimization": "MVT and Optimisation Explorer",
    "parameter-gaussian-trainer": "Parameter System and Gaussian Elimination Trainer",
    "point-plane-distance": "Point-Plane Distance Lab",
    "proof-step-fill": "Proof Step-Fill Trainer",
    "related-rates": "Related Rates Scenario",
    "revision-gauntlet": "Revision Gauntlet",
    "riemann-sum": "Riemann Sum Lab",
    "scalar-triple-volume": "Scalar Triple Product and Volume Lab",
    "secant-tangent": "Secant to Tangent Explorer"
  };

  return titles[widgetKey] ?? widgetKey.replaceAll("-", " ");
}

function shortTitle(value) {
  const title = value.replace(/[.;:].*$/, "").trim();
  return title.length > 84 ? `${title.slice(0, 81)}...` : title;
}

function chapterOrder(chapterCode) {
  const chapterNumber = {
    A0: 1,
    A1: 2,
    A2: 3,
    A3: 4,
    A4: 5,
    A5: 6,
    C0: 7,
    C1: 8,
    C2: 9,
    C3: 10,
    C4: 11,
    C5: 12,
    C6: 13,
    C7: 14,
    C8: 15,
    C9: 16,
    C10: 17,
    R1: 18
  }[chapterCode];
  return chapterNumber ?? 99;
}

function uuid(prefix, index) {
  return `${String(prefix).padStart(8, "0")}-0000-4000-8000-${String(index).padStart(12, "0")}`;
}

function json(value) {
  return JSON.stringify(value, null, 2);
}

async function writeFormattedTypescript(path, source, prettierConfig) {
  writeFileSync(
    path,
    await format(source, { ...prettierConfig, parser: "typescript" }),
    "utf8"
  );
}
