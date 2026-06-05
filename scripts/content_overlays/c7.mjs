import { makeOverlay } from "./_overlay.mjs";

const overlay = makeOverlay("C7 manual authored exam-quality pass");

export const C7_AUTHORED_OVERLAYS = {
  "C7.1-T#254": overlay({
    lessonTitle: "C7.1 Cartesian Curve-Sketching Overview",
    lessonBodyLatex:
      "\\text{domain}\\to\\text{symmetry}\\to\\text{intercepts}\\to\\text{asymptotes}\\to\\text{calculus features}",
    lessonBodyMarkdown:
      "A Cartesian curve is not just a collection of points.\n\n" +
      "It is the physical profile of a structural hull, $y=f(x)$.\n\n" +
      "Build the hull from its structure first — domain, symmetry, intercepts, asymptotes, then the calculus features.\n\n" +
      "An asymptote acts like an invisible wall: the curve bends to run alongside it, getting ever closer but never crossing.\n\n" +
      "In a Maple-style terminal, render the hull with `plot(f(x), x = a..b)`, which assumes $y$ depends entirely on $x$.\n\n" +
      "These sketched profiles are the same shapes engineers and scientists read whenever they need to see how one quantity varies with another.",
    visualDirective:
      "Drag the tracking node toward the vertical asymptote. Watch the telemetry scale infinitely upward as the curve is crushed against the invisible boundary wall, physically unable to breach the coordinate line.",
    workedExampleTitle: "Plan a sketch before drawing",
    promptMarkdown: "List the first decisions for sketching a Cartesian curve.",
    stepsMarkdown: [
      "Find the domain and excluded points.",
      "Check symmetry and intercepts.",
      "Find asymptotes before using derivatives for local shape."
    ],
    conclusionMarkdown:
      "The reliable order is domain, symmetry/intercepts, asymptotes, then derivative information."
  }),

  "C7.1-D#255": overlay({
    lessonTitle: "C7.1 Sketching Features and Asymptotes",
    lessonBodyLatex: "\\lim_{x\\to\\infty}(f(x)-(ax+b))=0",
    lessonBodyMarkdown:
      "A vertical asymptote occurs when the curve becomes unbounded near a vertical line $x=a$. A horizontal asymptote records a finite long-run value. An oblique asymptote is a non-horizontal line $y=ax+b$ with $a\\ne0$ such that\n\n$$\\lim_{x\\to\\infty}(f(x)-(ax+b))=0.$$\n\nTurning points come from derivative sign changes. Concavity features come from the sign of $f''$ or from geometric reasoning.",
    workedExampleTitle: "Identify an oblique asymptote",
    promptMarkdown:
      "Show that $y=x+1$ is an oblique asymptote for $f(x)=x+1+\\frac{2}{x-2}$.",
    stepsMarkdown: [
      "Compute the difference $f(x)-(x+1)=\\frac{2}{x-2}$.",
      "Take the limit as $x\\to\\infty$.",
      "The difference tends to $0$."
    ],
    conclusionMarkdown: "Therefore $y=x+1$ is an oblique asymptote."
  }),

  "C7.1-T#256": overlay({
    lessonTitle: "C7.1 Cartesian Sketching Checklist",
    lessonBodyLatex: "f(-x)=f(x),\\qquad f(-x)=-f(x)",
    lessonBodyMarkdown:
      "The Cartesian checklist becomes efficient when each feature has a purpose. Domain catches holes and vertical asymptotes. Symmetry reduces work: $f(-x)=f(x)$ gives even symmetry about the $y$-axis, while $f(-x)=-f(x)$ gives odd symmetry about the origin. Intercepts anchor the sketch. First and second derivatives refine turning points, monotonicity, and concavity.",
    workedExampleTitle: "Use odd symmetry",
    promptMarkdown: "Explain why $f(x)=xe^{-x^2}$ is odd.",
    stepsMarkdown: [
      "Substitute $-x$ into the formula.",
      "$f(-x)=(-x)e^{-(-x)^2}=-xe^{-x^2}$.",
      "Compare with $-f(x)$."
    ],
    conclusionMarkdown: "Since $f(-x)=-f(x)$, the graph has origin symmetry."
  }),

  "C7.1-T#257": overlay({
    lessonTitle: "C7.1 Oblique Asymptotes",
    lessonBodyLatex: "\\frac{x^2-4}{x+1}=x-1-\\frac{3}{x+1}",
    lessonBodyMarkdown:
      "For rational functions where the numerator degree is one more than the denominator degree, polynomial division often reveals an oblique asymptote. For\n\n$$f(x)=\\frac{x^2-4}{x+1},$$\n\nwe rewrite\n\n$$f(x)=x-1-\\frac{3}{x+1}.$$\n\nThe remainder term tends to $0$, so $y=x-1$ is the oblique asymptote, while $x=-1$ is a vertical asymptote.",
    workedExampleTitle: "Find the oblique asymptote by division",
    promptMarkdown: "Find the oblique asymptote of $f(x)=\\frac{x^2-4}{x+1}$.",
    stepsMarkdown: [
      "Divide $x^2-4$ by $x+1$.",
      "Get quotient $x-1$ and remainder $-3$.",
      "The remainder term $-3/(x+1)$ tends to $0$."
    ],
    conclusionMarkdown: "The oblique asymptote is $y=x-1$."
  }),

  "C7.1-C#258": overlay({
    lessonTitle: "C7.1 Cartesian Worked Sketches",
    lessonBodyLatex: "f(x)=xe^{-x^2}",
    lessonBodyMarkdown:
      "A worked Cartesian sketch should combine algebraic anchors with derivative information. For $f(x)=xe^{-x^2}$, the function is odd and has intercept $(0,0)$. L'Hopital or dominance of $e^{x^2}$ gives $y=0$ as a horizontal asymptote. The derivative\n\n$$f'(x)=(1-2x^2)e^{-x^2}$$\n\nplaces stationary points at $x=\\pm1/\\sqrt2$.",
    workedExampleTitle: "Sketch $xe^{-x^2}$",
    promptMarkdown: "Identify the main sketching features of $f(x)=xe^{-x^2}$.",
    stepsMarkdown: [
      "Domain is all real numbers and the function is odd.",
      "The only intercept is $(0,0)$.",
      "$f'(x)=0$ at $x=\\pm1/\\sqrt2$, and $y=0$ is a horizontal asymptote."
    ],
    conclusionMarkdown:
      "The sketch has origin symmetry, approaches the $x$-axis at both ends, and has one positive peak and one negative trough."
  }),

  "C7.2-D#259": overlay({
    lessonTitle: "C7.2 Parametric Curves",
    lessonBodyLatex: "(x(t),y(t))",
    lessonBodyMarkdown:
      "In a standard curve, $y$ reacts to $x$.\n\n" +
      "In a parametric system, $x$ and $y$ are no longer tied directly to each other.\n\n" +
      "They are independent horizontal and vertical thrusters, each driven by a master clock parameter $t$.\n\n" +
      "$$x=x(t),\\qquad y=y(t).$$\n\n" +
      "You are not plotting a static shape — you are tracking a drone's live flight path second by second, with a recorded direction of travel.\n\n" +
      "In a Maple-style terminal, group the equations in explicit square brackets — `plot([x(t), y(t), t = a..b])`; miss the brackets and the engine crashes.\n\n" +
      "The same idea describes any motion over time, such as a robot's tool path or an object's flight path.",
    visualDirective:
      "Slide the independent 'Time (t)' throttle forward. Watch the separate horizontal and vertical thruster gauges dictate the exact live coordinate of the drone, tracing its 2D flight path across the HUD.",
    workedExampleTitle: "Eliminate the parameter in projectile motion",
    promptMarkdown: "Given $x(t)=20t$ and $y(t)=50-5t^2$, find the Cartesian equation.",
    stepsMarkdown: [
      "From $x=20t$, get $t=x/20$.",
      "Substitute into $y=50-5t^2$.",
      "Simplify the square."
    ],
    conclusionMarkdown: "The trajectory is $y=50-\\frac{x^2}{80}$."
  }),

  "C7.2-T#260": overlay({
    lessonTitle: "C7.2 Parametrising Conic Sections",
    lessonBodyLatex: "x=a\\cos t,\\qquad y=b\\sin t",
    lessonBodyMarkdown:
      "The notes give standard parametrisations for conics. An ellipse\n\n$$\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$$\n\ncan be parametrised by\n\n$$x=a\\cos t,\\qquad y=b\\sin t,\\qquad 0\\le t\\le2\\pi.$$\n\nThis works because $\\cos^2t+\\sin^2t=1$.",
    workedExampleTitle: "Verify an ellipse parametrisation",
    promptMarkdown: "Show that $x=a\\cos t$, $y=b\\sin t$ lies on the ellipse.",
    stepsMarkdown: [
      "Compute $x^2/a^2=\\cos^2t$.",
      "Compute $y^2/b^2=\\sin^2t$.",
      "Add the two expressions."
    ],
    conclusionMarkdown: "$x^2/a^2+y^2/b^2=1$."
  }),

  "C7.2-T#261": overlay({
    lessonTitle: "C7.2 Calculus with Parametric Curves",
    lessonBodyLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
    lessonBodyMarkdown:
      "For a smooth parametric curve, the gradient can be found without eliminating the parameter. If $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}=\\frac{y'(t)}{x'(t)}.$$\n\nThis formula comes from the chain rule applied to $y=f(x(t))$.",
    workedExampleTitle: "Use a parameter to find a tangent slope",
    promptMarkdown: "For $x=t^2-1$, $y=t^3+2t$, find $dy/dx$.",
    stepsMarkdown: [
      "Differentiate $x$ and $y$ with respect to $t$.",
      "$x'(t)=2t$ and $y'(t)=3t^2+2$.",
      "Divide $y'(t)$ by $x'(t)$ where $t\\ne0$."
    ],
    conclusionMarkdown: "$\\frac{dy}{dx}=\\frac{3t^2+2}{2t}$."
  }),

  "C7.2-H#262": overlay({
    lessonTitle: "C7.2 Parametric Derivative Formula",
    lessonBodyLatex: "\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}",
    lessonBodyMarkdown:
      "The parametric derivative proposition states: if $x(t)$ and $y(t)$ are differentiable and $x'(t)\\ne0$, then\n\n$$\\frac{dy}{dx}=\\frac{y'(t)}{x'(t)}.$$\n\nFor higher derivatives, differentiate $dy/dx$ with respect to $t$ and divide by $dx/dt$ again. Always find the parameter value for the requested point before substituting.",
    workedExampleTitle: "Find a tangent at a specified point",
    promptMarkdown: "Find the tangent to $x=t^2-1$, $y=t^3+2t$ at $(0,3)$.",
    stepsMarkdown: [
      "The point $(0,3)$ occurs at $t=1$.",
      "$dy/dx=(3t^2+2)/(2t)$.",
      "At $t=1$, the slope is $5/2$."
    ],
    conclusionMarkdown: "The tangent is $y=\\frac52x+3$."
  }),

  "C7.2-A#263": overlay({
    lessonTitle: "C7.2 Cycloid and Brachistochrone Context",
    lessonBodyLatex: "x=r(t-\\sin t),\\qquad y=r(1-\\cos t)",
    lessonBodyMarkdown:
      "The cycloid is traced by a point on the rim of a circle rolling without slipping. For a circle of radius $r$ rolling along the $x$-axis, the locus is\n\n$$x=r(t-\\sin t),\\qquad y=r(1-\\cos t),\\qquad t\\ge0.$$\n\nThe notes connect the cycloid to the brachistochrone, the curve of fastest descent under gravity.",
    workedExampleTitle: "Write the cycloid parametrisation",
    promptMarkdown:
      "State the cycloid parametrisation for a rolling circle of radius $r$.",
    stepsMarkdown: [
      "A rolling distance of $rt$ moves the centre horizontally.",
      "The point on the rim contributes $-r\\sin t$ horizontally.",
      "The vertical displacement after shifting up is $r(1-\\cos t)$."
    ],
    conclusionMarkdown: "$x=r(t-\\sin t)$ and $y=r(1-\\cos t)$."
  }),

  "C7.2-C#264": overlay({
    lessonTitle: "C7.2 Parametric Worked Examples",
    lessonBodyLatex: "x=t^2\\cos t,\\qquad y=t^2\\sin t",
    lessonBodyMarkdown:
      "Parametric sketches can be built from known shapes, parameter tables, and derivative information. The spiral example\n\n$$x=t^2\\cos t,\\qquad y=t^2\\sin t$$\n\nhas angle $t$ and radius $t^2$, so the point rotates while moving farther from the origin. Tables at $t=0,\\pi/2,\\pi,3\\pi/2,\\ldots$ anchor the sketch.",
    workedExampleTitle: "Recognise a spiral from polar-style parametrics",
    promptMarkdown: "Explain why $x=t^2\\cos t$, $y=t^2\\sin t$ gives a spiral.",
    stepsMarkdown: [
      "Compare with $x=r\\cos t$, $y=r\\sin t$.",
      "Here the radius is $r=t^2$.",
      "As $t$ increases, the angle turns and the radius grows."
    ],
    conclusionMarkdown: "The curve winds around the origin while moving outward."
  }),

  "C7.3-D#265": overlay({
    lessonTitle: "C7.3 Polar Coordinates",
    lessonBodyLatex: "x=r\\cos\\theta,\\qquad y=r\\sin\\theta",
    lessonBodyMarkdown:
      "Stop thinking in square city grids.\n\n" +
      "Polar coordinates drop you into a rotating radar turret.\n\n" +
      "You do not walk left or right — you spin the turret to an angle $\\theta$ and fire a laser out to a distance $r$.\n\n" +
      "$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$\n\n" +
      "A circle is not a complex equation here — it is just locking the laser distance and spinning the turret all the way around.\n\n" +
      "In a Maple-style terminal, sweep the turret with `polarplot(r(theta), theta = a..b)` from the `plots` package, and format exact angles with `Pi`.\n\n" +
      "Polar coordinates are the natural choice for anything organised around a centre or built from rotation, such as radar sweeps and spirals.",
    visualDirective:
      "Engage the turret tracking wheel. Watch the radar arm spin to the target angle, then watch the laser physically extend to lock onto the radial distance coordinate.",
    workedExampleTitle: "Convert from polar to Cartesian",
    promptMarkdown: "Convert $(2,\\pi/4)$ to Cartesian coordinates.",
    stepsMarkdown: [
      "Use $x=2\\cos(\\pi/4)$.",
      "Use $y=2\\sin(\\pi/4)$.",
      "Simplify the square-root values."
    ],
    conclusionMarkdown: "The point is $(\\sqrt2,\\sqrt2)$."
  }),

  "C7.3-T#266": overlay({
    lessonTitle: "C7.3 Basic Polar Sketches",
    lessonBodyLatex: "r=f(\\theta)",
    lessonBodyMarkdown:
      "A polar curve $r=f(\\theta)$ can often be sketched by first plotting $r$ against $\\theta$. Constant $r$ gives a circle centred at the origin. Constant $\\theta$ gives a ray from the origin. Symmetry checks help: if $f(-\\theta)=f(\\theta)$, the polar curve is symmetric about the $x$-axis.",
    workedExampleTitle: "Convert a simple polar circle",
    promptMarkdown: "Show that $r=2\\sin\\theta$ is a circle.",
    stepsMarkdown: [
      "Multiply by $r$ to get $r^2=2r\\sin\\theta$.",
      "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$.",
      "Complete the square."
    ],
    conclusionMarkdown: "$x^2+(y-1)^2=1$, a circle centred at $(0,1)$."
  }),

  "C7.3-T#267": overlay({
    lessonTitle: "C7.3 Polar Curves with Calculus",
    lessonBodyLatex:
      "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}",
    lessonBodyMarkdown:
      "A polar curve can be treated as a parametric curve with parameter $\\theta$:\n\n$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta.$$\n\nDifferentiating gives\n\n$$\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}.$$\n\nUse this to locate horizontal and vertical tangents after a basic sketch is already understood.",
    workedExampleTitle: "Set up the derivative for a cardioid",
    promptMarkdown: "For $r=1-\\sin\\theta$, write $x(\\theta)$ and $y(\\theta)$.",
    stepsMarkdown: [
      "Use $x=r\\cos\\theta$.",
      "Use $y=r\\sin\\theta$.",
      "Substitute $r=1-\\sin\\theta$."
    ],
    conclusionMarkdown:
      "$x=(1-\\sin\\theta)\\cos\\theta$ and $y=(1-\\sin\\theta)\\sin\\theta$."
  }),

  "C7.3-H#268": overlay({
    lessonTitle: "C7.3 Polar Conversion and Slope Formulae",
    lessonBodyLatex: "x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad r^2=x^2+y^2",
    lessonBodyMarkdown:
      "The key polar formulae are the Cartesian conversions\n\n$$x=r\\cos\\theta,\\qquad y=r\\sin\\theta,\\qquad r^2=x^2+y^2,$$\n\nand the polar slope formula derived from parametric differentiation. Rather than memorising it alone, derive it from $x=r\\cos\\theta$ and $y=r\\sin\\theta$ so signs are correct.",
    workedExampleTitle: "Derive the polar slope numerator and denominator",
    promptMarkdown:
      "Differentiate $x=r\\cos\\theta$ and $y=r\\sin\\theta$ with respect to $\\theta$.",
    stepsMarkdown: [
      "$dx/d\\theta=(dr/d\\theta)\\cos\\theta-r\\sin\\theta$.",
      "$dy/d\\theta=(dr/d\\theta)\\sin\\theta+r\\cos\\theta$.",
      "Divide $dy/d\\theta$ by $dx/d\\theta$."
    ],
    conclusionMarkdown:
      "$\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}$."
  }),

  "C7.3-C#269": overlay({
    lessonTitle: "C7.3 Polar Worked Sketches",
    lessonBodyLatex: "r=1-\\sin\\theta",
    lessonBodyMarkdown:
      "For a polar worked example, first understand the $r$-values, symmetry, and zeros. Then use calculus only if the sketch needs tangent accuracy. For $r=1-\\sin\\theta$, $r=0$ at $\\theta=\\pi/2$ and $r=2$ at $\\theta=3\\pi/2$, giving a cardioid with a cusp at the origin.",
    workedExampleTitle: "Sketch a cardioid from values",
    promptMarkdown: "Find the key $r$-values for $r=1-\\sin\\theta$.",
    stepsMarkdown: [
      "At $\\theta=0$, $r=1$.",
      "At $\\theta=\\pi/2$, $r=0$.",
      "At $\\theta=3\\pi/2$, $r=2$."
    ],
    conclusionMarkdown:
      "These anchors produce a downward cardioid with a cusp at the origin."
  }),

  "C7.4-A#270": overlay({
    lessonTitle: "C7.4 Maple Plotting for Curves",
    lessonBodyLatex: "\\texttt{coords=polar}",
    lessonBodyMarkdown:
      "The execution terminal does not have eyes.\n\n" +
      "Feed a time-based parametric equation into a standard Cartesian plot command and the engine simply fails.\n\n" +
      "You must explicitly declare the coordinate system before pushing the render command.\n\n" +
      "$$\\texttt{plot}(f(x),\\ x=a..b)\\quad\\text{Cartesian},\\qquad \\texttt{coords=polar}\\quad\\text{polar}.$$\n\n" +
      "A standard plot is `plot(f(x), x = a..b)`, a parametric plot needs bracketed lists `plot([x(t), y(t), t = a..b])`, and a polar sweep uses `polarplot(...)` from the `plots` package.\n\n" +
      "Pick the command that matches the coordinate system, set up the curve by hand first, then render.\n\n" +
      "This is the discipline that keeps a multi-mode plotting script from crashing the render engine.",
    visualDirective:
      "Use the interactive rendering macro chart below to practice formatting standard plots, bracketed parametric plots, and polar sweeps before submitting the final system visualization.",
    workedExampleTitle: "Select the polar plotting option",
    promptMarkdown: "What Maple option requests polar coordinates in a plot?",
    stepsMarkdown: [
      "Write the radial expression and angle range.",
      "Pass the coordinate system as a plot option.",
      "Remember that Maple may plot negative $r$ values."
    ],
    conclusionMarkdown: "Use $\\texttt{coords=polar}$."
  }),

  "C7.P-Q#271": overlay({
    lessonTitle: "C7 Practice Strategy",
    lessonBodyLatex:
      "\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{labelled sketch}",
    lessonBodyMarkdown:
      "Chapter 7 practice pulls all three curve types together.\n\n" +
      "Every curve question starts with one decision — which coordinate system is this?\n\n" +
      "$$\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{labelled sketch}.$$\n\n" +
      "A Cartesian hull needs domain, symmetry, intercepts, asymptotes, and derivative features.\n\n" +
      "A parametric flight path needs parameter values, direction, and $dy/dx$; a polar sweep needs conversion, $r$-anchors, and symmetry.\n\n" +
      "In a Maple-style terminal, match the command to the system — `plot(f(x), x = a..b)`, bracketed `plot([x(t), y(t), t = a..b])`, or `polarplot(...)`.\n\n" +
      "Matching the method to the coordinate system is what lets you work through any curve question without a mode mismatch.",
    visualDirective:
      "Use the interactive rendering macro chart below to identify each curve's coordinate system and run its matching standard, parametric, or polar render command.",
    workedExampleTitle: "Choose a sketching workflow",
    promptMarkdown: "Write a chapter-wide curve-sketching checklist.",
    stepsMarkdown: [
      "Identify whether the curve is Cartesian, parametric, or polar.",
      "Find anchors: domain, intercepts, parameter values, or polar radii.",
      "Use derivatives to refine slope, turning points, and tangents."
    ],
    conclusionMarkdown:
      "A polished sketch is evidence-driven: every visible feature should come from a calculation or symmetry."
  })
};

