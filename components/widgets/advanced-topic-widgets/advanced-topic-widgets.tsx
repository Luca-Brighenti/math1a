"use client";

import { CheckCircle2, Sigma } from "lucide-react";
import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import { Button } from "@/components/ui/button";
import {
  classifyLinearSystemParameter,
  complexRoots,
  cosh,
  determinant2x2,
  hyperbolicIdentityError,
  inverse2x2,
  inverseDerivative,
  linePoint,
  mvtTangentSlopeForSquare,
  planePoint,
  pointPlaneDistance,
  roundTo,
  scalarTripleProduct,
  sinh,
  tanh,
  type Matrix2x2,
  type Point2D,
  type Vector3D
} from "@/lib/widgets/calculations";
import { FunctionPlotPanel } from "../shared/function-plot-panel";
import { SliderField, WidgetFrame, useWidgetXp } from "../shared/widget-frame";

type VectorGeometryVariant =
  | "line-plane-explorer"
  | "scalar-triple-volume"
  | "point-plane-distance";

export function VectorGeometryLab({
  variant = "line-plane-explorer"
}: {
  variant?: VectorGeometryVariant;
}) {
  if (variant === "scalar-triple-volume") {
    return <ScalarTripleProductLab />;
  }

  if (variant === "point-plane-distance") {
    return <PointPlaneDistanceLab />;
  }

  return <LinePlaneExplorer />;
}

