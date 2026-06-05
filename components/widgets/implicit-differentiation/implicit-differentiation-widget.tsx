"use client";

import * as React from "react";
import { Math as InlineMath } from "@/components/math";
import { StepDerivation } from "@/components/widgets/step-derivation";
import { WidgetFrame, useWidgetXp } from "../shared";

const implicitSteps = [
  {
    id: "implicit-step-1",
    prompt: "Differentiate both sides with respect to x.",
    beforeLatex: "\\frac{d}{dx}(x^2+y^2)=",
    acceptedLatex: ["2x+2yy'", "2x+2y\\frac{dy}{dx}"],
    afterLatex: "0",
    hintMarkdown: "Remember that y is a function of x, so y^2 uses the chain rule."
  },
  {
    id: "implicit-step-2",
    prompt: "Move the x term to the right hand side.",
    beforeLatex: "2yy'=",
    acceptedLatex: ["-2x"],
    afterLatex: "",
    hintMarkdown: "Subtract 2x from both sides."
  },
  {
    id: "implicit-step-3",
    prompt: "Solve for y'.",
    beforeLatex: "y'=",
    acceptedLatex: ["-\\frac{x}{y}", "-x/y"],
    afterLatex: "",
    hintMarkdown: "Divide both sides by 2y."
  }
];

export function ImplicitDifferentiationWidget() {
  const [completed, setCompleted] = React.useState(false);
  const widgetXp = useWidgetXp("implicit-differentiation", 18);

  return (
    <WidgetFrame
      challenge="Complete the implicit differentiation derivation."
      completed={completed}
      explain={
        <p>
          Implicit differentiation treats <InlineMath latex="y" /> as a function of{" "}
          <InlineMath latex="x" />. That is why{" "}
          <InlineMath latex={"\\frac{d}{dx}(y^2)=2yy'"} />.
        </p>
      }
      onAwardXp={widgetXp.award}
      title="Implicit Differentiation"
      xp={18}
    >
      <StepDerivation
        introLatex="x^2+y^2=25"
        onComplete={() => setCompleted(true)}
        steps={implicitSteps}
        title="Find dy/dx for a circle"
      />
    </WidgetFrame>
  );
}