export function c7QuestionScenario(entry, id, questionIndex, helpers) {
  const sectionScenarios =
    C7_QUESTION_SCENARIOS[entry.sectionCode] ?? C7_QUESTION_SCENARIOS["C7.P"];
  return sectionScenarios[questionIndex % sectionScenarios.length](entry, id, helpers);
}

const C7_QUESTION_SCENARIOS = {
  "C7.1": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\lim_{x\\to\\infty}(f(x)-(ax+b))=0"],
        promptLatex: "y=ax+b",
        promptMarkdown: "Type the definition condition for an oblique asymptote.",
        solutionLatex: "\\lim_{x\\to\\infty}(f(x)-(ax+b))=0",
        solutionMarkdown:
          "The graph approaches the line when the vertical difference tends to zero."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: -1,
        promptLatex: "f(x)=\\frac{x^2-4}{x+1}",
        promptMarkdown: "Enter the $x$-value of the vertical asymptote.",
        solutionLatex: "-1",
        solutionMarkdown: "The denominator is zero at $x=-1$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Find the domain before intercepts, asymptotes, or calculus features.",
        distractors: [
          "Differentiate before checking where the formula is defined.",
          "Draw the curve first, then choose asymptotes to match it."
        ],
        promptLatex: "y=f(x)",
        promptMarkdown: "Choose the safest first step for a Cartesian sketch.",
        solutionLatex: "\\text{find the domain first}",
        solutionMarkdown:
          "Domain restrictions control holes, endpoints, and vertical asymptotes."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "\\frac{x^2-4}{x+1}",
        promptMarkdown: "Fill the oblique-asymptote calculation.",
        steps: [
          {
            acceptedLatex: ["x-1-\\frac{3}{x+1}"],
            hintMarkdown: "Divide $x^2-4$ by $x+1$.",
            promptMarkdown: "Rewritten expression."
          },
          {
            acceptedLatex: ["0"],
            hintMarkdown: "Take the limit of $-3/(x+1)$ as $x\\to\\infty$.",
            promptMarkdown: "Limit of the remainder term."
          },
          {
            acceptedLatex: ["y=x-1"],
            hintMarkdown: "Use the quotient part as the asymptote.",
            promptMarkdown: "Oblique asymptote."
          }
        ],
        solutionLatex: "y=x-1",
        solutionMarkdown: "The remainder tends to zero, so the line is asymptotic."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["f(-x)=-f(x)"],
        promptLatex: "\\text{odd function}",
        promptMarkdown: "Type the symmetry condition for an odd function.",
        solutionLatex: "f(-x)=-f(x)",
        solutionMarkdown: "Odd graphs have origin symmetry."
      })
  ],
  "C7.2": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}"],
        promptLatex: "x=x(t),\\ y=y(t)",
        promptMarkdown: "Type the parametric derivative formula.",
        solutionLatex: "\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}",
        solutionMarkdown: "Use this when $dx/dt\\ne0$."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 5,
        promptLatex: "x=4\\cos t,\\quad y=5\\sin t",
        promptMarkdown: "Enter $y$ when $t=\\pi/2$ for $x=4\\cos t$, $y=5\\sin t$.",
        solutionLatex: "5",
        solutionMarkdown: "$y=5\\sin(\\pi/2)=5$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "A parametrisation can record direction and timing, not just the geometric path.",
        distractors: [
          "A parametrisation always hides the direction of motion.",
          "A Cartesian equation always gives the time at each point."
        ],
        promptLatex: "(x(t),y(t))",
        promptMarkdown: "Choose the advantage of parametric form.",
        solutionLatex: "\\text{path plus parameter information}",
        solutionMarkdown: "The parameter often describes how the curve is traced."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "x=t^2-1,\\quad y=t^3+2t",
        promptMarkdown: "Fill the tangent calculation at $(0,3)$.",
        steps: [
          {
            acceptedLatex: ["1"],
            hintMarkdown: "Solve $t^2-1=0$ and $t^3+2t=3$ together.",
            promptMarkdown: "Parameter value."
          },
          {
            acceptedLatex: ["\\frac{3t^2+2}{2t}"],
            hintMarkdown: "Divide $dy/dt$ by $dx/dt$.",
            promptMarkdown: "Formula for $dy/dx$."
          },
          {
            acceptedLatex: ["\\frac52", "5/2"],
            hintMarkdown: "Substitute $t=1$.",
            promptMarkdown: "Slope at the point."
          }
        ],
        solutionLatex: "y=\\frac52x+3",
        solutionMarkdown: "The tangent through $(0,3)$ has slope $5/2$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x=r(t-\\sin t),\\ y=r(1-\\cos t)"],
        promptLatex: "\\text{cycloid}",
        promptMarkdown: "Type the standard cycloid parametrisation.",
        solutionLatex: "x=r(t-\\sin t),\\ y=r(1-\\cos t)",
        solutionMarkdown:
          "This is the path of a point on a rolling circle of radius $r$."
      })
  ],
  "C7.3": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["x=r\\cos\\theta,\\ y=r\\sin\\theta"],
        promptLatex: "(r,\\theta)",
        promptMarkdown: "Type the polar-to-Cartesian conversion formulae.",
        solutionLatex: "x=r\\cos\\theta,\\ y=r\\sin\\theta",
        solutionMarkdown:
          "Use a diagram to choose the correct quadrant when converting back."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 3,
        promptLatex: "r=3",
        promptMarkdown: "For the polar curve $r=3$, enter the radius of the circle.",
        solutionLatex: "3",
        solutionMarkdown: "All points are distance $3$ from the origin."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown: "$r=2\\sin\\theta$ is the circle $x^2+(y-1)^2=1$.",
        distractors: [
          "$r=2\\sin\\theta$ is the vertical line $y=2$.",
          "$r=2\\sin\\theta$ is a circle centred at $(1,0)$."
        ],
        promptLatex: "r=2\\sin\\theta",
        promptMarkdown: "Choose the Cartesian interpretation.",
        solutionLatex: "x^2+(y-1)^2=1",
        solutionMarkdown: "Multiply by $r$ and use $r^2=x^2+y^2$, $r\\sin\\theta=y$."
      }),
    (entry, id, { step }) =>
      step({
        entry,
        promptLatex: "r=2\\sin\\theta",
        promptMarkdown: "Fill the conversion of $r=2\\sin\\theta$ to Cartesian form.",
        steps: [
          {
            acceptedLatex: ["r^2=2r\\sin\\theta"],
            hintMarkdown: "Multiply both sides by $r$.",
            promptMarkdown: "Equation after multiplying by $r$."
          },
          {
            acceptedLatex: ["x^2+y^2=2y"],
            hintMarkdown: "Use $r^2=x^2+y^2$ and $r\\sin\\theta=y$.",
            promptMarkdown: "Cartesian equation before completing the square."
          },
          {
            acceptedLatex: ["x^2+(y-1)^2=1"],
            hintMarkdown: "Complete the square in $y$.",
            promptMarkdown: "Circle equation."
          }
        ],
        solutionLatex: "x^2+(y-1)^2=1",
        solutionMarkdown: "The curve is a circle centred at $(0,1)$ with radius $1$."
      }),
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}"
        ],
        promptLatex: "r=f(\\theta)",
        promptMarkdown: "Type the polar slope formula.",
        solutionLatex:
          "\\frac{dy}{dx}=\\frac{r\\cos\\theta+(dr/d\\theta)\\sin\\theta}{-r\\sin\\theta+(dr/d\\theta)\\cos\\theta}",
        solutionMarkdown:
          "This follows by treating the polar curve as a parametric curve."
      })
  ],
  "C7.4": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: ["\\texttt{coords=polar}"],
        promptLatex: "\\text{Maple polar plot}",
        promptMarkdown: "Type the Maple plot option for polar coordinates.",
        solutionLatex: "\\texttt{coords=polar}",
        solutionMarkdown: "The notes use this option for polar plotting."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 1,
        promptLatex: "r<0",
        promptMarkdown:
          "Enter $1$ if Maple allows negative $r$ in polar plots, and $0$ otherwise.",
        solutionLatex: "1",
        solutionMarkdown: "The notes explicitly warn that Maple allows $r<0$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Use a list with $x(t)$, $y(t)$, and the parameter range for parametric plotting.",
        distractors: [
          "Use `coords=polar` for every parametric curve.",
          "Omit the parameter range and let Maple infer it."
        ],
        promptLatex: "\\texttt{plot}([x(t),y(t),t=a..b])",
        promptMarkdown: "Choose the correct Maple parametric plotting habit.",
        solutionLatex: "\\texttt{plot}([x(t),y(t),t=a..b])",
        solutionMarkdown:
          "Parametric plots need both coordinate functions and a parameter range."
      })
  ],
  "C7.P": [
    (entry, id, { latex }) =>
      latex({
        entry,
        acceptedLatex: [
          "\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{sketch}"
        ],
        promptLatex: "C7\\text{ checklist}",
        promptMarkdown: "Type the C7 curve-sketching checklist.",
        solutionLatex:
          "\\text{coordinate form}\\to\\text{features}\\to\\text{derivatives}\\to\\text{sketch}",
        solutionMarkdown:
          "Start from the representation, compute anchors, then refine with calculus."
      }),
    (entry, id, { numeric }) =>
      numeric({
        entry,
        expected: 2.5,
        promptLatex: "x=t^2-1,\\quad y=t^3+2t,\\quad t=1",
        promptMarkdown:
          "As a C7 review, enter $dy/dx$ at $t=1$ for $x=t^2-1$, $y=t^3+2t$.",
        solutionLatex: "\\frac52",
        solutionMarkdown: "$dy/dx=(3t^2+2)/(2t)$, so the value at $t=1$ is $5/2$."
      }),
    (entry, id, { mcq }) =>
      mcq({
        entry,
        id,
        correctMarkdown:
          "Choose Cartesian, parametric, or polar tools based on how the curve is given.",
        distractors: [
          "Convert every curve to Cartesian form before doing anything else.",
          "Use the polar slope formula for all C7 sketches."
        ],
        promptLatex: "\\text{curve sketching}",
        promptMarkdown: "Choose the safest C7 exam habit.",
        solutionLatex: "\\text{match tools to representation}",
        solutionMarkdown:
          "The representation determines whether asymptotes, parameter derivatives, or polar anchors come first."
      })
  ]
};