function LinePlaneExplorer() {
  const [t, setT] = React.useState(0.5);
  const [u, setU] = React.useState(0.5);
  const [v, setV] = React.useState(0.5);
  const basePoint = { x: 1, y: -1, z: 0 };
  const lineDirection = { x: 2, y: 1, z: 1 };
  const planeBase = { x: 0, y: 0, z: 1 };
  const firstPlaneDirection = { x: 1, y: 0, z: 1 };
  const secondPlaneDirection = { x: 0, y: 1, z: -1 };
  const pointOnLine = linePoint(basePoint, lineDirection, t);
  const pointOnPlane = planePoint(
    planeBase,
    firstPlaneDirection,
    secondPlaneDirection,
    u,
    v
  );
  const completed = Math.abs(t - 1.5) <= 0.05;
  const xp = useWidgetXp("line-plane-explorer", 15);

  return (
    <WidgetFrame
      challenge="Set the line parameter to 1.5 and compare the resulting point with the plane point."
      completed={completed}
      explain={
        <p>
          A line is <InlineMath latex="p+t d" /> and a plane is{" "}
          <InlineMath latex="p+s u+t v" />. The parameters are the coordinates inside
          the span, so membership questions become solving for those parameters.
        </p>
      }
      onAwardXp={xp.award}
      title="Line and Plane Explorer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <VectorBoard
          points={[
            { label: "line", point: pointOnLine },
            { label: "plane", point: pointOnPlane }
          ]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Line parameter t"
            max={2}
            min={-1}
            onChange={setT}
            value={t}
          />
          <SliderField
            label="Plane parameter s"
            max={2}
            min={-1}
            onChange={setU}
            value={u}
          />
          <SliderField
            label="Plane parameter r"
            max={2}
            min={-1}
            onChange={setV}
            value={v}
          />
          <MathBlock latex={`\\ell(t)=(${formatVector(pointOnLine)})`} />
          <MathBlock latex={`\\Pi(s,r)=(${formatVector(pointOnPlane)})`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

function ScalarTripleProductLab() {
  const [height, setHeight] = React.useState(1.2);
  const first = { x: 2, y: 0, z: 0 };
  const second = { x: 0, y: 1.5, z: 0 };
  const third = { x: 0.4, y: 0.2, z: height };
  const signedVolume = scalarTripleProduct(first, second, third);
  const volume = Math.abs(signedVolume);
  const completed = volume >= 6;
  const xp = useWidgetXp("scalar-triple-volume", 15);

  return (
    <WidgetFrame
      challenge="Raise the third vector until the parallelepiped volume is at least 6."
      completed={completed}
      explain={
        <p>
          The scalar triple product <InlineMath latex="a\\cdot(b\\times c)" /> is signed
          volume. Its absolute value is the volume of the parallelepiped spanned by the
          three vectors.
        </p>
      }
      onAwardXp={xp.award}
      title="Scalar Triple Product and Volume"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <VectorBoard
          points={[
            { label: "a", point: first },
            { label: "b", point: second },
            { label: "c", point: third }
          ]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Height component of c"
            max={3}
            min={0}
            onChange={setHeight}
            step={0.1}
            value={height}
          />
          <MathBlock latex={`a\\cdot(b\\times c)=${roundTo(signedVolume)}`} />
          <MathBlock latex={`V=|a\\cdot(b\\times c)|=${roundTo(volume)}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

function PointPlaneDistanceLab() {
  const [x, setX] = React.useState(5);
  const point = { x, y: 1, z: 1 };
  const planePointValue = { x: 4, y: 0, z: 0 };
  const normal = { x: 1, y: 2, z: -1 };
  const distance = pointPlaneDistance(point, planePointValue, normal);
  const completed = distance >= 1.8;
  const xp = useWidgetXp("point-plane-distance", 15);

  return (
    <WidgetFrame
      challenge="Move the point until its perpendicular distance from the plane is at least 1.8."
      completed={completed}
      explain={
        <p>
          For plane <InlineMath latex="n\\cdot(x-a)=0" />, distance is{" "}
          <InlineMath latex="\\frac{|n\\cdot(p-a)|}{\\|n\\|}" />. The numerator is the
          normal component of the displacement from the plane.
        </p>
      }
      onAwardXp={xp.award}
      title="Point-Plane Distance Lab"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <VectorBoard points={[{ label: "P", point }]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Point x-coordinate"
            max={8}
            min={-1}
            onChange={setX}
            value={x}
          />
          <MathBlock latex="\\Pi:x+2y-z=4" />
          <MathBlock latex={`d(P,\\Pi)=${roundTo(distance)}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

export function ComplexRootsLociLab() {
  const [radius, setRadius] = React.useState(8);
  const [argument, setArgument] = React.useState(Math.PI / 2);
  const [degree, setDegree] = React.useState(3);
  const roots = complexRoots(radius, argument, degree);
  const completed = degree >= 4 && radius >= 8;
  const xp = useWidgetXp("complex-roots-loci", 15);

  return (
    <WidgetFrame
      challenge="Show at least four roots and use a modulus of 8 or more."
      completed={completed}
      explain={
        <p>
          Solving <InlineMath latex="z^n=re^{i\\theta}" /> gives roots with modulus{" "}
          <InlineMath latex="r^{1/n}" /> and arguments{" "}
          <InlineMath latex="(\\theta+2k\\pi)/n" />. Equal argument gaps create the
          regular polygon in the Argand plane.
        </p>
      }
      onAwardXp={xp.award}
      title="Complex Roots and Loci Lab"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <ArgandBoard points={roots} radius={2.5} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Modulus r"
            max={16}
            min={1}
            onChange={setRadius}
            step={1}
            value={radius}
          />
          <SliderField
            label="Argument theta"
            max={Math.PI * 2}
            min={0}
            onChange={setArgument}
            value={argument}
          />
          <SliderField
            label="Root degree n"
            max={6}
            min={2}
            onChange={(value) => setDegree(Math.round(value))}
            step={1}
            value={degree}
          />
          <MathBlock
            latex={`z^${degree}=${roundTo(radius)}e^{${roundTo(argument)}i}`}
          />
        </div>
      </div>
    </WidgetFrame>
  );
}

export function ParameterGaussianTrainer() {
  const [parameter, setParameter] = React.useState(0);
  const [stepIndex, setStepIndex] = React.useState(0);
  const status = classifyLinearSystemParameter(parameter);
  const determinant = 1 - parameter;
  const completed = Math.abs(parameter - 1) <= 0.05 && stepIndex >= 3;
  const xp = useWidgetXp("parameter-gaussian-trainer", 15);
  const steps = [
    "Write the augmented matrix.",
    "Use R2 <- R2 - k R1.",
    "Inspect the second row.",
    "Classify unique versus infinitely many solutions."
  ];

  return (
    <WidgetFrame
      challenge="Find the parameter value that creates infinitely many solutions, then complete the row-reduction checks."
      completed={completed}
      explain={
        <p>
          Parameter systems are solved by row reduction plus case splitting. Pivots give
          uniqueness; a zero row with a matching right side gives infinitely many
          solutions; a zero row with a non-zero right side gives inconsistency.
        </p>
      }
      onAwardXp={xp.award}
      title="Parameter System and Gaussian Elimination Trainer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-md border border-border bg-white p-4">
          <MathBlock latex="\\begin{cases}x+y=2\\\\kx+y=k+1\\end{cases}" />
          <MathBlock
            latex={`\\det\\begin{pmatrix}1&1\\\\${roundTo(parameter)}&1\\end{pmatrix}=${roundTo(determinant)}`}
          />
          <p className="mt-3 text-sm">
            Classification: <strong>{status}</strong>
          </p>
          <ol className="mt-3 grid gap-2 text-sm">
            {steps.map((step, index) => (
              <li
                className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2"
                key={step}
              >
                {index < stepIndex ? (
                  <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
                ) : (
                  <span className="size-4 rounded-full border border-border" />
                )}
                {step}
              </li>
            ))}
          </ol>
        </div>
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Parameter k"
            max={2}
            min={-2}
            onChange={setParameter}
            value={parameter}
          />
          <Button
            disabled={stepIndex >= steps.length}
            onClick={() => setStepIndex((value) => Math.min(steps.length, value + 1))}
            type="button"
          >
            Apply next row-reduction check
          </Button>
        </div>
      </div>
    </WidgetFrame>
  );
}

export function MatrixInverseDeterminantTrainer() {
  const [matrix, setMatrix] = React.useState<Matrix2x2>({ a: 2, b: 1, c: 1, d: 2 });
  const determinant = determinant2x2(matrix);
  const inverse = inverse2x2(matrix);
  const completed = Math.abs(determinant) >= 3;
  const xp = useWidgetXp("matrix-inverse-determinant", 15);

  return (
    <WidgetFrame
      challenge="Create a 2 by 2 matrix with determinant at least 3 in absolute value."
      completed={completed}
      explain={
        <p>
          A square matrix is invertible exactly when its determinant is non-zero. For{" "}
          <InlineMath latex="2\\times2" /> matrices,{" "}
          <InlineMath latex="A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}" />
          .
        </p>
      }
      onAwardXp={xp.award}
      title="Matrix Inverse and Determinant Trainer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <MatrixAreaSketch matrix={matrix} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          {(["a", "b", "c", "d"] as const).map((entry) => (
            <SliderField
              key={entry}
              label={`Matrix entry ${entry}`}
              max={4}
              min={-4}
              onChange={(value) =>
                setMatrix((previous) => ({ ...previous, [entry]: value }))
              }
              step={1}
              value={matrix[entry]}
            />
          ))}
          <MathBlock latex={`\\det A=${roundTo(determinant)}`} />
          <MathBlock
            latex={
              inverse
                ? `A^{-1}=\\begin{pmatrix}${roundTo(inverse.a)}&${roundTo(inverse.b)}\\\\${roundTo(inverse.c)}&${roundTo(inverse.d)}\\end{pmatrix}`
                : "A^{-1}\\text{ does not exist}"
            }
          />
        </div>
      </div>
    </WidgetFrame>
  );
}

export function FunctionInequalityRefresher() {
  const [testX, setTestX] = React.useState(0);
  const [center, setCenter] = React.useState(1);
  const polynomialValue = (testX - 1) * (testX + 2);
  const completed = testX >= 2.5 && Math.abs(center - 1) <= 0.05;
  const xp = useWidgetXp("function-inequality-refresher", 15);

  return (
    <WidgetFrame
      challenge="Choose a positive test point for (x-1)(x+2) and centre the absolute-value interval at 1."
      completed={completed}
      explain={
        <p>
          Inequalities are controlled by boundary points. Split the real line at zeros
          or undefined points, test signs on each interval, then write the answer in
          interval notation.
        </p>
      }
      onAwardXp={xp.award}
      title="Function and Inequality Refresher"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel fn="(x-1)(x+2)" xDomain={[-4, 4]} yDomain={[-5, 8]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Test point x"
            max={4}
            min={-4}
            onChange={setTestX}
            value={testX}
          />
          <SliderField
            label="Absolute-value centre a"
            max={3}
            min={-1}
            onChange={setCenter}
            value={center}
          />
          <MathBlock
            latex={`(x-1)(x+2)\\big|_{x=${roundTo(testX)}}=${roundTo(polynomialValue)}`}
          />
          <MathBlock
            latex={`|x-${roundTo(center)}|\\le 2\\Rightarrow x\\in[${roundTo(center - 2)},${roundTo(center + 2)}]`}
          />
        </div>
      </div>
    </WidgetFrame>
  );
}

export function ContinuityIvtVisualiser() {
  const [continuous, setContinuous] = React.useState(true);
  const [rightEndpoint, setRightEndpoint] = React.useState(2);
  const leftValue = -1;
  const rightValue = rightEndpoint ** 2 - 1;
  const bracketsZero = continuous && leftValue <= 0 && rightValue >= 0;
  const completed = bracketsZero && rightEndpoint >= 1.5;
  const xp = useWidgetXp("continuity-ivt", 15);

  return (
    <WidgetFrame
      challenge="Use a continuous graph and an interval whose endpoint values bracket 0."
      completed={completed}
      explain={
        <p>
          The IVT needs continuity on <InlineMath latex="[a,b]" /> and a target value
          between <InlineMath latex="f(a)" /> and <InlineMath latex="f(b)" />. Breaks,
          holes, and jumps invalidate the conclusion.
        </p>
      }
      onAwardXp={xp.award}
      title="Continuity Classifier and IVT Visualiser"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel
          fn={continuous ? "x^2-1" : "1/(x-0.5)"}
          xDomain={[-2, 3]}
          yDomain={[-3, 5]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <Button
            onClick={() => setContinuous((value) => !value)}
            type="button"
            variant={continuous ? "default" : "outline"}
          >
            {continuous ? "Continuous graph" : "Broken graph"}
          </Button>
          <SliderField
            label="Right endpoint b"
            max={3}
            min={0.5}
            onChange={setRightEndpoint}
            value={rightEndpoint}
          />
          <MathBlock
            latex={`f(0)=${leftValue},\\quad f(${roundTo(rightEndpoint)})=${roundTo(rightValue)}`}
          />
          <p className="text-sm">
            IVT conclusion:{" "}
            <strong>{bracketsZero ? "zero guaranteed" : "not guaranteed"}</strong>
          </p>
        </div>
      </div>
    </WidgetFrame>
  );
}

export function MvtOptimisationExplorer() {
  const [c, setC] = React.useState(0.4);
  const secantSlope = 2;
  const tangentSlope = mvtTangentSlopeForSquare(c);
  const completed = Math.abs(tangentSlope - secantSlope) <= 0.05;
  const xp = useWidgetXp("mvt-optimization", 15);

  return (
    <WidgetFrame
      challenge="Move c until the tangent slope equals the secant slope on [0,2]."
      completed={completed}
      explain={
        <p>
          The MVT says some <InlineMath latex="c\\in(a,b)" /> satisfies{" "}
          <InlineMath latex="f'(c)=\\frac{f(b)-f(a)}{b-a}" />. Optimisation then
          combines critical points and endpoints.
        </p>
      }
      onAwardXp={xp.award}
      title="MVT and Optimisation Explorer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel fn="x^2" xDomain={[-0.5, 2.5]} yDomain={[-0.5, 5]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField label="Candidate c" max={2} min={0} onChange={setC} value={c} />
          <MathBlock latex={`\\frac{f(2)-f(0)}{2-0}=${secantSlope}`} />
          <MathBlock latex={`f'(${roundTo(c)})=${roundTo(tangentSlope)}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

export function InverseFunctionVisualiser() {
  const [slope, setSlope] = React.useState(1);
  const inverseSlope = inverseDerivative(slope);
  const completed = slope >= 1.5;
  const xp = useWidgetXp("inverse-function", 15);

  return (
    <WidgetFrame
      challenge="Make the function strictly increasing with slope at least 1.5."
      completed={completed}
      explain={
        <p>
          A one-to-one function has an inverse. The inverse graph is the reflection in{" "}
          <InlineMath latex="y=x" />, and <InlineMath latex="(f^{-1})'(y)=1/f'(x)" />{" "}
          when <InlineMath latex="f'(x)\\ne0" />.
        </p>
      }
      onAwardXp={xp.award}
      title="Inverse Function Visualiser"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel
          fn={`${roundTo(slope)}x+1`}
          xDomain={[-3, 3]}
          yDomain={[-4, 6]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField
            label="Slope m"
            max={3}
            min={0.2}
            onChange={setSlope}
            value={slope}
          />
          <MathBlock latex={`f(x)=${roundTo(slope)}x+1`} />
          <MathBlock latex={`(f^{-1})'(y)=${roundTo(inverseSlope)}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

export function CurveSketchingLab() {
  const [mode, setMode] = React.useState<"cartesian" | "parametric" | "polar">(
    "cartesian"
  );
  const [parameter, setParameter] = React.useState(1);
  const [visited, setVisited] = React.useState(new Set(["cartesian"]));
  const completed = visited.size === 3 && parameter >= 2;
  const xp = useWidgetXp("curve-sketching", 15);
  const fn =
    mode === "cartesian" ? "x^3-3x" : mode === "parametric" ? "sin(x)" : "2*cos(x)";

  function chooseMode(nextMode: "cartesian" | "parametric" | "polar") {
    setMode(nextMode);
    setVisited((previous) => new Set([...previous, nextMode]));
  }

  return (
    <WidgetFrame
      challenge="Visit Cartesian, parametric, and polar modes, then move the parameter to 2."
      completed={completed}
      explain={
        <p>
          Curve sketching combines domain, intercepts, asymptotes, stationary points,
          concavity, and the chosen coordinate description.
        </p>
      }
      onAwardXp={xp.award}
      title="Curve Sketching Lab"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel fn={fn} xDomain={[-4, 4]} yDomain={[-5, 5]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <div className="grid grid-cols-3 gap-2">
            {(["cartesian", "parametric", "polar"] as const).map((item) => (
              <Button
                key={item}
                onClick={() => chooseMode(item)}
                type="button"
                variant={mode === item ? "default" : "outline"}
              >
                {item}
              </Button>
            ))}
          </div>
          <SliderField
            label="Curve parameter"
            max={3}
            min={0}
            onChange={setParameter}
            value={parameter}
          />
          <MathBlock latex={curveLatex(mode, parameter)} />
        </div>
      </div>
    </WidgetFrame>
  );
}

export function IntegrationTechniqueTrainer() {
  const problems = [
    {
      prompt: "\\int 2x\\cos(x^2)\\,dx",
      answer: "substitution",
      solution: "\\text{Let }u=x^2."
    },
    {
      prompt: "\\int x e^x\\,dx",
      answer: "parts",
      solution: "\\text{Use }u=x,\\,dv=e^x dx."
    },
    {
      prompt: "\\int_1^\\infty \\frac{1}{x^2}\\,dx",
      answer: "comparison",
      solution: "\\text{Improper integral with a convergent }p\\text{-test form.}"
    }
  ] as const;
  const [index, setIndex] = React.useState(0);
  const [correct, setCorrect] = React.useState(new Set<number>());
  const problem = problems[index] ?? problems[0];
  const completed = correct.size === problems.length;
  const xp = useWidgetXp("integration-technique", 15);

  function answer(value: string) {
    if (value === problem.answer) {
      setCorrect((previous) => new Set([...previous, index]));
    }
    setIndex((previous) => (previous + 1) % problems.length);
  }

  return (
    <WidgetFrame
      challenge="Classify all three integrals by technique."
      completed={completed}
      explain={
        <p>
          Exam integration starts with technique selection: FTC, substitution, parts, or
          improper-integral comparison. A correct method choice is usually half the
          problem.
        </p>
      }
      onAwardXp={xp.award}
      title="Integration Technique Trainer"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="rounded-md border border-border bg-white p-4">
          <MathBlock latex={problem.prompt} />
          <MathBlock latex={problem.solution} />
          <p className="text-sm text-muted-foreground">
            Completed {correct.size} of {problems.length} technique checks.
          </p>
        </div>
        <div className="grid gap-2 rounded-md border border-border bg-background p-3">
          {["substitution", "parts", "comparison"].map((choice) => (
            <Button
              key={choice}
              onClick={() => answer(choice)}
              type="button"
              variant="outline"
            >
              {choice}
            </Button>
          ))}
        </div>
      </div>
    </WidgetFrame>
  );
}

export function LogExpVisualiser() {
  const [x, setX] = React.useState(1);
  const completed = x >= 2;
  const xp = useWidgetXp("log-exp", 15);

  return (
    <WidgetFrame
      challenge="Move x to at least 2 and compare exponential growth with logarithmic growth."
      completed={completed}
      explain={
        <p>
          The natural logarithm and exponential functions are inverses:
          <InlineMath latex="\\ln(e^x)=x" /> and <InlineMath latex="e^{\\ln x}=x" />.
          Logarithmic differentiation turns powers and products into simpler derivative
          rules.
        </p>
      }
      onAwardXp={xp.award}
      title="Log and Exponential Visualiser"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel fn="exp(x)" xDomain={[-2, 3]} yDomain={[-1, 8]} />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField label="Input x" max={3} min={0.2} onChange={setX} value={x} />
          <MathBlock latex={`e^{${roundTo(x)}}=${roundTo(Math.exp(x))}`} />
          <MathBlock latex={`\\ln(${roundTo(x)})=${roundTo(Math.log(x))}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

export function HyperbolicVisualiser() {
  const [x, setX] = React.useState(1);
  const completed = x >= 1.5 && Math.abs(hyperbolicIdentityError(x)) < 1e-9;
  const xp = useWidgetXp("hyperbolic", 15);

  return (
    <WidgetFrame
      challenge="Move x past 1.5 and verify cosh squared minus sinh squared stays equal to 1."
      completed={completed}
      explain={
        <p>
          Hyperbolic functions are built from exponentials:
          <InlineMath latex="\\sinh x=(e^x-e^{-x})/2" /> and{" "}
          <InlineMath latex="\\cosh x=(e^x+e^{-x})/2" />. The core identity is{" "}
          <InlineMath latex="\\cosh^2x-\\sinh^2x=1" />.
        </p>
      }
      onAwardXp={xp.award}
      title="Hyperbolic Function Visualiser"
      xp={15}
    >
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <FunctionPlotPanel
          fn="(exp(x)+exp(-x))/2"
          xDomain={[-3, 3]}
          yDomain={[-1, 6]}
        />
        <div className="space-y-3 rounded-md border border-border bg-background p-3">
          <SliderField label="Input x" max={3} min={0} onChange={setX} value={x} />
          <MathBlock latex={`\\sinh(${roundTo(x)})=${roundTo(sinh(x))}`} />
          <MathBlock latex={`\\cosh(${roundTo(x)})=${roundTo(cosh(x))}`} />
          <MathBlock latex={`\\tanh(${roundTo(x)})=${roundTo(tanh(x))}`} />
        </div>
      </div>
    </WidgetFrame>
  );
}

export function MapleSandboxWidget() {
  const [command, setCommand] = React.useState("simplify((x^2-1)/(x-1))");
  const [result, setResult] = React.useState("");
  const [error, setError] = React.useState("");
  const completed = result.length > 0;
  const xp = useWidgetXp("maple-sandbox", 10);

  async function evaluateCommand() {
    const { evaluate, simplify } = await import("mathjs");
    try {
      setError("");
      const normalized = command.trim();
      if (normalized.startsWith("simplify(") && normalized.endsWith(")")) {
        setResult(simplify(normalized.slice(9, -1)).toString());
        return;
      }

      if (normalized.startsWith("evalf(") && normalized.endsWith(")")) {
        setResult(String(evaluate(normalized.slice(6, -1))));
        return;
      }

      setResult(String(evaluate(normalized)));
    } catch (caught) {
      setResult("");
      setError(caught instanceof Error ? caught.message : "Unsupported command.");
    }
  }

  return (
    <WidgetFrame
      challenge="Evaluate one supported local command successfully."
      completed={completed}
      explain={
        <p>
          This sandbox is local and math.js-backed. It supports arithmetic,
          <InlineMath latex="\\operatorname{simplify}" /> and numeric evaluation. Full
          Maple packages, plotting commands, assumptions, and symbolic solvers are
          intentionally unsupported.
        </p>
      }
      onAwardXp={xp.award}
      title="Maple-Style Command Sandbox"
      xp={10}
    >
      <div className="grid gap-3 rounded-md border border-border bg-background p-3">
        <label className="grid gap-1 text-sm">
          Maple-style command
          <input
            aria-label="Maple-style command"
            className="min-h-11 rounded-md border border-border bg-white px-3 py-2 font-mono"
            onChange={(event) => setCommand(event.target.value)}
            value={command}
          />
        </label>
        <Button onClick={evaluateCommand} type="button">
          <Sigma className="size-4" aria-hidden="true" />
          Evaluate locally
        </Button>
        {result ? <MathBlock latex={String(result)} /> : null}
        {error ? <p className="text-sm text-destructive">{error}</p> : null}
      </div>
    </WidgetFrame>
  );
}

export function RevisionGauntletWidget() {
  const [answered, setAnswered] = React.useState(0);
  const completed = answered >= 5;
  const xp = useWidgetXp("revision-gauntlet", 20);
  const prompts = [
    "Solve an inequality before differentiating.",
    "Classify a stationary point before integrating.",
    "Convert between algebraic and calculus notation.",
    "Use a theorem only after checking its hypotheses.",
    "Write the final answer in the requested form."
  ];

  return (
    <WidgetFrame
      challenge="Clear five mixed revision checkpoints."
      completed={completed}
      explain={
        <p>
          Revision should mix topics. The exam skill is recognising which method
          applies, then writing a complete solution under time pressure.
        </p>
      }
      onAwardXp={xp.award}
      title="Revision Gauntlet"
      xp={20}
    >
      <div className="grid gap-3 rounded-md border border-border bg-background p-3">
        <ol className="grid gap-2 text-sm">
          {prompts.map((prompt, index) => (
            <li
              className="flex items-center gap-2 rounded-md border border-border bg-white px-3 py-2"
              key={prompt}
            >
              {index < answered ? (
                <CheckCircle2 className="size-4 text-primary" aria-hidden="true" />
              ) : (
                <span className="size-4 rounded-full border border-border" />
              )}
              {prompt}
            </li>
          ))}
        </ol>
        <Button
          disabled={answered >= prompts.length}
          onClick={() => setAnswered((value) => Math.min(prompts.length, value + 1))}
          type="button"
        >
          Mark checkpoint complete
        </Button>
      </div>
    </WidgetFrame>
  );
}

export function ProofStepFillWidget() {
  const [step, setStep] = React.useState(0);
  const completed = step >= 3;
  const xp = useWidgetXp("proof-step-fill", 10);

  return (
    <WidgetFrame
      challenge="Advance through hypothesis, theorem, and conclusion."
      completed={completed}
      explain={
        <p>
          Proof questions are won by naming the hypothesis, applying the correct
          theorem, then stating the conclusion in the problem language.
        </p>
      }
      onAwardXp={xp.award}
      title="Proof Step Trainer"
      xp={10}
    >
      <div className="grid gap-3 rounded-md border border-border bg-background p-3">
        <MathBlock latex="\\text{hypothesis}\\Rightarrow\\text{allowed theorem}\\Rightarrow\\text{conclusion}" />
        <Button
          disabled={step >= 3}
          onClick={() => setStep((value) => value + 1)}
          type="button"
        >
          Reveal next proof role
        </Button>
      </div>
    </WidgetFrame>
  );
}

export function ActiveRecallCheckpointWidget() {
  const [confidence, setConfidence] = React.useState(1);
  const completed = confidence >= 3;
  const xp = useWidgetXp("active-recall", 5);

  return (
    <WidgetFrame
      challenge="Recall the statement, then raise confidence to 3."
      completed={completed}
      explain={
        <p>
          Some reference leaves do not need a visual widget. Active recall is the right
          interaction: state the condition, result, and common use.
        </p>
      }
      onAwardXp={xp.award}
      title="Active Recall Checkpoint"
      xp={5}
    >
      <div className="rounded-md border border-border bg-background p-3">
        <SliderField
          label="Recall confidence"
          max={3}
          min={0}
          onChange={setConfidence}
          step={1}
          value={confidence}
        />
      </div>
    </WidgetFrame>
  );
}

function VectorBoard({ points }: { points: { label: string; point: Vector3D }[] }) {
  return (
    <div className="rounded-md border border-border bg-white p-3">
      <svg
        aria-label="Vector geometry sketch"
        className="h-72 w-full"
        role="img"
        viewBox="0 0 320 240"
      >
        <line stroke="#d4d4d8" x1="20" x2="300" y1="200" y2="200" />
        <line stroke="#d4d4d8" x1="80" x2="80" y1="20" y2="220" />
        <polygon
          fill="#d9f2ee"
          points="120,165 245,145 205,75 80,95"
          stroke="#1d6f69"
          strokeWidth="2"
        />
        {points.map(({ label, point }) => {
          const x = 80 + point.x * 32 + point.y * 10;
          const y = 200 - point.z * 34 - point.y * 16;
          return (
            <g key={label}>
              <line stroke="#0f172a" strokeWidth="2" x1="80" x2={x} y1="200" y2={y} />
              <circle cx={x} cy={y} fill="#d9480f" r="5" />
              <text fill="#0f172a" fontSize="12" x={x + 7} y={y - 7}>
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ArgandBoard({ points, radius }: { points: Point2D[]; radius: number }) {
  const scale = 70 / radius;
  return (
    <div className="rounded-md border border-border bg-white p-3">
      <svg
        aria-label="Argand roots sketch"
        className="h-72 w-full"
        role="img"
        viewBox="0 0 260 260"
      >
        <line stroke="#d4d4d8" x1="20" x2="240" y1="130" y2="130" />
        <line stroke="#d4d4d8" x1="130" x2="130" y1="20" y2="240" />
        <circle
          cx="130"
          cy="130"
          fill="none"
          r="70"
          stroke="#1d6f69"
          strokeDasharray="4 4"
        />
        {points.map((point, index) => (
          <circle
            cx={130 + point.x * scale}
            cy={130 - point.y * scale}
            fill="#d9480f"
            key={`${roundTo(point.x)}-${roundTo(point.y)}-${index}`}
            r="5"
          />
        ))}
      </svg>
    </div>
  );
}

function MatrixAreaSketch({ matrix }: { matrix: Matrix2x2 }) {
  const points = [
    { x: 0, y: 0 },
    { x: matrix.a, y: matrix.c },
    { x: matrix.a + matrix.b, y: matrix.c + matrix.d },
    { x: matrix.b, y: matrix.d }
  ];
  const path = points
    .map(
      (point, index) =>
        `${index === 0 ? "M" : "L"} ${150 + point.x * 22} ${145 - point.y * 22}`
    )
    .join(" ");

  return (
    <div className="rounded-md border border-border bg-white p-3">
      <svg
        aria-label="Transformed unit square area"
        className="h-72 w-full"
        role="img"
        viewBox="0 0 300 260"
      >
        <line stroke="#d4d4d8" x1="20" x2="280" y1="145" y2="145" />
        <line stroke="#d4d4d8" x1="150" x2="150" y1="20" y2="240" />
        <path d={`${path} Z`} fill="#d9f2ee" stroke="#1d6f69" strokeWidth="2" />
      </svg>
    </div>
  );
}

function formatVector(vector: Vector3D) {
  return `${roundTo(vector.x)},${roundTo(vector.y)},${roundTo(vector.z)}`;
}

function curveLatex(mode: "cartesian" | "parametric" | "polar", parameter: number) {
  if (mode === "cartesian") {
    return `y=x^3-3x,\\quad x=${roundTo(parameter)}`;
  }

  if (mode === "parametric") {
    return `x(t)=\\cos t,\\quad y(t)=\\sin t,\\quad t=${roundTo(parameter)}`;
  }

  return `r=2\\cos\\theta,\\quad \\theta=${roundTo(parameter)}`;
}
