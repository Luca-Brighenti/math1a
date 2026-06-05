import type { ChapterContentBundle } from "../types";

export const chapterContentBundle: ChapterContentBundle = {
  chapter: {
    id: "00000001-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    title: "Prerequisite Algebra and Calculus Revision",
    order: 16,
    topicIds: ["00000002-0000-4000-8000-000000000016"],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ],
    summary: "Full-course study track for Prerequisite Algebra and Calculus Revision."
  },
  topic: {
    id: "00000002-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    code: "R1",
    strand: "revision",
    course: "shared",
    title: "Prerequisite Algebra and Calculus Revision",
    summary:
      "sketch regions, solve polynomial/rational/absolute inequalities. exact values, compound/double-angle formulae, amplitude/period, single-sine form. domain/range, graph sketching, split functions, tangent identity.",
    order: 16,
    prerequisiteTopicIds: [],
    subTopicIds: [
      "00000003-0000-4000-8000-000000000337",
      "00000003-0000-4000-8000-000000000338",
      "00000003-0000-4000-8000-000000000339",
      "00000003-0000-4000-8000-000000000340",
      "00000003-0000-4000-8000-000000000341",
      "00000003-0000-4000-8000-000000000342",
      "00000003-0000-4000-8000-000000000343",
      "00000003-0000-4000-8000-000000000344",
      "00000003-0000-4000-8000-000000000345",
      "00000003-0000-4000-8000-000000000346",
      "00000003-0000-4000-8000-000000000347",
      "00000003-0000-4000-8000-000000000348",
      "00000003-0000-4000-8000-000000000349"
    ],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ],
    masteryUnlockThreshold: 70,
    isExtension: false
  },
  subLessons: [
    {
      id: "00000016-0000-4000-8000-000000000134",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.1",
      title: "Inequalities and Absolute Values",
      summary: "sketch regions, solve polynomial/rational/absolute inequalities.",
      order: 1,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000337"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000337"],
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000135",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.2",
      title: "Trigonometry",
      summary:
        "exact values, compound/double-angle formulae, amplitude/period, single-sine form.",
      order: 2,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000338"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000338"],
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000136",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.3",
      title: "Functions",
      summary: "domain/range, graph sketching, split functions, tangent identity.",
      order: 3,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000339"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000339"],
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000137",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.4",
      title: "Rational Function Limits",
      summary: "evaluate finite and infinite rational limits.",
      order: 4,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000340"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000340"],
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393",
        "00000007-0000-4000-8000-000000003394",
        "00000007-0000-4000-8000-000000003395"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000138",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.5",
      title: "Simple Differentiation",
      summary:
        "differentiate algebraic, trigonometric, exponential/logarithmic-style expressions.",
      order: 5,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000341"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000341"],
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402",
        "00000007-0000-4000-8000-000000003403",
        "00000007-0000-4000-8000-000000003404",
        "00000007-0000-4000-8000-000000003405"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000139",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.6",
      title: "Tangents and Normals",
      summary: "compute tangent/normal equations from derivatives.",
      order: 6,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000342"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000342"],
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413",
        "00000007-0000-4000-8000-000000003414",
        "00000007-0000-4000-8000-000000003415"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000140",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.7",
      title: "Stationary Points",
      summary: "locate and classify stationary points.",
      order: 7,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000343"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000343"],
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423",
        "00000007-0000-4000-8000-000000003424",
        "00000007-0000-4000-8000-000000003425"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000141",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.8",
      title: "Integration",
      summary: "basic antiderivatives and definite integrals.",
      order: 8,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000344"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000344"],
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000142",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.9",
      title: "Integration by Substitution",
      summary: "choose substitutions and evaluate.",
      order: 9,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000345"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000345"],
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000143",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.10",
      title: "Area and Volume",
      summary: "areas under/between curves and volumes where included.",
      order: 10,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000346"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000346"],
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000144",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.11",
      title: "Logarithms",
      summary: "simplify and solve logarithmic expressions/equations.",
      order: 11,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000347"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000347"],
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      quickCheckCount: 5
    },
    {
      id: "00000016-0000-4000-8000-000000000145",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.12",
      title: "Remainder Theorem and Polynomial Division",
      summary: "use polynomial division/remainders.",
      order: 12,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000348"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000348"],
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473"
      ],
      quickCheckCount: 3
    },
    {
      id: "00000016-0000-4000-8000-000000000146",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1.13",
      title: "Binomial Theorem",
      summary: "expand and identify binomial coefficients/terms.",
      order: 13,
      lessonBlockIds: ["00000004-0000-4000-8000-000000000349"],
      workedExampleIds: ["00000005-0000-4000-8000-000000000349"],
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483"
      ],
      quickCheckCount: 3
    }
  ],
  subTopics: [
    {
      id: "00000003-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R1-Q",
      title:
        "Inequalities and absolute values: sketch regions, solve polynomial/rational/absolute inequalities",
      order: 337,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ],
      lessonMarkdown:
        "What this means:\nStart with the number line. An inequality is not asking for one exact value; it is asking which values of $x$ make a statement true. For example, $x<3$ means every point to the left of $3$. The answer is a region of the number line, so we usually write it as an interval such as $(-\\infty,3)$.\n\nEquations and inequalities feel different. An equation like $x=3$ pins $x$ to one point. An inequality like $x<3$ leaves many possible values. When you solve an inequality, your job is to find all of those allowed values and describe them clearly.\n\nThe main method is a sign chart. Use a sign chart whenever a polynomial or rational expression is being compared with zero. The loop is: find boundary points, split the number line, test one value in each interval, then keep the intervals that satisfy the inequality.\n\nBoundary points are the only places where the answer can change. For a product such as $x(x-1)$, the sign can change only when one factor becomes zero. That happens at $x=0$ and $x=1$. These points split the number line into three intervals: $(-\\infty,0)$, $(0,1)$, and $(1,\\infty)$.\n\nWork through $x(x-1)>0$ slowly. Test $x=-1$ in the first interval: $(-1)(-2)=+2$, so the product is positive. Test $x=\\tfrac12$ in the middle interval: $(\\tfrac12)(-\\tfrac12)=-\\tfrac14$, so the product is negative. Test $x=2$ in the last interval: $(2)(1)=+2$, so the product is positive.\n\nBecause the question asks for greater than zero, keep the positive intervals: $(-\\infty,0)$ and $(1,\\infty)$. The answer is $(-\\infty,0)\\cup(1,\\infty)$. The endpoints $0$ and $1$ are not included because the symbol is strict $>$, and at those points the product equals zero, not something greater than zero.\n\nEndpoint brackets matter. Use round brackets for values that are not included, such as strict endpoints and denominator zeros. Use square brackets for numerator zeros that are included by $\\le$ or $\\ge$. Infinity always gets a round bracket because it is a direction, not a number.\n\nAbsolute value means distance. The expression $|x-a|$ means the distance between $x$ and $a$ on the number line. The inequality $|x-a|<\\delta$ says that $x$ is less than $\\delta$ units away from $a$, so the solution is the middle interval $a-\\delta<x<a+\\delta$.\n\nFor example, $|x+1|<3$ is the same as $|x-(-1)|<3$. It says that $x$ is within distance $3$ of $-1$. Move $3$ steps left and right from $-1$ to get $-4<x<2$.\n\nRational inequalities use the same sign-chart idea, but with one extra rule. Do not multiply by a denominator such as $x+1$ unless you already know its sign. If the denominator is negative, multiplying by it reverses the inequality. The safe method is to move everything to one side, combine into one fraction, and build a sign chart from the numerator zeros and denominator zeros.\n\nDenominator zeros are never included. At a denominator zero the expression is undefined, so it cannot be part of the answer even when the inequality uses $\\le$ or $\\ge$. Numerator zeros are included only for non-strict inequalities. After you decide which endpoints are open or closed, join the intervals that passed the test with $\\cup$.\n\nMemory line: boundary points -> split -> test -> keep. That same loop solves polynomial inequalities, rational inequalities, and many absolute-value inequalities once you translate them onto the number line.\n\nWhy this matters:\nInequalities decide which inputs are allowed and which outputs are valid. They show up as the domains of functions, the regions where limits behave, the constraints in optimisation problems, and the shaded sides of plane sketches — so every later chapter is built on getting this procedure right.\n\nHow to use it:\nBring all terms to one side so the inequality compares against zero. Find the boundary points: zeros of the expression (numerator zeros for a fraction) and any points where the expression is undefined (denominator zeros). Split the number line at those boundaries. Test one easy value in each interval and record the sign. Collect the intervals whose sign satisfies the inequality, using round brackets for excluded boundaries (strict inequality, or denominator zeros) and square brackets for included boundaries (non-strict numerator zeros).\n\nSmall example to anchor it:\nOn $\\dfrac{x-1}{x+1}<1$, subtract $1$ to get $\\dfrac{x-1}{x+1}-1=\\dfrac{-2}{x+1}<0$. Boundary points: numerator is never zero, denominator is zero at $x=-1$ (always excluded). Test $x=-2$ in $(-\\infty,-1)$: $\\dfrac{-2}{-1}=+2$, not $<0$. Test $x=0$ in $(-1,\\infty)$: $\\dfrac{-2}{1}=-2$, satisfies $<0$. Solution: $(-1,\\infty)$.\n\nCommon trap:\nNever multiply both sides of a rational inequality by a denominator whose sign you do not know — if it is negative, the inequality direction silently flips. Combine into a single fraction first, then run the sign chart. The same caution applies to multiplying by any variable expression.\n\nBefore you practise:\nOut loud, name the boundary points, name the intervals they create, and decide in advance whether each boundary is included or excluded based on the operator and whether it came from a numerator or denominator. Only then test signs."
    },
    {
      id: "00000003-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R2-Q",
      title:
        "Trigonometry: exact values, compound/double-angle formulae, amplitude/period, single-sine form",
      order: 338,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ],
      lessonMarkdown:
        "What this means:\nTrigonometry is the language of circular motion and waves. Its two main characters, sine and cosine, are defined as coordinates on the unit circle — a circle of radius $1$ centred at the origin. Starting from the point $(1,0)$, if you travel an angle $\\theta$ counter-clockwise around the circle you land at the point $(\\cos\\theta,\\sin\\theta)$. Cosine is the $x$-coordinate and sine is the $y$-coordinate. Every identity in this section is just a relationship between those coordinates.\n\nExact values from reference triangles. You will never memorise sine and cosine of every angle — and you do not need to. Three triangles cover everything. The $45$-$45$-$90$ triangle (legs $1,1$, hypotenuse $\\sqrt2$) gives $\\sin(45^\\circ)=\\cos(45^\\circ)=\\tfrac{\\sqrt2}{2}$. The $30$-$60$-$90$ triangle (sides $1,\\sqrt3,2$) gives $\\sin(30^\\circ)=\\tfrac12$, $\\cos(30^\\circ)=\\tfrac{\\sqrt3}{2}$, $\\sin(60^\\circ)=\\tfrac{\\sqrt3}{2}$, $\\cos(60^\\circ)=\\tfrac12$. When a problem gives you a ratio like $\\sin A=\\tfrac35$ with $A$ acute, draw the $3$-$4$-$5$ right triangle (opposite $3$, adjacent $4$, hypotenuse $5$) and every ratio for $A$ falls out: $\\cos A=\\tfrac45$, $\\tan A=\\tfrac34$. The triangle resolves all unknowns at once.\n\nCompound-angle formulas. When you need the sine or cosine of a sum or difference of two angles, do not split it into individual sines or cosines — there is no such rule. Use the compound-angle identities:\n\n$$\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B,\\qquad \\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B.$$\n\nNotice the sign flip on the cosine identity — when the angles are added, the formula subtracts. This lets you compute exact values for angles built out of the reference angles: for instance $\\cos(\\pi/12) = \\cos(45^\\circ-30^\\circ) = \\cos45^\\circ\\cos30^\\circ+\\sin45^\\circ\\sin30^\\circ = \\tfrac{\\sqrt6+\\sqrt2}{4}$. No decimal approximation; the answer is exact.\n\nDouble-angle formulas are the same identities with $B=A$:\n\n$$\\sin(2A)=2\\sin A\\cos A,\\qquad \\cos(2A)=\\cos^2A-\\sin^2A=1-2\\sin^2A=2\\cos^2A-1.$$\n\nThe three equivalent forms of $\\cos(2A)$ all come from the Pythagorean identity $\\sin^2A+\\cos^2A=1$. The form to pick depends on the question: if you only know $\\sin A$, use $1-2\\sin^2A$; if you only know $\\cos A$, use $2\\cos^2A-1$.\n\nAmplitude and period. A wave of the form $y=A\\sin(B(x-C))+D$ is a sine wave stretched vertically by $|A|$, horizontally compressed by $1/|B|$, shifted right by $C$ and up by $D$. The **amplitude** is $|A|$ — the vertical reach above and below the centre line $y=D$. The **period** is $2\\pi/|B|$ — the horizontal distance the wave takes to complete one full cycle. Note that the period depends only on the coefficient of $x$ inside the function, *not* on the amplitude or vertical shift. For $y=3\\sin(2x-\\pi/4)$, the amplitude is $3$ and the period is $2\\pi/2=\\pi$.\n\nSingle-sine form. Any sum of a sine and cosine of the same angle, $a\\sin x+b\\cos x$, is itself a single sine wave with a phase shift:\n\n$$a\\sin x+b\\cos x=R\\sin(x+\\alpha),\\qquad R=\\sqrt{a^2+b^2},\\qquad \\tan\\alpha=\\tfrac{b}{a}.$$\n\n$R$ is the combined amplitude (Pythagoras on the right triangle with legs $a$ and $b$) and $\\alpha$ is the phase shift. This is the workhorse identity behind signal processing — every audio waveform and AC voltage is built by adding sine and cosine components, then collapsed back to a single $R\\sin(x+\\alpha)$ phasor.\n\nThe single shortcut to remember: sine and cosine are coordinates on the unit circle, and every identity in R1.2 is just a rule relating those coordinates. If a question gives you one trig ratio, draw the reference triangle — the rest of the ratios fall out by Pythagoras.\n\nWhy this matters:\nExact trig values, compound and double angles, amplitude/period, and single-sine form are the working vocabulary for limits, derivatives, integrals of trig expressions, complex numbers (Euler's formula), vector geometry (dot products), and any periodic modelling. Getting a wrong sign or losing exactness here corrupts every downstream calculation.\n\nHow to use it:\nIdentify what you have (a ratio, a compound angle, a transformed wave) and what you need. Draw the reference triangle to recover missing ratios. Pick the right identity for the target — compound-angle sum/difference, double-angle, or single-sine form — write it out before substituting. Keep surds and fractions exact through the calculation; only convert to a decimal as a final sanity check, not as the answer.\n\nSmall example to anchor it:\nFor $\\cos(\\pi/12)$: rewrite $\\pi/12 = \\pi/4 - \\pi/6$, apply $\\cos(A-B) = \\cos A\\cos B + \\sin A\\sin B$, substitute the exact reference-triangle values $\\cos(\\pi/4)=\\sin(\\pi/4)=\\tfrac{\\sqrt2}{2}$, $\\cos(\\pi/6)=\\tfrac{\\sqrt3}{2}$, $\\sin(\\pi/6)=\\tfrac12$ to get $\\tfrac{\\sqrt6+\\sqrt2}{4}$.\n\nCommon trap:\nTwo recurring mistakes: writing $\\sin(A+B)=\\sin A+\\sin B$ (there is no such rule — always use the compound-angle formula); and writing $R=a+b$ in the single-sine form (the correct amplitude is the hypotenuse $R=\\sqrt{a^2+b^2}$). Also: never convert to decimals when the question asks for an exact value.\n\nBefore you practise:\nOut loud, state which identity you will use, name the reference triangle(s) that produce each ratio, and confirm the quadrant of every angle (acute = quadrant I, all ratios positive). Only then substitute."
    },
    {
      id: "00000003-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R3-Q",
      title:
        "Functions: domain/range, graph sketching, split functions, tangent identity",
      order: 339,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ],
      lessonMarkdown:
        'What this means:\nA function is a deterministic rule: feed it one input from its domain, and it returns one output. The domain is the set of inputs the rule will accept; the range is the set of outputs it actually produces as the input varies over the domain. "Domain" answers the question *what can I feed in*, "range" answers *what comes out*.\n\nDomain comes first. Almost every R1.3 question begins with a domain decision because the same algebraic formula can describe different functions on different domains. Three restrictions cover the overwhelming majority of cases: a square root $\\sqrt{u}$ demands $u\\ge 0$, a fraction $1/u$ demands $u\\ne 0$, a logarithm $\\ln u$ demands $u>0$. When the function combines several of these (a square root *over* a denominator, say), the domain is the *intersection* of the individual conditions: every restriction has to be satisfied at once. Translating each restriction into an inequality and solving the inequality (using the R1.1 sign-chart procedure) is the entire domain-finding workflow.\n\nRange is read off the graph or, when no graph is handy, from the structure of the formula. The principal square root $\\sqrt{u}$ is always non-negative, so any $\\sqrt{\\text{stuff}}$ has range contained in $[0,\\infty)$. A polynomial of even degree with a positive leading coefficient has a global minimum, so its range is $[\\min, \\infty)$. Range work in R1.3 is mostly recognising these structural facts — full "find every $y$-value attained" questions show up later in the course (see R1.7 on stationary points).\n\nComposition feeds one function into another. The expression $g(f(x))$ — also written $(g\\circ f)(x)$ — means *apply $f$ first*, then apply $g$ to the result. Concretely, for $f(x)=x+5$ and $g(x)=x^2-3$:\n\n$$g(f(x)) = g(x+5) = (x+5)^2 - 3 = x^2+10x+25-3 = x^2+10x+22.$$\n\nTwo warnings. First, *substitute the whole output of $f$* into the input slot of $g$ — common mistake is to substitute only part of it (writing $x^2+5-3$ instead of $(x+5)^2-3$). Second, composition is *not* commutative: $f(g(x))$ is a different function from $g(f(x))$. Here $f(g(x))=g(x)+5=x^2+2$, which is not the same as $x^2+10x+22$.\n\nThe domain of $g\\circ f$ is every $x$ that survives both gates. The input $x$ must be in the domain of $f$ (otherwise $f(x)$ is not defined and the chain breaks), and the output $f(x)$ must be in the domain of $g$ (otherwise $g$ refuses it). In the example above both $f$ and $g$ are polynomials with domain $\\mathbb{R}$, so the composition is also defined for every real $x$. But for $f(x)=x-1$ and $g(x)=\\sqrt{x}$, the composition $g(f(x))=\\sqrt{x-1}$ requires $x-1\\ge 0$, i.e. $x\\ge 1$ — the inner function happily produces negative values, but the outer function rejects them.\n\nPiecewise (split) functions define different formulas on different pieces of the domain. A standard example is $|x|$, which equals $-x$ on $(-\\infty,0)$ and $x$ on $[0,\\infty)$. To evaluate a piecewise function at a point, first decide *which branch* applies (which interval the input falls into), then plug into that branch\'s formula. To check continuity at a join, evaluate the formulas on both sides at the boundary and see whether they agree.\n\nThe single shortcut to remember: a function is a rule with a gate on the input. Domain work is solving the gate as an inequality (which is exactly the R1.1 procedure). Composition is feeding the output of one function into the next, *inside-out*, with the inner function\'s domain restrictions inherited.\n\nWhy this matters:\nAlmost every later calculus mistake starts as a function-domain mistake. The domains of derivatives, the intervals where limits are valid, the bounds on integrals, and the regions where graphs are drawn all begin with a square-root, denominator, or logarithm restriction. Get this wrong here and every downstream answer carries the error.\n\nHow to use it:\nFirst, list every domain restriction on the original expression: $\\sqrt{u}$ needs $u\\ge 0$, $1/u$ needs $u\\ne 0$, $\\ln u$ needs $u>0$. Second, solve each restriction as an inequality (sign chart). Third, intersect the conditions — every restriction must hold simultaneously. For composition $g(f(x))$, the domain is every $x$ in the domain of $f$ such that $f(x)$ is also in the domain of $g$ — both gates apply.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{25-x^2}$: the square root requires $25-x^2\\ge 0$, equivalently $x^2\\le 25$, i.e. $-5\\le x\\le 5$. Domain is $[-5,5]$. For composition $g(f(x))$ with $f(x)=x+5$ and $g(x)=x^2-3$: both are polynomials with domain $\\mathbb{R}$, so the composition has domain $\\mathbb{R}$, and $g(f(x))=(x+5)^2-3=x^2+10x+22$.\n\nCommon trap:\nTwo recurring mistakes. First, simplifying *before* checking the domain — algebraic simplification can silently drop restrictions, e.g. $\\sqrt{x}^2$ simplifies to $x$ but the original required $x\\ge 0$. Second, confusing $f(g(x))$ with $g(f(x))$ — composition is not commutative; the *inner* function is the one written closer to $x$.\n\nBefore you practise:\nOut loud, name every restriction on the original expression, solve each as an inequality, intersect them — only then evaluate or compose.'
    },
    {
      id: "00000003-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R4-Q",
      title:
        "Limits of rational functions: evaluate finite and infinite rational limits",
      order: 340,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393",
        "00000007-0000-4000-8000-000000003394",
        "00000007-0000-4000-8000-000000003395"
      ],
      lessonMarkdown:
        "What this means:\nA limit $\\lim_{x\\to a} f(x)$ asks where the function is *heading* as $x$ approaches $a$ — not where the function actually is at $x=a$. The two can disagree, or the function might not even be defined at $a$, and the limit still exists. The limit cares only about behaviour on both sides of $a$, not at $a$ itself.\n\nFor a rational function $f(x) = p(x)/q(x)$ where $p$ and $q$ are polynomials, the strategy depends on what direct substitution gives. There are three cases.\n\nCase 1 — Direct substitution works. If $q(a)\\ne 0$, then $f$ is continuous at $a$ and $\\lim_{x\\to a} f(x) = f(a) = p(a)/q(a)$. Plug in and you are done. Always try this first — most rational-function limits at a finite point will not even need any algebra.\n\nCase 2 — Removable hole ($0/0$). If direct substitution gives $0/0$, both $p(a)=0$ and $q(a)=0$. By the factor theorem, $(x-a)$ divides both $p(x)$ and $q(x)$, so we can write $p(x)=(x-a)P(x)$ and $q(x)=(x-a)Q(x)$. For $x\\ne a$ the common $(x-a)$ factor cancels:\n\n$$\\frac{p(x)}{q(x)} = \\frac{(x-a)P(x)}{(x-a)Q(x)} = \\frac{P(x)}{Q(x)},\\qquad x\\ne a.$$\n\nThe cancellation is valid for the limit because the limit only inspects $x\\ne a$. Now compute $\\lim_{x\\to a} P(x)/Q(x)$ — if that limit is just direct substitution again, you are done. (If you still get $0/0$, repeat: there is a higher-multiplicity factor $(x-a)^2$, and you cancel again.) Concretely, $\\lim_{x\\to 2} \\dfrac{x-2}{x^2-5x+6}$: substituting gives $0/0$, so factor the denominator as $(x-2)(x-3)$, cancel the shared $(x-2)$ to get $\\dfrac{1}{x-3}$, then substitute $x=2$: $\\dfrac{1}{2-3}=-1$.\n\nCase 3 — Vertical asymptote ($k/0$ with $k\\ne 0$). If $p(a)\\ne 0$ but $q(a)=0$, the function blows up near $a$. The two-sided limit does not exist as a finite number; depending on signs the function may approach $+\\infty$, $-\\infty$, or have different one-sided behaviours. This is a *determinate* divergent case, not an indeterminate one — no cancellation is possible.\n\nLimits at infinity work differently — degree comparison instead of factoring. For $\\lim_{x\\to\\infty} p(x)/q(x)$, only the highest-power term in $p$ and the highest-power term in $q$ matter when $x$ is huge; the lower-order terms become relatively negligible. Three sub-cases:\n\n$$\\text{If } \\deg p < \\deg q : \\quad \\lim_{x\\to\\infty} \\frac{p(x)}{q(x)} = 0.$$\n\n$$\\text{If } \\deg p = \\deg q : \\quad \\lim_{x\\to\\infty} \\frac{p(x)}{q(x)} = \\frac{\\text{leading coefficient of } p}{\\text{leading coefficient of } q}.$$\n\n$$\\text{If } \\deg p > \\deg q : \\quad \\lim_{x\\to\\infty} \\frac{p(x)}{q(x)} = \\pm\\infty \\;(\\text{no finite limit}).$$\n\nConcretely, $\\lim_{x\\to\\infty}\\dfrac{2x^2-3x+7}{3x^2+x-1}$ has equal degrees, so the limit is the ratio of leading coefficients $2/3$. The $-3x+7$ in the numerator and the $+x-1$ in the denominator vanish in importance as $x$ grows because the squared terms dominate.\n\nThe single shortcut to remember: a limit asks where the function is *heading*, not where it lands. Every rational-function limit starts with direct substitution; if that gives $0/0$, factor and cancel; if it gives $k/0$ ($k\\ne 0$), the function blows up. For limits at infinity, compare degrees instead of factoring.\n\nWhy this matters:\nRational limits are the doorway to derivatives and continuity. Every derivative is a limit of a difference quotient, and that quotient is built to *deliberately* hit $0/0$ — so cancelling the shared factor cleanly is exactly the skill you need next.\n\nHow to use it:\nFirst, always try direct substitution. If it gives a finite number, you are done. If it gives $0/0$, factor numerator and denominator, cancel the shared $(x-a)$ factor (valid because the limit ignores $x=a$), and substitute into the simplified expression. If it gives $k/0$ with $k\\ne 0$, the function has a vertical asymptote and the two-sided limit does not exist. For limits at infinity, compare degrees: lower top $\\to 0$; equal degrees $\\to$ ratio of leading coefficients; higher top $\\to \\pm\\infty$.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to 2}\\dfrac{x-2}{x^2-5x+6}$: direct substitution gives $0/0$. Factor the denominator $(x-2)(x-3)$, cancel $(x-2)$, then substitute $x=2$ into $\\dfrac{1}{x-3}$ to get $-1$. The original function is undefined at $x=2$, but the limit at $x=2$ is $-1$.\n\nCommon trap:\nTwo recurring mistakes. First, reporting $0/0$ as the answer — it is an *indeterminate* flag, not a value. Second, conflating the cancelled expression with the original function: the limit is well-defined at $x=a$ after cancellation, but the original rational expression is still undefined there because of division by zero.\n\nBefore you practise:\nOut loud, name which of the four cases applies (direct substitution, removable hole, vertical asymptote, or limit at infinity) before reaching for any algebra."
    },
    {
      id: "00000003-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R5-Q",
      title:
        "Simple differentiation: differentiate algebraic, trigonometric, exponential/logarithmic-style expressions",
      order: 341,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402",
        "00000007-0000-4000-8000-000000003403",
        "00000007-0000-4000-8000-000000003404",
        "00000007-0000-4000-8000-000000003405"
      ],
      lessonMarkdown:
        "What this means:\nThe derivative $f'(x)$ measures the *instantaneous rate of change* of $f$ at the point $x$. Geometrically it is the slope of the tangent line to the graph of $f$ at $(x, f(x))$. Defined as a limit of average slopes — average change in $f$ across a small interval, taken in the limit as the interval shrinks to zero:\n\n$$f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}.$$\n\nComputing every derivative from this limit would be punishing, so the course gives you a handful of rules that let you evaluate the limit symbolically. The skill is rule *selection*: recognise the structure of the expression before you reach for any rule. Five structures cover almost every R1.5 problem.\n\n1. Basic / power-rule case. An expression like $x^n$, $\\sqrt{x}$, $e^x$, $\\ln x$, $\\sin x$, $\\cos x$ has a memorised derivative. Combine with a constant multiple ($\\tfrac{d}{dx}(cf(x))=cf'(x)$) and a sum ($\\tfrac{d}{dx}(f+g)=f'+g'$): both rules let you differentiate term by term.\n\n2. Product rule. When the expression is two things *multiplied*: $\\dfrac{d}{dx}(uv) = u'v + uv'$. Each factor takes a turn being differentiated while the other is held fixed, then the two contributions are added. For example, $\\dfrac{d}{dx}(x\\ln x)$: let $u=x$, $v=\\ln x$, so $u'=1$, $v'=1/x$, giving $1\\cdot \\ln x + x\\cdot \\tfrac1x = \\ln x + 1$.\n\n3. Quotient rule. When the expression is one thing *divided* by another and neither side simplifies: $\\dfrac{d}{dx}\\!\\left(\\dfrac{u}{v}\\right) = \\dfrac{u'v - uv'}{v^2}$. Sign of the middle matters — $u'v$ minus $uv'$, not the other way around. Many quotients can be rewritten as a product or a sum to avoid this rule entirely (e.g. $\\dfrac{1}{x^3}=x^{-3}$, $\\dfrac{x^2+3}{x}=x+3x^{-1}$).\n\n4. Chain rule. When the expression is one function *inside* another — a *composite* $f(g(x))$ — the rates multiply like meshing gears: $\\dfrac{d}{dx} f(g(x)) = f'(g(x))\\cdot g'(x)$. The classic example is $\\dfrac{d}{dx}\\!\\big(e^{-x^2/2}\\big)$: the outer function is $e^u$ with $u=-x^2/2$, so the outer derivative at $u$ is $e^u = e^{-x^2/2}$, and the inner derivative is $-x$. Product: $-xe^{-x^2/2}$. The dropped factor of $g'(x)$ is the most common chain-rule error.\n\n5. Mixed. When the structure has more than one of the above — e.g. $x\\cos(2x)$ is a *product* whose second factor $\\cos(2x)$ is itself a *composite* — you stack the rules. Treat the outer structure first (product), then drill into each factor with whatever rule its structure needs (chain for $\\cos(2x)$). For $\\dfrac{d}{dx}\\!\\big(x\\cos 2x\\big)$: product rule gives $1\\cdot \\cos 2x + x\\cdot (-2\\sin 2x) = \\cos 2x - 2x\\sin 2x$, where the factor $-2$ in the second term came from the chain rule applied to $\\cos 2x$.\n\nBefore differentiating, write the rule name beside the expression. \"$x\\cos 2x$ — product + chain.\" \"$(2x+5)^3$ — chain on a power.\" \"$\\dfrac{1}{x^3}$ — rewrite as $x^{-3}$, power rule.\" This classification habit prevents the two errors that wreck R1.5 quick checks: using the wrong rule, and forgetting the inner derivative on a composite.\n\nThe single shortcut to remember: differentiation is *rule selection*. Before reaching for any derivative, classify the expression by its outer structure — basic term, sum, product, quotient, or composite — and write the rule name next to it. The actual differentiation is then mechanical.\n\nWhy this matters:\nDerivatives are the engine behind tangent lines, stationary points, optimisation, related rates, and curve sketching — every chapter from R1.6 onward needs them. A wrong rule selection here propagates into every downstream answer, and the most common exam mistake is not arithmetic but a missed chain-rule factor.\n\nHow to use it:\nFirst, classify the outer structure of the expression (basic, sum, product, quotient, composite). Second, write the matching rule with placeholders $u$, $v$ before substituting. Third, differentiate each piece — for composites, do not forget to multiply by the inner derivative. Fourth, simplify only after the rule expansion is structurally correct. Often a quotient simplifies to a sum or a product before any rule applies, so try a rewrite first.\n\nSmall example to anchor it:\nFor $\\dfrac{d}{dx}(x\\cos 2x)$: outer structure is a *product*, so $(uv)'=u'v+uv'$ with $u=x$, $v=\\cos 2x$. Inner subproblem: $\\cos 2x$ is a *composite*, so $v'=-2\\sin 2x$ (chain rule with inner derivative $2$). Combine: $1\\cdot\\cos 2x + x\\cdot(-2\\sin 2x) = \\cos 2x - 2x\\sin 2x$.\n\nCommon trap:\nThree recurring mistakes. First, writing $(uv)' = u'v'$ — the product of derivatives is *not* the derivative of the product. Second, dropping the chain-rule factor — differentiating the outer function while forgetting to multiply by the inner derivative. Third, applying the quotient rule when a rewrite would convert the expression to a sum or a power (e.g. $\\dfrac{x^2+1}{x}$ is just $x+x^{-1}$).\n\nBefore you practise:\nOut loud, name the outer structure (product? composite? sum?), write the rule with placeholders, identify each piece's derivative — only then substitute."
    },
    {
      id: "00000003-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R6-Q",
      title: "Tangents and normals: compute tangent/normal equations from derivatives",
      order: 342,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413",
        "00000007-0000-4000-8000-000000003414",
        "00000007-0000-4000-8000-000000003415"
      ],
      lessonMarkdown:
        "What this means:\nA *tangent* line at a point on a curve has the same slope as the curve at that point — it is the straight line that best matches the curve right there. A *normal* line at the same point is perpendicular to the tangent. Together, the tangent and the normal frame the point of contact, and both are determined as soon as the derivative at that point is known.\n\nThe procedure is short. Given a curve $y = f(x)$ and a contact point at $x = a$:\n\n**Step 1 — Find the contact point's $y$-value.** Compute $f(a)$. The point of contact is $(a, f(a))$.\n\n**Step 2 — Compute the tangent slope.** Differentiate to get $f'(x)$, then evaluate at $x=a$. The tangent slope is $m_T = f'(a)$.\n\n**Step 3 — Compute the normal slope.** The normal is perpendicular to the tangent, so $m_N = -\\dfrac{1}{m_T}$ (whenever $m_T \\ne 0$). If $m_T = 0$ the tangent is horizontal and the normal is vertical — a vertical line $x = a$, not in slope form.\n\n**Step 4 — Write both lines in point-slope form** through the contact point $(a, f(a))$: tangent is $y - f(a) = m_T(x - a)$, normal is $y - f(a) = m_N(x - a)$. Rearrange to slope-intercept or standard form if the question asks for one.\n\nConcretely, take $y = 4x + \\dfrac{1}{x}$ at the point $(1, 5)$. The derivative is $y' = 4 - \\dfrac{1}{x^2}$, so at $x = 1$ the tangent slope is $m_T = 4 - 1 = 3$. The normal slope is $m_N = -\\dfrac{1}{3}$. Point-slope: tangent $y - 5 = 3(x - 1)$, which simplifies to $y = 3x + 2$. Normal $y - 5 = -\\dfrac{1}{3}(x - 1)$, which rearranges (multiply by $3$) to $3y - 15 = -(x - 1)$, then $x + 3y = 16$.\n\nThe most common mistake is using the curve's $y$-value as the slope, or differentiating once and reusing the slope at every point instead of evaluating $f'$ at the specific contact $x$. The derivative is the slope *function*; you need to plug in $a$ to get the specific tangent slope at $(a, f(a))$. A second classic slip is forgetting the minus sign on the normal's negative reciprocal, ending up with a slope that is parallel to the tangent rather than perpendicular.\n\nTangent/normal lines are the geometric language behind a lot of later topics — Newton's method approximates roots by following tangent lines, optimisation finds turning points where the tangent is horizontal, and curve sketching uses tangent slopes to decide concavity. They also show up in physics: a particle moving along a curved path would, if released, fly off along the tangent direction, while the normal direction stores the centripetal force.\n\nThe single shortcut to remember: tangent/normal questions are *line-equation* questions in disguise. You only need a point and a slope — the derivative supplies the tangent slope, the negative reciprocal supplies the normal slope, and point-slope form does the rest.\n\nWhy this matters:\nTangents and normals are the geometric language behind Newton's method, optimisation (stationary points are horizontal tangents), and curve sketching (signs of tangent slopes determine where the curve climbs). The procedure here also doubles as a check that you understand point-slope form, which appears everywhere from physics (free-flight trajectories) to computer graphics (surface normals).\n\nHow to use it:\nFirst, verify or compute the contact point $(a, f(a))$. Second, differentiate to get $f'(x)$ and evaluate at $x=a$ to find the tangent slope $m_T$. Third, take the negative reciprocal $m_N = -1/m_T$ for the normal slope (special case: $m_T = 0$ gives a vertical normal $x = a$). Fourth, substitute into point-slope form: $y - f(a) = m(x - a)$. Rearrange to the requested form (slope-intercept or standard).\n\nSmall example to anchor it:\nFor $y = 4x + 1/x$ at $(1, 5)$: $y' = 4 - 1/x^2$, so $m_T = 4 - 1 = 3$. Then $m_N = -1/3$. Tangent: $y - 5 = 3(x - 1)$ → $y = 3x + 2$. Normal: $y - 5 = -\\dfrac{1}{3}(x - 1)$ → $x + 3y = 16$.\n\nCommon trap:\nTwo recurring mistakes. First, using the $y$-value of the point as the tangent slope — the slope is the derivative at $x=a$, not $f(a)$. Second, dropping the minus sign on the normal — $1/m_T$ alone gives the reciprocal, not the negative reciprocal, and the resulting line is *not* perpendicular.\n\nBefore you practise:\nOut loud, write four lines: the contact point, the tangent slope from $f'(a)$, the normal slope $-1/m_T$, and the point-slope equation. Then rearrange to the form the question asks for."
    },
    {
      id: "00000003-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R7-Q",
      title: "Stationary points: locate and classify stationary points",
      order: 343,
      contentType: "computation",
      interactivityCandidate: "compute",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423",
        "00000007-0000-4000-8000-000000003424",
        "00000007-0000-4000-8000-000000003425"
      ],
      lessonMarkdown:
        "What this means:\nA **stationary point** of $f$ is a point where the tangent line is horizontal — equivalently, where $f'(x)=0$. Three kinds exist:\n\n- **Local maximum**: the graph turns around from increasing to decreasing. $f'$ goes from $+$ to $-$ at that $x$.\n- **Local minimum**: the graph turns around from decreasing to increasing. $f'$ goes from $-$ to $+$.\n- **Stationary inflection**: the graph levels off momentarily but does not turn — both sides of the point continue in the same direction. $f'$ does not change sign.\n\nThe classification is decided entirely by the sign of $f'$ on either side of the stationary point. The standard procedure has four steps.\n\n**Step 1 — Differentiate $f$ and *factor* the derivative.** Factoring is the most important step: a factored $f'(x)$ exposes its roots and lets you read off signs at a glance. For $y = 2x^3 - 9x^2 + 12x - 3$, the derivative is $y' = 6x^2 - 18x + 12 = 6(x^2-3x+2) = 6(x-1)(x-2)$.\n\n**Step 2 — Solve $f'(x)=0$.** The stationary points' $x$-coordinates are the roots of the factored derivative. For the cubic above, $6(x-1)(x-2)=0$ gives $x=1$ and $x=2$.\n\n**Step 3 — Build a sign chart for $f'$.** Place the roots on a number line, pick a test value in each interval, and multiply the factor signs. For $6(x-1)(x-2)$: at $x=0$, $(0-1)(0-2)=(-)(-) = +$; at $x=1.5$, $(0.5)(-0.5)=-$; at $x=3$, $(2)(1)=+$. So $f'$ goes $+,-,+$ across the roots $1,2$.\n\n**Step 4 — Classify each root from the sign change.** At $x=1$: $f'$ changes $+\\to -$, so this is a **local maximum**. The $y$-coordinate is $f(1) = 2-9+12-3 = 2$, so the local max is at $(1,2)$. At $x=2$: $f'$ changes $-\\to +$, so this is a **local minimum**, at $f(2) = 16-36+24-3 = 1$, i.e. $(2,1)$.\n\nRepeated factors and stationary inflections. When $f'(x)$ has an even-multiplicity factor like $x^2$ or $(x-a)^4$, that factor does *not* flip sign as $x$ crosses the root, so the sign of $f'$ is unchanged. That root is a **stationary inflection** — the curve flattens momentarily and continues in the same direction. For example, $f'(x) = x^2(2x-1)(x-1)$ has roots $0$ (double, even), $1/2$, $1$. The $x^2$ factor stays $\\ge 0$ on both sides of $0$, so the sign of $f'$ does not flip — $x=0$ is a stationary inflection. The other two roots $1/2$ and $1$ come from odd-multiplicity factors, so $f'$ does flip; sign-chart analysis classifies them as a maximum and a minimum.\n\nThe classification is what makes stationary-point work *optimisation*. To find the global maximum of $f$ on a closed interval, list every stationary point in the interval, evaluate $f$ at each one and at the two endpoints, and pick the largest value. Without the sign-chart classification you cannot tell which stationary point is actually the maximum — but the procedure above handles every case, including the cubic-like \"two turning points\" pattern and the more exotic stationary-inflection case.\n\nThe single shortcut to remember: stationary points are roots of $f'(x)$; their *classification* (max/min/inflection) comes from the sign chart of $f'$ around each root. Multiplicity decides whether a root flips the sign — odd flips, even does not.\n\nWhy this matters:\nStationary points are the engine of optimisation (find the maximum profit, the minimum cost, the largest area) and the skeleton of curve sketching (peaks, troughs, and inflections frame the whole graph). Mis-classifying a stationary inflection as a max/min — or vice versa — produces wrong answers for every optimisation question downstream.\n\nHow to use it:\nFirst, differentiate $f$ and factor $f'$ — factoring is what makes everything else easy. Second, solve $f'(x) = 0$ for the stationary $x$-values. Third, build a sign chart for $f'$ across the roots, picking one test value per interval and multiplying factor signs. Fourth, classify each root: $+ \\to -$ is a local maximum, $- \\to +$ is a local minimum, no sign change (even-multiplicity factor) is a stationary inflection. Finally, plug the stationary $x$-values back into $f$ for the $y$-coordinates.\n\nSmall example to anchor it:\nFor $y = 2x^3 - 9x^2 + 12x - 3$: $y' = 6(x-1)(x-2)$. Roots at $x = 1, 2$. Sign chart $+, -, +$ gives local max at $(1, 2)$ and local min at $(2, 1)$. For $f'(x) = x^2(2x-1)(x-1)$: roots at $x = 0$ (double), $1/2$, $1$. The squared factor at $0$ doesn't flip sign — stationary inflection. The other two are max ($x = 1/2$) and min ($x = 1$).\n\nCommon trap:\nTwo recurring mistakes. First, assuming every root of $f'$ is automatically a max or a min — even-multiplicity roots produce stationary inflections, not turning points. Second, skipping the $y$-coordinate computation: a question asking for the stationary *points* needs both coordinates, not just the $x$-values where the derivative vanishes.\n\nBefore you practise:\nOut loud, factor $f'$, list the roots with their multiplicities, predict which roots will flip sign (odd) vs. not (even), and only then build the sign chart."
    },
    {
      id: "00000003-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R8-Q",
      title: "Integration: basic antiderivatives and definite integrals",
      order: 344,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      lessonMarkdown:
        "What this means:\nIntegration is the reverse operation of differentiation. Where the derivative asks \"what is the instantaneous rate?\", the integral asks \"given the rate, what function has it?\". A function $F$ is called an **antiderivative** (or **primitive**) of $f$ if $F'(x) = f(x)$. The indefinite integral $\\displaystyle\\int f(x)\\,dx$ is the *family* of all antiderivatives of $f$ — and because every constant differentiates to zero, every antiderivative differs from another by an additive constant. That is what $+C$ records.\n\n$$\\int f'(x)\\,dx = f(x) + C.$$\n\nThe mechanical workhorse for polynomial integration is the **reverse power rule**: $\\displaystyle\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$ for any $n\\ne -1$. Add one to the exponent, divide by the new exponent. (The case $n=-1$ is special: $\\displaystyle\\int x^{-1}\\,dx = \\ln|x|+C$, not a power.) Integration is linear, so a sum integrates term by term and a constant multiplier comes out: $\\displaystyle\\int (3x^2-2x+1)\\,dx = x^3 - x^2 + x + C$. The fastest self-check is to differentiate your answer — it should give back the integrand.\n\nA known value pins down $C$. Many problems give you $f'(x)$ and a single value $f(x_0) = y_0$ and ask you to recover $f(x)$ completely. The procedure is straightforward.\n\n**Step 1 — Integrate $f'(x)$** term by term to get the general antiderivative $f(x) = F(x) + C$.\n\n**Step 2 — Substitute the known point.** Plug in $x = x_0$: $f(x_0) = F(x_0) + C$. The left side is the given value $y_0$, so $C = y_0 - F(x_0)$.\n\n**Step 3 — Write the final answer** with that specific $C$ substituted back.\n\nFor example, if $f'(x) = 3x^2 - 2x + 1$ and $f(2) = 3$: integrating gives $f(x) = x^3 - x^2 + x + C$. Substituting $x=2$: $8 - 4 + 2 + C = 6 + C = 3$, so $C = -3$. Therefore $f(x) = x^3 - x^2 + x - 3$.\n\nA definite integral $\\displaystyle\\int_a^b f(x)\\,dx$ is a single number, not a function. The fundamental rule, often written as the **fundamental theorem of calculus**, is $\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$, where $F$ is *any* antiderivative of $f$. The constant of integration is irrelevant because it cancels in the subtraction. For example $\\displaystyle\\int_0^1 e^{3x}\\,dx = \\big[\\tfrac{e^{3x}}{3}\\big]_0^1 = \\tfrac{e^3-1}{3}$. Geometrically the value is the signed area between the curve and the $x$-axis on the interval $[a,b]$.\n\nA few non-power integrands worth remembering: $\\displaystyle\\int \\dfrac{1}{ax+b}\\,dx = \\dfrac{1}{a}\\ln|ax+b| + C$, which follows from the chain rule in reverse; $\\displaystyle\\int e^{ax}\\,dx = \\dfrac{e^{ax}}{a} + C$; $\\displaystyle\\int \\sin(ax)\\,dx = -\\dfrac{\\cos(ax)}{a} + C$. The pattern in all three is the same: integrate as you would for $x$ alone, then divide by the constant that multiplies $x$ inside the function. Forgetting that division is the most common error.\n\nThe single shortcut to remember: integration is *reverse differentiation*. Every integration rule is a differentiation rule read backwards. The $+C$ records the family of vertical shifts that all share the same derivative.\n\nWhy this matters:\nIntegration reverses rates of change and accumulates quantities — area under a curve, total displacement from velocity, total charge from current, total revenue from a price rate. It is half of all of calculus, and the constant-of-integration trick (initial condition pinning down $C$) is how every real-world recovery problem works.\n\nHow to use it:\nFirst, integrate term by term using the reverse power rule $\\int x^n\\,dx = x^{n+1}/(n+1) + C$ (for $n \\ne -1$) and the special-case rules for $1/x$, $e^{ax}$, $\\sin(ax)$, $\\cos(ax)$. Include $+C$ in every indefinite-integral answer. Second, if a starting condition is given, substitute it into the general antiderivative and solve for $C$. Third, for a definite integral, evaluate the antiderivative at both endpoints and subtract — the $C$ cancels.\n\nSmall example to anchor it:\nFor $f'(x) = 3x^2 - 2x + 1$ with $f(2) = 3$: integrate to get $f(x) = x^3 - x^2 + x + C$. Plug in $x = 2$: $8 - 4 + 2 + C = 6 + C = 3$, so $C = -3$. Final: $f(x) = x^3 - x^2 + x - 3$.\n\nCommon trap:\nTwo recurring mistakes. First, dropping $+C$ on an indefinite integral — the answer is then a single function rather than the required family. Second, forgetting the chain-rule correction when integrating $e^{ax}$ or $1/(ax+b)$: the answer divides by the inner coefficient $a$. Always self-check by differentiating your antiderivative.\n\nBefore you practise:\nOut loud, name the integration rule you will use, write the general antiderivative with $+C$, differentiate it mentally to confirm — only then apply any initial condition."
    },
    {
      id: "00000003-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R9-Q",
      title: "Integration by substitution: choose substitutions and evaluate",
      order: 345,
      contentType: "computation",
      interactivityCandidate: "step-fill",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      lessonMarkdown:
        "What this means:\nSubstitution is changing into more comfortable clothes.\n\nA tangled integral in $x$ is re-dressed in a new variable $u$.\n\nYou pick $u$ so the whole thing becomes a plain, standard form you already know.\n\nIt is the chain rule run in reverse.\n\n$$du=g'(x)\\,dx.$$\n\nThat $du$ step is the bookkeeping that converts the measuring tape, not just the variable name.\n\nRewrite every $x$-piece in terms of $u$, integrate, and substitute back.\n\nFor a definite integral, convert the limits to $u$-values instead.\n\nSubstitution is the workhorse behind real engineering integrals — changing variables in probability, switching to polar coordinates, and separating differential equations.\n\nFor a first pass, substitution is the chain rule backwards. The inside expression becomes the new variable, but the differential must change too.\n\nWhy this matters:\nSubstitution turns many impossible-looking integrals into a standard power, logarithm, or trig integral.\n\nHow to use it:\nChoose $u$ as the repeated inside expression, compute $du$, rewrite every remaining factor and limit, integrate in $u$, then substitute back if needed.\n\nSmall example to anchor it:\nFor $\\int x^2(x^3+1)^5dx$, choose $u=x^3+1$, so $x^2dx=du/3$.\n\nCommon trap:\nDo not change the integrand to $u$ while leaving old x-limits or unmatched x-factors behind.\n\nBefore you practise:\nCheck that every symbol in the rewritten integral is in the same variable before integrating."
    },
    {
      id: "00000003-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R10-Q",
      title: "Area and volume: areas under/between curves and volumes where included",
      order: 346,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      lessonMarkdown:
        "What this means:\nArea-and-volume problems all reduce to *integrate the cross-section*. Decide what kind of cross-section the region or solid has, write its area as a function of position, then integrate that area along the relevant axis.\n\nArea under a curve. For a region between a curve $y = f(x)$ and the $x$-axis on $[a, b]$, the *signed* area is $\\int_a^b f(x)\\,dx$. If you want the actual *geometric* area (always non-negative), and the curve dips below the $x$-axis somewhere on $[a,b]$, you have to split the interval at every zero of $f$ and integrate the absolute value on each piece:\n\n$$A = \\int_a^b |f(x)|\\,dx.$$\n\nAlways check the sign of $f$ on the interval before reporting a signed integral as an area. If $f$ is positive throughout (the simplest and most common case), the signed integral equals the geometric area directly. For $f(x) = 2x^2 - 1$ on $[1, 2]$: at $x=1$ the value is $1$, at $x=2$ it is $7$, and $f$ is continuous and increasing on the interval, so $f > 0$ throughout. The area is $\\int_1^2 (2x^2-1)\\,dx = \\big[\\tfrac{2x^3}{3} - x\\big]_1^2 = (\\tfrac{16}{3} - 2) - (\\tfrac{2}{3} - 1) = \\tfrac{10}{3} + \\tfrac{1}{3} = \\tfrac{11}{3}$.\n\nArea between two curves. For a region between two curves $y = f(x)$ (the upper) and $y = g(x)$ (the lower) on $[a, b]$, the cross-sectional height of a vertical strip at $x$ is $f(x) - g(x)$, so the area is $\\int_a^b [f(x) - g(x)]\\,dx$. Be careful: if the two curves cross within $[a, b]$, you must split the interval at the intersection points so that you always integrate (upper − lower), never (lower − upper).\n\nVolume of revolution (disc method) about the $x$-axis. Rotate the region between $y = f(x)$ and the $x$-axis on $[a, b]$ around the $x$-axis. The resulting solid is a stack of circular discs. The disc at position $x$ has radius $|f(x)|$, so its area is $\\pi f(x)^2$. Integrating over the stack gives the total volume:\n\n$$V = \\pi \\int_a^b f(x)^2\\,dx.$$\n\nNote the *square*: even when $f(x)$ is negative, $f(x)^2$ is positive, so the volume formula doesn't need an absolute value the way the area formula does. The radius is always the geometric quantity $|f(x)|$, but squared it becomes $f(x)^2$ either way.\n\nConcretely, $V = \\pi\\int_0^1 (x^2+1)^2\\,dx$ for the region under $y = x^2 + 1$ on $[0, 1]$ rotated about the $x$-axis. Expand the integrand: $(x^2+1)^2 = x^4 + 2x^2 + 1$. Integrate: $\\pi\\big[\\tfrac{x^5}{5} + \\tfrac{2x^3}{3} + x\\big]_0^1 = \\pi\\big(\\tfrac{1}{5} + \\tfrac{2}{3} + 1\\big)$. Combine over the common denominator $15$: $\\tfrac{3}{15} + \\tfrac{10}{15} + \\tfrac{15}{15} = \\tfrac{28}{15}$, so $V = \\tfrac{28\\pi}{15} \\approx 5.864$.\n\nWhether the question asks for area or volume, the pattern is the same: identify the cross-section, write its area as a function of position, integrate. Real-world applications include the volume of machined parts, fuel-tank capacity, centroids of laminae, and work done by a variable force — every one of these is an integral of a cross-section.\n\nThe single shortcut to remember: area and volume questions are *slice* questions. Decide what one thin slice looks like, write its area as a function of position, then integrate that area along the relevant axis. Every formula in R1.10 comes from this one pattern.\n\nWhy this matters:\nThese integrals quantify real-world geometric quantities — the area of a cross-section, the volume of a machined part, the capacity of a tank. The disc method also generalises to washers and shells in later chapters, so the slice-and-integrate habit pays off downstream.\n\nHow to use it:\nFirst, sketch the region or solid. Second, identify the cross-section: a thin vertical strip of height $f(x)$ (for area) or a thin disc of radius $|f(x)|$ (for volume of revolution about the $x$-axis). Third, write the slice's area as a function of $x$: $f(x)$ for a strip, $\\pi f(x)^2$ for a disc. Fourth, integrate over the interval $[a, b]$. Fifth, if computing geometric area, check whether $f$ crosses the $x$-axis on the interval — if so, split or use $|f|$.\n\nSmall example to anchor it:\nFor $y = 2x^2 - 1$ on $[1, 2]$: $f > 0$ throughout (check at endpoints), so the geometric area equals $\\int_1^2 (2x^2-1)\\,dx = [\\tfrac{2x^3}{3} - x]_1^2 = \\tfrac{10}{3} + \\tfrac{1}{3} = \\tfrac{11}{3}$. Rotating $y = x^2 + 1$ on $[0, 1]$ about the $x$-axis: $V = \\pi\\int_0^1 (x^2+1)^2\\,dx = \\pi\\int_0^1 (x^4+2x^2+1)\\,dx = \\tfrac{28\\pi}{15}$.\n\nCommon trap:\nTwo recurring mistakes. First, treating a signed integral as a geometric area when the curve dips below the $x$-axis — those negative contributions cancel positive ones. Second, forgetting the $\\pi$ on the volume formula or forgetting to *square* the function value (the disc area is $\\pi r^2$, not $\\pi r$).\n\nBefore you practise:\nOut loud, identify the slice (strip or disc), write its area in terms of $f(x)$ and $dx$, name the interval — only then set up the integral."
    },
    {
      id: "00000003-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R11-Q",
      title: "Logarithms: simplify and solve logarithmic expressions/equations",
      order: 347,
      contentType: "computation",
      interactivityCandidate: "plot",
      priority: 1,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      lessonMarkdown:
        "What this means:\nA logarithm answers a single question: *what exponent?* The expression $\\log_b N$ is defined as the unique number $p$ such that $b^p = N$. The base $b$ must be positive and not equal to $1$; the argument $N$ must be positive. So the two equations\n\n$$\\log_b N = p \\quad \\Longleftrightarrow \\quad b^p = N$$\n\nsay *exactly the same thing*. The first puts $p$ as the unknown; the second puts $N$ as the unknown. Rewriting between log form and exponential form is the safest first move on any logarithm problem.\n\nThree logarithm laws come from the three exponent laws, with all of them stated for the same base $b$ (and $M, N > 0$):\n\n$$\\log_b(MN) = \\log_b M + \\log_b N, \\qquad \\log_b\\!\\left(\\dfrac{M}{N}\\right) = \\log_b M - \\log_b N, \\qquad \\log_b(M^p) = p \\log_b M.$$\n\nThe product law turns multiplication into addition, the quotient law turns division into subtraction, and the power law moves an exponent in front as a coefficient. Together they let you fold a complicated logarithmic expression into a single $\\log$, or expand a single $\\log$ into a sum and difference of simpler ones. The product law is the historical reason logarithms exist: before electronic calculators, multiplying huge numbers (like the orbital calculations in astronomy) was reduced to looking up two logs and adding them.\n\nSolving a logarithmic equation usually goes: combine all logs on one side into a single logarithm using the laws, then peel off the logs using the **one-to-one property** $\\log_b M = \\log_b N \\Leftrightarrow M = N$ (valid because $\\log_b$ is a strictly increasing function on its domain).\n\nConcrete example: $\\ln x = 3\\ln 2 + 2\\ln 3$. Use the power law in reverse on the right: $3\\ln 2 = \\ln(2^3) = \\ln 8$ and $2\\ln 3 = \\ln(3^2) = \\ln 9$. Now the right is $\\ln 8 + \\ln 9$, which by the product law equals $\\ln(8 \\cdot 9) = \\ln 72$. So $\\ln x = \\ln 72$, and the one-to-one property gives $x = 72$.\n\nSolving an exponential equation typically goes the other way: take logs of both sides to bring the variable down from the exponent. For instance, $5^x = 17$ becomes $x\\ln 5 = \\ln 17$ (after taking $\\ln$ of both sides and applying the power law), so $x = \\ln 17 / \\ln 5$. The **change-of-base** formula $\\log_b N = \\dfrac{\\ln N}{\\ln b}$ is the same operation written compactly — it lets you compute any logarithm from natural logarithms (which are what your calculator gives).\n\nWhen the exponent appears more than once, try a substitution. Take $2^{2x+1} - 17 \\cdot 2^x + 8 = 0$. The term $2^{2x+1}$ rewrites as $2 \\cdot (2^x)^2$, so letting $u = 2^x$ converts the equation to $2u^2 - 17u + 8 = 0$ — a familiar quadratic. Solve it the usual way to get $u = 8$ or $u = 1/2$, then go back: $2^x = 8 \\Rightarrow x = 3$, $2^x = 1/2 \\Rightarrow x = -1$. Both are valid because $2^x > 0$ for every $x$ — but always check that each candidate keeps every $\\log$ in the original equation positive.\n\nLogarithmic scales appear wherever the quantity being measured spans many orders of magnitude. Decibels measure sound intensity, the Richter scale measures earthquake energy, pH measures hydrogen-ion concentration — all are logs. And in computer science, a binary search runs in $\\log n$ time because each comparison halves the search space, which is the same gearbox-ratio idea that makes the product law useful.\n\nThe single shortcut to remember: $\\log_b N = p$ and $b^p = N$ say *exactly* the same thing. Rewriting back and forth between log form and exponential form is the safest first move on any logarithm problem.\n\nWhy this matters:\nLogs and exponentials appear in growth, decay, inverse functions, and integration. Their laws only work inside the correct domain.\n\nHow to use it:\nCheck that every logarithm input is positive, use log laws to combine or separate terms, rewrite as an exponential equation when useful, then solve.\n\nSmall example to anchor it:\n$\\ln x=3\\ln2+2\\ln3$ becomes $\\ln x=\\ln(2^3\\cdot3^2)$, so $x=72$.\n\nCommon trap:\nDo not use $\\ln(a+b)=\\ln a+\\ln b$. Log laws work for products, quotients, and powers, not sums.\n\nBefore you practise:\nWrite the domain restriction and the log law being used before dropping logarithms."
    },
    {
      id: "00000003-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R12-Q",
      title: "Remainder theorem: use polynomial division/remainders",
      order: 348,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473"
      ],
      lessonMarkdown:
        'What this means:\nPolynomial long division is the same procedure you learned for integer long division, but with algebraic terms as the "digits". The procedure produces a quotient $q(x)$ and a remainder $r(x)$ satisfying the **division algorithm for polynomials**:\n\n$$p(x) = d(x) \\cdot q(x) + r(x), \\qquad \\deg r < \\deg d.$$\n\nWhen the divisor $d(x)$ is linear — that is, $d(x) = x - a$ for some constant $a$ — the remainder has degree less than $1$, so it must be a *constant*. Call it $r$. The identity becomes\n\n$$p(x) = (x - a)\\,q(x) + r.$$\n\nNow substitute $x = a$ into both sides. The factor $(x - a)$ becomes $(a - a) = 0$, so the entire $(x-a)\\,q(x)$ term collapses to zero. What remains is just $r$. So\n\n$$p(a) = 0 \\cdot q(a) + r = r.$$\n\nThat is the **remainder theorem**: the remainder when $p(x)$ is divided by $x - a$ is simply $p(a)$. You do not need to run the long division at all — you just evaluate $p$ at $a$. For $p(x) = x^3 - 5x^2 + 10x - 6$ divided by $x - 2$: $p(2) = 8 - 20 + 20 - 6 = 2$. Remainder is $2$, full stop.\n\nSpecial case: the **factor theorem**. When the remainder is zero — i.e. $p(a) = 0$ — the division algorithm gives $p(x) = (x - a)\\,q(x)$, meaning $(x - a)$ divides $p(x)$ evenly. So $(x - a)$ is a **factor** of $p(x)$ if and only if $p(a) = 0$. This is the standard way to find roots of polynomials of degree $\\ge 3$: try small integer values of $a$ until $p(a) = 0$ hits, then divide out the corresponding factor and solve the lower-degree quotient.\n\nPolynomial long division is still the right tool when the divisor is not linear (e.g. dividing by $x^2 + 1$), when you need the quotient $q(x)$ explicitly (not just the remainder), or when an exam question asks you to perform the division step by step. The procedure: align powers of $x$ in descending order, divide the leading term of the current dividend by the leading term of the divisor, multiply the divisor by that result and subtract, then repeat with the new lower-degree dividend until the degree drops below the divisor\'s. The result you read off is the quotient (the running tally of leading-term divisions) and the final leftover is the remainder.\n\nPolynomial remainders are not just an exam exercise: cyclic redundancy checks (CRCs) — the error-detection codes that protect every network packet, every disk write, and every storage block — are computed as exactly this remainder. The dividend is the data, the divisor is a fixed polynomial, and the remainder gets appended as a checksum. If a single bit flips in transit, the recomputed remainder no longer matches, and the receiver knows the packet is corrupt.\n\nThe single shortcut to remember: the remainder when $p(x)$ is divided by $x - a$ is just $p(a)$ — substitute and compute. The corollary (factor theorem): $(x - a)$ is a factor of $p(x)$ exactly when $p(a) = 0$. Use full long division only when the divisor is non-linear or the quotient is required.\n\nWhy this matters:\nPolynomial roots are the gateway to factoring cubics and quartics — which in turn unlock partial fractions, integration by partial fractions, polynomial inequalities, and curve sketching. The factor theorem is also the algorithmic basis for cyclic redundancy checks (CRCs), the error-detection codes behind every network packet.\n\nHow to use it:\nFirst, rewrite the divisor in the form $x - a$ to identify $a$ (note: $x + 2$ means $a = -2$). Second, evaluate $p(a)$ by substituting carefully — pay attention to signs on odd powers. Third, if the goal is the remainder, $p(a)$ is the answer. If the goal is to test for a factor, check whether $p(a) = 0$; if yes, $(x - a)$ is a factor and you can long-divide it out to factor $p(x)$.\n\nSmall example to anchor it:\nFor division by $x - 2$, $a = 2$. If $p(x) = x^3 - 5x^2 + 10x - 6$, then $p(2) = 8 - 20 + 20 - 6 = 2$ — remainder is $2$, and $(x - 2)$ is not a factor. For $x - 1$: $p(1) = 1 - 5 + 10 - 6 = 0$, so $(x - 1)$ *is* a factor.\n\nCommon trap:\nTwo recurring mistakes. First, getting the sign of $a$ wrong: the divisor $x + 3$ means $a = -3$, not $a = 3$. Second, computing $p(a)$ carelessly — odd powers of negative numbers stay negative, and sign errors compound through the multiplication.\n\nBefore you practise:\nOut loud, name the value of $a$ from the divisor $x - a$, then evaluate $p(a)$ term by term, watching signs especially on odd powers of negative inputs.'
    },
    {
      id: "00000003-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      code: "R13-Q",
      title: "Binomial theorem: expand and identify binomial coefficients/terms",
      order: 349,
      contentType: "theorem",
      interactivityCandidate: "step-fill",
      priority: 2,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ],
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483"
      ],
      lessonMarkdown:
        "What this means:\nThe binomial theorem expands any non-negative integer power of a two-term sum as a structured sum of $n+1$ terms:\n\n$$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k} = a^n + \\binom{n}{1} a^{n-1} b + \\binom{n}{2} a^{n-2} b^{2} + \\cdots + \\binom{n}{n-1} a b^{n-1} + b^n.$$\n\nThree patterns to internalise. (1) **Total terms**: a $(a+b)^n$ expansion has exactly $n+1$ terms. (2) **Power balance**: in every term, the exponents of $a$ and $b$ add up to $n$. (3) **The power of $a$ falls from $n$ to $0$ while the power of $b$ rises from $0$ to $n$** — they march in opposite directions through the row.\n\nWhy the coefficients are binomial. When you redistribute $(a+b)(a+b)\\cdots(a+b)$ ($n$ copies), each term is formed by choosing either $a$ or $b$ from each factor. The general term $a^{n-k}b^k$ corresponds to choosing $b$ from exactly $k$ of the $n$ factors (and $a$ from the rest). The number of ways to make that choice is $\\binom{n}{k}$, so that's its coefficient in the expansion. The binomial coefficient is a combinatorial count, not a coincidence.\n\nConcrete example: $(x + y)^5$. The Pascal row at $n = 5$ is $1, 5, 10, 10, 5, 1$. Pair each coefficient with the matching power split $5\\to 0$ for $x$ and $0\\to 5$ for $y$:\n\n$$(x + y)^5 = x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5.$$\n\nWhen the binomial isn't just $(x + y)$ — say it's $(2x^3 - 3)^7$ — the same expansion works but with $a = 2x^3$ and $b = -3$. The general term is $\\binom{7}{k} (2x^3)^{7-k} (-3)^k = \\binom{7}{k} \\cdot 2^{7-k} \\cdot (-3)^k \\cdot x^{3(7-k)}$. To find the coefficient of a specific power of $x$, set the exponent of $x$ equal to the target and solve for $k$. For example, the coefficient of $x^{12}$ requires $3(7-k) = 12$, so $k = 3$: coefficient is $\\binom{7}{3} \\cdot 2^{4} \\cdot (-3)^{3} = 35 \\cdot 16 \\cdot (-27) = -15120$.\n\nTwo recurring exam patterns. First, *find the coefficient of $x^m$ in $(\\text{some binomial})^n$*: set up the general term, equate the exponent of $x$ to $m$, solve for $k$, plug back in. Second, *expand $(a+b)^n$ fully for small $n$*: just read Pascal's row off and pair with the descending/ascending powers.\n\nBeyond pure expansion, the same coefficients appear all over the place. The binomial *probability distribution* — the probability of exactly $k$ successes in $n$ independent trials with success probability $p$ — is $\\binom{n}{k} p^k (1-p)^{n-k}$. The *small-$x$ approximation* $(1 + x)^n \\approx 1 + nx$ is the first two terms of the binomial expansion, used by engineers and physicists to linearise small effects (relativistic corrections, error propagation, perturbation theory). And in algorithms, $\\binom{n}{k}$ counts subsets, paths in grids, and matchings.\n\nThe single shortcut to remember: $(a + b)^n$ has $n + 1$ terms of the form $\\binom{n}{k} a^{n-k} b^k$, with the power of $a$ falling from $n$ to $0$ while the power of $b$ rises from $0$ to $n$. For small $n$ the coefficients are a row of Pascal's triangle.\n\nWhy this matters:\nThe binomial expansion is the foundation for the binomial probability distribution ($P(k \\text{ successes}) = \\binom{n}{k} p^k (1-p)^{n-k}$), the small-$x$ approximation $(1+x)^n \\approx 1 + nx$ used throughout physics and engineering for linearisation, and the algorithmic counting of subsets in combinatorics.\n\nHow to use it:\nFirst, choose $n$ and read the row of Pascal's triangle (or compute $\\binom{n}{k}$). Second, pair each coefficient with descending powers of $a$ and ascending powers of $b$. Third, for a *specific term* problem, write the general term $\\binom{n}{k} a^{n-k} b^k$, equate the power of the variable to the target, solve for $k$, and plug back in.\n\nSmall example to anchor it:\n$(x + y)^5$: Pascal row is $1, 5, 10, 10, 5, 1$, giving $x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5$. For the coefficient of $x^{12}$ in $(2x^3 - 3)^7$: general term is $\\binom{7}{k} (2x^3)^{7-k} (-3)^k$, set $3(7-k) = 12$ to get $k = 3$, then the coefficient is $\\binom{7}{3} \\cdot 16 \\cdot (-27) = -15120$.\n\nCommon trap:\nTwo recurring mistakes. First, letting both exponents increase in parallel — the two exponents must always *add to $n$*, never to $2n$. Second, dropping the sign on negative coefficients: in $(2x - 3)^n$ the $(-3)^k$ produces alternating signs in the expansion, easy to lose if you're not careful.\n\nBefore you practise:\nOut loud, name $n$, name the row of Pascal's triangle, decide whether the question asks for a full expansion or a specific-power coefficient — and only then start writing terms."
    }
  ],
  lessonBlocks: [
    {
      id: "00000004-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      inventoryCode: "R1-Q",
      kind: "computation",
      title: "R1 Inequalities And Absolute Values",
      bodyMarkdown:
        "What this means:\nStart with the number line. An inequality is not asking for one exact value; it is asking which values of $x$ make a statement true. For example, $x<3$ means every point to the left of $3$. The answer is a region of the number line, so we usually write it as an interval such as $(-\\infty,3)$.\n\nEquations and inequalities feel different. An equation like $x=3$ pins $x$ to one point. An inequality like $x<3$ leaves many possible values. When you solve an inequality, your job is to find all of those allowed values and describe them clearly.\n\nThe main method is a sign chart. Use a sign chart whenever a polynomial or rational expression is being compared with zero. The loop is: find boundary points, split the number line, test one value in each interval, then keep the intervals that satisfy the inequality.\n\nBoundary points are the only places where the answer can change. For a product such as $x(x-1)$, the sign can change only when one factor becomes zero. That happens at $x=0$ and $x=1$. These points split the number line into three intervals: $(-\\infty,0)$, $(0,1)$, and $(1,\\infty)$.\n\nWork through $x(x-1)>0$ slowly. Test $x=-1$ in the first interval: $(-1)(-2)=+2$, so the product is positive. Test $x=\\tfrac12$ in the middle interval: $(\\tfrac12)(-\\tfrac12)=-\\tfrac14$, so the product is negative. Test $x=2$ in the last interval: $(2)(1)=+2$, so the product is positive.\n\nBecause the question asks for greater than zero, keep the positive intervals: $(-\\infty,0)$ and $(1,\\infty)$. The answer is $(-\\infty,0)\\cup(1,\\infty)$. The endpoints $0$ and $1$ are not included because the symbol is strict $>$, and at those points the product equals zero, not something greater than zero.\n\nEndpoint brackets matter. Use round brackets for values that are not included, such as strict endpoints and denominator zeros. Use square brackets for numerator zeros that are included by $\\le$ or $\\ge$. Infinity always gets a round bracket because it is a direction, not a number.\n\nAbsolute value means distance. The expression $|x-a|$ means the distance between $x$ and $a$ on the number line. The inequality $|x-a|<\\delta$ says that $x$ is less than $\\delta$ units away from $a$, so the solution is the middle interval $a-\\delta<x<a+\\delta$.\n\nFor example, $|x+1|<3$ is the same as $|x-(-1)|<3$. It says that $x$ is within distance $3$ of $-1$. Move $3$ steps left and right from $-1$ to get $-4<x<2$.\n\nRational inequalities use the same sign-chart idea, but with one extra rule. Do not multiply by a denominator such as $x+1$ unless you already know its sign. If the denominator is negative, multiplying by it reverses the inequality. The safe method is to move everything to one side, combine into one fraction, and build a sign chart from the numerator zeros and denominator zeros.\n\nDenominator zeros are never included. At a denominator zero the expression is undefined, so it cannot be part of the answer even when the inequality uses $\\le$ or $\\ge$. Numerator zeros are included only for non-strict inequalities. After you decide which endpoints are open or closed, join the intervals that passed the test with $\\cup$.\n\nMemory line: boundary points -> split -> test -> keep. That same loop solves polynomial inequalities, rational inequalities, and many absolute-value inequalities once you translate them onto the number line.\n\nWhy this matters:\nInequalities decide which inputs are allowed and which outputs are valid. They show up as the domains of functions, the regions where limits behave, the constraints in optimisation problems, and the shaded sides of plane sketches — so every later chapter is built on getting this procedure right.\n\nHow to use it:\nBring all terms to one side so the inequality compares against zero. Find the boundary points: zeros of the expression (numerator zeros for a fraction) and any points where the expression is undefined (denominator zeros). Split the number line at those boundaries. Test one easy value in each interval and record the sign. Collect the intervals whose sign satisfies the inequality, using round brackets for excluded boundaries (strict inequality, or denominator zeros) and square brackets for included boundaries (non-strict numerator zeros).\n\nSmall example to anchor it:\nOn $\\dfrac{x-1}{x+1}<1$, subtract $1$ to get $\\dfrac{x-1}{x+1}-1=\\dfrac{-2}{x+1}<0$. Boundary points: numerator is never zero, denominator is zero at $x=-1$ (always excluded). Test $x=-2$ in $(-\\infty,-1)$: $\\dfrac{-2}{-1}=+2$, not $<0$. Test $x=0$ in $(-1,\\infty)$: $\\dfrac{-2}{1}=-2$, satisfies $<0$. Solution: $(-1,\\infty)$.\n\nCommon trap:\nNever multiply both sides of a rational inequality by a denominator whose sign you do not know — if it is negative, the inequality direction silently flips. Combine into a single fraction first, then run the sign chart. The same caution applies to multiplying by any variable expression.\n\nBefore you practise:\nOut loud, name the boundary points, name the intervals they create, and decide in advance whether each boundary is included or excluded based on the operator and whether it came from a numerator or denominator. Only then test signs.",
      eli5Markdown:
        'What this means:\nImagine the number line as a long hallway. An inequality tells you which parts of the hallway you are allowed to stand in. An absolute value like $|x-a|$ is just the distance between $x$ and the point $a$ — it does not care whether you walked left or right, so $|x-a|<\\delta$ means "stay within $\\delta$ steps of $a$", which is the open interval from $a-\\delta$ to $a+\\delta$. For a product inequality like $x(x-1)>0$, the important places are where the product becomes zero: $x=0$ and $x=1$. Those are like doors splitting the hallway into rooms, and inside each room the product cannot change sign — so one test value per room is enough.\n\nWhy this matters:\nThis matters because almost every later topic depends on knowing which numbers are allowed: the domain of $\\sqrt{f(x)}$ needs $f(x)\\ge 0$, the domain of $1/f(x)$ needs $f(x)\\ne 0$, $\\ln f(x)$ needs $f(x)>0$. Optimisation, limits, and graph sketching all begin with one of those inequality conditions.\n\nHow to use it:\nFirst, move everything to one side so the comparison is against zero. Second, find the boundary points: where the expression is zero (and, for a fraction, where the denominator is zero). Third, split the number line at those boundaries. Fourth, test one easy value in each interval and write down its sign. Last, keep only the intervals whose sign matches the inequality, with round brackets at any excluded boundary and square brackets at any included one.\n\nSmall example to anchor it:\nFor $x(x-1)>0$, the boundary points are $0$ and $1$. Testing $-1$ gives $(-)(-)=+$, testing $\\tfrac12$ gives $(+)(-)=-$, and testing $2$ gives $(+)(+)=+$. Keep the $+$ intervals and exclude the boundaries (strict inequality): $(-\\infty,0)\\cup(1,\\infty)$.\n\nCommon trap:\nTwo common mistakes ruin the procedure. First, multiplying both sides by something whose sign you do not know — if it is negative, the inequality direction flips. Second, including boundary points by reflex — strict inequalities exclude them, and a denominator zero is excluded no matter what the operator says.\n\nBefore you practise:\nOut loud, name the boundary points, name the intervals they create, and decide in advance whether each boundary is included (square bracket) or excluded (round bracket) before you touch the sign test.',
      bodyLatex: "|x-a|<\\delta\\iff a-\\delta<x<a+\\delta",
      visualDirective:
        'The simulator below has three modes that cover all three R1.1 cases. Start with **Absolute value**: drag the anchor $a$ and the radius $\\delta$, and watch the safe-zone interval expand symmetrically around $a$ — it grows by the same amount to the left and to the right, because distance has no direction. Toggle between $<,\\le,>,\\ge$ to see how the bracket type at each endpoint changes (open for strict, closed for non-strict) and how the solution set flips between the interior of the interval and its two exterior tails. Drop the test point anywhere and the simulator confirms whether your chosen $x$ satisfies the inequality.\n\nSwitch to **Polynomial sign chart** to see the universal procedure in action. Pick one of the preset polynomials, set the operator, and the simulator marks the boundary points, lays out the intervals, computes the sign of each factor at a test value inside every interval, multiplies them together, and shades only the intervals where the product satisfies the inequality. Watch what happens with a repeated factor like $x^2(x-3)$: the $x^2$ factor stays non-negative, so the sign does *not* flip across $x=0$ — that case is invisible to the "alternate the signs" shortcut, which is exactly why the sign-chart procedure is safer.\n\nSwitch to **Rational sign chart** to see the domain-exclusion rule. The simulator separates numerator zeros (open or closed based on the operator) from denominator zeros (always open). The same factor-sign multiplication produces the answer — and you can confirm directly that multiplying through by the denominator would have given the wrong direction in any region where the denominator is negative.',
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-inequality-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      inventoryCode: "R2-Q",
      kind: "computation",
      title: "R2 Trigonometry Revision",
      bodyMarkdown:
        "What this means:\nTrigonometry is the language of circular motion and waves. Its two main characters, sine and cosine, are defined as coordinates on the unit circle — a circle of radius $1$ centred at the origin. Starting from the point $(1,0)$, if you travel an angle $\\theta$ counter-clockwise around the circle you land at the point $(\\cos\\theta,\\sin\\theta)$. Cosine is the $x$-coordinate and sine is the $y$-coordinate. Every identity in this section is just a relationship between those coordinates.\n\nExact values from reference triangles. You will never memorise sine and cosine of every angle — and you do not need to. Three triangles cover everything. The $45$-$45$-$90$ triangle (legs $1,1$, hypotenuse $\\sqrt2$) gives $\\sin(45^\\circ)=\\cos(45^\\circ)=\\tfrac{\\sqrt2}{2}$. The $30$-$60$-$90$ triangle (sides $1,\\sqrt3,2$) gives $\\sin(30^\\circ)=\\tfrac12$, $\\cos(30^\\circ)=\\tfrac{\\sqrt3}{2}$, $\\sin(60^\\circ)=\\tfrac{\\sqrt3}{2}$, $\\cos(60^\\circ)=\\tfrac12$. When a problem gives you a ratio like $\\sin A=\\tfrac35$ with $A$ acute, draw the $3$-$4$-$5$ right triangle (opposite $3$, adjacent $4$, hypotenuse $5$) and every ratio for $A$ falls out: $\\cos A=\\tfrac45$, $\\tan A=\\tfrac34$. The triangle resolves all unknowns at once.\n\nCompound-angle formulas. When you need the sine or cosine of a sum or difference of two angles, do not split it into individual sines or cosines — there is no such rule. Use the compound-angle identities:\n\n$$\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B,\\qquad \\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B.$$\n\nNotice the sign flip on the cosine identity — when the angles are added, the formula subtracts. This lets you compute exact values for angles built out of the reference angles: for instance $\\cos(\\pi/12) = \\cos(45^\\circ-30^\\circ) = \\cos45^\\circ\\cos30^\\circ+\\sin45^\\circ\\sin30^\\circ = \\tfrac{\\sqrt6+\\sqrt2}{4}$. No decimal approximation; the answer is exact.\n\nDouble-angle formulas are the same identities with $B=A$:\n\n$$\\sin(2A)=2\\sin A\\cos A,\\qquad \\cos(2A)=\\cos^2A-\\sin^2A=1-2\\sin^2A=2\\cos^2A-1.$$\n\nThe three equivalent forms of $\\cos(2A)$ all come from the Pythagorean identity $\\sin^2A+\\cos^2A=1$. The form to pick depends on the question: if you only know $\\sin A$, use $1-2\\sin^2A$; if you only know $\\cos A$, use $2\\cos^2A-1$.\n\nAmplitude and period. A wave of the form $y=A\\sin(B(x-C))+D$ is a sine wave stretched vertically by $|A|$, horizontally compressed by $1/|B|$, shifted right by $C$ and up by $D$. The **amplitude** is $|A|$ — the vertical reach above and below the centre line $y=D$. The **period** is $2\\pi/|B|$ — the horizontal distance the wave takes to complete one full cycle. Note that the period depends only on the coefficient of $x$ inside the function, *not* on the amplitude or vertical shift. For $y=3\\sin(2x-\\pi/4)$, the amplitude is $3$ and the period is $2\\pi/2=\\pi$.\n\nSingle-sine form. Any sum of a sine and cosine of the same angle, $a\\sin x+b\\cos x$, is itself a single sine wave with a phase shift:\n\n$$a\\sin x+b\\cos x=R\\sin(x+\\alpha),\\qquad R=\\sqrt{a^2+b^2},\\qquad \\tan\\alpha=\\tfrac{b}{a}.$$\n\n$R$ is the combined amplitude (Pythagoras on the right triangle with legs $a$ and $b$) and $\\alpha$ is the phase shift. This is the workhorse identity behind signal processing — every audio waveform and AC voltage is built by adding sine and cosine components, then collapsed back to a single $R\\sin(x+\\alpha)$ phasor.\n\nThe single shortcut to remember: sine and cosine are coordinates on the unit circle, and every identity in R1.2 is just a rule relating those coordinates. If a question gives you one trig ratio, draw the reference triangle — the rest of the ratios fall out by Pythagoras.\n\nWhy this matters:\nExact trig values, compound and double angles, amplitude/period, and single-sine form are the working vocabulary for limits, derivatives, integrals of trig expressions, complex numbers (Euler's formula), vector geometry (dot products), and any periodic modelling. Getting a wrong sign or losing exactness here corrupts every downstream calculation.\n\nHow to use it:\nIdentify what you have (a ratio, a compound angle, a transformed wave) and what you need. Draw the reference triangle to recover missing ratios. Pick the right identity for the target — compound-angle sum/difference, double-angle, or single-sine form — write it out before substituting. Keep surds and fractions exact through the calculation; only convert to a decimal as a final sanity check, not as the answer.\n\nSmall example to anchor it:\nFor $\\cos(\\pi/12)$: rewrite $\\pi/12 = \\pi/4 - \\pi/6$, apply $\\cos(A-B) = \\cos A\\cos B + \\sin A\\sin B$, substitute the exact reference-triangle values $\\cos(\\pi/4)=\\sin(\\pi/4)=\\tfrac{\\sqrt2}{2}$, $\\cos(\\pi/6)=\\tfrac{\\sqrt3}{2}$, $\\sin(\\pi/6)=\\tfrac12$ to get $\\tfrac{\\sqrt6+\\sqrt2}{4}$.\n\nCommon trap:\nTwo recurring mistakes: writing $\\sin(A+B)=\\sin A+\\sin B$ (there is no such rule — always use the compound-angle formula); and writing $R=a+b$ in the single-sine form (the correct amplitude is the hypotenuse $R=\\sqrt{a^2+b^2}$). Also: never convert to decimals when the question asks for an exact value.\n\nBefore you practise:\nOut loud, state which identity you will use, name the reference triangle(s) that produce each ratio, and confirm the quadrant of every angle (acute = quadrant I, all ratios positive). Only then substitute.",
      eli5Markdown:
        "What this means:\nPicture a point moving around a circle of radius $1$. As the point rotates by angle $\\theta$, its horizontal position is $\\cos\\theta$ and its vertical position is $\\sin\\theta$. That is the *whole definition* — every other identity in this section is just a rule for how those two coordinates relate when you change the angle. When a question hands you a ratio like $\\sin A=3/5$, it is secretly handing you a right triangle (opposite $3$, hypotenuse $5$, so adjacent $4$ by Pythagoras), and that triangle lets you read off every other ratio. The compound-angle rule then lets you combine two angles without having to draw or measure the big angle directly: $\\sin(A+B)$ is built from $\\sin A, \\cos A, \\sin B, \\cos B$ — four small triangle facts.\n\nWhy this matters:\nThis matters because exact trig values appear inside every later calculus topic — limits with $\\sin/x$, derivatives of $\\sin(\\text{stuff})$, integrals via trig substitution — and again in vectors, complex numbers (Euler's formula), and any wave or periodic model. Decimal approximations from a calculator silently lose accuracy across long calculations.\n\nHow to use it:\nFirst, draw the reference triangle for each given trig ratio so you can read every ratio off it. Second, decide whether the target is a compound angle (use sum/difference formulas), a double angle (use $\\sin 2A$ or one of the three $\\cos 2A$ forms), an amplitude/period question ($|A|$ for amplitude, $2\\pi/|B|$ for period), or a single-sine collapse ($R=\\sqrt{a^2+b^2}$). Third, write the identity *before* substituting. Last, keep fractions and surds exact — convert to decimals only as a sanity check.\n\nSmall example to anchor it:\nIf $\\sin A=3/5$, the triangle is $3$-$4$-$5$, so $\\cos A=4/5$. If $\\tan B=12/5$, the triangle is $5$-$12$-$13$, so $\\sin B=12/13$ and $\\cos B=5/13$. Then the identity gives $\\sin(A+B)=63/65$.\n\nCommon trap:\nDo not swap sine and cosine sides. Sine is opposite over hypotenuse, cosine is adjacent over hypotenuse, and tangent is opposite over adjacent.\n\nBefore you practise:\nPoint to each triangle side and name the ratio before putting numbers into the compound-angle formula.",
      bodyLatex:
        "\\cos\\frac{\\pi}{12}=\\frac{\\sqrt6+\\sqrt2}{4},\\qquad a\\sin x+b\\cos x=R\\sin(x+\\alpha)",
      visualDirective:
        "The simulator below has four modes that cover the four pillars of R1.2. **Unit Circle** lets you drag an angle around the circle and watch sine and cosine read off as the $y$- and $x$-coordinates of the moving point; at the special angles ($30^\\circ$, $45^\\circ$, $60^\\circ$, ...) the exact-value labels appear so you can lock the reference triangles into memory.\n\n**Compound Angles** lets you choose two angles $A$ and $B$ and watch the formula $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$ assemble term by term. You can see the four ingredients computed from the unit circle, multiplied, and added — and compare the result against the direct unit-circle reading of $\\sin(A+B)$.\n\n**Amplitude & Period** plots $y=A\\sin(B(x-C))+D$ and lets you change each of the four parameters one at a time. The amplitude shows up as the vertical reach of the wave; the period appears as the horizontal cycle length, measured as $2\\pi/|B|$ regardless of what the other parameters do.\n\n**Single-Sine Form** overlays three waves: $a\\sin x$, $b\\cos x$, and their sum $a\\sin x+b\\cos x$. On top of the sum, a dashed curve traces $R\\sin(x+\\alpha)$ with $R=\\sqrt{a^2+b^2}$ and $\\tan\\alpha=b/a$ — the two curves coincide exactly, confirming that the sum really is a single sine wave.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-trig-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      inventoryCode: "R3-Q",
      kind: "computation",
      title: "R3 Functions Revision",
      bodyMarkdown:
        'What this means:\nA function is a deterministic rule: feed it one input from its domain, and it returns one output. The domain is the set of inputs the rule will accept; the range is the set of outputs it actually produces as the input varies over the domain. "Domain" answers the question *what can I feed in*, "range" answers *what comes out*.\n\nDomain comes first. Almost every R1.3 question begins with a domain decision because the same algebraic formula can describe different functions on different domains. Three restrictions cover the overwhelming majority of cases: a square root $\\sqrt{u}$ demands $u\\ge 0$, a fraction $1/u$ demands $u\\ne 0$, a logarithm $\\ln u$ demands $u>0$. When the function combines several of these (a square root *over* a denominator, say), the domain is the *intersection* of the individual conditions: every restriction has to be satisfied at once. Translating each restriction into an inequality and solving the inequality (using the R1.1 sign-chart procedure) is the entire domain-finding workflow.\n\nRange is read off the graph or, when no graph is handy, from the structure of the formula. The principal square root $\\sqrt{u}$ is always non-negative, so any $\\sqrt{\\text{stuff}}$ has range contained in $[0,\\infty)$. A polynomial of even degree with a positive leading coefficient has a global minimum, so its range is $[\\min, \\infty)$. Range work in R1.3 is mostly recognising these structural facts — full "find every $y$-value attained" questions show up later in the course (see R1.7 on stationary points).\n\nComposition feeds one function into another. The expression $g(f(x))$ — also written $(g\\circ f)(x)$ — means *apply $f$ first*, then apply $g$ to the result. Concretely, for $f(x)=x+5$ and $g(x)=x^2-3$:\n\n$$g(f(x)) = g(x+5) = (x+5)^2 - 3 = x^2+10x+25-3 = x^2+10x+22.$$\n\nTwo warnings. First, *substitute the whole output of $f$* into the input slot of $g$ — common mistake is to substitute only part of it (writing $x^2+5-3$ instead of $(x+5)^2-3$). Second, composition is *not* commutative: $f(g(x))$ is a different function from $g(f(x))$. Here $f(g(x))=g(x)+5=x^2+2$, which is not the same as $x^2+10x+22$.\n\nThe domain of $g\\circ f$ is every $x$ that survives both gates. The input $x$ must be in the domain of $f$ (otherwise $f(x)$ is not defined and the chain breaks), and the output $f(x)$ must be in the domain of $g$ (otherwise $g$ refuses it). In the example above both $f$ and $g$ are polynomials with domain $\\mathbb{R}$, so the composition is also defined for every real $x$. But for $f(x)=x-1$ and $g(x)=\\sqrt{x}$, the composition $g(f(x))=\\sqrt{x-1}$ requires $x-1\\ge 0$, i.e. $x\\ge 1$ — the inner function happily produces negative values, but the outer function rejects them.\n\nPiecewise (split) functions define different formulas on different pieces of the domain. A standard example is $|x|$, which equals $-x$ on $(-\\infty,0)$ and $x$ on $[0,\\infty)$. To evaluate a piecewise function at a point, first decide *which branch* applies (which interval the input falls into), then plug into that branch\'s formula. To check continuity at a join, evaluate the formulas on both sides at the boundary and see whether they agree.\n\nThe single shortcut to remember: a function is a rule with a gate on the input. Domain work is solving the gate as an inequality (which is exactly the R1.1 procedure). Composition is feeding the output of one function into the next, *inside-out*, with the inner function\'s domain restrictions inherited.\n\nWhy this matters:\nAlmost every later calculus mistake starts as a function-domain mistake. The domains of derivatives, the intervals where limits are valid, the bounds on integrals, and the regions where graphs are drawn all begin with a square-root, denominator, or logarithm restriction. Get this wrong here and every downstream answer carries the error.\n\nHow to use it:\nFirst, list every domain restriction on the original expression: $\\sqrt{u}$ needs $u\\ge 0$, $1/u$ needs $u\\ne 0$, $\\ln u$ needs $u>0$. Second, solve each restriction as an inequality (sign chart). Third, intersect the conditions — every restriction must hold simultaneously. For composition $g(f(x))$, the domain is every $x$ in the domain of $f$ such that $f(x)$ is also in the domain of $g$ — both gates apply.\n\nSmall example to anchor it:\nFor $f(x)=\\sqrt{25-x^2}$: the square root requires $25-x^2\\ge 0$, equivalently $x^2\\le 25$, i.e. $-5\\le x\\le 5$. Domain is $[-5,5]$. For composition $g(f(x))$ with $f(x)=x+5$ and $g(x)=x^2-3$: both are polynomials with domain $\\mathbb{R}$, so the composition has domain $\\mathbb{R}$, and $g(f(x))=(x+5)^2-3=x^2+10x+22$.\n\nCommon trap:\nTwo recurring mistakes. First, simplifying *before* checking the domain — algebraic simplification can silently drop restrictions, e.g. $\\sqrt{x}^2$ simplifies to $x$ but the original required $x\\ge 0$. Second, confusing $f(g(x))$ with $g(f(x))$ — composition is not commutative; the *inner* function is the one written closer to $x$.\n\nBefore you practise:\nOut loud, name every restriction on the original expression, solve each as an inequality, intersect them — only then evaluate or compose.',
      eli5Markdown:
        "What this means:\nA function is like a little machine. You put a number in, it does something, and a new number comes out. The domain is the list of numbers the machine can safely accept. A square-root machine refuses negative inputs, a fraction machine refuses a zero denominator, and a log machine refuses zero or negative inputs. Composition means connecting two machines: the first machine's output becomes the second machine's input. So $g(f(x))$ means do $f$ first, then feed that whole result into $g$.\n\nWhy this matters:\nThis matters because bigger formulas are built from smaller functions. If you know which machine happens first, you can simplify without losing the domain rules.\n\nHow to use it:\nFirst, check whether any input values are forbidden. Second, identify the inner function. Third, place the entire inner function inside the outer function. Fourth, simplify only after the substitution is correct.\n\nSmall example to anchor it:\nIf $f(x)=x+5$ and $g(x)=x^2-3$, then $g(f(x))$ means replace the input of $g$ by $x+5$. That gives $(x+5)^2-3$, which expands to $x^2+10x+22$.\n\nCommon trap:\nDo not only substitute part of the inner function. The whole output $x+5$ must be squared, not just the $x$.\n\nBefore you practise:\nSay the order in words: first $f$, then $g$. Then write the substitution with brackets.",
      bodyLatex: "(g\\circ f)(x)=g(f(x))=(x+5)^2-3=x^2+10x+22",
      visualDirective:
        "The simulator below has three modes covering the three R1.3 concepts. **Domain & Range** lets you pick a preset function and read its domain off the green-shaded portion of the $x$-axis; the blue-shaded portion of the $y$-axis shows the range numerically sampled from the graph. Try $\\sqrt{25-x^2}$ to see a closed-interval domain $[-5,5]$ with a half-disk range $[0,5]$.\n\n**Composition** lets you pick $f$ and $g$ from a list of presets and drag an input $x$ along the number line. Three boxes update live: the input $x$, the intermediate value $f(x)$, and the final value $g(f(x))$. The symbolic expansion of $(g\\circ f)(x)$ is shown below the pipeline so you can compare the live numeric trace against the algebra.\n\n**Piecewise function** plots a split function with each branch drawn in a different colour; an input slider highlights which branch is active at the current $x$ and reports the value. Watch the closed/open circles at the branch boundaries — they tell you which branch owns each boundary point.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-functions-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      inventoryCode: "R4-Q",
      kind: "computation",
      title: "R4 Rational Function Limits",
      bodyMarkdown:
        "What this means:\nA limit $\\lim_{x\\to a} f(x)$ asks where the function is *heading* as $x$ approaches $a$ — not where the function actually is at $x=a$. The two can disagree, or the function might not even be defined at $a$, and the limit still exists. The limit cares only about behaviour on both sides of $a$, not at $a$ itself.\n\nFor a rational function $f(x) = p(x)/q(x)$ where $p$ and $q$ are polynomials, the strategy depends on what direct substitution gives. There are three cases.\n\nCase 1 — Direct substitution works. If $q(a)\\ne 0$, then $f$ is continuous at $a$ and $\\lim_{x\\to a} f(x) = f(a) = p(a)/q(a)$. Plug in and you are done. Always try this first — most rational-function limits at a finite point will not even need any algebra.\n\nCase 2 — Removable hole ($0/0$). If direct substitution gives $0/0$, both $p(a)=0$ and $q(a)=0$. By the factor theorem, $(x-a)$ divides both $p(x)$ and $q(x)$, so we can write $p(x)=(x-a)P(x)$ and $q(x)=(x-a)Q(x)$. For $x\\ne a$ the common $(x-a)$ factor cancels:\n\n$$\\frac{p(x)}{q(x)} = \\frac{(x-a)P(x)}{(x-a)Q(x)} = \\frac{P(x)}{Q(x)},\\qquad x\\ne a.$$\n\nThe cancellation is valid for the limit because the limit only inspects $x\\ne a$. Now compute $\\lim_{x\\to a} P(x)/Q(x)$ — if that limit is just direct substitution again, you are done. (If you still get $0/0$, repeat: there is a higher-multiplicity factor $(x-a)^2$, and you cancel again.) Concretely, $\\lim_{x\\to 2} \\dfrac{x-2}{x^2-5x+6}$: substituting gives $0/0$, so factor the denominator as $(x-2)(x-3)$, cancel the shared $(x-2)$ to get $\\dfrac{1}{x-3}$, then substitute $x=2$: $\\dfrac{1}{2-3}=-1$.\n\nCase 3 — Vertical asymptote ($k/0$ with $k\\ne 0$). If $p(a)\\ne 0$ but $q(a)=0$, the function blows up near $a$. The two-sided limit does not exist as a finite number; depending on signs the function may approach $+\\infty$, $-\\infty$, or have different one-sided behaviours. This is a *determinate* divergent case, not an indeterminate one — no cancellation is possible.\n\nLimits at infinity work differently — degree comparison instead of factoring. For $\\lim_{x\\to\\infty} p(x)/q(x)$, only the highest-power term in $p$ and the highest-power term in $q$ matter when $x$ is huge; the lower-order terms become relatively negligible. Three sub-cases:\n\n$$\\text{If } \\deg p < \\deg q : \\quad \\lim_{x\\to\\infty} \\frac{p(x)}{q(x)} = 0.$$\n\n$$\\text{If } \\deg p = \\deg q : \\quad \\lim_{x\\to\\infty} \\frac{p(x)}{q(x)} = \\frac{\\text{leading coefficient of } p}{\\text{leading coefficient of } q}.$$\n\n$$\\text{If } \\deg p > \\deg q : \\quad \\lim_{x\\to\\infty} \\frac{p(x)}{q(x)} = \\pm\\infty \\;(\\text{no finite limit}).$$\n\nConcretely, $\\lim_{x\\to\\infty}\\dfrac{2x^2-3x+7}{3x^2+x-1}$ has equal degrees, so the limit is the ratio of leading coefficients $2/3$. The $-3x+7$ in the numerator and the $+x-1$ in the denominator vanish in importance as $x$ grows because the squared terms dominate.\n\nThe single shortcut to remember: a limit asks where the function is *heading*, not where it lands. Every rational-function limit starts with direct substitution; if that gives $0/0$, factor and cancel; if it gives $k/0$ ($k\\ne 0$), the function blows up. For limits at infinity, compare degrees instead of factoring.\n\nWhy this matters:\nRational limits are the doorway to derivatives and continuity. Every derivative is a limit of a difference quotient, and that quotient is built to *deliberately* hit $0/0$ — so cancelling the shared factor cleanly is exactly the skill you need next.\n\nHow to use it:\nFirst, always try direct substitution. If it gives a finite number, you are done. If it gives $0/0$, factor numerator and denominator, cancel the shared $(x-a)$ factor (valid because the limit ignores $x=a$), and substitute into the simplified expression. If it gives $k/0$ with $k\\ne 0$, the function has a vertical asymptote and the two-sided limit does not exist. For limits at infinity, compare degrees: lower top $\\to 0$; equal degrees $\\to$ ratio of leading coefficients; higher top $\\to \\pm\\infty$.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to 2}\\dfrac{x-2}{x^2-5x+6}$: direct substitution gives $0/0$. Factor the denominator $(x-2)(x-3)$, cancel $(x-2)$, then substitute $x=2$ into $\\dfrac{1}{x-3}$ to get $-1$. The original function is undefined at $x=2$, but the limit at $x=2$ is $-1$.\n\nCommon trap:\nTwo recurring mistakes. First, reporting $0/0$ as the answer — it is an *indeterminate* flag, not a value. Second, conflating the cancelled expression with the original function: the limit is well-defined at $x=a$ after cancellation, but the original rational expression is still undefined there because of division by zero.\n\nBefore you practise:\nOut loud, name which of the four cases applies (direct substitution, removable hole, vertical asymptote, or limit at infinity) before reaching for any algebra.",
      eli5Markdown:
        "What this means:\nA limit asks where the graph is heading as you get close to a point. It is like walking toward a doorway and asking what height the floor is approaching, even if one tile at the doorway is missing. When direct substitution gives $0/0$, the function is telling you there may be a removable hole. You are not finished. You factor the expression, cancel the common factor for nearby values, and then look again. The cancelled expression shows the height the graph is aiming for.\n\nWhy this matters:\nThis matters because limits are the doorway into derivatives and continuity. You need to know whether a problem has a real wall, an infinite blow-up, or just a small removable hole.\n\nHow to use it:\nFirst, try substitution. If it gives a normal number, you are done. If it gives $0/0$, factor numerator and denominator. Cancel a common factor only for the limit calculation. Then substitute into the simpler expression.\n\nSmall example to anchor it:\nFor $\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}$, the denominator factors as $(x-2)(x-3)$. After cancelling $x-2$, nearby values behave like $1/(x-3)$. At $x=2$, that gives $-1$.\n\nCommon trap:\nDo not say the limit is zero just because the top becomes zero. The denominator also becomes zero, so the shape must be simplified first.\n\nBefore you practise:\nAsk: is this a normal substitution, a hole, or a blow-up? Then choose the matching move.",
      bodyLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}=\\lim_{x\\to2}\\frac{1}{x-3}=-1",
      visualDirective:
        "The simulator below has three modes that match the three rational-limit cases. **Removable hole** plots a rational expression with a single missing point at the target $x=a$; the simplified-after-cancellation form is overlaid as a dashed curve, and you can slide $x$ toward $a$ from both sides and watch the function values converge on the same height.\n\n**Vertical asymptote** plots a function with $k/0$ at the target. The vertical asymptote line is drawn, and one-sided readouts show how the function blows up to $+\\infty$ on one side and possibly $-\\infty$ on the other — making explicit that the two-sided limit does not exist.\n\n**Limit at infinity** plots a rational function on a wide $x$-range with the horizontal asymptote (if any) drawn as a dashed line. The simulator also displays the degree comparison and the rule that applies — leading-coefficient ratio for equal degrees, zero for top-lighter, divergence for top-heavier.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-rational-limit-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393",
        "00000007-0000-4000-8000-000000003394",
        "00000007-0000-4000-8000-000000003395"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      inventoryCode: "R5-Q",
      kind: "computation",
      title: "R5 Simple Differentiation Revision",
      bodyMarkdown:
        "What this means:\nThe derivative $f'(x)$ measures the *instantaneous rate of change* of $f$ at the point $x$. Geometrically it is the slope of the tangent line to the graph of $f$ at $(x, f(x))$. Defined as a limit of average slopes — average change in $f$ across a small interval, taken in the limit as the interval shrinks to zero:\n\n$$f'(x) = \\lim_{h\\to 0}\\frac{f(x+h)-f(x)}{h}.$$\n\nComputing every derivative from this limit would be punishing, so the course gives you a handful of rules that let you evaluate the limit symbolically. The skill is rule *selection*: recognise the structure of the expression before you reach for any rule. Five structures cover almost every R1.5 problem.\n\n1. Basic / power-rule case. An expression like $x^n$, $\\sqrt{x}$, $e^x$, $\\ln x$, $\\sin x$, $\\cos x$ has a memorised derivative. Combine with a constant multiple ($\\tfrac{d}{dx}(cf(x))=cf'(x)$) and a sum ($\\tfrac{d}{dx}(f+g)=f'+g'$): both rules let you differentiate term by term.\n\n2. Product rule. When the expression is two things *multiplied*: $\\dfrac{d}{dx}(uv) = u'v + uv'$. Each factor takes a turn being differentiated while the other is held fixed, then the two contributions are added. For example, $\\dfrac{d}{dx}(x\\ln x)$: let $u=x$, $v=\\ln x$, so $u'=1$, $v'=1/x$, giving $1\\cdot \\ln x + x\\cdot \\tfrac1x = \\ln x + 1$.\n\n3. Quotient rule. When the expression is one thing *divided* by another and neither side simplifies: $\\dfrac{d}{dx}\\!\\left(\\dfrac{u}{v}\\right) = \\dfrac{u'v - uv'}{v^2}$. Sign of the middle matters — $u'v$ minus $uv'$, not the other way around. Many quotients can be rewritten as a product or a sum to avoid this rule entirely (e.g. $\\dfrac{1}{x^3}=x^{-3}$, $\\dfrac{x^2+3}{x}=x+3x^{-1}$).\n\n4. Chain rule. When the expression is one function *inside* another — a *composite* $f(g(x))$ — the rates multiply like meshing gears: $\\dfrac{d}{dx} f(g(x)) = f'(g(x))\\cdot g'(x)$. The classic example is $\\dfrac{d}{dx}\\!\\big(e^{-x^2/2}\\big)$: the outer function is $e^u$ with $u=-x^2/2$, so the outer derivative at $u$ is $e^u = e^{-x^2/2}$, and the inner derivative is $-x$. Product: $-xe^{-x^2/2}$. The dropped factor of $g'(x)$ is the most common chain-rule error.\n\n5. Mixed. When the structure has more than one of the above — e.g. $x\\cos(2x)$ is a *product* whose second factor $\\cos(2x)$ is itself a *composite* — you stack the rules. Treat the outer structure first (product), then drill into each factor with whatever rule its structure needs (chain for $\\cos(2x)$). For $\\dfrac{d}{dx}\\!\\big(x\\cos 2x\\big)$: product rule gives $1\\cdot \\cos 2x + x\\cdot (-2\\sin 2x) = \\cos 2x - 2x\\sin 2x$, where the factor $-2$ in the second term came from the chain rule applied to $\\cos 2x$.\n\nBefore differentiating, write the rule name beside the expression. \"$x\\cos 2x$ — product + chain.\" \"$(2x+5)^3$ — chain on a power.\" \"$\\dfrac{1}{x^3}$ — rewrite as $x^{-3}$, power rule.\" This classification habit prevents the two errors that wreck R1.5 quick checks: using the wrong rule, and forgetting the inner derivative on a composite.\n\nThe single shortcut to remember: differentiation is *rule selection*. Before reaching for any derivative, classify the expression by its outer structure — basic term, sum, product, quotient, or composite — and write the rule name next to it. The actual differentiation is then mechanical.\n\nWhy this matters:\nDerivatives are the engine behind tangent lines, stationary points, optimisation, related rates, and curve sketching — every chapter from R1.6 onward needs them. A wrong rule selection here propagates into every downstream answer, and the most common exam mistake is not arithmetic but a missed chain-rule factor.\n\nHow to use it:\nFirst, classify the outer structure of the expression (basic, sum, product, quotient, composite). Second, write the matching rule with placeholders $u$, $v$ before substituting. Third, differentiate each piece — for composites, do not forget to multiply by the inner derivative. Fourth, simplify only after the rule expansion is structurally correct. Often a quotient simplifies to a sum or a product before any rule applies, so try a rewrite first.\n\nSmall example to anchor it:\nFor $\\dfrac{d}{dx}(x\\cos 2x)$: outer structure is a *product*, so $(uv)'=u'v+uv'$ with $u=x$, $v=\\cos 2x$. Inner subproblem: $\\cos 2x$ is a *composite*, so $v'=-2\\sin 2x$ (chain rule with inner derivative $2$). Combine: $1\\cdot\\cos 2x + x\\cdot(-2\\sin 2x) = \\cos 2x - 2x\\sin 2x$.\n\nCommon trap:\nThree recurring mistakes. First, writing $(uv)' = u'v'$ — the product of derivatives is *not* the derivative of the product. Second, dropping the chain-rule factor — differentiating the outer function while forgetting to multiply by the inner derivative. Third, applying the quotient rule when a rewrite would convert the expression to a sum or a power (e.g. $\\dfrac{x^2+1}{x}$ is just $x+x^{-1}$).\n\nBefore you practise:\nOut loud, name the outer structure (product? composite? sum?), write the rule with placeholders, identify each piece's derivative — only then substitute.",
      eli5Markdown:
        "What this means:\nA derivative tells how fast something is changing right now. Think of a speedometer, but for any curve. The main job is to recognise how the formula is built. If two pieces are multiplied, like $x\\ln x$, use the product rule. The product rule says each piece gets a turn changing while the other piece stays still. If one function is inside another, use the chain rule. The rules are not random tricks; they are shortcuts for the same slope idea.\n\nWhy this matters:\nThis matters because derivatives measure velocity, growth, gradients, and turning points. Later problems depend on choosing the correct rule quickly.\n\nHow to use it:\nFirst, name the structure: product, quotient, chain, or basic rule. Second, write the rule before doing arithmetic. Third, compute each small derivative. Fourth, substitute into the rule and simplify.\n\nSmall example to anchor it:\nFor $h(x)=x\\ln x$, let $u=x$ and $v=\\ln x$. The product rule gives $h'(x)=1\\cdot\\ln x+x\\cdot(1/x)$. That simplifies to $1+\\ln x$.\n\nCommon trap:\nDo not differentiate $x\\ln x$ by differentiating each piece and multiplying the results. Products need $u'v+uv'$, not $u'v'$.\n\nBefore you practise:\nCircle the operation joining the main pieces. That operation tells you which derivative rule to use.",
      bodyLatex: "\\frac{d}{dx}(x\\ln x)=\\ln x + 1",
      visualDirective:
        "The simulator below has three modes. **Secant → tangent** plots a function with a secant line through two nearby points and a tangent line at one of them; as you shrink the step $h$ toward zero, the secant slope visibly converges on the derivative, showing the limit-definition idea live.\n\n**Rule selector** lets you pick an expression from a preset list and see how the simulator decomposes it (product? composite? quotient?). The matching derivative rule is shown with the inputs $u$, $v$, $u'$, $v'$ already filled in, and the final derivative is displayed in factored form so you can see the chain-rule factor that gets dropped.\n\n**Tangent explorer** lets you drag a point along a chosen curve. The tangent line at that point is drawn, the slope is displayed live, and the value is compared against the analytic derivative — confirming that the derivative *is* the tangent slope at every point.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-differentiation-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402",
        "00000007-0000-4000-8000-000000003403",
        "00000007-0000-4000-8000-000000003404",
        "00000007-0000-4000-8000-000000003405"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      inventoryCode: "R6-Q",
      kind: "computation",
      title: "R6 Tangents And Normals",
      bodyMarkdown:
        "What this means:\nA *tangent* line at a point on a curve has the same slope as the curve at that point — it is the straight line that best matches the curve right there. A *normal* line at the same point is perpendicular to the tangent. Together, the tangent and the normal frame the point of contact, and both are determined as soon as the derivative at that point is known.\n\nThe procedure is short. Given a curve $y = f(x)$ and a contact point at $x = a$:\n\n**Step 1 — Find the contact point's $y$-value.** Compute $f(a)$. The point of contact is $(a, f(a))$.\n\n**Step 2 — Compute the tangent slope.** Differentiate to get $f'(x)$, then evaluate at $x=a$. The tangent slope is $m_T = f'(a)$.\n\n**Step 3 — Compute the normal slope.** The normal is perpendicular to the tangent, so $m_N = -\\dfrac{1}{m_T}$ (whenever $m_T \\ne 0$). If $m_T = 0$ the tangent is horizontal and the normal is vertical — a vertical line $x = a$, not in slope form.\n\n**Step 4 — Write both lines in point-slope form** through the contact point $(a, f(a))$: tangent is $y - f(a) = m_T(x - a)$, normal is $y - f(a) = m_N(x - a)$. Rearrange to slope-intercept or standard form if the question asks for one.\n\nConcretely, take $y = 4x + \\dfrac{1}{x}$ at the point $(1, 5)$. The derivative is $y' = 4 - \\dfrac{1}{x^2}$, so at $x = 1$ the tangent slope is $m_T = 4 - 1 = 3$. The normal slope is $m_N = -\\dfrac{1}{3}$. Point-slope: tangent $y - 5 = 3(x - 1)$, which simplifies to $y = 3x + 2$. Normal $y - 5 = -\\dfrac{1}{3}(x - 1)$, which rearranges (multiply by $3$) to $3y - 15 = -(x - 1)$, then $x + 3y = 16$.\n\nThe most common mistake is using the curve's $y$-value as the slope, or differentiating once and reusing the slope at every point instead of evaluating $f'$ at the specific contact $x$. The derivative is the slope *function*; you need to plug in $a$ to get the specific tangent slope at $(a, f(a))$. A second classic slip is forgetting the minus sign on the normal's negative reciprocal, ending up with a slope that is parallel to the tangent rather than perpendicular.\n\nTangent/normal lines are the geometric language behind a lot of later topics — Newton's method approximates roots by following tangent lines, optimisation finds turning points where the tangent is horizontal, and curve sketching uses tangent slopes to decide concavity. They also show up in physics: a particle moving along a curved path would, if released, fly off along the tangent direction, while the normal direction stores the centripetal force.\n\nThe single shortcut to remember: tangent/normal questions are *line-equation* questions in disguise. You only need a point and a slope — the derivative supplies the tangent slope, the negative reciprocal supplies the normal slope, and point-slope form does the rest.\n\nWhy this matters:\nTangents and normals are the geometric language behind Newton's method, optimisation (stationary points are horizontal tangents), and curve sketching (signs of tangent slopes determine where the curve climbs). The procedure here also doubles as a check that you understand point-slope form, which appears everywhere from physics (free-flight trajectories) to computer graphics (surface normals).\n\nHow to use it:\nFirst, verify or compute the contact point $(a, f(a))$. Second, differentiate to get $f'(x)$ and evaluate at $x=a$ to find the tangent slope $m_T$. Third, take the negative reciprocal $m_N = -1/m_T$ for the normal slope (special case: $m_T = 0$ gives a vertical normal $x = a$). Fourth, substitute into point-slope form: $y - f(a) = m(x - a)$. Rearrange to the requested form (slope-intercept or standard).\n\nSmall example to anchor it:\nFor $y = 4x + 1/x$ at $(1, 5)$: $y' = 4 - 1/x^2$, so $m_T = 4 - 1 = 3$. Then $m_N = -1/3$. Tangent: $y - 5 = 3(x - 1)$ → $y = 3x + 2$. Normal: $y - 5 = -\\dfrac{1}{3}(x - 1)$ → $x + 3y = 16$.\n\nCommon trap:\nTwo recurring mistakes. First, using the $y$-value of the point as the tangent slope — the slope is the derivative at $x=a$, not $f(a)$. Second, dropping the minus sign on the normal — $1/m_T$ alone gives the reciprocal, not the negative reciprocal, and the resulting line is *not* perpendicular.\n\nBefore you practise:\nOut loud, write four lines: the contact point, the tangent slope from $f'(a)$, the normal slope $-1/m_T$, and the point-slope equation. Then rearrange to the form the question asks for.",
      eli5Markdown:
        "What this means:\nA tangent line is the straight line that just touches the curve and follows its direction at one point. Imagine a tiny car driving on the curve; the tangent is the direction the car is facing. A normal line is a line through the same point but turned exactly sideways, making a right angle with the tangent. To find either line, you need the same two ingredients every line needs: a point and a slope. The derivative gives the tangent slope, and the normal slope is the negative reciprocal.\n\nWhy this matters:\nThis matters because tangent and normal lines describe local behaviour. They are used in approximations, geometry, optics, and surface direction problems.\n\nHow to use it:\nFirst, differentiate the curve. Second, plug in the contact $x$ value to get the tangent slope. Third, use the given point in point-slope form. Fourth, flip the tangent slope into the negative reciprocal for the normal line.\n\nSmall example to anchor it:\nFor $y=4x+1/x$ at $(1,5)$, the derivative is $4-1/x^2$. At $x=1$, the tangent slope is $3$. So the tangent is $y-5=3(x-1)$, and the normal uses slope $-1/3$.\n\nCommon trap:\nDo not use the $y$ value as the slope. The slope comes from the derivative, not from the coordinate itself.\n\nBefore you practise:\nWrite point plus slope for each line: tangent uses $m_T$, normal uses $m_N=-1/m_T$.",
      bodyLatex: "m_T = f'(a),\\qquad m_N = -\\dfrac{1}{m_T}",
      visualDirective:
        "The simulator below has two modes. **Tangent + normal** lets you pick a curve from a list of presets and drag the contact point along it. The tangent line is drawn in green, the normal line in red, and both equations are displayed live in point-slope form. The two lines meet exactly at the contact point and stay perpendicular as you slide.\n\n**Perpendicularity** focuses on the slope relationship $m_T \\cdot m_N = -1$. A slider sets the tangent slope and the simulator draws both lines through the origin, with the right-angle marker between them. Sweeping the slider from horizontal to vertical shows the normal slope flipping in sign and going through infinity at the moment the tangent passes through zero.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-tangent-normal-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413",
        "00000007-0000-4000-8000-000000003414",
        "00000007-0000-4000-8000-000000003415"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      inventoryCode: "R7-Q",
      kind: "computation",
      title: "R7 Stationary Points",
      bodyMarkdown:
        "What this means:\nA **stationary point** of $f$ is a point where the tangent line is horizontal — equivalently, where $f'(x)=0$. Three kinds exist:\n\n- **Local maximum**: the graph turns around from increasing to decreasing. $f'$ goes from $+$ to $-$ at that $x$.\n- **Local minimum**: the graph turns around from decreasing to increasing. $f'$ goes from $-$ to $+$.\n- **Stationary inflection**: the graph levels off momentarily but does not turn — both sides of the point continue in the same direction. $f'$ does not change sign.\n\nThe classification is decided entirely by the sign of $f'$ on either side of the stationary point. The standard procedure has four steps.\n\n**Step 1 — Differentiate $f$ and *factor* the derivative.** Factoring is the most important step: a factored $f'(x)$ exposes its roots and lets you read off signs at a glance. For $y = 2x^3 - 9x^2 + 12x - 3$, the derivative is $y' = 6x^2 - 18x + 12 = 6(x^2-3x+2) = 6(x-1)(x-2)$.\n\n**Step 2 — Solve $f'(x)=0$.** The stationary points' $x$-coordinates are the roots of the factored derivative. For the cubic above, $6(x-1)(x-2)=0$ gives $x=1$ and $x=2$.\n\n**Step 3 — Build a sign chart for $f'$.** Place the roots on a number line, pick a test value in each interval, and multiply the factor signs. For $6(x-1)(x-2)$: at $x=0$, $(0-1)(0-2)=(-)(-) = +$; at $x=1.5$, $(0.5)(-0.5)=-$; at $x=3$, $(2)(1)=+$. So $f'$ goes $+,-,+$ across the roots $1,2$.\n\n**Step 4 — Classify each root from the sign change.** At $x=1$: $f'$ changes $+\\to -$, so this is a **local maximum**. The $y$-coordinate is $f(1) = 2-9+12-3 = 2$, so the local max is at $(1,2)$. At $x=2$: $f'$ changes $-\\to +$, so this is a **local minimum**, at $f(2) = 16-36+24-3 = 1$, i.e. $(2,1)$.\n\nRepeated factors and stationary inflections. When $f'(x)$ has an even-multiplicity factor like $x^2$ or $(x-a)^4$, that factor does *not* flip sign as $x$ crosses the root, so the sign of $f'$ is unchanged. That root is a **stationary inflection** — the curve flattens momentarily and continues in the same direction. For example, $f'(x) = x^2(2x-1)(x-1)$ has roots $0$ (double, even), $1/2$, $1$. The $x^2$ factor stays $\\ge 0$ on both sides of $0$, so the sign of $f'$ does not flip — $x=0$ is a stationary inflection. The other two roots $1/2$ and $1$ come from odd-multiplicity factors, so $f'$ does flip; sign-chart analysis classifies them as a maximum and a minimum.\n\nThe classification is what makes stationary-point work *optimisation*. To find the global maximum of $f$ on a closed interval, list every stationary point in the interval, evaluate $f$ at each one and at the two endpoints, and pick the largest value. Without the sign-chart classification you cannot tell which stationary point is actually the maximum — but the procedure above handles every case, including the cubic-like \"two turning points\" pattern and the more exotic stationary-inflection case.\n\nThe single shortcut to remember: stationary points are roots of $f'(x)$; their *classification* (max/min/inflection) comes from the sign chart of $f'$ around each root. Multiplicity decides whether a root flips the sign — odd flips, even does not.\n\nWhy this matters:\nStationary points are the engine of optimisation (find the maximum profit, the minimum cost, the largest area) and the skeleton of curve sketching (peaks, troughs, and inflections frame the whole graph). Mis-classifying a stationary inflection as a max/min — or vice versa — produces wrong answers for every optimisation question downstream.\n\nHow to use it:\nFirst, differentiate $f$ and factor $f'$ — factoring is what makes everything else easy. Second, solve $f'(x) = 0$ for the stationary $x$-values. Third, build a sign chart for $f'$ across the roots, picking one test value per interval and multiplying factor signs. Fourth, classify each root: $+ \\to -$ is a local maximum, $- \\to +$ is a local minimum, no sign change (even-multiplicity factor) is a stationary inflection. Finally, plug the stationary $x$-values back into $f$ for the $y$-coordinates.\n\nSmall example to anchor it:\nFor $y = 2x^3 - 9x^2 + 12x - 3$: $y' = 6(x-1)(x-2)$. Roots at $x = 1, 2$. Sign chart $+, -, +$ gives local max at $(1, 2)$ and local min at $(2, 1)$. For $f'(x) = x^2(2x-1)(x-1)$: roots at $x = 0$ (double), $1/2$, $1$. The squared factor at $0$ doesn't flip sign — stationary inflection. The other two are max ($x = 1/2$) and min ($x = 1$).\n\nCommon trap:\nTwo recurring mistakes. First, assuming every root of $f'$ is automatically a max or a min — even-multiplicity roots produce stationary inflections, not turning points. Second, skipping the $y$-coordinate computation: a question asking for the stationary *points* needs both coordinates, not just the $x$-values where the derivative vanishes.\n\nBefore you practise:\nOut loud, factor $f'$, list the roots with their multiplicities, predict which roots will flip sign (odd) vs. not (even), and only then build the sign chart.",
      eli5Markdown:
        "What this means:\nA stationary point is a place where the curve is flat for a moment. Imagine walking over a hill. At the very top, your path stops rising and starts falling. At the bottom of a valley, it stops falling and starts rising. The derivative measures rising or falling, so a flat moment has derivative zero. But zero only finds candidates. To decide maximum or minimum, check the derivative signs around the point.\n\nWhy this matters:\nThis matters because optimisation is about finding peaks and valleys. Many real problems ask for the biggest, smallest, fastest, cheapest, or most efficient value.\n\nHow to use it:\nFirst, differentiate. Second, solve $f'(x)=0$. Third, plug those $x$ values into the original function to get coordinates. Fourth, test the sign of $f'$ before and after each point.\n\nSmall example to anchor it:\nFor $y=2x^3-9x^2+12x-3$, the derivative factors as $6(x-1)(x-2)$. So $x=1$ and $x=2$ are stationary. The sign changes from positive to negative at $1$, so $(1,2)$ is a maximum. It changes from negative to positive at $2$, so $(2,1)$ is a minimum.\n\nCommon trap:\nDo not stop after solving $f'(x)=0$. That gives x-values only, and you still need coordinates and classification.\n\nBefore you practise:\nMake a tiny sign chart for $f'$ and read it like motion: up, down, or up again.",
      bodyLatex:
        "f'(x)=0,\\quad \\text{then sign chart of } f' \\text{ classifies each root}",
      visualDirective:
        "The simulator below has two modes. **Curve & classification** lets you pick a preset function and see its graph with every stationary point highlighted. The tangent line at the moving point flattens whenever you cross a stationary point, and the classification (max / min / inflection) appears live in the readout. Try the cubic to see two turning points; try $y=x^3$ to see a stationary inflection where the curve flattens but does not turn.\n\n**Sign-chart trainer** focuses on the algorithmic side. Pick a factored derivative from the preset list and the simulator lays out the number line with the stationary points marked, the factor signs computed at one test value per interval, and the resulting classification of each root. The trainer makes visible *why* a double factor like $x^2$ produces a stationary inflection rather than a turning point.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-stationary-points-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423",
        "00000007-0000-4000-8000-000000003424",
        "00000007-0000-4000-8000-000000003425"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      inventoryCode: "R8-Q",
      kind: "computation",
      title: "R8 Integration Revision",
      bodyMarkdown:
        "What this means:\nIntegration is the reverse operation of differentiation. Where the derivative asks \"what is the instantaneous rate?\", the integral asks \"given the rate, what function has it?\". A function $F$ is called an **antiderivative** (or **primitive**) of $f$ if $F'(x) = f(x)$. The indefinite integral $\\displaystyle\\int f(x)\\,dx$ is the *family* of all antiderivatives of $f$ — and because every constant differentiates to zero, every antiderivative differs from another by an additive constant. That is what $+C$ records.\n\n$$\\int f'(x)\\,dx = f(x) + C.$$\n\nThe mechanical workhorse for polynomial integration is the **reverse power rule**: $\\displaystyle\\int x^n\\,dx = \\dfrac{x^{n+1}}{n+1} + C$ for any $n\\ne -1$. Add one to the exponent, divide by the new exponent. (The case $n=-1$ is special: $\\displaystyle\\int x^{-1}\\,dx = \\ln|x|+C$, not a power.) Integration is linear, so a sum integrates term by term and a constant multiplier comes out: $\\displaystyle\\int (3x^2-2x+1)\\,dx = x^3 - x^2 + x + C$. The fastest self-check is to differentiate your answer — it should give back the integrand.\n\nA known value pins down $C$. Many problems give you $f'(x)$ and a single value $f(x_0) = y_0$ and ask you to recover $f(x)$ completely. The procedure is straightforward.\n\n**Step 1 — Integrate $f'(x)$** term by term to get the general antiderivative $f(x) = F(x) + C$.\n\n**Step 2 — Substitute the known point.** Plug in $x = x_0$: $f(x_0) = F(x_0) + C$. The left side is the given value $y_0$, so $C = y_0 - F(x_0)$.\n\n**Step 3 — Write the final answer** with that specific $C$ substituted back.\n\nFor example, if $f'(x) = 3x^2 - 2x + 1$ and $f(2) = 3$: integrating gives $f(x) = x^3 - x^2 + x + C$. Substituting $x=2$: $8 - 4 + 2 + C = 6 + C = 3$, so $C = -3$. Therefore $f(x) = x^3 - x^2 + x - 3$.\n\nA definite integral $\\displaystyle\\int_a^b f(x)\\,dx$ is a single number, not a function. The fundamental rule, often written as the **fundamental theorem of calculus**, is $\\displaystyle\\int_a^b f(x)\\,dx = F(b) - F(a)$, where $F$ is *any* antiderivative of $f$. The constant of integration is irrelevant because it cancels in the subtraction. For example $\\displaystyle\\int_0^1 e^{3x}\\,dx = \\big[\\tfrac{e^{3x}}{3}\\big]_0^1 = \\tfrac{e^3-1}{3}$. Geometrically the value is the signed area between the curve and the $x$-axis on the interval $[a,b]$.\n\nA few non-power integrands worth remembering: $\\displaystyle\\int \\dfrac{1}{ax+b}\\,dx = \\dfrac{1}{a}\\ln|ax+b| + C$, which follows from the chain rule in reverse; $\\displaystyle\\int e^{ax}\\,dx = \\dfrac{e^{ax}}{a} + C$; $\\displaystyle\\int \\sin(ax)\\,dx = -\\dfrac{\\cos(ax)}{a} + C$. The pattern in all three is the same: integrate as you would for $x$ alone, then divide by the constant that multiplies $x$ inside the function. Forgetting that division is the most common error.\n\nThe single shortcut to remember: integration is *reverse differentiation*. Every integration rule is a differentiation rule read backwards. The $+C$ records the family of vertical shifts that all share the same derivative.\n\nWhy this matters:\nIntegration reverses rates of change and accumulates quantities — area under a curve, total displacement from velocity, total charge from current, total revenue from a price rate. It is half of all of calculus, and the constant-of-integration trick (initial condition pinning down $C$) is how every real-world recovery problem works.\n\nHow to use it:\nFirst, integrate term by term using the reverse power rule $\\int x^n\\,dx = x^{n+1}/(n+1) + C$ (for $n \\ne -1$) and the special-case rules for $1/x$, $e^{ax}$, $\\sin(ax)$, $\\cos(ax)$. Include $+C$ in every indefinite-integral answer. Second, if a starting condition is given, substitute it into the general antiderivative and solve for $C$. Third, for a definite integral, evaluate the antiderivative at both endpoints and subtract — the $C$ cancels.\n\nSmall example to anchor it:\nFor $f'(x) = 3x^2 - 2x + 1$ with $f(2) = 3$: integrate to get $f(x) = x^3 - x^2 + x + C$. Plug in $x = 2$: $8 - 4 + 2 + C = 6 + C = 3$, so $C = -3$. Final: $f(x) = x^3 - x^2 + x - 3$.\n\nCommon trap:\nTwo recurring mistakes. First, dropping $+C$ on an indefinite integral — the answer is then a single function rather than the required family. Second, forgetting the chain-rule correction when integrating $e^{ax}$ or $1/(ax+b)$: the answer divides by the inner coefficient $a$. Always self-check by differentiating your antiderivative.\n\nBefore you practise:\nOut loud, name the integration rule you will use, write the general antiderivative with $+C$, differentiate it mentally to confirm — only then apply any initial condition.",
      eli5Markdown:
        "What this means:\nIntegration is like putting small pieces back together. If differentiation takes a function apart into its rate of change, integration rebuilds the original family of functions. The important word is family. When you integrate, you always add $+C$ because many functions can have the same derivative. A single known value, like $f(2)=3$, chooses the one function in the family that fits the problem.\n\nWhy this matters:\nThis matters because integration recovers totals from rates: distance from velocity, amount from flow, and position from acceleration.\n\nHow to use it:\nFirst, integrate every term. Second, write $+C$ immediately. Third, use the given point or value condition. Fourth, solve for $C$. Fifth, write the final function and check it by substituting the known value.\n\nSmall example to anchor it:\nIf $f'(x)=3x^2-2x+1$, then $f(x)=x^3-x^2+x+C$. Using $f(2)=3$ gives $8-4+2+C=3$, so $C=-3$. The function is $x^3-x^2+x-3$.\n\nCommon trap:\nDo not forget $+C$. Without it, you only found one possible antiderivative, and it may not pass through the required point.\n\nBefore you practise:\nAfter integrating, pause and ask: what information in the question tells me $C$?",
      bodyLatex: "\\int f'(x)\\,dx = f(x) + C",
      visualDirective:
        "The simulator below has three modes. **Antiderivative family** shows that $\\int f'(x)\\,dx$ is a whole family of vertical shifts of one base curve. Slide the constant $C$ to pick a member of the family; the slider's range covers every possible vertical placement.\n\n**Anchor with a known value** lets you pick a target point $(x_0, y_0)$ and watch the family's *unique* member that passes through that point. Sliding $C$ until the curve hits the target is exactly the algebraic act of solving $F(x_0)+C = y_0$ for $C$.\n\n**Definite integral as area** plots the curve $y=f(x)$ and a draggable interval $[a, b]$. The signed area between the curve and the $x$-axis on that interval is shaded; the readout shows both the geometric value and the analytic computation $F(b)-F(a)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-integration-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      inventoryCode: "R9-Q",
      kind: "computation",
      title: "R9 Integration By Substitution",
      bodyMarkdown:
        "What this means:\nSubstitution is changing into more comfortable clothes.\n\nA tangled integral in $x$ is re-dressed in a new variable $u$.\n\nYou pick $u$ so the whole thing becomes a plain, standard form you already know.\n\nIt is the chain rule run in reverse.\n\n$$du=g'(x)\\,dx.$$\n\nThat $du$ step is the bookkeeping that converts the measuring tape, not just the variable name.\n\nRewrite every $x$-piece in terms of $u$, integrate, and substitute back.\n\nFor a definite integral, convert the limits to $u$-values instead.\n\nSubstitution is the workhorse behind real engineering integrals — changing variables in probability, switching to polar coordinates, and separating differential equations.\n\nFor a first pass, substitution is the chain rule backwards. The inside expression becomes the new variable, but the differential must change too.\n\nWhy this matters:\nSubstitution turns many impossible-looking integrals into a standard power, logarithm, or trig integral.\n\nHow to use it:\nChoose $u$ as the repeated inside expression, compute $du$, rewrite every remaining factor and limit, integrate in $u$, then substitute back if needed.\n\nSmall example to anchor it:\nFor $\\int x^2(x^3+1)^5dx$, choose $u=x^3+1$, so $x^2dx=du/3$.\n\nCommon trap:\nDo not change the integrand to $u$ while leaving old x-limits or unmatched x-factors behind.\n\nBefore you practise:\nCheck that every symbol in the rewritten integral is in the same variable before integrating.",
      eli5Markdown:
        "What this means:\nSubstitution is a way to rename the messy inside part of an integral. It is like saying, this long expression is annoying, so I will call it $u$ for a while. But you must also change the measuring piece $dx$. That is what $du$ does. If $u=x^3+1$, then $du=3x^2\\,dx$. The extra factor tells you how much the measuring scale changed. Once everything is in $u$, the integral usually becomes a basic power rule.\n\nWhy this matters:\nThis matters because many integrals are chain-rule derivatives in reverse. Substitution is the tool that reveals the simple pattern underneath.\n\nHow to use it:\nFirst, choose the inside expression for $u$. Second, differentiate it to find $du$. Third, rewrite the matching $x$ pieces and $dx$ using $du$. Fourth, integrate in $u$. Last, substitute the original expression back.\n\nSmall example to anchor it:\nFor $\\int x^2(x^3+1)^5\\,dx$, choose $u=x^3+1$. Since $du=3x^2\\,dx$, we have $x^2\\,dx=du/3$. The integral becomes $\\frac13\\int u^5\\,du$, which gives $\\frac{(x^3+1)^6}{18}+C$.\n\nCommon trap:\nDo not change only the bracket to $u$ and leave $dx$ untouched. The differential conversion is part of the substitution.\n\nBefore you practise:\nCheck that every part of the old integral has been translated into $u$ before integrating.",
      bodyLatex: "u=x^3+1\\Rightarrow du=3x^2\\,dx",
      visualDirective:
        "Watch the cluttered $x$-integral below collapse into a clean power of $u$ the moment the substitution and its differential are applied.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-substitution-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      inventoryCode: "R10-Q",
      kind: "computation",
      title: "R10 Area And Volume Revision",
      bodyMarkdown:
        "What this means:\nArea-and-volume problems all reduce to *integrate the cross-section*. Decide what kind of cross-section the region or solid has, write its area as a function of position, then integrate that area along the relevant axis.\n\nArea under a curve. For a region between a curve $y = f(x)$ and the $x$-axis on $[a, b]$, the *signed* area is $\\int_a^b f(x)\\,dx$. If you want the actual *geometric* area (always non-negative), and the curve dips below the $x$-axis somewhere on $[a,b]$, you have to split the interval at every zero of $f$ and integrate the absolute value on each piece:\n\n$$A = \\int_a^b |f(x)|\\,dx.$$\n\nAlways check the sign of $f$ on the interval before reporting a signed integral as an area. If $f$ is positive throughout (the simplest and most common case), the signed integral equals the geometric area directly. For $f(x) = 2x^2 - 1$ on $[1, 2]$: at $x=1$ the value is $1$, at $x=2$ it is $7$, and $f$ is continuous and increasing on the interval, so $f > 0$ throughout. The area is $\\int_1^2 (2x^2-1)\\,dx = \\big[\\tfrac{2x^3}{3} - x\\big]_1^2 = (\\tfrac{16}{3} - 2) - (\\tfrac{2}{3} - 1) = \\tfrac{10}{3} + \\tfrac{1}{3} = \\tfrac{11}{3}$.\n\nArea between two curves. For a region between two curves $y = f(x)$ (the upper) and $y = g(x)$ (the lower) on $[a, b]$, the cross-sectional height of a vertical strip at $x$ is $f(x) - g(x)$, so the area is $\\int_a^b [f(x) - g(x)]\\,dx$. Be careful: if the two curves cross within $[a, b]$, you must split the interval at the intersection points so that you always integrate (upper − lower), never (lower − upper).\n\nVolume of revolution (disc method) about the $x$-axis. Rotate the region between $y = f(x)$ and the $x$-axis on $[a, b]$ around the $x$-axis. The resulting solid is a stack of circular discs. The disc at position $x$ has radius $|f(x)|$, so its area is $\\pi f(x)^2$. Integrating over the stack gives the total volume:\n\n$$V = \\pi \\int_a^b f(x)^2\\,dx.$$\n\nNote the *square*: even when $f(x)$ is negative, $f(x)^2$ is positive, so the volume formula doesn't need an absolute value the way the area formula does. The radius is always the geometric quantity $|f(x)|$, but squared it becomes $f(x)^2$ either way.\n\nConcretely, $V = \\pi\\int_0^1 (x^2+1)^2\\,dx$ for the region under $y = x^2 + 1$ on $[0, 1]$ rotated about the $x$-axis. Expand the integrand: $(x^2+1)^2 = x^4 + 2x^2 + 1$. Integrate: $\\pi\\big[\\tfrac{x^5}{5} + \\tfrac{2x^3}{3} + x\\big]_0^1 = \\pi\\big(\\tfrac{1}{5} + \\tfrac{2}{3} + 1\\big)$. Combine over the common denominator $15$: $\\tfrac{3}{15} + \\tfrac{10}{15} + \\tfrac{15}{15} = \\tfrac{28}{15}$, so $V = \\tfrac{28\\pi}{15} \\approx 5.864$.\n\nWhether the question asks for area or volume, the pattern is the same: identify the cross-section, write its area as a function of position, integrate. Real-world applications include the volume of machined parts, fuel-tank capacity, centroids of laminae, and work done by a variable force — every one of these is an integral of a cross-section.\n\nThe single shortcut to remember: area and volume questions are *slice* questions. Decide what one thin slice looks like, write its area as a function of position, then integrate that area along the relevant axis. Every formula in R1.10 comes from this one pattern.\n\nWhy this matters:\nThese integrals quantify real-world geometric quantities — the area of a cross-section, the volume of a machined part, the capacity of a tank. The disc method also generalises to washers and shells in later chapters, so the slice-and-integrate habit pays off downstream.\n\nHow to use it:\nFirst, sketch the region or solid. Second, identify the cross-section: a thin vertical strip of height $f(x)$ (for area) or a thin disc of radius $|f(x)|$ (for volume of revolution about the $x$-axis). Third, write the slice's area as a function of $x$: $f(x)$ for a strip, $\\pi f(x)^2$ for a disc. Fourth, integrate over the interval $[a, b]$. Fifth, if computing geometric area, check whether $f$ crosses the $x$-axis on the interval — if so, split or use $|f|$.\n\nSmall example to anchor it:\nFor $y = 2x^2 - 1$ on $[1, 2]$: $f > 0$ throughout (check at endpoints), so the geometric area equals $\\int_1^2 (2x^2-1)\\,dx = [\\tfrac{2x^3}{3} - x]_1^2 = \\tfrac{10}{3} + \\tfrac{1}{3} = \\tfrac{11}{3}$. Rotating $y = x^2 + 1$ on $[0, 1]$ about the $x$-axis: $V = \\pi\\int_0^1 (x^2+1)^2\\,dx = \\pi\\int_0^1 (x^4+2x^2+1)\\,dx = \\tfrac{28\\pi}{15}$.\n\nCommon trap:\nTwo recurring mistakes. First, treating a signed integral as a geometric area when the curve dips below the $x$-axis — those negative contributions cancel positive ones. Second, forgetting the $\\pi$ on the volume formula or forgetting to *square* the function value (the disc area is $\\pi r^2$, not $\\pi r$).\n\nBefore you practise:\nOut loud, identify the slice (strip or disc), write its area in terms of $f(x)$ and $dx$, name the interval — only then set up the integral.",
      eli5Markdown:
        "What this means:\nArea under a curve is like covering the shape with many thin rectangles and adding their areas. More rectangles make the estimate smoother. A definite integral is the perfect version of that adding process. Volume of revolution is similar, but each slice spins around an axis and becomes a thin disc. That is why the formula has $\\pi$ and a squared radius: each slice is a circle.\n\nWhy this matters:\nThis matters because integrals measure real sizes: areas of regions, volumes of containers, accumulated work, and total mass.\n\nHow to use it:\nFirst, decide the interval. Second, check whether the curve is above or below the axis. Third, set up the definite integral. For volume, square the radius function and multiply by $\\pi$. Fourth, evaluate upper limit minus lower limit.\n\nSmall example to anchor it:\nFor the area under $2x^2-1$ from $1$ to $2$, the curve is positive on the whole interval. So the area is $\\int_1^2(2x^2-1)\\,dx=11/3$.\n\nCommon trap:\nDo not treat signed area as geometric area if the curve crosses the axis. Split the interval or use absolute value.\n\nBefore you practise:\nSay what the slices look like: rectangles for area, discs or washers for volume.",
      bodyLatex: "A = \\int_a^b |f(x)|\\,dx, \\qquad V = \\pi\\int_a^b f(x)^2\\,dx",
      visualDirective:
        "The simulator below has three modes. **Riemann strips** approximates the area under a curve by stacked rectangles whose total height matches $f$. Increase the strip count and watch the staircase smooth into the exact integral value — that convergence is the limit definition of the definite integral.\n\n**Area between curves** lets you pick an upper and lower function and see the region between them shaded; the readout shows the analytic value of $\\int_a^b [f(x)-g(x)]\\,dx$.\n\n**Volume of revolution** shows the region rotated about the $x$-axis and the resulting solid's cross-sections rendered as a disc stack. The disc-method integral $\\pi\\int_a^b f(x)^2\\,dx$ is computed live.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-area-volume-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      inventoryCode: "R11-Q",
      kind: "computation",
      title: "R11 Logarithms Revision",
      bodyMarkdown:
        "What this means:\nA logarithm answers a single question: *what exponent?* The expression $\\log_b N$ is defined as the unique number $p$ such that $b^p = N$. The base $b$ must be positive and not equal to $1$; the argument $N$ must be positive. So the two equations\n\n$$\\log_b N = p \\quad \\Longleftrightarrow \\quad b^p = N$$\n\nsay *exactly the same thing*. The first puts $p$ as the unknown; the second puts $N$ as the unknown. Rewriting between log form and exponential form is the safest first move on any logarithm problem.\n\nThree logarithm laws come from the three exponent laws, with all of them stated for the same base $b$ (and $M, N > 0$):\n\n$$\\log_b(MN) = \\log_b M + \\log_b N, \\qquad \\log_b\\!\\left(\\dfrac{M}{N}\\right) = \\log_b M - \\log_b N, \\qquad \\log_b(M^p) = p \\log_b M.$$\n\nThe product law turns multiplication into addition, the quotient law turns division into subtraction, and the power law moves an exponent in front as a coefficient. Together they let you fold a complicated logarithmic expression into a single $\\log$, or expand a single $\\log$ into a sum and difference of simpler ones. The product law is the historical reason logarithms exist: before electronic calculators, multiplying huge numbers (like the orbital calculations in astronomy) was reduced to looking up two logs and adding them.\n\nSolving a logarithmic equation usually goes: combine all logs on one side into a single logarithm using the laws, then peel off the logs using the **one-to-one property** $\\log_b M = \\log_b N \\Leftrightarrow M = N$ (valid because $\\log_b$ is a strictly increasing function on its domain).\n\nConcrete example: $\\ln x = 3\\ln 2 + 2\\ln 3$. Use the power law in reverse on the right: $3\\ln 2 = \\ln(2^3) = \\ln 8$ and $2\\ln 3 = \\ln(3^2) = \\ln 9$. Now the right is $\\ln 8 + \\ln 9$, which by the product law equals $\\ln(8 \\cdot 9) = \\ln 72$. So $\\ln x = \\ln 72$, and the one-to-one property gives $x = 72$.\n\nSolving an exponential equation typically goes the other way: take logs of both sides to bring the variable down from the exponent. For instance, $5^x = 17$ becomes $x\\ln 5 = \\ln 17$ (after taking $\\ln$ of both sides and applying the power law), so $x = \\ln 17 / \\ln 5$. The **change-of-base** formula $\\log_b N = \\dfrac{\\ln N}{\\ln b}$ is the same operation written compactly — it lets you compute any logarithm from natural logarithms (which are what your calculator gives).\n\nWhen the exponent appears more than once, try a substitution. Take $2^{2x+1} - 17 \\cdot 2^x + 8 = 0$. The term $2^{2x+1}$ rewrites as $2 \\cdot (2^x)^2$, so letting $u = 2^x$ converts the equation to $2u^2 - 17u + 8 = 0$ — a familiar quadratic. Solve it the usual way to get $u = 8$ or $u = 1/2$, then go back: $2^x = 8 \\Rightarrow x = 3$, $2^x = 1/2 \\Rightarrow x = -1$. Both are valid because $2^x > 0$ for every $x$ — but always check that each candidate keeps every $\\log$ in the original equation positive.\n\nLogarithmic scales appear wherever the quantity being measured spans many orders of magnitude. Decibels measure sound intensity, the Richter scale measures earthquake energy, pH measures hydrogen-ion concentration — all are logs. And in computer science, a binary search runs in $\\log n$ time because each comparison halves the search space, which is the same gearbox-ratio idea that makes the product law useful.\n\nThe single shortcut to remember: $\\log_b N = p$ and $b^p = N$ say *exactly* the same thing. Rewriting back and forth between log form and exponential form is the safest first move on any logarithm problem.\n\nWhy this matters:\nLogs and exponentials appear in growth, decay, inverse functions, and integration. Their laws only work inside the correct domain.\n\nHow to use it:\nCheck that every logarithm input is positive, use log laws to combine or separate terms, rewrite as an exponential equation when useful, then solve.\n\nSmall example to anchor it:\n$\\ln x=3\\ln2+2\\ln3$ becomes $\\ln x=\\ln(2^3\\cdot3^2)$, so $x=72$.\n\nCommon trap:\nDo not use $\\ln(a+b)=\\ln a+\\ln b$. Log laws work for products, quotients, and powers, not sums.\n\nBefore you practise:\nWrite the domain restriction and the log law being used before dropping logarithms.",
      eli5Markdown:
        "What this means:\nA logarithm asks a simple question: what power do I need? For example, $\\log_2 8=3$ because $2^3=8$. Natural log works the same way, just with base $e$. Log laws are shortcuts for combining exponent questions. Products turn into sums, quotients turn into differences, and powers can move out front. But logs only accept positive inputs, so every log equation starts with a domain check.\n\nWhy this matters:\nThis matters because logs turn multiplication and exponential growth into something easier to solve. They appear in growth, decay, pH, sound, finance, and algorithms.\n\nHow to use it:\nFirst, check that each log input is positive. Second, use log laws to combine the right pieces. Third, if both sides are logs with the same base, use one-to-one behaviour to compare the insides. Fourth, test the answer in the original equation.\n\nSmall example to anchor it:\n$\\ln x=3\\ln2+2\\ln3$ becomes $\\ln x=\\ln(2^3)+\\ln(3^2)$. Then it becomes $\\ln x=\\ln(72)$, so $x=72$.\n\nCommon trap:\nDo not split a sum inside a log. $\\ln(a+b)$ is not $\\ln a+\\ln b$.\n\nBefore you practise:\nWrite the domain first. Then write which log law you are using before dropping the logs.",
      bodyLatex: "\\log_b N = p \\iff b^p = N",
      visualDirective:
        'The simulator below has two modes. **Log laws explorer** lets you choose values of $M$, $N$, and $p$ from preset options and watch the three log laws applied — both sides of each identity are computed numerically so you can confirm they agree. Pay attention to how the product law turns a multiplication into an addition: $\\log(8\\cdot 9) = \\log 8 + \\log 9$, not $\\log 8 \\cdot \\log 9$.\n\n**Inverse graphs** plots $y = b^x$ and $y = \\log_b x$ on the same axes, along with the line $y = x$. The two curves are mirror images across that line — that geometric reflection is exactly what "inverse functions" means. Slide the base $b$ to see how the steepness of $b^x$ changes the shape of the corresponding log.',
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-logarithms-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      inventoryCode: "R12-Q",
      kind: "theorem",
      title: "R12 Remainder Theorem",
      bodyMarkdown:
        'What this means:\nPolynomial long division is the same procedure you learned for integer long division, but with algebraic terms as the "digits". The procedure produces a quotient $q(x)$ and a remainder $r(x)$ satisfying the **division algorithm for polynomials**:\n\n$$p(x) = d(x) \\cdot q(x) + r(x), \\qquad \\deg r < \\deg d.$$\n\nWhen the divisor $d(x)$ is linear — that is, $d(x) = x - a$ for some constant $a$ — the remainder has degree less than $1$, so it must be a *constant*. Call it $r$. The identity becomes\n\n$$p(x) = (x - a)\\,q(x) + r.$$\n\nNow substitute $x = a$ into both sides. The factor $(x - a)$ becomes $(a - a) = 0$, so the entire $(x-a)\\,q(x)$ term collapses to zero. What remains is just $r$. So\n\n$$p(a) = 0 \\cdot q(a) + r = r.$$\n\nThat is the **remainder theorem**: the remainder when $p(x)$ is divided by $x - a$ is simply $p(a)$. You do not need to run the long division at all — you just evaluate $p$ at $a$. For $p(x) = x^3 - 5x^2 + 10x - 6$ divided by $x - 2$: $p(2) = 8 - 20 + 20 - 6 = 2$. Remainder is $2$, full stop.\n\nSpecial case: the **factor theorem**. When the remainder is zero — i.e. $p(a) = 0$ — the division algorithm gives $p(x) = (x - a)\\,q(x)$, meaning $(x - a)$ divides $p(x)$ evenly. So $(x - a)$ is a **factor** of $p(x)$ if and only if $p(a) = 0$. This is the standard way to find roots of polynomials of degree $\\ge 3$: try small integer values of $a$ until $p(a) = 0$ hits, then divide out the corresponding factor and solve the lower-degree quotient.\n\nPolynomial long division is still the right tool when the divisor is not linear (e.g. dividing by $x^2 + 1$), when you need the quotient $q(x)$ explicitly (not just the remainder), or when an exam question asks you to perform the division step by step. The procedure: align powers of $x$ in descending order, divide the leading term of the current dividend by the leading term of the divisor, multiply the divisor by that result and subtract, then repeat with the new lower-degree dividend until the degree drops below the divisor\'s. The result you read off is the quotient (the running tally of leading-term divisions) and the final leftover is the remainder.\n\nPolynomial remainders are not just an exam exercise: cyclic redundancy checks (CRCs) — the error-detection codes that protect every network packet, every disk write, and every storage block — are computed as exactly this remainder. The dividend is the data, the divisor is a fixed polynomial, and the remainder gets appended as a checksum. If a single bit flips in transit, the recomputed remainder no longer matches, and the receiver knows the packet is corrupt.\n\nThe single shortcut to remember: the remainder when $p(x)$ is divided by $x - a$ is just $p(a)$ — substitute and compute. The corollary (factor theorem): $(x - a)$ is a factor of $p(x)$ exactly when $p(a) = 0$. Use full long division only when the divisor is non-linear or the quotient is required.\n\nWhy this matters:\nPolynomial roots are the gateway to factoring cubics and quartics — which in turn unlock partial fractions, integration by partial fractions, polynomial inequalities, and curve sketching. The factor theorem is also the algorithmic basis for cyclic redundancy checks (CRCs), the error-detection codes behind every network packet.\n\nHow to use it:\nFirst, rewrite the divisor in the form $x - a$ to identify $a$ (note: $x + 2$ means $a = -2$). Second, evaluate $p(a)$ by substituting carefully — pay attention to signs on odd powers. Third, if the goal is the remainder, $p(a)$ is the answer. If the goal is to test for a factor, check whether $p(a) = 0$; if yes, $(x - a)$ is a factor and you can long-divide it out to factor $p(x)$.\n\nSmall example to anchor it:\nFor division by $x - 2$, $a = 2$. If $p(x) = x^3 - 5x^2 + 10x - 6$, then $p(2) = 8 - 20 + 20 - 6 = 2$ — remainder is $2$, and $(x - 2)$ is not a factor. For $x - 1$: $p(1) = 1 - 5 + 10 - 6 = 0$, so $(x - 1)$ *is* a factor.\n\nCommon trap:\nTwo recurring mistakes. First, getting the sign of $a$ wrong: the divisor $x + 3$ means $a = -3$, not $a = 3$. Second, computing $p(a)$ carelessly — odd powers of negative numbers stay negative, and sign errors compound through the multiplication.\n\nBefore you practise:\nOut loud, name the value of $a$ from the divisor $x - a$, then evaluate $p(a)$ term by term, watching signs especially on odd powers of negative inputs.',
      eli5Markdown:
        "What this means:\nThe remainder theorem is a shortcut for polynomial division. Imagine a polynomial as a number machine called $p(x)$. If you divide by $x-a$, the remainder is what you get by putting $a$ into the machine: $p(a)$. This works because the division can be written as $p(x)=(x-a)q(x)+r$. When $x=a$, the $(x-a)$ part becomes zero, so the quotient part disappears and only the remainder is left.\n\nWhy this matters:\nThis matters because it lets you test factors and remainders quickly without doing long division every time.\n\nHow to use it:\nFirst, read the divisor $x-a$ to find the value $a$. Second, substitute $a$ into the polynomial. Third, simplify. If the result is zero, the divisor is a factor. If it is not zero, that result is the remainder.\n\nSmall example to anchor it:\nFor $p(x)=x^3-5x^2+10x-6$ divided by $x-2$, use $a=2$. Then $p(2)=8-20+20-6=2$. The remainder is $2$, so $x-2$ is not a factor.\n\nCommon trap:\nDo not substitute the wrong sign. Dividing by $x-2$ means use $2$, but dividing by $x+2$ means use $-2$.\n\nBefore you practise:\nPoint to the divisor and say the substitution value before evaluating the polynomial.",
      bodyLatex: "p(x) = (x - a)\\,q(x) + r \\;\\Longrightarrow\\; r = p(a)",
      visualDirective:
        "The simulator below has two modes. **Remainder theorem shortcut** lets you pick a polynomial $p(x)$ and a value $a$, computing $p(a)$ live; this is the remainder when $p(x)$ is divided by $x - a$. The simulator immediately reports whether $(x - a)$ is a factor (when $p(a) = 0$) or not. Try setting $a = 1, 2, 3, …$ to scan for integer roots of the polynomial.\n\n**Polynomial long division** walks through the long-division tableau step by step for $p(x) \\div (x - a)$. Each row shows the current leading-term match, the subtraction, and the new lower-degree dividend. The final value at the bottom is the remainder — and (since the divisor is $x - a$) it matches $p(a)$, demonstrating the remainder theorem in action.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-remainder-theorem-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473"
      ]
    },
    {
      id: "00000004-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      inventoryCode: "R13-Q",
      kind: "theorem",
      title: "R13 Binomial Theorem",
      bodyMarkdown:
        "What this means:\nThe binomial theorem expands any non-negative integer power of a two-term sum as a structured sum of $n+1$ terms:\n\n$$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k} = a^n + \\binom{n}{1} a^{n-1} b + \\binom{n}{2} a^{n-2} b^{2} + \\cdots + \\binom{n}{n-1} a b^{n-1} + b^n.$$\n\nThree patterns to internalise. (1) **Total terms**: a $(a+b)^n$ expansion has exactly $n+1$ terms. (2) **Power balance**: in every term, the exponents of $a$ and $b$ add up to $n$. (3) **The power of $a$ falls from $n$ to $0$ while the power of $b$ rises from $0$ to $n$** — they march in opposite directions through the row.\n\nWhy the coefficients are binomial. When you redistribute $(a+b)(a+b)\\cdots(a+b)$ ($n$ copies), each term is formed by choosing either $a$ or $b$ from each factor. The general term $a^{n-k}b^k$ corresponds to choosing $b$ from exactly $k$ of the $n$ factors (and $a$ from the rest). The number of ways to make that choice is $\\binom{n}{k}$, so that's its coefficient in the expansion. The binomial coefficient is a combinatorial count, not a coincidence.\n\nConcrete example: $(x + y)^5$. The Pascal row at $n = 5$ is $1, 5, 10, 10, 5, 1$. Pair each coefficient with the matching power split $5\\to 0$ for $x$ and $0\\to 5$ for $y$:\n\n$$(x + y)^5 = x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5.$$\n\nWhen the binomial isn't just $(x + y)$ — say it's $(2x^3 - 3)^7$ — the same expansion works but with $a = 2x^3$ and $b = -3$. The general term is $\\binom{7}{k} (2x^3)^{7-k} (-3)^k = \\binom{7}{k} \\cdot 2^{7-k} \\cdot (-3)^k \\cdot x^{3(7-k)}$. To find the coefficient of a specific power of $x$, set the exponent of $x$ equal to the target and solve for $k$. For example, the coefficient of $x^{12}$ requires $3(7-k) = 12$, so $k = 3$: coefficient is $\\binom{7}{3} \\cdot 2^{4} \\cdot (-3)^{3} = 35 \\cdot 16 \\cdot (-27) = -15120$.\n\nTwo recurring exam patterns. First, *find the coefficient of $x^m$ in $(\\text{some binomial})^n$*: set up the general term, equate the exponent of $x$ to $m$, solve for $k$, plug back in. Second, *expand $(a+b)^n$ fully for small $n$*: just read Pascal's row off and pair with the descending/ascending powers.\n\nBeyond pure expansion, the same coefficients appear all over the place. The binomial *probability distribution* — the probability of exactly $k$ successes in $n$ independent trials with success probability $p$ — is $\\binom{n}{k} p^k (1-p)^{n-k}$. The *small-$x$ approximation* $(1 + x)^n \\approx 1 + nx$ is the first two terms of the binomial expansion, used by engineers and physicists to linearise small effects (relativistic corrections, error propagation, perturbation theory). And in algorithms, $\\binom{n}{k}$ counts subsets, paths in grids, and matchings.\n\nThe single shortcut to remember: $(a + b)^n$ has $n + 1$ terms of the form $\\binom{n}{k} a^{n-k} b^k$, with the power of $a$ falling from $n$ to $0$ while the power of $b$ rises from $0$ to $n$. For small $n$ the coefficients are a row of Pascal's triangle.\n\nWhy this matters:\nThe binomial expansion is the foundation for the binomial probability distribution ($P(k \\text{ successes}) = \\binom{n}{k} p^k (1-p)^{n-k}$), the small-$x$ approximation $(1+x)^n \\approx 1 + nx$ used throughout physics and engineering for linearisation, and the algorithmic counting of subsets in combinatorics.\n\nHow to use it:\nFirst, choose $n$ and read the row of Pascal's triangle (or compute $\\binom{n}{k}$). Second, pair each coefficient with descending powers of $a$ and ascending powers of $b$. Third, for a *specific term* problem, write the general term $\\binom{n}{k} a^{n-k} b^k$, equate the power of the variable to the target, solve for $k$, and plug back in.\n\nSmall example to anchor it:\n$(x + y)^5$: Pascal row is $1, 5, 10, 10, 5, 1$, giving $x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5$. For the coefficient of $x^{12}$ in $(2x^3 - 3)^7$: general term is $\\binom{7}{k} (2x^3)^{7-k} (-3)^k$, set $3(7-k) = 12$ to get $k = 3$, then the coefficient is $\\binom{7}{3} \\cdot 16 \\cdot (-27) = -15120$.\n\nCommon trap:\nTwo recurring mistakes. First, letting both exponents increase in parallel — the two exponents must always *add to $n$*, never to $2n$. Second, dropping the sign on negative coefficients: in $(2x - 3)^n$ the $(-3)^k$ produces alternating signs in the expansion, easy to lose if you're not careful.\n\nBefore you practise:\nOut loud, name $n$, name the row of Pascal's triangle, decide whether the question asks for a full expansion or a specific-power coefficient — and only then start writing terms.",
      eli5Markdown:
        "What this means:\nThe binomial theorem is a neat way to expand powers like $(x+y)^5$ without multiplying five brackets by hand. Think of five boxes, and each box lets you choose either $x$ or $y$. A term is made by choosing how many boxes give $y$ and how many give $x$. The coefficient counts how many different ways that choice can happen. Pascal's triangle gives those counts in order.\n\nWhy this matters:\nThis matters because binomial coefficients appear in algebra, probability, approximations, and counting problems.\n\nHow to use it:\nFirst, identify the power $n$. Second, write the row of Pascal's triangle for that power. Third, let the power of the first term count down. Fourth, let the power of the second term count up. Fifth, attach each coefficient to the matching term.\n\nSmall example to anchor it:\nFor $(x+y)^5$, the coefficient row is $1,5,10,10,5,1$. The powers of $x$ go $5,4,3,2,1,0$, and the powers of $y$ go $0,1,2,3,4,5$. So the expansion is $x^5+5x^4y+10x^3y^2+10x^2y^3+5xy^4+y^5$.\n\nCommon trap:\nDo not forget the middle coefficients. The powers change smoothly, but the coefficients come from counting choices.\n\nBefore you practise:\nCheck every term has total degree $n$. In $(x+y)^5$, every term's powers must add to $5$.",
      bodyLatex: "(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k}",
      visualDirective:
        "The simulator below has two modes. **Pascal's triangle** builds the triangle row by row up to your chosen $n$, with the selected row highlighted. The chosen row is then translated into the full expansion of $(a + b)^n$ with the alternating powers of $a$ and $b$ filled in.\n\n**Specific term finder** lets you pick a non-trivial binomial like $(2x^3 - 3)^7$ and slide a $k$ index to inspect each term of the expansion individually. The simulator shows the general formula, plugs in the coefficient, the power of $a$, the power of $b$, and the resulting power of $x$ — making the *find the coefficient of $x^m$* exam pattern visible at a glance.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ],
      coverageStatus: "covered",
      widgetKey: "revision-binomial-theorem-simulator",
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483"
      ]
    }
  ],
  workedExamples: [
    {
      id: "00000005-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      inventoryCode: "R1-Q",
      title: "Solve a polynomial inequality with a sign chart",
      promptMarkdown: "Solve $x(x-1)>0$ and write the answer in interval notation.",
      stepsMarkdown: [
        "Step 1 — Get one side equal to zero. The inequality is already in the form (expression) $>0$, so no rearrangement is needed. If it had been $x^2>x$, the first move would be to subtract $x$ to get $x^2-x>0$, then factor as $x(x-1)>0$. Whenever the right-hand side is not already zero, move everything to one side first — this is what makes the sign chart work.",
        "Step 2 — Find the boundary points. Solve the equation $x(x-1)=0$. A product is zero exactly when one of its factors is zero, so $x=0$ or $x=1$. These two values are the only places where the expression $x(x-1)$ can switch sign, because polynomials are continuous and change sign only by passing through zero.",
        "Step 3 — Split the number line into intervals. The two boundary points cut the line into three pieces: $(-\\infty,0)$, $(0,1)$, and $(1,\\infty)$. Inside each piece the sign of $x(x-1)$ is constant — that is the whole reason we only need one test value per interval.",
        "Step 4 — Test one value from each interval. Pick any convenient number inside each interval. For $(-\\infty,0)$ try $x=-1$: $(-1)(-1-1)=(-1)(-2)=+2$, positive. For $(0,1)$ try $x=\\tfrac12$: $(\\tfrac12)(\\tfrac12-1)=(\\tfrac12)(-\\tfrac12)=-\\tfrac14$, negative. For $(1,\\infty)$ try $x=2$: $(2)(2-1)=(2)(1)=+2$, positive.",
        "Step 5 — Build the sign chart and keep the intervals that match. Reading left to right the signs of $x(x-1)$ are $+,-,+$. We want the product strictly greater than zero, so we keep the intervals with a $+$ sign: $(-\\infty,0)$ and $(1,\\infty)$. Discard $(0,1)$.",
        "Step 6 — Decide whether to include the boundary points. The inequality is strict ($>$, not $\\ge$), so the boundary points $x=0$ and $x=1$ are excluded — at those values the expression equals zero, which does not satisfy $>0$. We use round brackets (open intervals) at $0$ and $1$. If the inequality had been $\\ge 0$, we would have used square brackets and included both points.",
        'Step 7 — Write the answer as a union of intervals. Combine the kept intervals with the union symbol: $(-\\infty,0)\\cup(1,\\infty)$. Read this aloud as "$x$ is less than zero, or $x$ is greater than one".',
        "Step 8 — Sanity-check. Pick one value from inside the solution and one from outside, and verify by substitution. $x=3$ is inside: $(3)(2)=6>0$ ✓. $x=\\tfrac12$ is outside: $(\\tfrac12)(-\\tfrac12)=-\\tfrac14<0$ ✓. The answer behaves as the inequality demands."
      ],
      conclusionMarkdown:
        "The solution is $x\\in(-\\infty,0)\\cup(1,\\infty)$, equivalently $x<0$ or $x>1$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      inventoryCode: "R2-Q",
      title: "Compute sin(A+B) from given trig ratios",
      promptMarkdown:
        "If $\\sin A=\\tfrac35$ and $\\tan B=\\tfrac{12}{5}$ with $A$ and $B$ both acute, find $\\sin(A+B)$ exactly.",
      stepsMarkdown: [
        "Step 1 — Decide which formula you need and what pieces it requires. The target is $\\sin(A+B)$, so the right identity is the compound-angle sine sum: $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$. To use it you need four exact values: $\\sin A$, $\\cos A$, $\\sin B$, and $\\cos B$. You are given $\\sin A$ and $\\tan B$, so you must recover $\\cos A$ from triangle $A$ and recover both $\\sin B$ and $\\cos B$ from triangle $B$.",
        "Step 2 — Build the reference triangle for $A$. The ratio $\\sin A=\\tfrac35$ means opposite-over-hypotenuse $=\\tfrac35$, so draw a right triangle with opposite side $3$ and hypotenuse $5$. By Pythagoras the adjacent side is $\\sqrt{5^2-3^2}=\\sqrt{16}=4$. This is the classic $3$-$4$-$5$ triangle. So $\\cos A=\\tfrac{\\text{adjacent}}{\\text{hypotenuse}}=\\tfrac45$. Because $A$ is acute, every ratio is positive — no quadrant sign work needed.",
        "Step 3 — Build the reference triangle for $B$. The ratio $\\tan B=\\tfrac{12}{5}$ means opposite-over-adjacent $=\\tfrac{12}{5}$, so draw the right triangle with opposite $12$ and adjacent $5$. By Pythagoras the hypotenuse is $\\sqrt{12^2+5^2}=\\sqrt{169}=13$. This is the $5$-$12$-$13$ triangle. So $\\sin B=\\tfrac{12}{13}$ and $\\cos B=\\tfrac{5}{13}$, again all positive because $B$ is acute.",
        "Step 4 — Write the compound-angle formula explicitly before substituting. $\\sin(A+B)=\\sin A\\cos B+\\cos A\\sin B$. Writing the rule out *before* plugging numbers in is a small habit that prevents the most common slip: confusing the $\\sin$ sum with the $\\cos$ sum, or accidentally writing $-$ instead of $+$.",
        "Step 5 — Substitute the four exact values. $\\sin(A+B)=\\tfrac35\\cdot\\tfrac{5}{13}+\\tfrac45\\cdot\\tfrac{12}{13}$.",
        "Step 6 — Multiply each pair. $\\tfrac35\\cdot\\tfrac{5}{13}=\\tfrac{15}{65}$ and $\\tfrac45\\cdot\\tfrac{12}{13}=\\tfrac{48}{65}$. The common denominator $65$ falls out automatically because the two original hypotenuses were $5$ and $13$.",
        "Step 7 — Add the fractions. $\\tfrac{15}{65}+\\tfrac{48}{65}=\\tfrac{63}{65}$. This is the exact answer; no decimal approximation is needed because the question asked for an exact value.",
        "Step 8 — Sanity check. Both $A$ and $B$ are acute, so $A+B$ lies somewhere between $0$ and $\\pi$, which means $\\sin(A+B)$ should be positive and at most $1$. Here $\\tfrac{63}{65}\\approx 0.969$, positive and just under $1$ ✓. A quick numeric check: $A\\approx\\arcsin(0.6)\\approx 36.87^\\circ$, $B\\approx\\arctan(2.4)\\approx 67.38^\\circ$, $A+B\\approx 104.25^\\circ$, and $\\sin(104.25^\\circ)\\approx 0.969$ ✓ — the exact value matches the numeric estimate."
      ],
      conclusionMarkdown: "$\\sin(A+B)=\\dfrac{63}{65}$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      inventoryCode: "R3-Q",
      title: "Compose two polynomial functions and find the result",
      promptMarkdown:
        "Given $f(x)=x+5$ and $g(x)=x^2-3$, find $g(f(x))$ as a fully expanded polynomial in $x$.",
      stepsMarkdown: [
        'Step 1 — Identify the inner and outer functions. The notation $g(f(x))$ reads "apply $f$ first, then apply $g$ to the result". So $f$ is the **inner** function ($f(x)=x+5$) and $g$ is the **outer** function ($g(x)=x^2-3$, or written with a placeholder $g(u)=u^2-3$).',
        "Step 2 — Substitute the *entire* output of $f$ into the input slot of $g$. Treat $g(u)=u^2-3$ as a template: wherever you see $u$, write what $f(x)$ produced — which is $x+5$. Use brackets around the whole expression to keep it intact: $g(f(x)) = (x+5)^2 - 3$. The brackets matter because the *whole thing* will be squared in the next step.",
        "Step 3 — Do not simplify before the substitution is structurally correct. The most common slip here is writing $x^2 + 5 - 3$ instead of $(x+5)^2 - 3$ — only the variable $x$ would have been squared, not the full output $x+5$. Keep the brackets visible until the substitution is done.",
        "Step 4 — Expand the binomial square. Using $(a+b)^2 = a^2 + 2ab + b^2$ with $a=x$ and $b=5$: $(x+5)^2 = x^2 + 2(x)(5) + 5^2 = x^2 + 10x + 25$. Be deliberate with the middle term $2\\cdot x\\cdot 5 = 10x$; missing the factor of $2$ is the other classic mistake.",
        "Step 5 — Combine with the outer function's constant. The full composition now reads $g(f(x)) = (x^2 + 10x + 25) - 3$. The $-3$ comes from the $-3$ in the outer function $g(u)=u^2-3$; nothing more clever happens at this step.",
        "Step 6 — Collect the constants. $25 - 3 = 22$, so $g(f(x)) = x^2 + 10x + 22$. This is the final expanded form.",
        "Step 7 — Sanity check with a single value. Pick an easy input, say $x=0$. Direct: $f(0) = 0+5 = 5$, then $g(5) = 5^2 - 3 = 22$. Expanded form: $g(f(0)) = 0^2 + 10(0) + 22 = 22$ ✓. Both forms agree, so the composition is correct.",
        "Step 8 — Confirm the domain. Both $f$ and $g$ are polynomials with domain $\\mathbb{R}$, so the composition is also defined for every real $x$ — no extra restrictions. If $g$ had been $\\sqrt{x}$ instead, the domain of $g\\circ f$ would have required $f(x) \\ge 0$, i.e. $x \\ge -5$. Always check the gates at the end."
      ],
      conclusionMarkdown:
        "$(g\\circ f)(x) = g(f(x)) = x^2 + 10x + 22$, defined for every real $x$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      inventoryCode: "R4-Q",
      title: "Compute a removable-hole rational limit",
      promptMarkdown: "Evaluate $\\displaystyle\\lim_{x\\to 2}\\frac{x-2}{x^2-5x+6}$.",
      stepsMarkdown: [
        "Step 1 — Try direct substitution first. Substitute $x=2$ into the original expression: numerator is $2-2=0$, denominator is $4-10+6=0$. The result $0/0$ is an *indeterminate form* — it does not mean the limit is zero or that the limit fails to exist; it just means more work is needed.",
        "Step 2 — Recognise $0/0$ as a removable-hole signal. Both numerator and denominator vanish at $x=2$, so by the factor theorem $(x-2)$ divides both. The plan is to find that shared factor explicitly and cancel it for the limit calculation.",
        "Step 3 — Factor the numerator. The numerator $x-2$ is already in factored form — no work needed there.",
        "Step 4 — Factor the denominator. To factor $x^2-5x+6$, find two numbers that multiply to $6$ and add to $-5$. Those are $-2$ and $-3$, so $x^2-5x+6=(x-2)(x-3)$. The factor $(x-2)$ is the shared piece we expected.",
        "Step 5 — Cancel the shared factor for the limit calculation. The cancellation is valid for the *limit* because the limit only considers $x\\ne 2$, and for any such $x$ the factor $(x-2)$ in numerator and denominator divides cleanly: $\\dfrac{x-2}{(x-2)(x-3)} = \\dfrac{1}{x-3}$ for $x\\ne 2$.",
        "Step 6 — Recompute the limit on the simplified expression. The limit problem is now $\\lim_{x\\to 2}\\dfrac{1}{x-3}$. The simplified expression $\\dfrac{1}{x-3}$ is continuous at $x=2$ (denominator $2-3=-1\\ne 0$), so direct substitution finishes the job.",
        "Step 7 — Substitute $x=2$ into the simplified form: $\\dfrac{1}{2-3}=\\dfrac{1}{-1}=-1$. That is the limit value.",
        'Step 8 — Note the distinction between limit and value. At $x=2$, the *original* function $\\dfrac{x-2}{x^2-5x+6}$ is *undefined* — substituting gives $0/0$, an undefined expression. But the *limit* as $x\\to 2$ is $-1$. The graph has a single missing pixel at the height $-1$, with the curve approaching that pixel from both sides. This is the meaning of "removable hole": you could *redefine* $f(2)=-1$ and the function would become continuous there.'
      ],
      conclusionMarkdown:
        "$\\displaystyle\\lim_{x\\to 2}\\frac{x-2}{x^2-5x+6} = -1$, even though the function itself is undefined at $x=2$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      inventoryCode: "R5-Q",
      title: "Differentiate x ln x using the product rule",
      promptMarkdown:
        "Differentiate $h(x) = x\\ln x$. Use the product rule and simplify your answer.",
      stepsMarkdown: [
        "Step 1 — Classify the expression. The expression $x\\ln x$ is two things *multiplied*: the simple function $x$ and the function $\\ln x$. Neither factor simplifies into the other, so the right rule is the **product rule**: $\\dfrac{d}{dx}(uv) = u'v + uv'$.",
        "Step 2 — Label the two factors. Let $u = x$ and $v = \\ln x$. (Either labelling order works; pick the order that makes the derivatives easiest to remember.)",
        "Step 3 — Differentiate each factor separately. $u = x$ has derivative $u' = 1$ (power rule, $n=1$). $v = \\ln x$ has derivative $v' = \\dfrac{1}{x}$ (memorised derivative of the natural log). Note both derivatives are valid on the domain $x>0$ — the domain of $\\ln x$.",
        "Step 4 — Write the product-rule formula explicitly before substituting. $h'(x) = u'v + uv'$. Writing the rule before plugging anything in is what prevents the most common product-rule slip: writing $u'v'$ instead of $u'v + uv'$ (the product of derivatives is *not* the derivative of the product).",
        "Step 5 — Substitute the four pieces. $h'(x) = (1)(\\ln x) + (x)\\!\\left(\\dfrac{1}{x}\\right)$.",
        "Step 6 — Simplify each term. The first term is $\\ln x$ (no work to do). The second term is $x \\cdot \\dfrac{1}{x} = 1$ for any $x\\ne 0$, and since $x>0$ on the domain that simplification is safe.",
        "Step 7 — Add the simplified terms. $h'(x) = \\ln x + 1$, defined for $x>0$ (the domain inherited from $\\ln x$).",
        "Step 8 — Sanity check at a specific point. At $x=1$, the derivative is $\\ln 1 + 1 = 0 + 1 = 1$. Geometrically, the graph of $x\\ln x$ has slope $1$ at $x=1$. As $x\\to 0^+$, $\\ln x \\to -\\infty$, so the slope is very negative there — consistent with the function diving steeply downward. As $x$ grows, $\\ln x$ grows slowly, so the slope grows slowly too. The formula passes both checks."
      ],
      conclusionMarkdown: "$\\dfrac{d}{dx}(x\\ln x) = \\ln x + 1$, valid for $x>0$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      inventoryCode: "R6-Q",
      title: "Find the tangent and normal to a curve",
      promptMarkdown:
        "Find the tangent and normal lines to $y = 4x + \\dfrac{1}{x}$ at the point $(1, 5)$. Give both in standard form.",
      stepsMarkdown: [
        "Step 1 — Confirm that the point lies on the curve. Substitute $x = 1$ into $y = 4x + 1/x$: $4(1) + 1/1 = 5$. So $(1, 5)$ is indeed on the curve, and we will use it as the point of contact.",
        "Step 2 — Differentiate $y = 4x + \\dfrac{1}{x}$. Rewrite the second term as $x^{-1}$ to apply the power rule: $\\dfrac{d}{dx}(x^{-1}) = -x^{-2} = -\\dfrac{1}{x^2}$. The derivative of $4x$ is $4$. So $y' = 4 - \\dfrac{1}{x^2}$.",
        "Step 3 — Evaluate the derivative at the contact point. At $x = 1$: $y'(1) = 4 - \\dfrac{1}{1^2} = 4 - 1 = 3$. The tangent slope is $m_T = 3$.",
        'Step 4 — Compute the normal slope. The normal is perpendicular to the tangent, so $m_N = -\\dfrac{1}{m_T} = -\\dfrac{1}{3}$. The minus sign matters — without it the "normal" would be parallel to the tangent, not perpendicular.',
        "Step 5 — Write the tangent in point-slope form through $(1, 5)$ with slope $3$: $y - 5 = 3(x - 1)$. Expand: $y - 5 = 3x - 3$, so $y = 3x + 2$ in slope-intercept form. Rearranging to standard form: $3x - y = -2$, or equivalently $3x - y + 2 = 0$.",
        "Step 6 — Write the normal in point-slope form through $(1, 5)$ with slope $-\\dfrac{1}{3}$: $y - 5 = -\\dfrac{1}{3}(x - 1)$.",
        "Step 7 — Clear the fraction in the normal equation. Multiply both sides by $3$: $3(y - 5) = -(x - 1)$, so $3y - 15 = -x + 1$. Move everything to one side: $x + 3y = 16$. This is the standard form of the normal line.",
        "Step 8 — Sanity check. The tangent's slope is $3$; the normal's slope is $-1/3$. Their product is $3 \\cdot (-1/3) = -1$ ✓ — confirming perpendicularity. Both lines should pass through $(1, 5)$: tangent $y = 3(1) + 2 = 5$ ✓, normal $1 + 3(5) = 16$ ✓. Both checks pass."
      ],
      conclusionMarkdown:
        "Tangent line: $y = 3x + 2$ (or $3x - y + 2 = 0$). Normal line: $x + 3y = 16$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      inventoryCode: "R7-Q",
      title: "Find and classify the stationary points of a cubic",
      promptMarkdown:
        "Find and classify all stationary points of $y = 2x^3 - 9x^2 + 12x - 3$.",
      stepsMarkdown: [
        "Step 1 — Differentiate. Term by term: $\\dfrac{d}{dx}(2x^3) = 6x^2$, $\\dfrac{d}{dx}(-9x^2) = -18x$, $\\dfrac{d}{dx}(12x) = 12$, and the constant $-3$ vanishes. So $y' = 6x^2 - 18x + 12$.",
        "Step 2 — Factor the derivative. Pull out the common factor $6$: $y' = 6(x^2 - 3x + 2)$. Inside the bracket, two numbers multiplying to $2$ and adding to $-3$ are $-1$ and $-2$, so $x^2 - 3x + 2 = (x-1)(x-2)$. The fully factored form is $y' = 6(x-1)(x-2)$.",
        "Step 3 — Solve $y' = 0$. A product is zero exactly when one of its factors is zero, so the stationary points are at $x = 1$ and $x = 2$.",
        "Step 4 — Compute the corresponding $y$-coordinates. $y(1) = 2(1) - 9(1) + 12(1) - 3 = 2 - 9 + 12 - 3 = 2$. $y(2) = 2(8) - 9(4) + 12(2) - 3 = 16 - 36 + 24 - 3 = 1$. The two stationary points are $(1, 2)$ and $(2, 1)$.",
        "Step 5 — Build a sign chart for $y'$. The two roots split the number line into three intervals: $(-\\infty, 1)$, $(1, 2)$, $(2, \\infty)$. Test one value per interval. At $x = 0$: $6(0-1)(0-2) = 6(-1)(-2) = +12$, positive. At $x = 1.5$: $6(0.5)(-0.5) = -1.5$, negative. At $x = 3$: $6(2)(1) = +12$, positive. So $y'$ has signs $+, -, +$ across the intervals.",
        "Step 6 — Classify $x = 1$. At $x = 1$, the sign of $y'$ changes from $+$ (just below) to $-$ (just above). The function is increasing just left of $1$ and decreasing just right of it — a peak. So $(1, 2)$ is a **local maximum**.",
        "Step 7 — Classify $x = 2$. At $x = 2$, the sign of $y'$ changes from $-$ to $+$. The function is decreasing just left of $2$ and increasing just right — a trough. So $(2, 1)$ is a **local minimum**.",
        "Step 8 — Sanity check the values. The local max at $y = 2$ should sit *higher* on the curve than the local min at $y = 1$. Visually that confirms the classification: between two turning points on a continuous curve, the max-then-min pattern is the only one consistent with the sign chart $+, -, +$."
      ],
      conclusionMarkdown:
        "Local maximum at $(1, 2)$; local minimum at $(2, 1)$. (No stationary inflections — both factors were odd-multiplicity.)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      inventoryCode: "R8-Q",
      title: "Recover a function from its derivative and an initial condition",
      promptMarkdown:
        "Given $f'(x) = 3x^2 - 2x + 1$ and $f(2) = 3$, find $f(x)$ explicitly.",
      stepsMarkdown: [
        "Step 1 — Integrate $f'$ term by term to get the general antiderivative. Apply the reverse power rule to each term: $\\int 3x^2\\,dx = x^3$, $\\int -2x\\,dx = -x^2$, $\\int 1\\,dx = x$. Each constant of integration would just collect into one $C$, so write only one at the end.",
        "Step 2 — Write the general antiderivative with $+C$: $f(x) = x^3 - x^2 + x + C$. This is the *family* of all functions whose derivative is $3x^2 - 2x + 1$.",
        "Step 3 — Verify by differentiating mentally. $\\dfrac{d}{dx}(x^3 - x^2 + x + C) = 3x^2 - 2x + 1 + 0 = 3x^2 - 2x + 1$ ✓. The general antiderivative checks out before we touch the initial condition.",
        "Step 4 — Use the initial condition to pin down $C$. We are told $f(2) = 3$. Substitute $x = 2$ into the general antiderivative: $f(2) = 2^3 - 2^2 + 2 + C = 8 - 4 + 2 + C = 6 + C$. This must equal $3$.",
        "Step 5 — Solve for $C$. From $6 + C = 3$ we get $C = 3 - 6 = -3$.",
        "Step 6 — Substitute the specific $C$ back into the general antiderivative: $f(x) = x^3 - x^2 + x - 3$. This is the unique member of the family that passes through $(2, 3)$.",
        "Step 7 — Sanity check the initial condition. $f(2) = 8 - 4 + 2 - 3 = 3$ ✓. The recovered function passes through the given point.",
        "Step 8 — Sanity check the derivative. $f'(x) = 3x^2 - 2x + 1 + 0 = 3x^2 - 2x + 1$ ✓. Both the derivative *and* the anchor point are satisfied, so the answer is correct."
      ],
      conclusionMarkdown:
        "$f(x) = x^3 - x^2 + x - 3$, the unique antiderivative of $3x^2-2x+1$ passing through $(2, 3)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      inventoryCode: "R9-Q",
      title: "Use a suggested substitution",
      promptMarkdown: "Evaluate $\\int x^2(x^3+1)^5\\,dx$ using $u=x^3+1$.",
      stepsMarkdown: [
        "Choose the inside expression as the substitution: $u=x^3+1$.",
        "Differentiate it: $du=3x^2\\,dx$.",
        "Rewrite the matching factor in the integrand: $x^2\\,dx=\\frac13du$.",
        "Convert the whole integral: $\\int x^2(x^3+1)^5\\,dx=\\frac13\\int u^5\\,du$.",
        "Integrate in $u$: $\\frac13\\cdot\\frac{u^6}{6}+C=\\frac{u^6}{18}+C$.",
        "Substitute back: $\\frac{(x^3+1)^6}{18}+C$."
      ],
      conclusionMarkdown: "$\\int x^2(x^3+1)^5\\,dx=\\frac1{18}(x^3+1)^6+C$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      inventoryCode: "R10-Q",
      title: "Find the area under a positive curve",
      promptMarkdown:
        "Find the area of the region between $y = 2x^2 - 1$ and the $x$-axis on the interval $[1, 2]$.",
      stepsMarkdown: [
        "Step 1 — Check the sign of $f$ on the interval. At $x = 1$, $f(1) = 2 - 1 = 1 > 0$. At $x = 2$, $f(2) = 8 - 1 = 7 > 0$. The function is continuous and increasing on $[1, 2]$, so $f(x) > 0$ throughout. The signed integral therefore equals the geometric area directly — no absolute value or interval splitting needed.",
        "Step 2 — Set up the area integral. Because $f > 0$ on $[1, 2]$, the area is $A = \\int_1^2 (2x^2 - 1)\\,dx$.",
        "Step 3 — Find an antiderivative term by term. $\\int 2x^2\\,dx = \\dfrac{2x^3}{3}$, $\\int -1\\,dx = -x$. Combined: $F(x) = \\dfrac{2x^3}{3} - x$. No $+C$ is needed for a definite integral — the constant cancels in the subtraction.",
        "Step 4 — Evaluate the antiderivative at the upper limit $x = 2$. $F(2) = \\dfrac{2(8)}{3} - 2 = \\dfrac{16}{3} - 2 = \\dfrac{16 - 6}{3} = \\dfrac{10}{3}$.",
        "Step 5 — Evaluate the antiderivative at the lower limit $x = 1$. $F(1) = \\dfrac{2(1)}{3} - 1 = \\dfrac{2}{3} - 1 = \\dfrac{2 - 3}{3} = -\\dfrac{1}{3}$.",
        "Step 6 — Subtract to get the definite integral. $A = F(2) - F(1) = \\dfrac{10}{3} - \\left(-\\dfrac{1}{3}\\right) = \\dfrac{10 + 1}{3} = \\dfrac{11}{3}$.",
        "Step 7 — Sanity check. The function value ranges from $1$ to $7$ on $[1, 2]$, so the average value is roughly $4$, and the area should be approximately (average) × (width) $\\approx 4 \\cdot 1 = 4$. Our exact answer $11/3 \\approx 3.67$ is in the right ballpark — slightly less than $4$ because the function grows from $1$ to $7$ (it's not flat at the average).",
        "Step 8 — Confirm the units and sign. Area is always positive; our answer $11/3 \\approx 3.67$ is positive ✓. Since we verified at Step 1 that the curve stays above the $x$-axis, the signed integral equals the geometric area with no sign correction needed."
      ],
      conclusionMarkdown:
        "The area is $A = \\dfrac{11}{3} \\approx 3.67$ square units.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      inventoryCode: "R11-Q",
      title: "Solve a logarithmic equation using log laws",
      promptMarkdown: "Solve $\\ln x = 3\\ln 2 + 2\\ln 3$ for $x$.",
      stepsMarkdown: [
        "Step 1 — Recognise the structure. The right-hand side is a sum of *coefficient × log* terms. The standard approach is to (a) use the power law to absorb each coefficient back into the log, then (b) use the product law to combine all the logs into one, then (c) use the one-to-one property to drop the matching logs.",
        "Step 2 — Apply the power law in reverse on $3\\ln 2$. The power law says $p\\ln M = \\ln(M^p)$ — moving a coefficient *in* as an exponent. So $3\\ln 2 = \\ln(2^3) = \\ln 8$.",
        "Step 3 — Apply the power law on $2\\ln 3$. By the same rule, $2\\ln 3 = \\ln(3^2) = \\ln 9$. The equation now reads $\\ln x = \\ln 8 + \\ln 9$.",
        "Step 4 — Apply the product law to combine the two logs on the right. The product law: $\\ln M + \\ln N = \\ln(MN)$. So $\\ln 8 + \\ln 9 = \\ln(8 \\cdot 9) = \\ln 72$. The equation is now $\\ln x = \\ln 72$.",
        "Step 5 — Use the one-to-one property to drop the $\\ln$ on both sides. Because $\\ln$ is one-to-one on $(0, \\infty)$, $\\ln A = \\ln B$ forces $A = B$ (when both $A, B > 0$). So $x = 72$.",
        "Step 6 — Check the domain. The original equation contains $\\ln x$, which requires $x > 0$. Our candidate $x = 72$ is positive, so it's valid. (Always make this check — a candidate that satisfies the algebra but violates a $\\log$ domain must be rejected.)",
        "Step 7 — Sanity check numerically. $\\ln 72 \\approx 4.277$. And $3\\ln 2 + 2\\ln 3 \\approx 3(0.693) + 2(1.099) = 2.079 + 2.197 = 4.276$ ✓ (small rounding). The two sides agree, confirming the solution.",
        'Step 8 — Note the pattern. The whole procedure was: power law in reverse to absorb coefficients → product law to merge logs → one-to-one to drop the matching logs → domain check. This four-step pattern handles essentially every "solve $\\ln$-equation" problem on the revision sheet.'
      ],
      conclusionMarkdown: "$x = 72$, valid because it's in the domain of $\\ln$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      inventoryCode: "R12-Q",
      title: "Find a remainder using the remainder theorem",
      promptMarkdown:
        "For $p(x) = x^3 - 5x^2 + 10x - 6$, find the remainder when $p(x)$ is divided by $x - 2$. Use the remainder theorem (don't run long division).",
      stepsMarkdown: [
        "Step 1 — Identify the form of the divisor. The divisor is $x - 2$, which fits the pattern $x - a$ with $a = 2$. This is exactly the case where the remainder theorem applies: the remainder is just $p(a)$, no division required.",
        "Step 2 — State the remainder theorem to confirm the setup. The theorem says: if $p(x)$ is divided by $x - a$, the remainder $r$ equals $p(a)$. So our target is $p(2)$, which we compute by substitution.",
        "Step 3 — Substitute $x = 2$ into $p(x)$. Replace every $x$ in $p(x) = x^3 - 5x^2 + 10x - 6$ with $2$: $p(2) = 2^3 - 5(2)^2 + 10(2) - 6$.",
        "Step 4 — Evaluate each power. $2^3 = 8$ and $2^2 = 4$. Substituting: $p(2) = 8 - 5(4) + 10(2) - 6$.",
        "Step 5 — Multiply through the coefficients. $5 \\cdot 4 = 20$ and $10 \\cdot 2 = 20$. The expression becomes $p(2) = 8 - 20 + 20 - 6$.",
        "Step 6 — Add and subtract left to right. $8 - 20 = -12$; $-12 + 20 = 8$; $8 - 6 = 2$. So $p(2) = 2$.",
        "Step 7 — Read off the remainder. By the remainder theorem, the remainder when $p(x)$ is divided by $x - 2$ is $p(2) = 2$. Because the remainder is *not* zero, $(x - 2)$ is *not* a factor of $p(x)$.",
        "Step 8 — Sanity check by long division (optional). Running $p(x) \\div (x - 2)$ gives quotient $x^2 - 3x + 4$ and remainder $2$. Reassembling: $(x - 2)(x^2 - 3x + 4) + 2 = x^3 - 3x^2 + 4x - 2x^2 + 6x - 8 + 2 = x^3 - 5x^2 + 10x - 6$ ✓ — confirming both the quotient and the remainder."
      ],
      conclusionMarkdown:
        "The remainder is $r = p(2) = 2$. Since $p(2) \\ne 0$, $(x - 2)$ is not a factor of $p(x)$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000005-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      inventoryCode: "R13-Q",
      title: "Expand a binomial power using Pascal's triangle",
      promptMarkdown: "Expand $(x + y)^5$ as a polynomial in $x$ and $y$.",
      stepsMarkdown: [
        "Step 1 — Identify $n$ and the two terms. We have $(a + b)^n$ with $a = x$, $b = y$, $n = 5$. So we will use the binomial theorem $(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k}$.",
        "Step 2 — Look up Pascal's row at $n = 5$. Starting from row $0$ ($1$) and building each row as sums of adjacent pairs: row $1$ is $1, 1$; row $2$ is $1, 2, 1$; row $3$ is $1, 3, 3, 1$; row $4$ is $1, 4, 6, 4, 1$; row $5$ is $1, 5, 10, 10, 5, 1$. So the six coefficients we need are $1, 5, 10, 10, 5, 1$.",
        "Step 3 — Lay out the power split. Each term has the form $\\binom{5}{k} x^{5-k} y^{k}$ for $k = 0, 1, 2, 3, 4, 5$. So the powers of $x$ fall from $5$ to $0$ and the powers of $y$ rise from $0$ to $5$. The sum of the two exponents is always $5$ — a quick check that we haven't dropped a term.",
        "Step 4 — Write each term in order. Pairing each Pascal coefficient with the matching power split: term $k=0$ is $1 \\cdot x^5 \\cdot y^0 = x^5$; term $k=1$ is $5 \\cdot x^4 \\cdot y^1 = 5x^4 y$; term $k=2$ is $10 \\cdot x^3 \\cdot y^2 = 10 x^3 y^2$.",
        "Step 5 — Continue the second half. Term $k=3$ is $10 \\cdot x^2 \\cdot y^3 = 10 x^2 y^3$; term $k=4$ is $5 \\cdot x^1 \\cdot y^4 = 5 x y^4$; term $k=5$ is $1 \\cdot x^0 \\cdot y^5 = y^5$.",
        "Step 6 — Assemble the full expansion. Adding the six terms together: $(x + y)^5 = x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5$.",
        "Step 7 — Sanity check the structure. Count the terms: six (matches $n + 1 = 6$) ✓. Check the exponent sums: $5{+}0 = 4{+}1 = 3{+}2 = 2{+}3 = 1{+}4 = 0{+}5 = 5$ ✓. Coefficient symmetry: $1, 5, 10, 10, 5, 1$ — palindrome, as Pascal's triangle always is ✓.",
        "Step 8 — Sanity check numerically. Substitute $x = y = 1$: the expansion gives $1 + 5 + 10 + 10 + 5 + 1 = 32$, and $(1 + 1)^5 = 2^5 = 32$ ✓. Substitute $x = 1, y = -1$: $1 - 5 + 10 - 10 + 5 - 1 = 0$, and $(1 - 1)^5 = 0$ ✓. Both checks pass — the expansion is correct."
      ],
      conclusionMarkdown:
        "$(x + y)^5 = x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5$.",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ]
    }
  ],
  practiceSets: [
    {
      id: "00000006-0000-4000-8000-000000000337",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      inventoryCode: "R1-Q",
      title: "Practice set: R1-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000338",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      inventoryCode: "R2-Q",
      title: "Practice set: R2-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000339",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      inventoryCode: "R3-Q",
      title: "Practice set: R3-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000340",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      inventoryCode: "R4-Q",
      title: "Practice set: R4-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393",
        "00000007-0000-4000-8000-000000003394",
        "00000007-0000-4000-8000-000000003395"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000341",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      inventoryCode: "R5-Q",
      title: "Practice set: R5-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402",
        "00000007-0000-4000-8000-000000003403",
        "00000007-0000-4000-8000-000000003404",
        "00000007-0000-4000-8000-000000003405"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000342",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      inventoryCode: "R6-Q",
      title: "Practice set: R6-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413",
        "00000007-0000-4000-8000-000000003414",
        "00000007-0000-4000-8000-000000003415"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000343",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      inventoryCode: "R7-Q",
      title: "Practice set: R7-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423",
        "00000007-0000-4000-8000-000000003424",
        "00000007-0000-4000-8000-000000003425"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000344",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      inventoryCode: "R8-Q",
      title: "Practice set: R8-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000345",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      inventoryCode: "R9-Q",
      title: "Practice set: R9-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000346",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      inventoryCode: "R10-Q",
      title: "Practice set: R10-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000347",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      inventoryCode: "R11-Q",
      title: "Practice set: R11-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000348",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      inventoryCode: "R12-Q",
      title: "Practice set: R12-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000006-0000-4000-8000-000000000349",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterId: "00000001-0000-4000-8000-000000000016",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      inventoryCode: "R13-Q",
      title: "Practice set: R13-Q",
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483"
      ],
      srsEligible: true,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ]
    }
  ],
  questions: [
    {
      id: "00000007-0000-4000-8000-000000003361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "Solve $x(x-1)>0$ and write the answer in interval notation.",
      promptLatex: "x(x-1)>0",
      validation: {
        kind: "latex",
        acceptedLatex: ["(-\\infty,0)\\cup(1,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "The boundary points are the $x$-values where $x(x-1)=0$. Find them first.",
        "Those boundary points split the number line into three intervals — test one value in each interval and record the sign of the product.",
        "Keep the intervals where the product is positive. Use round brackets at each boundary because the inequality is strict ($>$, not $\\ge$)."
      ],
      solutionMarkdown:
        "Boundary points are $x=0$ and $x=1$. Testing $-1$, $\\tfrac12$, $2$ gives signs $+,-,+$. Keep the positive intervals; exclude the boundaries because the inequality is strict.",
      solutionLatex: "(-\\infty,0)\\cup(1,\\infty)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "R1.1", "computation", "R1-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000003362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Sketch the region in the $xy$-plane defined by $0\\le y\\le 2x$ and $0\\le x\\le 2$. The region is a triangle. Enter the area of that triangle as a single number.",
      promptLatex: "0\\le y\\le2x,\\quad0\\le x\\le2",
      validation: {
        kind: "numeric",
        expected: 4,
        tolerance: 0.001
      },
      hints: [
        "Find the three boundary lines from the inequalities: the $x$-axis $y=0$, the line $y=2x$, and the vertical line $x=2$.",
        "Find where these boundary lines meet: those intersection points are the vertices of the triangle. Compute each one.",
        "With the three vertices known, identify the base and the perpendicular height of the triangle, then use $\\tfrac12\\,\\text{base}\\times\\text{height}$."
      ],
      solutionMarkdown:
        "The boundaries $y=0$, $y=2x$, and $x=2$ meet at the vertices $(0,0)$, $(2,0)$, and $(2,4)$. The triangle has base $2$ along the $x$-axis and height $4$, so its area is $\\tfrac12\\cdot2\\cdot4=4$.",
      solutionLatex: "4",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "R1.1", "computation", "R1-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Which procedure correctly solves the rational inequality $\\dfrac{x-1}{x+1}<1$?",
      promptLatex: "\\frac{x-1}{x+1}<1",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003363-a",
          label: "A",
          bodyMarkdown:
            "Move everything to one side, combine into a single fraction, then mark numerator zeros (included only for $\\le$ or $\\ge$) and denominator zeros (always excluded) on a sign chart."
        },
        {
          id: "00000007-0000-4000-8000-000000003363-b",
          label: "B",
          bodyMarkdown:
            "Multiply both sides by $x+1$ to clear the fraction, then solve the resulting linear inequality."
        },
        {
          id: "00000007-0000-4000-8000-000000003363-c",
          label: "C",
          bodyMarkdown:
            "Cancel any common factor between numerator and denominator before drawing the sign chart, and ignore the cancelled value."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003363-a"]
      },
      hints: [
        "When you multiply an inequality by a quantity, the inequality direction flips if that quantity is negative. Can you guarantee $x+1>0$ here?",
        "If you cancel a factor between numerator and denominator, the new expression no longer equals the original at the cancelled $x$-value — so the domain of the original inequality is lost.",
        "The safe move is the same sign-chart procedure as for polynomials, but with two kinds of boundary points: where the expression is zero (numerator) and where it is undefined (denominator)."
      ],
      solutionMarkdown:
        "Multiplying both sides by $x+1$ is unsafe because $x+1$ can be negative, which would silently flip the inequality. Cancelling a factor hides the value where the original expression is undefined. The sign-chart procedure with numerator and denominator boundaries handled separately is the only method that stays correct in every region.",
      solutionLatex: "\\text{sign chart with denominator excluded}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "R1.1", "computation", "R1-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Solve $|x+1|<3$ by treating absolute value as distance. Fill each step in turn.",
      promptLatex: "|x+1|<3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033791",
            promptMarkdown:
              "Unfold the absolute value into a compound inequality (no $x$ isolation yet).",
            acceptedLatex: ["-3<x+1<3"],
            hintMarkdown:
              "$|u|<a$ means the distance from $u$ to $0$ is less than $a$, which unfolds into the compound inequality $-a<u<a$. Apply this with $u=x+1$ and $a=3$."
          },
          {
            id: "00000012-0000-4000-8000-000000033792",
            promptMarkdown: "Isolate $x$ to get the final solution interval.",
            acceptedLatex: ["-4<x<2"],
            hintMarkdown:
              "Subtract $1$ from all three parts of the compound inequality simultaneously. The inequality directions do not change because you are subtracting a constant, not multiplying."
          }
        ]
      },
      hints: [
        "Move everything to one side and find the boundary points where the expression is zero.",
        "Build a sign chart over the intervals cut by those boundary points.",
        "Use open endpoints for strict inequalities; boundary points are not automatically included."
      ],
      solutionMarkdown:
        "Reading $|x+1|<3$ as $|x-(-1)|<3$, the inequality says $x$ is within distance $3$ of the anchor $-1$, which is the open interval from $-1-3=-4$ to $-1+3=2$.",
      solutionLatex: "-4<x<2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "R1.1", "computation", "R1-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000337",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Solve $\\dfrac1{1-x}>\\dfrac12$. Write your answer as a compound inequality in $x$ (for example, $-1<x<1$).",
      promptLatex: "\\frac1{1-x}>\\frac12",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1<x<1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Do not multiply both sides by $1-x$ — its sign depends on $x$, so the inequality direction is not safe. Instead, subtract $\\tfrac12$ from both sides and combine into a single fraction.",
        "Once you have a single fraction $>0$, the boundary points are the numerator zero (giving equality, excluded here because the inequality is strict) and the denominator zero (giving an undefined value, always excluded).",
        "Build a sign chart with those two boundary points and test one value in each of the three resulting intervals. Keep only the interval where the combined fraction is positive."
      ],
      solutionMarkdown:
        "Bring to one side: $\\dfrac1{1-x}-\\dfrac12 = \\dfrac{2-(1-x)}{2(1-x)}=\\dfrac{x+1}{2(1-x)}>0$. Boundaries are $x=-1$ (numerator zero, excluded because strict) and $x=1$ (denominator zero, excluded always). Sign test on $(-\\infty,-1)$, $(-1,1)$, $(1,\\infty)$ gives $-,+,-$. The positive interval is $(-1,1)$.",
      solutionLatex: "-1<x<1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ],
      tags: ["R1", "R1.1", "computation", "R1-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000003371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Find the exact value of $\\cos(\\pi/12)$. Use the compound-angle formula on $\\pi/12 = \\pi/4 - \\pi/6$ and keep the answer in surd form.",
      promptLatex: "\\cos\\frac{\\pi}{12}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{\\sqrt6+\\sqrt2}{4}"],
        requireEquivalentExpression: false
      },
      hints: [
        "$15^\\circ$ is awkward on its own, but $15^\\circ = 45^\\circ - 30^\\circ$ (equivalently $\\pi/12 = \\pi/4 - \\pi/6$). Write $\\pi/12$ as that difference so a compound-angle formula applies.",
        "The cosine difference identity is $\\cos(A-B) = \\cos A\\cos B + \\sin A\\sin B$. Substitute $A=\\pi/4$ and $B=\\pi/6$ — the exact values you need are $\\cos(\\pi/4)=\\sin(\\pi/4)=\\tfrac{\\sqrt2}{2}$, $\\cos(\\pi/6)=\\tfrac{\\sqrt3}{2}$, $\\sin(\\pi/6)=\\tfrac12$.",
        "After multiplying you get $\\tfrac{\\sqrt6}{4}+\\tfrac{\\sqrt2}{4}$; combine over the common denominator $4$. Do not convert to decimals — the question asks for an exact value."
      ],
      solutionMarkdown:
        "Write $\\pi/12 = \\pi/4 - \\pi/6$. The cosine difference formula gives $\\cos(\\pi/4)\\cos(\\pi/6) + \\sin(\\pi/4)\\sin(\\pi/6) = \\tfrac{\\sqrt2}{2}\\cdot\\tfrac{\\sqrt3}{2} + \\tfrac{\\sqrt2}{2}\\cdot\\tfrac12 = \\tfrac{\\sqrt6+\\sqrt2}{4}$.",
      solutionLatex: "\\frac{\\sqrt6+\\sqrt2}{4}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "R1.2", "computation", "R2-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type your exact surd expression using explicit operators, e.g., sqrt(3)/2 or (sqrt(6) + sqrt(2))/4"
    },
    {
      id: "00000007-0000-4000-8000-000000003372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "What is the amplitude of $y = 3\\sin(2x - \\pi/4)$? Enter a single number.",
      promptLatex: "y=3\\sin\\!\\left(2x-\\tfrac{\\pi}{4}\\right)",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Amplitude is the vertical reach of the wave above and below its centre line — it is determined entirely by the coefficient in *front* of the sine, not by anything inside the sine.",
        "Identify the coefficient $A$ in the form $y = A\\sin(\\text{something}) + D$. The $2$ and $-\\pi/4$ live *inside* the sine and do not affect amplitude.",
        "Amplitude is $|A|$. Here $A=3$, which is positive."
      ],
      solutionMarkdown:
        "For $y = A\\sin(B(x-C)) + D$, the amplitude is $|A|$. Here $A = 3$, so the amplitude is $3$. The factor $B=2$ inside the sine controls the period (not the amplitude); $-\\pi/4$ inside controls the phase shift; no $D$ term means the centre line is $y=0$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "R1.2", "computation", "R2-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Which choice of $R$ and $\\alpha$ correctly rewrites $a\\sin x + b\\cos x$ in the single-sine form $R\\sin(x+\\alpha)$?",
      promptLatex: "a\\sin x + b\\cos x = R\\sin(x+\\alpha)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003373-a",
          label: "A",
          bodyMarkdown:
            "$R = \\sqrt{a^2 + b^2}$ and $\\alpha$ is the acute angle with $\\tan\\alpha = b/a$ (signs of $a$ and $b$ choose the quadrant)."
        },
        {
          id: "00000007-0000-4000-8000-000000003373-b",
          label: "B",
          bodyMarkdown:
            "$R = a + b$ and $\\alpha$ is the average of the two coefficients."
        },
        {
          id: "00000007-0000-4000-8000-000000003373-c",
          label: "C",
          bodyMarkdown:
            "$R = ab$ and $\\alpha = \\pi/4$ for every choice of $a$ and $b$."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003373-a"]
      },
      hints: [
        "Expand $R\\sin(x+\\alpha)$ with the sine addition formula: it becomes $R\\cos\\alpha\\sin x + R\\sin\\alpha\\cos x$. Match the coefficient of $\\sin x$ to $a$ and the coefficient of $\\cos x$ to $b$.",
        "From $R\\cos\\alpha = a$ and $R\\sin\\alpha = b$, square both equations and add. The Pythagorean identity collapses $R^2\\cos^2\\alpha + R^2\\sin^2\\alpha$ into $R^2$.",
        "Geometrically, $R$ is the hypotenuse of the right triangle with legs $a$ and $b$ — that is exactly $\\sqrt{a^2+b^2}$. A linear formula like $R = a+b$ would overcount whenever $a$ and $b$ are both nonzero."
      ],
      solutionMarkdown:
        "Expand $R\\sin(x+\\alpha) = R\\cos\\alpha\\sin x + R\\sin\\alpha\\cos x$. Matching coefficients: $R\\cos\\alpha = a$ and $R\\sin\\alpha = b$. Squaring and adding gives $R^2 = a^2 + b^2$, so $R = \\sqrt{a^2+b^2}$. Dividing gives $\\tan\\alpha = b/a$.",
      solutionLatex: "R=\\sqrt{a^2+b^2},\\ \\tan\\alpha=b/a",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "R1.2", "computation", "R2-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Given $\\sin A = \\tfrac35$ and $\\tan B = \\tfrac{12}{5}$ with $A$ and $B$ both acute, find $\\sin(A+B)$ in three steps.",
      promptLatex:
        "\\sin A=\\tfrac35,\\quad \\tan B=\\tfrac{12}{5},\\quad A,B \\text{ acute}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033891",
            promptMarkdown:
              "From $\\sin A = 3/5$ with $A$ acute, find $\\cos A$ using a reference triangle.",
            acceptedLatex: ["\\cos A=\\frac45", "\\frac45"],
            hintMarkdown:
              "Draw the right triangle for $A$ with opposite $3$ and hypotenuse $5$. Pythagoras gives the adjacent side $\\sqrt{5^2-3^2}=4$, so $\\cos A = \\text{adjacent}/\\text{hypotenuse} = 4/5$. (This is the 3-4-5 triangle.)"
          },
          {
            id: "00000012-0000-4000-8000-000000033892",
            promptMarkdown:
              "From $\\tan B = 12/5$ with $B$ acute, find both $\\sin B$ and $\\cos B$. Write your answer as a pair.",
            acceptedLatex: [
              "\\sin B=\\frac{12}{13},\\ \\cos B=\\frac5{13}",
              "\\sin B=\\frac{12}{13},\\cos B=\\frac{5}{13}",
              "\\sin B=12/13,\\ \\cos B=5/13"
            ],
            hintMarkdown:
              "Draw the right triangle for $B$ with opposite $12$ and adjacent $5$. Pythagoras gives the hypotenuse $\\sqrt{12^2+5^2}=13$, so $\\sin B = 12/13$ and $\\cos B = 5/13$. (This is the 5-12-13 triangle.)"
          },
          {
            id: "00000012-0000-4000-8000-000000033893",
            promptMarkdown:
              "Combine using $\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B$ and simplify to a single fraction.",
            acceptedLatex: ["\\frac{63}{65}", "63/65"],
            hintMarkdown:
              "Use $\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B = \\tfrac35\\cdot\\tfrac5{13} + \\tfrac45\\cdot\\tfrac{12}{13} = \\tfrac{15}{65}+\\tfrac{48}{65} = \\tfrac{63}{65}$."
          }
        ]
      },
      hints: [
        "Turn each exact trig value into a right-triangle side ratio before using identities.",
        "Choose the compound-angle identity that exactly matches the requested angle.",
        "Keep fractions exact; do not round an exact trigonometric answer."
      ],
      solutionMarkdown:
        "$\\sin(A+B) = \\sin A\\cos B + \\cos A\\sin B = \\tfrac35\\cdot\\tfrac5{13} + \\tfrac45\\cdot\\tfrac{12}{13} = \\tfrac{15+48}{65} = \\tfrac{63}{65}$.",
      solutionLatex: "\\sin(A+B)=\\frac{63}{65}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "R1.2", "computation", "R2-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000338",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "What is the period of $y = -2\\cos(x/3 + \\pi/2)$? Type your answer in exact form (use `pi` or `\\pi` for $\\pi$).",
      promptLatex: "y=-2\\cos\\!\\left(\\tfrac{x}{3}+\\tfrac{\\pi}{2}\\right)",
      validation: {
        kind: "latex",
        acceptedLatex: ["6\\pi"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify the coefficient of $x$ inside the cosine — that is the $B$ in the formula $y = A\\cos(Bx+C)+D$. Here it is $1/3$.",
        "Period of $\\cos(Bx)$ is $2\\pi/|B|$, because cosine itself has period $2\\pi$ and the $B$ inside compresses (or stretches) one cycle by a factor of $1/|B|$.",
        "Compute $2\\pi \\div (1/3) = 2\\pi \\cdot 3 = 6\\pi$. The minus sign in front of the $-2$ and the inner phase shift $\\pi/2$ both leave the period unchanged."
      ],
      solutionMarkdown:
        "For $y = A\\cos(Bx + C) + D$, the period is $2\\pi/|B|$. The coefficient of $x$ inside the cosine is $1/3$, so the period is $2\\pi / (1/3) = 6\\pi$. The amplitude $|A|=2$, the phase shift $\\pi/2$, and the negative sign in front do not affect the period.",
      solutionLatex: "6\\pi",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ],
      tags: ["R1", "R1.2", "computation", "R2-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "What is the maximal domain of $f(x)=\\sqrt{25-x^2}$? Write your answer in interval notation.",
      promptLatex: "f(x)=\\sqrt{25-x^2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["[-5,5]"],
        requireEquivalentExpression: false
      },
      hints: [
        "A square root is the gate: $\\sqrt{u}$ is defined exactly when $u\\ge 0$. Translate that into a quadratic inequality in $x$.",
        "Solve $25-x^2\\ge 0$ by rewriting as $x^2\\le 25$. Taking square roots of both sides (keeping in mind $|x|\\le 5$) gives the interval.",
        "The boundary points $x=\\pm 5$ are numerator zeros where the expression equals zero — and the inequality is non-strict, so they are included. Use square brackets at both endpoints."
      ],
      solutionMarkdown:
        "A square root requires its argument to be non-negative, so $25-x^2 \\ge 0$ ⟺ $x^2 \\le 25$ ⟺ $-5 \\le x \\le 5$. In interval notation that is $[-5,5]$, with closed endpoints because the inequality is non-strict.",
      solutionLatex: "[-5,5]",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "R1.3", "computation", "R3-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type using interval notation. Use 'infinity' for ∞ and a capital 'U' for unions, e.g., [-5, 5] or (-infinity, 0) U (1, infinity)"
    },
    {
      id: "00000007-0000-4000-8000-000000003382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Let $f(x)=x+5$ and $g(x)=x^2-3$. Evaluate the composition $g(f(0))$ — that is, apply $f$ to $0$ first, then apply $g$ to the result. Enter the final number.",
      promptLatex: "f(x)=x+5,\\quad g(x)=x^2-3",
      validation: {
        kind: "numeric",
        expected: 22,
        tolerance: 0.001
      },
      hints: [
        "Read $g(f(0))$ inside-out: the inner function $f$ acts on $0$ first; whatever $f(0)$ produces is then the input to $g$.",
        "Compute $f(0)$ using the rule $f(x)=x+5$: substitute $x=0$ to get $f(0)=5$.",
        "Now plug that $5$ into $g$: $g(5) = 5^2 - 3 = 25 - 3 = 22$. Notice the *whole* output of $f$ is squared, not just part of it."
      ],
      solutionMarkdown:
        "First $f(0) = 0+5 = 5$. Then $g(5) = 5^2 - 3 = 25 - 3 = 22$. The composition is evaluated inside-out: $f$ first, then $g$.",
      solutionLatex: "22",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "R1.3", "computation", "R3-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "When working with a composite function $g(f(x))$, which approach to finding the domain is safe in every case?",
      promptLatex: "g(f(x))",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003383-a",
          label: "A",
          bodyMarkdown:
            "Identify every domain restriction first (square roots non-negative, denominators non-zero, logs positive) and solve those inequalities before simplifying or composing — the original expression owns the domain."
        },
        {
          id: "00000007-0000-4000-8000-000000003383-b",
          label: "B",
          bodyMarkdown:
            "Simplify the formula first; the resulting expression's natural domain is the function's domain."
        },
        {
          id: "00000007-0000-4000-8000-000000003383-c",
          label: "C",
          bodyMarkdown:
            "The domain of $g\\circ f$ is always the same as the domain of the outer function $g$ alone."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003383-a"]
      },
      hints: [
        "Algebraic simplification can hide restrictions: $\\dfrac{x^2-1}{x-1}$ simplifies to $x+1$, but the original expression is undefined at $x=1$. Which option respects that?",
        "For $g\\circ f$, the input $x$ must survive $f$'s gate AND $f(x)$ must survive $g$'s gate. Is the outer function's domain alone enough?",
        "The safe habit is to read every restriction off the *original* expression — every $\\sqrt{\\,}$, $1/\\,$, and $\\ln$ — and intersect those conditions before any simplification."
      ],
      solutionMarkdown:
        "Simplifying first can silently drop restrictions: for example $f(x)=\\sqrt{x}^2$ algebraically simplifies to $x$, but the original domain $x\\ge 0$ is lost. Likewise, the domain of $g\\circ f$ must satisfy *both* $f$'s domain restriction and $g$'s domain applied to $f(x)$ — using only the outer function's domain misses cases where $f$ itself is undefined.",
      solutionLatex: "\\text{check both gates before simplifying}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "R1.3", "computation", "R3-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Let $f(x)=x+5$ and $g(x)=x^2-3$. Build $g(f(x))$ in two steps: first the unexpanded composition, then the fully expanded polynomial.",
      promptLatex: "f(x)=x+5,\\quad g(x)=x^2-3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000033991",
            promptMarkdown:
              "Substitute $f(x)$ into $g$ and stop. Write the composition with brackets, do not expand yet.",
            acceptedLatex: ["(x+5)^2-3"],
            hintMarkdown:
              "Treat $g(u)=u^2-3$ as a template. Wherever you see $u$ inside $g$, write the whole expression that $f$ produces — that is $x+5$. Use brackets to keep $(x+5)$ intact before squaring."
          },
          {
            id: "00000012-0000-4000-8000-000000033992",
            promptMarkdown:
              "Expand the binomial and combine constants to get a polynomial in $x$.",
            acceptedLatex: ["x^2+10x+22"],
            hintMarkdown:
              "Expand the square using $(a+b)^2 = a^2 + 2ab + b^2$ with $a=x$ and $b=5$: $(x+5)^2 = x^2 + 10x + 25$. Then combine with the $-3$ from the outer function: $25 - 3 = 22$."
          }
        ]
      },
      hints: [
        "Check domains first, especially square roots and denominators.",
        "For composition, feed the whole output of the inner function into the outer function.",
        "Simplify only after the substitution is structurally correct."
      ],
      solutionMarkdown:
        "$(x+5)^2 - 3 = x^2 + 10x + 25 - 3 = x^2 + 10x + 22$. Sanity check: at $x=0$, both the unexpanded form $5^2-3=22$ and the expanded form $0+0+22=22$ agree.",
      solutionLatex: "g(f(x))=x^2+10x+22",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "R1.3", "computation", "R3-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000339",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "What is the range of $f(x)=\\sqrt{x^2-5}$? Write your answer either as an inequality in $y$ (e.g. $y \\ge 0$) or as an interval (e.g. $[0,\\infty)$).",
      promptLatex: "f(x)=\\sqrt{x^2-5}",
      validation: {
        kind: "latex",
        acceptedLatex: ["y\\ge0", "[0,\\infty)"],
        requireEquivalentExpression: false
      },
      hints: [
        "The output of a principal square root $\\sqrt{u}$ is by definition non-negative — it is the positive root, not the $\\pm$ root. That single fact bounds the range from below at $0$.",
        "Find the minimum value of $f$: it occurs when the argument of the square root is as small as possible (i.e. $0$), giving $f=0$. So $0$ is actually attained, meaning the boundary is *included*.",
        "As $|x|\\to\\infty$, $x^2-5\\to\\infty$ and so $\\sqrt{x^2-5}\\to\\infty$. So $f$ takes every value in $[0,\\infty)$."
      ],
      solutionMarkdown:
        "The principal square root is always non-negative, so $f(x)\\ge 0$ for every $x$ in the domain. The domain is $x^2-5\\ge 0$ i.e. $|x|\\ge \\sqrt{5}$, and on that domain $f$ runs from $0$ (achieved at $x=\\pm\\sqrt{5}$) upward without bound. Range: $y \\ge 0$, equivalently $[0,\\infty)$.",
      solutionLatex: "y\\ge 0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ],
      tags: ["R1", "R1.3", "computation", "R3-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Write the inequality with a clear variable and relation, e.g., x <= 2 or -4 < x < 2"
    },
    {
      id: "00000007-0000-4000-8000-000000003391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Evaluate $\\displaystyle\\lim_{x\\to 2}\\frac{x-2}{x^2-5x+6}$. Type the limit value (a single number).",
      promptLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-1"],
        requireEquivalentExpression: false
      },
      hints: [
        "Try direct substitution first. Substituting $x=2$ into the numerator and denominator gives $0/0$ — that is *indeterminate* (not zero, not undefined as a limit), so factor and look for a common $(x-2)$ piece to cancel.",
        "Factor the denominator. To factor $x^2-5x+6$, find two numbers that multiply to $6$ and add to $-5$: $-2$ and $-3$, giving $(x-2)(x-3)$. The $(x-2)$ matches the numerator.",
        "Cancel $(x-2)$ for the limit calculation (it is valid because the limit only considers $x\\ne 2$). The expression simplifies to $\\dfrac{1}{x-3}$. Substitute $x=2$: the answer is $\\dfrac{1}{-1}=-1$."
      ],
      solutionMarkdown:
        "Direct substitution gives $0/0$. Factor the denominator $x^2-5x+6=(x-2)(x-3)$ and cancel the shared $(x-2)$ to get $\\dfrac{1}{x-3}$. Now substitute: $\\dfrac{1}{2-3}=-1$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "R1.4", "computation", "R4-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Evaluate $\\displaystyle\\lim_{x\\to 2}\\frac{x^2-5x+6}{2x^2-3x-2}$. Enter your answer as a decimal (e.g. $-0.2$ for $-1/5$).",
      promptLatex: "\\lim_{x\\to2}\\frac{x^2-5x+6}{2x^2-3x-2}",
      validation: {
        kind: "numeric",
        expected: -0.2,
        tolerance: 0.001
      },
      hints: [
        "Direct substitution at $x=2$ gives $\\dfrac{0}{0}$ again — both numerator and denominator vanish, so $(x-2)$ is a common factor. Factor each separately to find it.",
        "Numerator: $x^2-5x+6 = (x-2)(x-3)$. Denominator: to factor $2x^2-3x-2$, split the middle: $2x^2-4x+x-2 = 2x(x-2)+1(x-2)=(2x+1)(x-2)$.",
        "Cancel the shared $(x-2)$ to get $\\dfrac{x-3}{2x+1}$, then substitute $x=2$: numerator $-1$, denominator $5$, so $-1/5 = -0.2$."
      ],
      solutionMarkdown:
        "Direct substitution gives $0/0$. Factor: numerator $x^2-5x+6=(x-2)(x-3)$; denominator $2x^2-3x-2=(2x+1)(x-2)$. Cancel the common $(x-2)$: the expression becomes $\\dfrac{x-3}{2x+1}$. At $x=2$ that is $\\dfrac{-1}{5} = -0.2$.",
      solutionLatex: "-0.2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "R1.4", "computation", "R4-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Which approach correctly evaluates $\\displaystyle\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}$?",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003393-a",
          label: "A",
          bodyMarkdown:
            "Identify the degrees of the numerator and denominator; both are $2$, so the limit is the ratio of leading coefficients: $\\dfrac{2}{3}$."
        },
        {
          id: "00000007-0000-4000-8000-000000003393-b",
          label: "B",
          bodyMarkdown:
            "Substitute $x=\\infty$ into every term separately and add: $\\infty - \\infty + 7$ divided by $\\infty + \\infty - 1$, which simplifies to $1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003393-c",
          label: "C",
          bodyMarkdown:
            "When both numerator and denominator have the same highest power, the limit is always $0$ because the lower-order terms cancel."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003393-a"]
      },
      hints: [
        'Substituting $\\infty$ directly into a polynomial does not behave like a number — the lower-order terms become *relatively* negligible compared to the leading term, but you cannot just "plug in". Use a structural rule instead.',
        "For a rational limit at infinity, only the highest-power terms matter. Find the degree of the numerator and the degree of the denominator and compare them.",
        "When the degrees match (both $2$ here), divide numerator and denominator by the highest power $x^2$. Every lower-order term becomes a $\\dfrac{\\text{const}}{x^k}\\to 0$ term, leaving the ratio of leading coefficients $\\dfrac{2}{3}$."
      ],
      solutionMarkdown:
        "For $\\lim_{x\\to\\infty} p(x)/q(x)$: when $\\deg p < \\deg q$ the limit is $0$; when $\\deg p = \\deg q$ it is the ratio of leading coefficients; when $\\deg p > \\deg q$ the limit diverges. Here both have degree $2$, so the answer is $2/3$.",
      solutionLatex: "\\frac{2}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "R1.4", "computation", "R4-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Compute $\\displaystyle\\lim_{x\\to 2}\\frac{x-2}{x^2-5x+6}$ in three steps.",
      promptLatex: "\\lim_{x\\to2}\\frac{x-2}{x^2-5x+6}",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034091",
            promptMarkdown:
              "Factor the denominator $x^2-5x+6$ as a product of two linear factors.",
            acceptedLatex: ["(x-2)(x-3)"],
            hintMarkdown:
              "Find two numbers that multiply to $6$ and add to $-5$ — those are $-2$ and $-3$, so $x^2-5x+6 = (x-2)(x-3)$."
          },
          {
            id: "00000012-0000-4000-8000-000000034092",
            promptMarkdown:
              "Cancel the common factor $(x-2)$ and write the simplified expression.",
            acceptedLatex: ["\\frac1{x-3}", "\\frac{1}{x-3}", "1/(x-3)"],
            hintMarkdown:
              "Write the original expression with the factored denominator, then cancel the common $(x-2)$ between numerator and denominator. The cancellation is valid for the limit because we only need $x\\ne 2$."
          },
          {
            id: "00000012-0000-4000-8000-000000034093",
            promptMarkdown:
              "Substitute $x=2$ into the simplified expression to evaluate the limit.",
            acceptedLatex: ["-1"],
            hintMarkdown:
              "Substitute $x=2$ into the simplified expression $\\dfrac{1}{x-3}$ to get $\\dfrac{1}{2-3}=\\dfrac{1}{-1}=-1$."
          }
        ]
      },
      hints: [
        "If substitution gives 0/0, factor before deciding the limit.",
        "Cancel common factors only for nearby values, then evaluate the simplified expression.",
        "A removable hole can still have a finite two-sided limit."
      ],
      solutionMarkdown:
        "The original function has a removable hole at $x=2$ (it is undefined there) but the limit as $x\\to 2$ exists and equals $-1$.",
      solutionLatex: "-1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "R1.4", "computation", "R4-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000340",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Evaluate $\\displaystyle\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}$. Write your answer as an exact fraction (e.g. $2/3$).",
      promptLatex: "\\lim_{x\\to\\infty}\\frac{2x^2-3x+7}{3x^2+x-1}",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac23", "\\frac{2}{3}", "2/3"],
        requireEquivalentExpression: false
      },
      hints: [
        "Compare the degrees of numerator and denominator. Both are $2$ here, so the rule is: limit equals the ratio of leading coefficients.",
        "Leading coefficient of $2x^2-3x+7$ is $2$; leading coefficient of $3x^2+x-1$ is $3$.",
        "A clean way to see it: divide every term in numerator and denominator by $x^2$. Each lower-order term becomes $\\text{const}/x^k$, which vanishes as $x\\to\\infty$, leaving $2/3$."
      ],
      solutionMarkdown:
        "Both numerator and denominator have degree $2$. For equal degrees, the limit at infinity is the ratio of leading coefficients: $\\dfrac{2}{3}$. (Divide every term by $x^2$ to see why: $\\dfrac{2 - 3/x + 7/x^2}{3 + 1/x - 1/x^2}\\to \\dfrac{2}{3}$ as $x\\to\\infty$.)",
      solutionLatex: "\\frac23",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ],
      tags: ["R1", "R1.4", "computation", "R4-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Differentiate $h(x) = x\\ln x$ using the product rule. Simplify your answer.",
      promptLatex: "h(x)=x\\ln x",
      validation: {
        kind: "latex",
        acceptedLatex: ["1+\\ln x", "\\ln x + 1", "\\ln(x) + 1"],
        requireEquivalentExpression: false
      },
      hints: [
        "The expression $x\\ln x$ is two functions *multiplied*, so the right tool is the product rule: $(uv)' = u'v + uv'$. Identify $u$ and $v$.",
        "Pick $u=x$ and $v=\\ln x$. From the basic-derivative table: $u'=1$ (power rule with $n=1$), and $v' = \\dfrac{1}{x}$ (the standard derivative of $\\ln x$).",
        "Substitute into the rule: $h'(x) = 1\\cdot\\ln x + x \\cdot \\dfrac{1}{x}$. The second term simplifies to $1$, giving $\\ln x + 1$."
      ],
      solutionMarkdown:
        "Product rule with $u=x$, $v=\\ln x$: $u'=1$, $v'=1/x$, so $h'(x) = 1\\cdot\\ln x + x\\cdot\\dfrac{1}{x} = \\ln x + 1$.",
      solutionLatex: "\\ln x + 1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "R1.5", "computation", "R5-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Let $f(x) = (2x+5)^3$. Find $f'(0)$ — the derivative evaluated at $x=0$. Enter a single number.",
      promptLatex: "f(x)=(2x+5)^3",
      validation: {
        kind: "numeric",
        expected: 150,
        tolerance: 0.001
      },
      hints: [
        "$(2x+5)^3$ is a *composite* — a power applied to a linear function. Use the chain rule: differentiate the outer power, then multiply by the derivative of the inside.",
        "Outer: $\\dfrac{d}{du}(u^3) = 3u^2$ where $u = 2x+5$. Inner: $\\dfrac{d}{dx}(2x+5) = 2$. Multiply: $f'(x) = 3(2x+5)^2 \\cdot 2 = 6(2x+5)^2$.",
        "Now plug in $x=0$: $f'(0) = 6\\cdot(2(0)+5)^2 = 6 \\cdot 25 = 150$."
      ],
      solutionMarkdown:
        "Use the chain rule on the cube: $f'(x) = 3(2x+5)^2 \\cdot 2 = 6(2x+5)^2$. At $x=0$, $f'(0) = 6\\cdot 5^2 = 6\\cdot 25 = 150$.",
      solutionLatex: "150",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "R1.5", "computation", "R5-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Which combination of differentiation rules is needed to compute $\\dfrac{d}{dx}(x\\cos 2x)$?",
      promptLatex: "\\frac{d}{dx}(x\\cos 2x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003403-a",
          label: "A",
          bodyMarkdown:
            "Product rule on the two factors $x$ and $\\cos 2x$, with the chain rule used *inside* to differentiate $\\cos 2x$ (because $2x$ is a composite argument)."
        },
        {
          id: "00000007-0000-4000-8000-000000003403-b",
          label: "B",
          bodyMarkdown:
            "Power rule alone — differentiate $x$ to $1$ and $\\cos 2x$ stays the same, so the derivative is $\\cos 2x$."
        },
        {
          id: "00000007-0000-4000-8000-000000003403-c",
          label: "C",
          bodyMarkdown:
            "Quotient rule, because the expression has two parts that need to be separated."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003403-a"]
      },
      hints: [
        "Identify the outermost structure first. $x \\cdot \\cos(2x)$ has a multiplication as its outer operation, so the outer rule must be the product rule.",
        "Now look inside the second factor: $\\cos(2x)$ is cosine *of* $2x$ — a function inside a function. That triggers the chain rule.",
        "So you stack both rules: product rule at the outer level, chain rule applied to the $\\cos(2x)$ factor when you compute its derivative."
      ],
      solutionMarkdown:
        "$x\\cos 2x$ is a product of two factors, so the product rule applies at the outer level. The second factor $\\cos 2x$ is itself a composite (cosine of $2x$), so differentiating it requires the chain rule with inner derivative $2$. The correct combination is product *and* chain.",
      solutionLatex: "\\text{product + chain}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "R1.5", "computation", "R5-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Compute $\\dfrac{d}{dx}(x\\cos 2x)$ in three steps using the product rule and the chain rule.",
      promptLatex: "\\frac{d}{dx}(x\\cos 2x)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034191",
            promptMarkdown:
              "Write the first product-rule term $u'v$ where $u=x$ and $v=\\cos 2x$.",
            acceptedLatex: ["\\cos 2x", "\\cos(2x)"],
            hintMarkdown:
              "The first term of the product rule is $u'v$. With $u=x$, the derivative $u'=1$. Multiplying by $v=\\cos 2x$ leaves $\\cos 2x$ unchanged."
          },
          {
            id: "00000012-0000-4000-8000-000000034192",
            promptMarkdown:
              "Write the second product-rule term $uv'$. Don't forget the chain-rule factor when differentiating $\\cos 2x$.",
            acceptedLatex: ["-2x\\sin 2x", "-2x\\sin(2x)"],
            hintMarkdown:
              "The second product-rule term is $uv'$. Differentiate $v = \\cos 2x$ using the chain rule: derivative of $\\cos$ is $-\\sin$, multiplied by the inner derivative $2$, giving $v' = -2\\sin 2x$. Multiply by $u=x$."
          },
          {
            id: "00000012-0000-4000-8000-000000034193",
            promptMarkdown: "Add the two terms to write the final derivative.",
            acceptedLatex: ["\\cos 2x - 2x\\sin 2x", "\\cos(2x) - 2x\\sin(2x)"],
            hintMarkdown:
              "Add the two terms from the product rule: $\\cos 2x + (-2x\\sin 2x) = \\cos 2x - 2x\\sin 2x$."
          }
        ]
      },
      hints: [
        "Classify the derivative rule first: product, quotient, chain, or a basic rule.",
        "Write the full rule before substituting derivatives.",
        "State any domain restriction that the derivative inherits from the original expression."
      ],
      solutionMarkdown:
        "Product rule gives $1\\cdot \\cos 2x + x\\cdot (-2\\sin 2x)$. The $-2$ in the second term comes from the chain rule applied to $\\cos 2x$, where the inner derivative is $\\dfrac{d}{dx}(2x)=2$.",
      solutionLatex: "\\cos 2x - 2x\\sin 2x",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "R1.5", "computation", "R5-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000341",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Differentiate $e^{-x^2/2}$. Use the chain rule on the exponent and leave your answer in unexpanded form.",
      promptLatex: "\\frac{d}{dx}e^{-x^2/2}",
      validation: {
        kind: "latex",
        acceptedLatex: ["-xe^{-x^2/2}", "-x e^{-x^2/2}", "-xe^{-\\frac{x^2}{2}}"],
        requireEquivalentExpression: false
      },
      hints: [
        "Identify the composite structure: $e^{-x^2/2}$ is $e^u$ with $u = -x^2/2$. The chain rule applies.",
        "Outer derivative: $\\dfrac{d}{du}(e^u) = e^u$ — the exponential is the rare function whose derivative is itself. So the outer factor is $e^{-x^2/2}$, unchanged.",
        "Inner derivative: $\\dfrac{d}{dx}\\!\\left(-\\dfrac{x^2}{2}\\right) = -\\dfrac{2x}{2} = -x$. Multiply: $e^{-x^2/2}\\cdot(-x) = -xe^{-x^2/2}$."
      ],
      solutionMarkdown:
        "Let the outer function be $e^u$ with $u = -x^2/2$. The outer derivative at $u$ is $e^u = e^{-x^2/2}$ (unchanged — the exponential is its own derivative). The inner derivative is $u' = -x$. Multiply: $\\dfrac{d}{dx}e^{-x^2/2} = e^{-x^2/2} \\cdot (-x) = -xe^{-x^2/2}$.",
      solutionLatex: "-xe^{-x^2/2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ],
      tags: ["R1", "R1.5", "computation", "R5-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Find the equation of the tangent line to the curve $y = 4x + \\dfrac{1}{x}$ at the point $(1, 5)$. Write your answer in the form $y = mx + c$.",
      promptLatex: "y=4x+\\frac{1}{x},\\ \\text{at}\\ (1,5)",
      validation: {
        kind: "latex",
        acceptedLatex: ["y=3x+2"],
        requireEquivalentExpression: false
      },
      hints: [
        "The tangent slope at a point is the derivative evaluated at that point. Differentiate $y = 4x + 1/x$ — rewrite $1/x$ as $x^{-1}$ first so the power rule applies cleanly.",
        "The derivative is $y' = 4 - 1/x^2$. Evaluate at $x = 1$: $4 - 1 = 3$. So the tangent slope at $(1,5)$ is $m_T = 3$.",
        "Use point-slope form $y - y_0 = m(x - x_0)$ with $(x_0, y_0) = (1, 5)$ and $m = 3$: $y - 5 = 3(x - 1)$. Expanding and solving for $y$ gives $y = 3x + 2$."
      ],
      solutionMarkdown:
        "Differentiate: $y' = 4 - 1/x^2$. At $x = 1$, $y'(1) = 4 - 1 = 3$, so $m_T = 3$. Point-slope through $(1,5)$: $y - 5 = 3(x - 1)$, which simplifies to $y = 3x + 2$.",
      solutionLatex: "y=3x+2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "R1.6", "computation", "R6-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "What is the slope of the tangent line to $y = 4x + \\dfrac{1}{x}$ at $x = 1$? Enter a single number.",
      promptLatex: "y=4x+\\frac{1}{x},\\ \\text{at}\\ x=1",
      validation: {
        kind: "numeric",
        expected: 3,
        tolerance: 0.001
      },
      hints: [
        "Tangent slope = derivative evaluated at the point. Find $y'$ first.",
        "Rewrite $1/x$ as $x^{-1}$, then apply the power rule: $\\dfrac{d}{dx}(x^{-1}) = -x^{-2}$. Combined with the derivative of $4x$: $y' = 4 - \\dfrac{1}{x^2}$.",
        "Substitute $x = 1$: $y'(1) = 4 - 1/1 = 3$."
      ],
      solutionMarkdown:
        "The tangent slope at a point is the value of the derivative there. $y' = 4 - 1/x^2$, and at $x = 1$, $y'(1) = 4 - 1 = 3$.",
      solutionLatex: "3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "R1.6", "computation", "R6-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "A curve has tangent slope $m_T = 3$ at a point. What is the slope $m_N$ of the normal line at that same point?",
      promptLatex: "m_T = 3",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003413-a",
          label: "A",
          bodyMarkdown:
            "$m_N = -\\dfrac{1}{m_T} = -\\dfrac{1}{3}$. The normal is perpendicular to the tangent, so their slopes multiply to $-1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003413-b",
          label: "B",
          bodyMarkdown:
            "$m_N = m_T = 3$. The normal is parallel to the tangent so they share the same slope."
        },
        {
          id: "00000007-0000-4000-8000-000000003413-c",
          label: "C",
          bodyMarkdown:
            "$m_N = \\dfrac{1}{m_T} = \\dfrac{1}{3}$. Take the reciprocal of the tangent slope but keep the same sign."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003413-a"]
      },
      hints: [
        "The normal line is *perpendicular* to the tangent. What relationship do perpendicular slopes satisfy?",
        "For two nonzero slopes $m_1, m_2$ to be perpendicular, $m_1 m_2 = -1$. Rearranged: $m_2 = -1/m_1$ — the *negative* reciprocal.",
        "With $m_T = 3$, the negative reciprocal is $-1/3$. The minus sign is essential — without it the line would be parallel, not perpendicular."
      ],
      solutionMarkdown:
        "Two perpendicular lines have slopes that multiply to $-1$ (when both are nonzero). So $m_N = -\\dfrac{1}{m_T} = -\\dfrac{1}{3}$. Check: $3 \\cdot (-1/3) = -1$ ✓.",
      solutionLatex: "m_N = -\\frac{1}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "R1.6", "computation", "R6-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Find the normal line to $y = 4x + \\dfrac{1}{x}$ at $(1, 5)$ in three steps. (Recall the tangent slope there is $m_T = 3$.)",
      promptLatex: "y=4x+\\frac{1}{x},\\ \\text{at}\\ (1,5)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034291",
            promptMarkdown:
              "Find the normal slope $m_N$ from the tangent slope $m_T = 3$.",
            acceptedLatex: ["-\\frac13", "-\\frac{1}{3}", "-1/3"],
            hintMarkdown:
              "The normal is perpendicular to the tangent, so $m_N = -\\dfrac{1}{m_T}$. With $m_T = 3$, the normal slope is $-1/3$."
          },
          {
            id: "00000012-0000-4000-8000-000000034292",
            promptMarkdown:
              "Write the normal line in point-slope form through $(1, 5)$.",
            acceptedLatex: ["y-5=-\\frac13(x-1)", "y-5=-\\frac{1}{3}(x-1)"],
            hintMarkdown:
              "Point-slope form: $y - y_0 = m(x - x_0)$. Substitute $(x_0, y_0) = (1, 5)$ and $m = -1/3$ to get $y - 5 = -\\dfrac{1}{3}(x - 1)$."
          },
          {
            id: "00000012-0000-4000-8000-000000034293",
            promptMarkdown:
              "Rearrange to standard form $Ax + By = C$ with integer coefficients.",
            acceptedLatex: ["x+3y=16"],
            hintMarkdown:
              "Multiply both sides by $3$ to clear the fraction: $3(y - 5) = -(x - 1)$, so $3y - 15 = -x + 1$. Move $x$ to the left and the constant to the right: $x + 3y = 16$."
          }
        ]
      },
      hints: [
        "Differentiate first, then evaluate the slope at the contact point.",
        "The normal slope is the negative reciprocal of the tangent slope.",
        "Use point-slope form for both lines so the shared point is not lost."
      ],
      solutionMarkdown:
        "Normal slope $-1/3$, point-slope $y - 5 = -\\dfrac{1}{3}(x - 1)$, standard form $x + 3y = 16$.",
      solutionLatex: "x+3y=16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "R1.6", "computation", "R6-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000342",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Find the equation of the normal line to $y = 4x + \\dfrac{1}{x}$ at $(1, 5)$. Write your answer in the standard form $Ax + By = C$ with integer coefficients.",
      promptLatex: "y=4x+\\frac{1}{x},\\ \\text{at}\\ (1,5)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x+3y=16"],
        requireEquivalentExpression: false
      },
      hints: [
        "Start with the tangent slope at $x=1$: $y' = 4 - 1/x^2$, so $m_T = 3$. Take the negative reciprocal to find the normal slope.",
        "Normal slope: $m_N = -1/3$. Substitute into point-slope form through $(1, 5)$: $y - 5 = -\\dfrac{1}{3}(x - 1)$.",
        "Clear the fraction (multiply by $3$) and rearrange to $Ax + By = C$ form: $3y - 15 = -(x - 1) = -x + 1$, so $x + 3y = 16$."
      ],
      solutionMarkdown:
        "Tangent slope $m_T = 3$ (from $y' = 4 - 1/x^2$ at $x=1$). Normal slope $m_N = -1/3$. Point-slope through $(1, 5)$: $y - 5 = -\\dfrac{1}{3}(x - 1)$. Multiplying through by $3$ and rearranging: $x + 3y = 16$.",
      solutionLatex: "x+3y=16",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ],
      tags: ["R1", "R1.6", "computation", "R6-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Find and classify all stationary points of $y = 2x^3 - 9x^2 + 12x - 3$. Write each as $(x, y)$ with its classification, e.g. $(1, 2)$ max, $(2, 1)$ min.",
      promptLatex: "y = 2x^3 - 9x^2 + 12x - 3",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "(1,2)\\text{ max},\\ (2,1)\\text{ min}",
          "(1,2)\\text{ max}, (2,1)\\text{ min}"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Differentiate $y = 2x^3 - 9x^2 + 12x - 3$ term by term, then factor the result. A clean factored form will expose the stationary $x$-values immediately.",
        "$y' = 6x^2 - 18x + 12 = 6(x-1)(x-2)$, so $y' = 0$ at $x = 1$ and $x = 2$. Compute the $y$-coordinates by plugging back into the original cubic.",
        "Build a sign chart of $y'$ across the two roots. The signs are $+, -, +$, so $x=1$ is a max and $x=2$ is a min."
      ],
      solutionMarkdown:
        "Differentiate: $y' = 6x^2 - 18x + 12 = 6(x-1)(x-2)$. Roots at $x=1, 2$. Sign chart: $y'$ is $+, -, +$ across the intervals, so $x=1$ is a max ($y=2$) and $x=2$ is a min ($y=1$).",
      solutionLatex: "(1,2)\\text{ max},\\ (2,1)\\text{ min}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "R1.7", "computation", "R7-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Let $y = e^{2x}(1 - x)$. Find the $x$-coordinate of its local maximum. Enter a number (decimal or fraction).",
      promptLatex: "y = e^{2x}(1 - x)",
      validation: {
        kind: "numeric",
        expected: 0.5,
        tolerance: 0.001
      },
      hints: [
        "Use the product rule on $y = e^{2x}(1-x)$: $u = e^{2x}$, $v = 1-x$, so $u' = 2e^{2x}$, $v' = -1$. Combine into $u'v + uv'$.",
        "$y' = 2e^{2x}(1-x) + e^{2x}(-1) = e^{2x}\\big(2(1-x) - 1\\big) = e^{2x}(1 - 2x)$.",
        "$e^{2x}$ is always positive, so $y' = 0$ exactly when $1 - 2x = 0$, i.e. $x = 1/2$. Verify it's a max by checking that $1 - 2x$ goes from positive to negative as $x$ crosses $1/2$."
      ],
      solutionMarkdown:
        "Product rule: $y' = 2e^{2x}(1-x) + e^{2x}(-1) = e^{2x}(2 - 2x - 1) = e^{2x}(1 - 2x)$. Setting $y' = 0$: $e^{2x}$ is never zero, so $1 - 2x = 0$, giving $x = 1/2$. Sign of $y'$ flips from $+$ (just below $1/2$) to $-$ (just above), confirming a local max.",
      solutionLatex: "\\frac{1}{2}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "R1.7", "computation", "R7-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Suppose $f'(x_0) = 0$ and the sign of $f'$ changes from positive (just below $x_0$) to negative (just above). What kind of stationary point is at $x_0$?",
      promptLatex: "f'(x_0)=0,\\ \\ f'(x_0^-)>0,\\ f'(x_0^+)<0",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003423-a",
          label: "A",
          bodyMarkdown:
            "If $f'$ changes from positive (just below $x=a$) to negative (just above), then $x=a$ is a *local maximum* of $f$."
        },
        {
          id: "00000007-0000-4000-8000-000000003423-b",
          label: "B",
          bodyMarkdown:
            "If $f'$ changes from positive to negative at $x=a$, then $x=a$ is a *local minimum* of $f$."
        },
        {
          id: "00000007-0000-4000-8000-000000003423-c",
          label: "C",
          bodyMarkdown:
            "Every root of $f'$ is automatically a local maximum — the function is always at a peak when its derivative vanishes."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003423-a"]
      },
      hints: [
        "Recall what the sign of $f'$ tells you about the function's behaviour. $f' > 0$ means the function is increasing; $f' < 0$ means it is decreasing.",
        "If $f$ goes from *increasing* to *decreasing* as $x$ passes through $x_0$, then the graph rose, levelled off at $x_0$ (where $f' = 0$), and then fell. That is the shape of a peak.",
        "So a $+\\to -$ sign change in $f'$ is the first-derivative test signature of a local *maximum*. The opposite pattern $-\\to +$ would be a local minimum, and no sign change at all would be a stationary inflection."
      ],
      solutionMarkdown:
        "Positive $f'$ means the function is increasing; negative $f'$ means decreasing. Going from increasing to decreasing as $x$ passes through $x_0$ is the definition of a local maximum — the function reaches a peak at $x_0$.",
      solutionLatex: "\\text{local maximum}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "R1.7", "computation", "R7-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "A function has derivative $f'(x) = x^2(2x - 1)(x - 1)$. Classify each stationary point in three steps.",
      promptLatex: "f'(x) = x^2(2x - 1)(x - 1)",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034391",
            promptMarkdown:
              "List the $x$-values where $f'(x) = 0$ (separate by commas).",
            acceptedLatex: [
              "x=0,\\frac12,1",
              "x=0,\\ \\frac12,\\ 1",
              "0,\\frac12,1",
              "0, \\frac12, 1"
            ],
            hintMarkdown:
              "A product is zero exactly when one factor is zero. Set each factor of $f'(x) = x^2(2x-1)(x-1)$ to zero: $x^2 = 0$ gives $x = 0$ (double root), $2x-1 = 0$ gives $x = 1/2$, and $x-1 = 0$ gives $x = 1$."
          },
          {
            id: "00000012-0000-4000-8000-000000034392",
            promptMarkdown:
              "Classify the stationary point at $x = 0$. (Hint: notice the multiplicity of the factor $x^2$.)",
            acceptedLatex: [
              "x=0\\text{ inflection}",
              "x=0\\ \\text{inflection}",
              "x = 0\\text{ inflection}"
            ],
            hintMarkdown:
              "The factor $x^2$ is *squared* — even multiplicity. As $x$ crosses $0$, $x^2$ stays non-negative on both sides, so the overall sign of $f'$ does not flip there. No sign change at a stationary point means a stationary inflection."
          },
          {
            id: "00000012-0000-4000-8000-000000034393",
            promptMarkdown: "Classify the stationary points at $x = 1/2$ and $x = 1$.",
            acceptedLatex: [
              "x=\\frac12\\text{ max},\\ x=1\\text{ min}",
              "x=\\frac{1}{2}\\text{ max},\\ x=1\\text{ min}",
              "x=\\frac12\\text{ max}, x=1\\text{ min}"
            ],
            hintMarkdown:
              "Test $f'$ at a value in each interval after the $x^2$ factor: at $x=0.25$, $(0.0625)(-0.5)(-0.75) = +$; at $x=0.75$, $(0.5625)(0.5)(-0.25) = -$; at $x=2$, $(4)(3)(1) = +$. So $f'$ goes $+, -, +$ across $0.5$ and $1$: max at $1/2$, min at $1$."
          }
        ]
      },
      hints: [
        "Stationary points start with solving f'(x)=0.",
        "Evaluate f(x) at the candidate x-values to get full coordinates.",
        "Use the sign of f' on each side to classify maximum or minimum."
      ],
      solutionMarkdown:
        "The squared factor $x^2$ doesn't flip sign, so $x=0$ is a stationary inflection. The other two factors are odd-multiplicity and produce sign flips: $f'$ goes $+ \\to -$ at $1/2$ (max) and $- \\to +$ at $1$ (min).",
      solutionLatex:
        "x=0\\text{ inflection},\\ x=\\frac12\\text{ max},\\ x=1\\text{ min}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "R1.7", "computation", "R7-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000343",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Given $f'(x) = 3(x-1)^2(x-2)^3(x-3)^4(x-4)$, identify the $x$-value of the (unique) local maximum of $f$. Type your answer as $x = \\text{value}$ or just the number.",
      promptLatex: "f'(x) = 3(x-1)^2(x-2)^3(x-3)^4(x-4)",
      validation: {
        kind: "latex",
        acceptedLatex: ["x=2", "x = 2", "2"],
        requireEquivalentExpression: false
      },
      hints: [
        "First identify the roots of $f'$ — they are the candidate stationary $x$-values: $x = 1, 2, 3, 4$.",
        "For each root, check the *multiplicity* of its factor. Even multiplicity (like $(x-1)^2$ or $(x-3)^4$) doesn't flip sign as $x$ crosses the root, so those roots are stationary inflections. Odd multiplicity (like $(x-2)^3$ or $(x-4)$) flips sign.",
        "Build the sign chart by testing one value per interval. You'll find $f'$ goes $+, +, -, -, +$. The only $+ \\to -$ change is at $x = 2$, so that is the unique local maximum."
      ],
      solutionMarkdown:
        "Look at each factor's multiplicity: $(x-1)^2$ even (no sign change), $(x-2)^3$ odd (sign change), $(x-3)^4$ even (no sign change), $(x-4)^1$ odd (sign change). Sign chart across the four roots: $+, +, -, -, +$. Sign changes only at $x=2$ ($+\\to -$, max) and $x=4$ ($-\\to +$, min). So the local maximum is at $x = 2$.",
      solutionLatex: "x = 2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ],
      tags: ["R1", "R1.7", "computation", "R7-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Find $\\displaystyle\\int \\ln x\\,dx$. (Hint: differentiate $x\\ln x$ to see most of the answer fall out.) Include the constant of integration.",
      promptLatex: "\\int \\ln x\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["x\\ln x-x+C", "x\\ln(x)-x+C", "x\\ln x - x + C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Try the product-rule trick. Differentiate $x\\ln x$ using the product rule. The derivative is $\\ln x + 1$, so $\\ln x$ is *almost* the derivative of $x\\ln x$ — off by a constant.",
        "From $\\dfrac{d}{dx}(x\\ln x) = \\ln x + 1$, you get $\\ln x = \\dfrac{d}{dx}(x\\ln x) - 1$. Integrating both sides: $\\int \\ln x\\,dx = x\\ln x - x + C$.",
        "Self-check by differentiating the answer. $\\dfrac{d}{dx}(x\\ln x - x + C) = (\\ln x + 1) - 1 + 0 = \\ln x$ ✓ — recovers the integrand."
      ],
      solutionMarkdown:
        "Notice that $\\dfrac{d}{dx}(x\\ln x) = \\ln x + 1$. Rearranging, $\\ln x = \\dfrac{d}{dx}(x\\ln x) - 1$, so $\\int \\ln x\\,dx = x\\ln x - x + C$. (You can also derive this from integration by parts with $u = \\ln x$, $dv = dx$.)",
      solutionLatex: "x\\ln x - x + C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "R1.8", "computation", "R8-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Evaluate the definite integral $\\displaystyle\\int_0^1 e^{3x}\\,dx$. Enter your answer as a decimal to at least 3 decimal places (e.g. $6.362$).",
      promptLatex: "\\int_0^1 e^{3x}\\,dx",
      validation: {
        kind: "numeric",
        expected: 6.361846,
        tolerance: 0.001
      },
      hints: [
        "Antiderivative of $e^{3x}$. The chain rule gives $\\dfrac{d}{dx}(e^{3x}) = 3e^{3x}$, so to undo it you divide by $3$: $\\int e^{3x}\\,dx = \\dfrac{e^{3x}}{3} + C$.",
        "Apply the fundamental theorem of calculus: $\\int_0^1 e^{3x}\\,dx = \\big[\\dfrac{e^{3x}}{3}\\big]_0^1 = \\dfrac{e^3}{3} - \\dfrac{e^0}{3} = \\dfrac{e^3 - 1}{3}$.",
        "Convert to decimal: $e^3 \\approx 20.0855$, so $(20.0855 - 1)/3 \\approx 19.0855/3 \\approx 6.362$."
      ],
      solutionMarkdown:
        "Antiderivative: $\\int e^{3x}\\,dx = \\dfrac{e^{3x}}{3} + C$ (divide by the inner coefficient $3$). Evaluate at the limits: $F(1) - F(0) = \\dfrac{e^3}{3} - \\dfrac{e^0}{3} = \\dfrac{e^3 - 1}{3} \\approx \\dfrac{20.0855 - 1}{3} \\approx 6.362$.",
      solutionLatex: "\\frac{e^3 - 1}{3} \\approx 6.362",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "R1.8", "computation", "R8-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "When should the constant of integration $+C$ appear in your final answer?",
      promptLatex: "\\int f(x)\\,dx \\quad \\text{vs.} \\quad \\int_a^b f(x)\\,dx",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003433-a",
          label: "A",
          bodyMarkdown:
            "An *indefinite* integral $\\int f(x)\\,dx$ produces a *family* of antiderivatives, so the constant $+C$ is required. A *definite* integral $\\int_a^b f(x)\\,dx$ produces a single number — the constant cancels in $F(b) - F(a)$, so $+C$ is *not* written."
        },
        {
          id: "00000007-0000-4000-8000-000000003433-b",
          label: "B",
          bodyMarkdown:
            "A definite integral $\\int_a^b f(x)\\,dx$ must include $+C$ in its answer, because every integral represents a family of antiderivatives."
        },
        {
          id: "00000007-0000-4000-8000-000000003433-c",
          label: "C",
          bodyMarkdown:
            "Neither indefinite nor definite integrals should include $+C$ — the constant is a notational quirk that disappears in any final answer."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003433-a"]
      },
      hints: [
        "Indefinite integrals are *functions* (or rather, families of functions). Definite integrals are *numbers*. Which one of these requires a free parameter to describe a whole family?",
        "If $F$ is one antiderivative of $f$, then $F + C$ is another for every constant $C$. So the indefinite integral is the family $\\{F + C : C \\in \\mathbb{R}\\}$ — the $+C$ records the freedom.",
        "For a definite integral, compute $(F(b) + C) - (F(a) + C) = F(b) - F(a)$. The $C$ subtracts out, so it never appears in a definite-integral answer."
      ],
      solutionMarkdown:
        "Indefinite integrals always need $+C$ — they denote the family of all antiderivatives, and every choice of $C$ gives a valid one. Definite integrals are evaluated as $F(b) - F(a)$, where the unknown $C$ cancels: $(F(b) + C) - (F(a) + C) = F(b) - F(a)$.",
      solutionLatex: "+C \\text{ for indefinite only}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "R1.8", "computation", "R8-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Given $f'(x) = 3x^2 - 2x + 1$ and $f(2) = 3$, recover $f(x)$ in three steps.",
      promptLatex: "f'(x) = 3x^2 - 2x + 1,\\ \\ f(2) = 3",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034491",
            promptMarkdown:
              "Integrate $f'(x) = 3x^2 - 2x + 1$ to get the general antiderivative $f(x) = ? + C$.",
            acceptedLatex: ["x^3-x^2+x+C", "x^3 - x^2 + x + C"],
            hintMarkdown:
              "Integrate term by term using the reverse power rule: $\\int 3x^2\\,dx = x^3$, $\\int -2x\\,dx = -x^2$, $\\int 1\\,dx = x$. Combine all constants of integration into a single $+C$."
          },
          {
            id: "00000012-0000-4000-8000-000000034492",
            promptMarkdown:
              "Use the condition $f(2) = 3$ to solve for $C$. Enter just the value of $C$.",
            acceptedLatex: ["-3", "C=-3", "C = -3"],
            hintMarkdown:
              "Substitute $x = 2$ into the general antiderivative: $f(2) = 8 - 4 + 2 + C = 6 + C$. Set this equal to the given value $f(2) = 3$ and solve: $C = 3 - 6 = -3$."
          },
          {
            id: "00000012-0000-4000-8000-000000034493",
            promptMarkdown:
              "Write the final $f(x)$ with the specific $C$ value substituted in.",
            acceptedLatex: ["x^3-x^2+x-3", "x^3 - x^2 + x - 3"],
            hintMarkdown:
              "Substitute $C = -3$ back into the general antiderivative $f(x) = x^3 - x^2 + x + C$."
          }
        ]
      },
      hints: [
        "Integrate term by term and include + C immediately.",
        "Use the given point or value condition to solve for C.",
        "Substitute the value back into your final function to check the constant."
      ],
      solutionMarkdown:
        "General antiderivative: $x^3 - x^2 + x + C$. Plugging in $x=2$ gives $6 + C = 3$, so $C = -3$. Final: $f(x) = x^3 - x^2 + x - 3$. Verify: $f(2) = 8 - 4 + 2 - 3 = 3$ ✓ and $f'(x) = 3x^2 - 2x + 1$ ✓.",
      solutionLatex: "f(x) = x^3 - x^2 + x - 3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "R1.8", "computation", "R8-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000344",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Find $\\displaystyle\\int \\frac{dx}{3x+1}$. Use the rule $\\displaystyle\\int \\frac{1}{ax+b}\\,dx = \\frac{1}{a}\\ln|ax+b| + C$ and include the constant of integration.",
      promptLatex: "\\int \\frac{dx}{3x+1}",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "\\frac13\\ln|3x+1|+C",
          "\\frac{1}{3}\\ln|3x+1|+C",
          "\\frac{1}{3}\\ln(|3x+1|)+C"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "$\\int \\dfrac{1}{x}\\,dx = \\ln|x| + C$. To handle $\\dfrac{1}{3x+1}$, you need the chain-rule correction: $\\dfrac{d}{dx}\\big(\\ln|3x+1|\\big) = \\dfrac{3}{3x+1}$.",
        "From the chain rule above, to undo the extra factor of $3$, divide by $3$ in the antiderivative: $\\int \\dfrac{1}{3x+1}\\,dx = \\dfrac{1}{3}\\ln|3x+1| + C$.",
        "Always write $\\ln|\\cdot|$ (absolute value) in the antiderivative — the formula is valid for both positive and negative $3x+1$, not just positive."
      ],
      solutionMarkdown:
        "Pattern: $\\int \\dfrac{1}{ax+b}\\,dx = \\dfrac{1}{a}\\ln|ax+b| + C$. Here $a = 3$ and $b = 1$, so the antiderivative is $\\dfrac{1}{3}\\ln|3x+1| + C$. The $|\\cdot|$ on the logarithm argument is essential because $\\ln$ is only defined for positive arguments — using absolute value lets the formula apply even where $3x+1$ is negative.",
      solutionLatex: "\\frac{1}{3}\\ln|3x+1| + C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ],
      tags: ["R1", "R1.8", "computation", "R8-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "Type the substituted antiderivative.",
      promptLatex: "\\int x^2(x^3+1)^5\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac1{18}(x^3+1)^6+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose u as the inside expression whose derivative is also visible in the integrand.",
        "Convert dx and any matching factor into du, including the scale factor.",
        "After integrating in u, substitute the original expression back."
      ],
      solutionMarkdown: "Use $u=x^3+1$ and $du=3x^2\\,dx$.",
      solutionLatex: "\\frac1{18}(x^3+1)^6+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "R1.9", "computation", "R9-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown: "Enter the revision answer for question 25(d).",
      promptLatex: "\\int_5^{20}\\frac{t}{\\sqrt{t-4}}\\,dt",
      validation: {
        kind: "numeric",
        expected: 66,
        tolerance: 0.001
      },
      hints: [
        "Choose u as the inside expression whose derivative is also visible in the integrand.",
        "Convert dx and any matching factor into du, including the scale factor.",
        "After integrating in u, substitute the original expression back."
      ],
      solutionMarkdown: "Use $u=t-4$ and change the limits.",
      solutionLatex: "66",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "R1.9", "computation", "R9-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown: "Choose the correct definite-substitution habit.",
      promptLatex: "u=g(x)",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003443-a",
          label: "A",
          bodyMarkdown:
            "For a definite substitution, change the limits to $u$-values or substitute back before evaluating."
        },
        {
          id: "00000007-0000-4000-8000-000000003443-b",
          label: "B",
          bodyMarkdown: "Keep $x$-limits after converting the integrand to $u$."
        },
        {
          id: "00000007-0000-4000-8000-000000003443-c",
          label: "C",
          bodyMarkdown: "Never change limits in substitution."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003443-a"]
      },
      hints: [
        "Choose u as the inside expression whose derivative is also visible in the integrand.",
        "Convert dx and any matching factor into du, including the scale factor.",
        "After integrating in u, substitute the original expression back."
      ],
      solutionMarkdown: "Do not mix variables and limits.",
      solutionLatex: "u=g(a),\\ g(b)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "R1.9", "computation", "R9-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown: "Fill the substitution calculation.",
      promptLatex: "\\int\\frac{e^x}{1+e^x}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034591",
            promptMarkdown: "Substitution.",
            acceptedLatex: ["u=1+e^x"],
            hintMarkdown: "Use the suggested inside expression."
          },
          {
            id: "00000012-0000-4000-8000-000000034592",
            promptMarkdown: "Differential.",
            acceptedLatex: ["du=e^x\\,dx"],
            hintMarkdown: "Differentiate $u$."
          },
          {
            id: "00000012-0000-4000-8000-000000034593",
            promptMarkdown: "Final answer.",
            acceptedLatex: ["\\ln(1+e^x)+C"],
            hintMarkdown: "Integrate $1/u$ and substitute back."
          }
        ]
      },
      hints: [
        "Choose u as the inside expression whose derivative is also visible in the integrand.",
        "Convert dx and any matching factor into du, including the scale factor.",
        "After integrating in u, substitute the original expression back."
      ],
      solutionMarkdown: "This matches revision answer 24(i).",
      solutionLatex: "\\ln(1+e^x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "R1.9", "computation", "R9-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000345",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown: "Type the antiderivative.",
      promptLatex: "\\int\\frac{\\sin(\\ln x)}{x}\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["-\\cos(\\ln x)+C"],
        requireEquivalentExpression: false
      },
      hints: [
        "Choose u as the inside expression whose derivative is also visible in the integrand.",
        "Convert dx and any matching factor into du, including the scale factor.",
        "After integrating in u, substitute the original expression back."
      ],
      solutionMarkdown: "Use $u=\\ln x$.",
      solutionLatex: "-\\cos(\\ln x)+C",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ],
      tags: ["R1", "R1.9", "computation", "R9-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Find the area of the region between $y = 2x^2 - 1$ and the $x$-axis on the interval $[1, 2]$. Write your answer as an exact fraction.",
      promptLatex: "\\int_1^2 (2x^2 - 1)\\,dx",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac{11}{3}", "\\frac{11}3", "11/3"],
        requireEquivalentExpression: false
      },
      hints: [
        "First check that $f(x) = 2x^2 - 1$ stays positive on $[1, 2]$. If so, the area is simply $\\int_1^2 (2x^2-1)\\,dx$ — no absolute value needed.",
        "Find an antiderivative term by term using the reverse power rule: $\\int 2x^2\\,dx = \\tfrac{2x^3}{3}$ and $\\int -1\\,dx = -x$. So $F(x) = \\tfrac{2x^3}{3} - x$.",
        "Evaluate $F(2) - F(1)$: $F(2) = \\tfrac{16}{3} - 2 = \\tfrac{10}{3}$ and $F(1) = \\tfrac{2}{3} - 1 = -\\tfrac{1}{3}$. Subtract: $\\tfrac{10}{3} - (-\\tfrac{1}{3}) = \\tfrac{11}{3}$."
      ],
      solutionMarkdown:
        "Check the sign: at $x=1$, $f=1>0$; at $x=2$, $f=7>0$ — the curve is above the $x$-axis throughout, so the signed integral equals the geometric area. Antiderivative: $\\frac{2x^3}{3}-x$. Evaluated from $1$ to $2$: $\\big(\\tfrac{16}{3}-2\\big) - \\big(\\tfrac{2}{3}-1\\big) = \\tfrac{10}{3}+\\tfrac{1}{3} = \\tfrac{11}{3}$.",
      solutionLatex: "\\frac{11}{3}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "R1.10",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Find the volume of the solid formed by rotating the region between $y = x^2 + 1$ and the $x$-axis on $[0, 1]$ about the $x$-axis. Enter your answer as a decimal to 3 decimal places.",
      promptLatex:
        "y = x^2 + 1,\\ \\text{from}\\ 0\\ \\text{to}\\ 1,\\ \\text{rotated about the } x\\text{-axis}",
      validation: {
        kind: "numeric",
        expected: 5.864306,
        tolerance: 0.001
      },
      hints: [
        "Use the disc method: $V = \\pi \\int_a^b f(x)^2\\,dx$. Here $f(x) = x^2+1$, $a=0$, $b=1$.",
        "Expand the squared integrand before integrating: $(x^2+1)^2 = x^4 + 2x^2 + 1$. The integral becomes $\\pi\\int_0^1 (x^4 + 2x^2 + 1)\\,dx$.",
        "Antiderivative: $\\tfrac{x^5}{5} + \\tfrac{2x^3}{3} + x$. At $x=1$ this gives $\\tfrac{1}{5} + \\tfrac{2}{3} + 1 = \\tfrac{3+10+15}{15} = \\tfrac{28}{15}$. At $x=0$ it gives $0$. So $V = \\tfrac{28\\pi}{15} \\approx 5.864$."
      ],
      solutionMarkdown:
        "Disc method: $V = \\pi \\int_0^1 (x^2+1)^2\\,dx$. Expand: $(x^2+1)^2 = x^4 + 2x^2 + 1$. Integrate: $\\pi\\big[\\tfrac{x^5}{5} + \\tfrac{2x^3}{3} + x\\big]_0^1 = \\pi(\\tfrac{1}{5} + \\tfrac{2}{3} + 1) = \\pi \\cdot \\tfrac{28}{15} \\approx 5.864$.",
      solutionLatex: "\\frac{28\\pi}{15} \\approx 5.864",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "R1.10",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "Which formula gives the volume of the solid obtained by rotating the region between $y = f(x)$ and the $x$-axis on $[a, b]$ about the $x$-axis (disc method)?",
      promptLatex: "V = ?",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003453-a",
          label: "A",
          bodyMarkdown:
            "$V = \\pi\\displaystyle\\int_a^b f(x)^2\\,dx$ — each disc at position $x$ has radius $|f(x)|$, so its area is $\\pi f(x)^2$, and integrating sums the disc volumes."
        },
        {
          id: "00000007-0000-4000-8000-000000003453-b",
          label: "B",
          bodyMarkdown:
            "$V = \\displaystyle\\int_a^b f(x)\\,dx$ — the signed area between the curve and the $x$-axis is the volume."
        },
        {
          id: "00000007-0000-4000-8000-000000003453-c",
          label: "C",
          bodyMarkdown:
            "$V = 2\\pi\\displaystyle\\int_a^b f(x)\\,dx$ — circumference of a thin ring at height $f(x)$ summed across the interval."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003453-a"]
      },
      hints: [
        "When the region rotates about the $x$-axis, each cross-section perpendicular to that axis is a circle. What is the radius of the circle at position $x$?",
        "The radius is $|f(x)|$ — the distance from the axis to the curve. So the disc's area is $\\pi \\cdot (\\text{radius})^2 = \\pi f(x)^2$.",
        "Multiply the disc area by the thin thickness $dx$ to get a small volume, then integrate from $a$ to $b$: $V = \\pi\\int_a^b f(x)^2\\,dx$. The other options are confused with the area or circumference formulas."
      ],
      solutionMarkdown:
        "Slice the solid perpendicular to the $x$-axis. Each slice is a thin disc of radius $|f(x)|$, area $\\pi f(x)^2$, thickness $dx$. The volume of one disc is $\\pi f(x)^2\\,dx$; integrating from $a$ to $b$ adds them all up.",
      solutionLatex: "V = \\pi\\int_a^b f(x)^2\\,dx",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "R1.10",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Evaluate $\\displaystyle\\int_0^3 e^{-x/3}\\,dx$ in three steps. (This is the area under $y = e^{-x/3}$ from $x = 0$ to $x = 3$ — the curve stays positive throughout, so the integral equals the geometric area.)",
      promptLatex: "\\int_0^3 e^{-x/3}\\,dx",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034691",
            promptMarkdown:
              "Find an antiderivative of $e^{-x/3}$ (the constant of integration cancels in the next step, so don't bother with $+C$).",
            acceptedLatex: ["-3e^{-x/3}", "-3e^{-\\frac{x}{3}}"],
            hintMarkdown:
              "$\\int e^{ax}\\,dx = \\dfrac{e^{ax}}{a} + C$. Here the inner coefficient is $a = -1/3$, so divide by $-1/3$ (equivalently, multiply by $-3$): $\\int e^{-x/3}\\,dx = -3 e^{-x/3} + C$."
          },
          {
            id: "00000012-0000-4000-8000-000000034692",
            promptMarkdown:
              "Evaluate the antiderivative at $x = 3$ and $x = 0$, then subtract.",
            acceptedLatex: [
              "-3e^{-1}+3",
              "3-3e^{-1}",
              "3-\\frac{3}{e}",
              "-3e^{-1} + 3"
            ],
            hintMarkdown:
              "Evaluate $F(x) = -3e^{-x/3}$ at the limits: $F(3) = -3e^{-1}$ and $F(0) = -3e^0 = -3$. Subtract: $F(3) - F(0) = -3e^{-1} - (-3) = 3 - 3e^{-1}$."
          },
          {
            id: "00000012-0000-4000-8000-000000034693",
            promptMarkdown:
              "Rewrite the answer using $e$ in the denominator instead of $e^{-1}$.",
            acceptedLatex: ["3-\\frac{3}{e}", "3-\\frac3e"],
            hintMarkdown:
              "$e^{-1} = \\dfrac{1}{e}$, so $3e^{-1} = \\dfrac{3}{e}$. Substituting: $3 - 3e^{-1} = 3 - \\dfrac{3}{e}$."
          }
        ]
      },
      hints: [
        "Decide whether the area is simply $\\int f$ or whether $\\int |f|$ is required — check the sign of $f$ on the interval first.",
        "For a volume of revolution about the $x$-axis, use $V = \\pi\\int_a^b f(x)^2\\,dx$. Don't forget the $\\pi$.",
        "Evaluate the definite integral by computing $F(\\text{upper}) - F(\\text{lower})$ — the constant of integration cancels."
      ],
      solutionMarkdown:
        "Antiderivative $-3e^{-x/3}$ (divide by inner coefficient $-1/3$ → multiply by $-3$). Endpoints: $-3e^{-1} - (-3) = 3 - 3e^{-1}$. Final form: $3 - \\dfrac{3}{e} \\approx 3 - 1.104 \\approx 1.896$.",
      solutionLatex: "3 - \\frac{3}{e}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "R1.10",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000346",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Find the volume of the cone formed by rotating the region between $y = x$ and the $x$-axis on $[0, 2]$ about the $x$-axis. Enter your answer as a decimal to 3 decimal places.",
      promptLatex:
        "y = x,\\ \\text{from } 0 \\text{ to } 2,\\ \\text{rotated about the } x\\text{-axis}",
      validation: {
        kind: "numeric",
        expected: 8.37758,
        tolerance: 0.001
      },
      hints: [
        "Use the disc method $V = \\pi\\int_a^b f(x)^2\\,dx$ with $f(x) = x$, $a = 0$, $b = 2$. The integrand becomes $x^2$.",
        "Integrate $\\pi\\int_0^2 x^2\\,dx$: antiderivative is $\\tfrac{x^3}{3}$. Evaluate at the limits.",
        "$\\pi\\big[\\tfrac{x^3}{3}\\big]_0^2 = \\pi(\\tfrac{8}{3} - 0) = \\tfrac{8\\pi}{3} \\approx 8.378$. Sanity check using the cone formula $\\tfrac{1}{3}\\pi r^2 h$ with $r = 2$, $h = 2$ gives the same answer."
      ],
      solutionMarkdown:
        "Disc method: $V = \\pi\\int_0^2 x^2\\,dx = \\pi\\big[\\tfrac{x^3}{3}\\big]_0^2 = \\pi \\cdot \\tfrac{8}{3} = \\tfrac{8\\pi}{3} \\approx 8.378$. Geometric check: this is the cone with base radius $2$ and height $2$, volume $\\tfrac{1}{3}\\pi r^2 h = \\tfrac{1}{3}\\pi \\cdot 4 \\cdot 2 = \\tfrac{8\\pi}{3}$ ✓.",
      solutionLatex: "\\frac{8\\pi}{3} \\approx 8.378",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ],
      tags: [
        "R1",
        "R1.10",
        "computation",
        "R10-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Simplify $\\log_4 12 - \\log_4 3$ to a single number. Enter the value (you do not need to write a fraction).",
      promptLatex: "\\log_4 12 - \\log_4 3",
      validation: {
        kind: "latex",
        acceptedLatex: ["1"],
        requireEquivalentExpression: false
      },
      hints: [
        "The two terms have the same base ($\\log_4$). Which log law combines $\\log M - \\log N$ into a single logarithm?",
        "Quotient law: $\\log_b M - \\log_b N = \\log_b(M/N)$. Apply it: $\\log_4 12 - \\log_4 3 = \\log_4(12/3) = \\log_4 4$.",
        "$\\log_4 4 = 1$ because $4^1 = 4$ — the exponent that gives $4$ from base $4$ is just $1$."
      ],
      solutionMarkdown:
        "Apply the quotient law: $\\log_4 12 - \\log_4 3 = \\log_4(12/3) = \\log_4 4$. And $\\log_4 4 = 1$ because $4^1 = 4$.",
      solutionLatex: "1",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "R1.11",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "numeric",
      difficulty: 1,
      promptMarkdown:
        "Solve $\\ln x = 3\\ln 2 + 2\\ln 3$ for $x$. Enter $x$ as a single integer.",
      promptLatex: "\\ln x = 3\\ln 2 + 2\\ln 3",
      validation: {
        kind: "numeric",
        expected: 72,
        tolerance: 0.001
      },
      hints: [
        "The right-hand side has *coefficients × log* terms. Use the power law in reverse to absorb each coefficient as an exponent inside its log: $3\\ln 2 = \\ln(2^3)$, $2\\ln 3 = \\ln(3^2)$.",
        "Combine the two resulting logs using the product law: $\\ln(2^3) + \\ln(3^2) = \\ln(2^3 \\cdot 3^2) = \\ln(8 \\cdot 9) = \\ln 72$.",
        "The equation becomes $\\ln x = \\ln 72$. By the one-to-one property of $\\ln$, $x = 72$. Check the domain: $72 > 0$ ✓."
      ],
      solutionMarkdown:
        "Apply the power law in reverse: $3\\ln 2 = \\ln 8$ and $2\\ln 3 = \\ln 9$. Combine with the product law: $\\ln 8 + \\ln 9 = \\ln 72$. So $\\ln x = \\ln 72$, and by the one-to-one property $x = 72$ (positive, so it's in the log's domain).",
      solutionLatex: "72",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "R1.11",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "mcq",
      difficulty: 1,
      promptMarkdown:
        "What is the safe procedure for solving $\\ln x = 3\\ln 2 + 2\\ln 3$?",
      promptLatex: "\\ln x = 3\\ln 2 + 2\\ln 3",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003463-a",
          label: "A",
          bodyMarkdown:
            "Use the power law to absorb coefficients into logs, then the product/quotient laws to combine multiple logs into a single $\\ln(\\text{something})$. Finally, apply the one-to-one property: $\\ln A = \\ln B \\Rightarrow A = B$."
        },
        {
          id: "00000007-0000-4000-8000-000000003463-b",
          label: "B",
          bodyMarkdown:
            "Divide both sides by $\\ln$ to cancel it — $\\ln$ is a function, so it can be cleared algebraically like a common factor."
        },
        {
          id: "00000007-0000-4000-8000-000000003463-c",
          label: "C",
          bodyMarkdown:
            "Drop the $\\ln$ on both sides immediately, before combining any logs, because $\\ln$ is one-to-one."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003463-a"]
      },
      hints: [
        "$\\ln$ is a function applied to its argument; it is not a coefficient you can divide both sides by. Which option respects this?",
        "The one-to-one property says $\\ln A = \\ln B \\Rightarrow A = B$. But this only works when each side is a *single* logarithm — you can't drop the logs while the right side is still a sum of three terms.",
        "So the safe procedure is: combine right side using power and product laws → one single $\\ln(\\cdot)$ on each side → then drop logs and equate the arguments."
      ],
      solutionMarkdown:
        '$\\ln$ is a function, not a multiplicative factor, so you cannot "divide by $\\ln$". The correct procedure is to use log laws to combine the right side into a single logarithm, *then* apply the one-to-one property to remove the matching $\\ln$ on each side.',
      solutionLatex: "\\text{combine, then drop } \\ln",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "R1.11",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "step-derivation",
      difficulty: 1,
      promptMarkdown:
        "Solve $2^{2x+1} - 17 \\cdot 2^x + 8 = 0$ in three steps using the substitution $u = 2^x$.",
      promptLatex: "2^{2x+1} - 17 \\cdot 2^x + 8 = 0",
      validation: {
        kind: "step-derivation",
        steps: [
          {
            id: "00000012-0000-4000-8000-000000034791",
            promptMarkdown:
              "Substitute $u = 2^x$ and rewrite the equation as a quadratic in $u$.",
            acceptedLatex: ["2u^2-17u+8=0", "2u^2 - 17u + 8 = 0"],
            hintMarkdown:
              "Rewrite $2^{2x+1} = 2 \\cdot 2^{2x} = 2(2^x)^2$. With $u = 2^x$, this is $2u^2$. The middle term $17 \\cdot 2^x$ becomes $17u$. So the equation in $u$ is $2u^2 - 17u + 8 = 0$."
          },
          {
            id: "00000012-0000-4000-8000-000000034792",
            promptMarkdown:
              "Solve the quadratic $2u^2 - 17u + 8 = 0$ for $u$. Give both roots.",
            acceptedLatex: ["u=8,\\frac12", "u=8,\\ \\frac{1}{2}", "u=\\frac12,8"],
            hintMarkdown:
              "Use the quadratic formula or factor: $2u^2 - 17u + 8 = (2u - 1)(u - 8)$. So $u = 1/2$ or $u = 8$."
          },
          {
            id: "00000012-0000-4000-8000-000000034793",
            promptMarkdown:
              "Convert back from $u$ to $x$ using $2^x = u$. Give both solutions.",
            acceptedLatex: ["x=-1,3", "x=3,-1", "x=-1,\\ 3"],
            hintMarkdown:
              "Reverse the substitution: $2^x = 8 \\Rightarrow x = 3$ (since $2^3 = 8$), and $2^x = 1/2 \\Rightarrow x = -1$ (since $2^{-1} = 1/2$). Both are valid because $2^x > 0$ holds for every real $x$."
          }
        ]
      },
      hints: [
        "Check log domains before applying any log law.",
        "Use power, product, and quotient laws only on positive log arguments.",
        "After solving, test the answer against the original domain."
      ],
      solutionMarkdown:
        "Substitution $u = 2^x$ gives $2u^2 - 17u + 8 = 0$, which factors as $(2u-1)(u-8) = 0$, so $u = 1/2$ or $u = 8$. Back-substitute: $2^x = 1/2 \\Rightarrow x = -1$, $2^x = 8 \\Rightarrow x = 3$.",
      solutionLatex: "x = -1, 3",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "R1.11",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint: "Type each step in calculator syntax: x^2, (a)/(b), sqrt(x), sin(x)."
    },
    {
      id: "00000007-0000-4000-8000-000000003465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000347",
      kind: "free-form-latex",
      difficulty: 1,
      promptMarkdown:
        "Solve $\\log_x 125 = -3$ for $x$. Write your answer as a fraction (e.g. $1/5$).",
      promptLatex: "\\log_x 125 = -3",
      validation: {
        kind: "latex",
        acceptedLatex: ["\\frac15", "\\frac{1}{5}", "1/5", "0.2"],
        requireEquivalentExpression: false
      },
      hints: [
        "Rewrite the log equation in exponential form. $\\log_x 125 = -3$ says: the base $x$ raised to the power $-3$ equals $125$. So $x^{-3} = 125$.",
        "$x^{-3} = \\dfrac{1}{x^3}$, so $\\dfrac{1}{x^3} = 125$, equivalently $x^3 = \\dfrac{1}{125}$.",
        "Take the cube root: $x = \\sqrt[3]{1/125} = 1/5$. Check the base requirements: $x > 0$ and $x \\ne 1$ — both satisfied by $1/5$."
      ],
      solutionMarkdown:
        "Convert log form to exponential form: $\\log_x 125 = -3$ means $x^{-3} = 125$. So $\\dfrac{1}{x^3} = 125$, i.e. $x^3 = \\dfrac{1}{125}$. Take the cube root: $x = \\dfrac{1}{5}$. (Valid base: $1/5 > 0$ and $\\ne 1$ ✓.)",
      solutionLatex: "x = \\frac{1}{5}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ],
      tags: [
        "R1",
        "R1.11",
        "computation",
        "R11-Q",
        "exam-style",
        "authored-r1-practice"
      ],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "By the remainder theorem, what is the remainder when a polynomial $p(x)$ is divided by $x - a$? Express your answer in terms of $p$ and $a$ (e.g. $p(a)$).",
      promptLatex: "p(x) \\div (x - a) \\;\\Longrightarrow\\; \\text{remainder} = ?",
      validation: {
        kind: "latex",
        acceptedLatex: ["p(a)", "p(a) "],
        requireEquivalentExpression: false
      },
      hints: [
        "Start from the polynomial division identity: $p(x) = (x - a)\\,q(x) + r$, where $r$ is a constant (because the divisor $x - a$ has degree $1$).",
        "Substitute $x = a$ into both sides. The factor $(x - a)$ becomes $(a - a) = 0$, so the whole $(x-a)\\,q(x)$ term collapses to zero.",
        "What survives on the right side is just $r$ — the remainder. So $p(a) = r$, i.e. the remainder *is* $p(a)$."
      ],
      solutionMarkdown:
        "The division algorithm gives $p(x) = (x - a)\\,q(x) + r$ for some constant $r$. Substituting $x = a$ kills the $(x - a)$ factor and leaves $p(a) = r$. So the remainder equals $p(a)$.",
      solutionLatex: "p(a)",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ],
      tags: ["R1", "R1.12", "theorem", "R12-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Find the remainder when $p(x) = x^3 - 5x^2 + 10x - 6$ is divided by $x - 2$. Enter a single number.",
      promptLatex: "p(x) = x^3 - 5x^2 + 10x - 6,\\ \\text{divided by } x - 2",
      validation: {
        kind: "numeric",
        expected: 2,
        tolerance: 0.001
      },
      hints: [
        "The divisor is $x - 2$, so by the remainder theorem the remainder equals $p(2)$. No long division needed — just evaluate $p$ at $2$.",
        "Substitute $x = 2$ into $p(x) = x^3 - 5x^2 + 10x - 6$: $p(2) = 2^3 - 5 \\cdot 2^2 + 10 \\cdot 2 - 6$.",
        "Compute: $2^3 = 8$, $5 \\cdot 4 = 20$, $10 \\cdot 2 = 20$. So $p(2) = 8 - 20 + 20 - 6 = 2$. The remainder is $2$."
      ],
      solutionMarkdown:
        "By the remainder theorem, the remainder is $p(2) = 2^3 - 5(2)^2 + 10(2) - 6 = 8 - 20 + 20 - 6 = 2$.",
      solutionLatex: "2",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ],
      tags: ["R1", "R1.12", "theorem", "R12-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000348",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Which statement correctly tests whether $(x - a)$ is a factor of a polynomial $p(x)$?",
      promptLatex: "(x - a) \\mid p(x)?",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003473-a",
          label: "A",
          bodyMarkdown:
            "$(x - a)$ is a factor of $p(x)$ if and only if $p(a) = 0$. (The factor theorem — a special case of the remainder theorem where the remainder is zero.)"
        },
        {
          id: "00000007-0000-4000-8000-000000003473-b",
          label: "B",
          bodyMarkdown:
            "$(x - a)$ is a factor of $p(x)$ if and only if $p(a) = 1$ — every polynomial divides cleanly when the function value is $1$."
        },
        {
          id: "00000007-0000-4000-8000-000000003473-c",
          label: "C",
          bodyMarkdown:
            "The remainder theorem and factor theorem apply only to quadratic polynomials; for cubics and higher you must use long division."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003473-a"]
      },
      hints: [
        "A divisor goes evenly into a dividend when the remainder is zero. The remainder theorem tells you exactly what that remainder is for the divisor $x - a$.",
        "Remainder when dividing by $x - a$ is $p(a)$. So $(x - a)$ divides evenly iff $p(a) = 0$.",
        "The remainder/factor theorems apply to polynomials of *any* degree — not just quadratics. They are the standard way to find rational roots of cubics and higher."
      ],
      solutionMarkdown:
        "The remainder theorem says the remainder on dividing $p(x)$ by $x - a$ is $p(a)$. A divisor is a *factor* exactly when the remainder is zero, so the factor test reduces to checking $p(a) = 0$. This works for polynomials of any degree.",
      solutionLatex: "p(a) = 0",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ],
      tags: ["R1", "R1.12", "theorem", "R12-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    },
    {
      id: "00000007-0000-4000-8000-000000003481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "free-form-latex",
      difficulty: 2,
      promptMarkdown:
        "Expand $(x + y)^5$ in full as a polynomial in $x$ and $y$. Write the six terms in descending powers of $x$, separated by $+$ signs.",
      promptLatex: "(x + y)^5",
      validation: {
        kind: "latex",
        acceptedLatex: [
          "x^5+5x^4y+10x^3y^2+10x^2y^3+5xy^4+y^5",
          "x^5 + 5x^4y + 10x^3y^2 + 10x^2y^3 + 5xy^4 + y^5"
        ],
        requireEquivalentExpression: false
      },
      hints: [
        "Use the binomial theorem $(a + b)^n = \\sum_{k=0}^n \\binom{n}{k} a^{n-k} b^k$ with $a = x$, $b = y$, $n = 5$. The expansion has $n + 1 = 6$ terms.",
        "Pascal's row at $n = 5$ is $1, 5, 10, 10, 5, 1$. Build it by adding adjacent entries from row $4 = 1, 4, 6, 4, 1$.",
        "Pair each coefficient with the matching $(x, y)$ powers. The powers of $x$ fall $5, 4, 3, 2, 1, 0$; the powers of $y$ rise $0, 1, 2, 3, 4, 5$; the sum of the two exponents is always $5$."
      ],
      solutionMarkdown:
        "Pascal's row at $n = 5$ is $1, 5, 10, 10, 5, 1$. Pair each coefficient with descending powers of $x$ (from $5$ to $0$) and ascending powers of $y$ (from $0$ to $5$): $x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5$.",
      solutionLatex: "x^5 + 5x^4 y + 10 x^3 y^2 + 10 x^2 y^3 + 5 x y^4 + y^5",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ],
      tags: ["R1", "R1.13", "theorem", "R13-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint:
        "Type the expression in calculator syntax: use * for multiplication, ^ for powers, and / for fractions."
    },
    {
      id: "00000007-0000-4000-8000-000000003482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "numeric",
      difficulty: 2,
      promptMarkdown:
        "Find the coefficient of $x^{12}$ in the expansion of $(2x^3 - 3)^7$. Enter a single number (it may be negative).",
      promptLatex: "(2x^3 - 3)^7",
      validation: {
        kind: "numeric",
        expected: -15120,
        tolerance: 0.001
      },
      hints: [
        "Write the general term of $(2x^3 - 3)^7$ using the binomial theorem with $a = 2x^3$, $b = -3$, $n = 7$. The general term is $\\binom{7}{k}(2x^3)^{7-k}(-3)^k$, and the power of $x$ in it is $3(7-k)$.",
        "Set the power of $x$ equal to the target: $3(7-k) = 12$, which gives $7 - k = 4$, so $k = 3$. That is the only term contributing to $x^{12}$.",
        "Compute the coefficient at $k = 3$: $\\binom{7}{3} \\cdot 2^{7-3} \\cdot (-3)^3 = 35 \\cdot 16 \\cdot (-27) = -15120$. The negative sign comes from the odd power of $-3$."
      ],
      solutionMarkdown:
        "General term: $\\binom{7}{k}(2x^3)^{7-k}(-3)^k = \\binom{7}{k} \\cdot 2^{7-k} \\cdot (-3)^k \\cdot x^{3(7-k)}$. To get $x^{12}$ we need $3(7-k) = 12$, so $k = 3$. Coefficient: $\\binom{7}{3} \\cdot 2^4 \\cdot (-3)^3 = 35 \\cdot 16 \\cdot (-27) = -15120$.",
      solutionLatex: "-15120",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ],
      tags: ["R1", "R1.13", "theorem", "R13-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: "Enter a plain number. Decimals are allowed; do not type units."
    },
    {
      id: "00000007-0000-4000-8000-000000003483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      topicId: "00000002-0000-4000-8000-000000000016",
      subTopicId: "00000003-0000-4000-8000-000000000349",
      kind: "mcq",
      difficulty: 2,
      promptMarkdown:
        "Which formula correctly describes the general $k$-th term in the binomial expansion of $(a + b)^n$?",
      promptLatex: "(a + b)^n = ?",
      options: [
        {
          id: "00000007-0000-4000-8000-000000003483-a",
          label: "A",
          bodyMarkdown:
            "The general term is $\\binom{n}{k} a^{n-k} b^{k}$: the binomial coefficient $\\binom{n}{k}$, the power of $a$ falls from $n$ down to $0$, and the power of $b$ rises from $0$ up to $n$. The exponents always sum to $n$."
        },
        {
          id: "00000007-0000-4000-8000-000000003483-b",
          label: "B",
          bodyMarkdown:
            "Every term in $(a + b)^n$ has coefficient $1$, and only the powers of $a$ and $b$ change — Pascal's triangle is unrelated to the binomial expansion."
        },
        {
          id: "00000007-0000-4000-8000-000000003483-c",
          label: "C",
          bodyMarkdown:
            "The general term is $\\binom{n}{k} a^{k} b^{k}$ — the powers of $a$ and $b$ both run from $0$ to $n$ in parallel, and the binomial coefficient sits in front."
        }
      ],
      validation: {
        kind: "mcq",
        correctOptionIds: ["00000007-0000-4000-8000-000000003483-a"]
      },
      hints: [
        "Combinatorial reasoning: each of the $n$ factors of $(a + b)$ contributes either an $a$ or a $b$. If $k$ of them contribute $b$ (and the rest contribute $a$), what powers do you end up with, and how many ways can you make that choice?",
        "Choosing $k$ factors out of $n$ to provide $b$ can be done in $\\binom{n}{k}$ ways. Each such choice contributes $a^{n-k} b^k$ — note the *opposite* exponents.",
        "Sanity check via the exponent sum: the powers of $a$ and $b$ in any term must add up to $n$ (you have exactly $n$ factors). Options with parallel-rising exponents would give $a^k b^k$ and break that sum."
      ],
      solutionMarkdown:
        "Combinatorially, the $k$-th term is formed by picking $b$ from exactly $k$ of the $n$ factors of $(a+b)$ and $a$ from the rest. The number of ways to do that is $\\binom{n}{k}$ (the binomial coefficient), which is exactly the coefficient. Powers: the chosen $b$ contributes $b^k$, the remaining $n-k$ factors contribute $a^{n-k}$.",
      solutionLatex: "\\binom{n}{k} a^{n-k} b^{k}",
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ],
      tags: ["R1", "R1.13", "theorem", "R13-Q", "exam-style", "authored-r1-practice"],
      isExtension: false,
      syntaxHint: ""
    }
  ],
  questionGroups: [
    {
      id: "00000013-0000-4000-8000-000000000016",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      title: "R1 mixed exam set",
      descriptionMarkdown:
        "A multi-part exam-style set mixing typed answers, computation, and concept checks from this chapter.",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365",
        "00000007-0000-4000-8000-000000003371"
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ],
      tags: ["R1", "exam-style", "mixed-practice"]
    }
  ],
  widgetChallenges: [
    {
      id: "00000014-0000-4000-8000-000000000142",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-gauntlet",
      title: "R1: Revision Gauntlet",
      promptMarkdown:
        "Use the revision gauntlet to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000143",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-inequality-simulator",
      title: "R1: Revision Inequality Simulator",
      promptMarkdown:
        "Use the revision inequality simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000144",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-trig-simulator",
      title: "R1: Revision Trigonometry Simulator",
      promptMarkdown:
        "Use the revision trigonometry simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000145",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-functions-simulator",
      title: "R1: Revision Function Composition Simulator",
      promptMarkdown:
        "Use the revision function composition simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000146",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-rational-limit-simulator",
      title: "R1: Revision Rational Limit Simulator",
      promptMarkdown:
        "Use the revision rational limit simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000147",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-differentiation-simulator",
      title: "R1: Revision Differentiation Simulator",
      promptMarkdown:
        "Use the revision differentiation simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000148",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-tangent-normal-simulator",
      title: "R1: Revision Tangent and Normal Simulator",
      promptMarkdown:
        "Use the revision tangent and normal simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000149",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-stationary-points-simulator",
      title: "R1: Revision Stationary Points Simulator",
      promptMarkdown:
        "Use the revision stationary points simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000150",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-integration-simulator",
      title: "R1: Revision Antiderivative Simulator",
      promptMarkdown:
        "Use the revision antiderivative simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000151",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-substitution-simulator",
      title: "R1: Revision Substitution Simulator",
      promptMarkdown:
        "Use the revision substitution simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000152",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-area-volume-simulator",
      title: "R1: Revision Area and Volume Simulator",
      promptMarkdown:
        "Use the revision area and volume simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000153",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-logarithms-simulator",
      title: "R1: Revision Logarithms Simulator",
      promptMarkdown:
        "Use the revision logarithms simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000154",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-remainder-theorem-simulator",
      title: "R1: Revision Remainder Theorem Simulator",
      promptMarkdown:
        "Use the revision remainder theorem simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    },
    {
      id: "00000014-0000-4000-8000-000000000155",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      chapterCode: "R1",
      topicId: "00000002-0000-4000-8000-000000000016",
      widgetKey: "revision-binomial-theorem-simulator",
      title: "R1: Revision Binomial Theorem Simulator",
      promptMarkdown:
        "Use the revision binomial theorem simulator to connect the visual model to the formal course technique.",
      successConditionMarkdown:
        "Complete the widget checkpoint, explain the formal condition, and answer a linked practice question correctly.",
      xp: 15,
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1",
          note: "R1"
        }
      ]
    }
  ],
  answerHelp: [
    {
      id: "00000010-0000-4000-8000-000000003361",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003361",
      title: "R1-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003362",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003362",
      title: "R1-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003363",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003363",
      title: "R1-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003364",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003364",
      title: "R1-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003365",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003365",
      title: "R1-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.1",
          note: "R1-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003371",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003371",
      title: "R2-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003372",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003372",
      title: "R2-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003373",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003373",
      title: "R2-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003374",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003374",
      title: "R2-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003375",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003375",
      title: "R2-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.2",
          note: "R2-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003381",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003381",
      title: "R3-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003382",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003382",
      title: "R3-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003383",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003383",
      title: "R3-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003384",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003384",
      title: "R3-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003385",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003385",
      title: "R3-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.3",
          note: "R3-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003391",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003391",
      title: "R4-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003392",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003392",
      title: "R4-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003393",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003393",
      title: "R4-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003394",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003394",
      title: "R4-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003395",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003395",
      title: "R4-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.4",
          note: "R4-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003401",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003401",
      title: "R5-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003402",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003402",
      title: "R5-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003403",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003403",
      title: "R5-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003404",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003404",
      title: "R5-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003405",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003405",
      title: "R5-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.5",
          note: "R5-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003411",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003411",
      title: "R6-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003412",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003412",
      title: "R6-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003413",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003413",
      title: "R6-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003414",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003414",
      title: "R6-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003415",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003415",
      title: "R6-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.6",
          note: "R6-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003421",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003421",
      title: "R7-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003422",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003422",
      title: "R7-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003423",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003423",
      title: "R7-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003424",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003424",
      title: "R7-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003425",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003425",
      title: "R7-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.7",
          note: "R7-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003431",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003431",
      title: "R8-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003432",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003432",
      title: "R8-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003433",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003433",
      title: "R8-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003434",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003434",
      title: "R8-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003435",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003435",
      title: "R8-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.8",
          note: "R8-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003441",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003441",
      title: "R9-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003442",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003442",
      title: "R9-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003443",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003443",
      title: "R9-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003444",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003444",
      title: "R9-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003445",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003445",
      title: "R9-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.9",
          note: "R9-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003451",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003451",
      title: "R10-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003452",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003452",
      title: "R10-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003453",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003453",
      title: "R10-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003454",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003454",
      title: "R10-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003455",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003455",
      title: "R10-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.10",
          note: "R10-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003461",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003461",
      title: "R11-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003462",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003462",
      title: "R11-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003463",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003463",
      title: "R11-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003464",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003464",
      title: "R11-Q R1 answer help",
      examples: ["condition then result", "P then Q"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003465",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003465",
      title: "R11-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.11",
          note: "R11-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003471",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003471",
      title: "R12-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003472",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003472",
      title: "R12-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003473",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003473",
      title: "R12-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.12",
          note: "R12-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003481",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003481",
      title: "R13-Q R1 answer help",
      examples: ["(x^2)/(2)+C", "2*x", "r*(cos(theta)+i*sin(theta))"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question.",
        "Using backslash commands instead of Maple-style input."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003482",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003482",
      title: "R13-Q R1 answer help",
      examples: ["3", "-1.25", "sqrt(9)", "exp(0)"],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ]
    },
    {
      id: "00000010-0000-4000-8000-000000003483",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      questionId: "00000007-0000-4000-8000-000000003483",
      title: "R13-Q R1 answer help",
      examples: ["Choose one option only."],
      commonMistakes: [
        "Dropping the condition or domain restriction.",
        "Giving only a final answer without the method implied by the question."
      ],
      sourceRefs: [
        {
          sourceId: "math1a-notes",
          sourceFile: "content/raw/math1a-course-notes.md",
          sectionCode: "R1.13",
          note: "R13-Q"
        }
      ]
    }
  ],
  latexInputExamples: [
    {
      id: "00000015-0000-4000-8000-000000000001",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "fraction",
      label: "Fraction",
      latex: "(a)/(b)",
      renderedHint: "Use parentheses around grouped numerators and denominators."
    },
    {
      id: "00000015-0000-4000-8000-000000000002",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "root",
      label: "Square root",
      latex: "sqrt(x)",
      renderedHint: "Use sqrt(...) for radicals."
    },
    {
      id: "00000015-0000-4000-8000-000000000003",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "power",
      label: "Power",
      latex: "x^2",
      renderedHint: "Use ^ for exponents."
    },
    {
      id: "00000015-0000-4000-8000-000000000004",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "vector",
      label: "Vector",
      latex: "<1,-2,3>",
      renderedHint: "Use angle brackets for vectors."
    },
    {
      id: "00000015-0000-4000-8000-000000000005",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "matrix",
      label: "Matrix",
      latex: "<<1,3>|<1,2>>",
      renderedHint: "Use Maple column notation: each <...> is one column."
    },
    {
      id: "00000015-0000-4000-8000-000000000006",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "trig",
      label: "Trigonometry",
      latex: "sin(x)",
      renderedHint: "Use function notation for trig functions."
    },
    {
      id: "00000015-0000-4000-8000-000000000007",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "limit",
      label: "Limit",
      latex: "limit(f(x), x=a)",
      renderedHint: "Use function-style notation when a typed limit is requested."
    },
    {
      id: "00000015-0000-4000-8000-000000000008",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "derivative",
      label: "Derivative",
      latex: "diff(x^2,x)",
      renderedHint: "Use diff(expression, variable) for derivative notation."
    },
    {
      id: "00000015-0000-4000-8000-000000000009",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "integral",
      label: "Integral",
      latex: "int(x,x)",
      renderedHint: "Use int(expression, variable) when typing an integral formula."
    },
    {
      id: "00000015-0000-4000-8000-000000000010",
      createdAt: "2026-05-19T00:00:00.000Z",
      updatedAt: "2026-05-19T00:00:00.000Z",
      category: "complex",
      label: "Complex",
      latex: "r*(cos(theta)+i*sin(theta))",
      renderedHint: "Use i for the imaginary unit."
    }
  ],
  bossFight: {
    id: "00000008-0000-4000-8000-000000000016",
    createdAt: "2026-05-19T00:00:00.000Z",
    updatedAt: "2026-05-19T00:00:00.000Z",
    key: "r1-boss",
    title: "R1 Boss Fight: Prerequisite Algebra and Calculus Revision",
    description: "Ten no-hint exam-style checks drawn from the chapter practice bank.",
    topicId: "00000002-0000-4000-8000-000000000016",
    questionIds: [
      "00000007-0000-4000-8000-000000003361",
      "00000007-0000-4000-8000-000000003362",
      "00000007-0000-4000-8000-000000003363",
      "00000007-0000-4000-8000-000000003365",
      "00000007-0000-4000-8000-000000003371",
      "00000007-0000-4000-8000-000000003372",
      "00000007-0000-4000-8000-000000003373",
      "00000007-0000-4000-8000-000000003375",
      "00000007-0000-4000-8000-000000003381",
      "00000007-0000-4000-8000-000000003382"
    ],
    timeLimitSeconds: 600,
    passingScorePercent: 70,
    unlockTopicIds: [],
    sourceRefs: [
      {
        sourceId: "math1a-notes",
        sourceFile: "content/raw/math1a-course-notes.md",
        sectionCode: "R1",
        note: "R1"
      }
    ]
  },
  qualityEntries: [
    {
      leafKey: "R1-Q#337",
      code: "R1-Q",
      chapterCode: "R1",
      sectionCode: "R1.1",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003364",
        "00000007-0000-4000-8000-000000003365"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-inequality-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003361",
        "00000007-0000-4000-8000-000000003362",
        "00000007-0000-4000-8000-000000003363",
        "00000007-0000-4000-8000-000000003365"
      ]
    },
    {
      leafKey: "R2-Q#338",
      code: "R2-Q",
      chapterCode: "R1",
      sectionCode: "R1.2",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003374",
        "00000007-0000-4000-8000-000000003375"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-trig-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003371",
        "00000007-0000-4000-8000-000000003372",
        "00000007-0000-4000-8000-000000003373",
        "00000007-0000-4000-8000-000000003375"
      ]
    },
    {
      leafKey: "R3-Q#339",
      code: "R3-Q",
      chapterCode: "R1",
      sectionCode: "R1.3",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003384",
        "00000007-0000-4000-8000-000000003385"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-functions-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003381",
        "00000007-0000-4000-8000-000000003382",
        "00000007-0000-4000-8000-000000003383",
        "00000007-0000-4000-8000-000000003385"
      ]
    },
    {
      leafKey: "R4-Q#340",
      code: "R4-Q",
      chapterCode: "R1",
      sectionCode: "R1.4",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393",
        "00000007-0000-4000-8000-000000003394",
        "00000007-0000-4000-8000-000000003395"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-rational-limit-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003391",
        "00000007-0000-4000-8000-000000003392",
        "00000007-0000-4000-8000-000000003393",
        "00000007-0000-4000-8000-000000003395"
      ]
    },
    {
      leafKey: "R5-Q#341",
      code: "R5-Q",
      chapterCode: "R1",
      sectionCode: "R1.5",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402",
        "00000007-0000-4000-8000-000000003403",
        "00000007-0000-4000-8000-000000003404",
        "00000007-0000-4000-8000-000000003405"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-differentiation-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003401",
        "00000007-0000-4000-8000-000000003402",
        "00000007-0000-4000-8000-000000003403",
        "00000007-0000-4000-8000-000000003405"
      ]
    },
    {
      leafKey: "R6-Q#342",
      code: "R6-Q",
      chapterCode: "R1",
      sectionCode: "R1.6",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413",
        "00000007-0000-4000-8000-000000003414",
        "00000007-0000-4000-8000-000000003415"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-tangent-normal-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003411",
        "00000007-0000-4000-8000-000000003412",
        "00000007-0000-4000-8000-000000003413",
        "00000007-0000-4000-8000-000000003415"
      ]
    },
    {
      leafKey: "R7-Q#343",
      code: "R7-Q",
      chapterCode: "R1",
      sectionCode: "R1.7",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423",
        "00000007-0000-4000-8000-000000003424",
        "00000007-0000-4000-8000-000000003425"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-stationary-points-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003421",
        "00000007-0000-4000-8000-000000003422",
        "00000007-0000-4000-8000-000000003423",
        "00000007-0000-4000-8000-000000003425"
      ]
    },
    {
      leafKey: "R8-Q#344",
      code: "R8-Q",
      chapterCode: "R1",
      sectionCode: "R1.8",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003434",
        "00000007-0000-4000-8000-000000003435"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-integration-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003431",
        "00000007-0000-4000-8000-000000003432",
        "00000007-0000-4000-8000-000000003433",
        "00000007-0000-4000-8000-000000003435"
      ]
    },
    {
      leafKey: "R9-Q#345",
      code: "R9-Q",
      chapterCode: "R1",
      sectionCode: "R1.9",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003444",
        "00000007-0000-4000-8000-000000003445"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-substitution-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003441",
        "00000007-0000-4000-8000-000000003442",
        "00000007-0000-4000-8000-000000003443",
        "00000007-0000-4000-8000-000000003445"
      ]
    },
    {
      leafKey: "R10-Q#346",
      code: "R10-Q",
      chapterCode: "R1",
      sectionCode: "R1.10",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003454",
        "00000007-0000-4000-8000-000000003455"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "numeric"
      ],
      questionCount: 5,
      widgetKey: "revision-area-volume-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003451",
        "00000007-0000-4000-8000-000000003452",
        "00000007-0000-4000-8000-000000003453",
        "00000007-0000-4000-8000-000000003455"
      ]
    },
    {
      leafKey: "R11-Q#347",
      code: "R11-Q",
      chapterCode: "R1",
      sectionCode: "R1.11",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003464",
        "00000007-0000-4000-8000-000000003465"
      ],
      questionKinds: [
        "free-form-latex",
        "numeric",
        "mcq",
        "step-derivation",
        "free-form-latex"
      ],
      questionCount: 5,
      widgetKey: "revision-logarithms-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 5,
      nonMcqCount: 4,
      requiredNonMcqCount: 3,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003461",
        "00000007-0000-4000-8000-000000003462",
        "00000007-0000-4000-8000-000000003463",
        "00000007-0000-4000-8000-000000003465"
      ]
    },
    {
      leafKey: "R12-Q#348",
      code: "R12-Q",
      chapterCode: "R1",
      sectionCode: "R1.12",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "revision-remainder-theorem-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003471",
        "00000007-0000-4000-8000-000000003472",
        "00000007-0000-4000-8000-000000003473"
      ]
    },
    {
      leafKey: "R13-Q#349",
      code: "R13-Q",
      chapterCode: "R1",
      sectionCode: "R1.13",
      status: "exam-ready",
      questionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483"
      ],
      questionKinds: ["free-form-latex", "numeric", "mcq"],
      questionCount: 3,
      widgetKey: "revision-binomial-theorem-simulator",
      authoredOverlay: true,
      authoredReview: "R1 manual authored exam-quality pass",
      authoredQuestionCount: 3,
      nonMcqCount: 2,
      requiredNonMcqCount: 2,
      bossEligibleQuestionIds: [
        "00000007-0000-4000-8000-000000003481",
        "00000007-0000-4000-8000-000000003482",
        "00000007-0000-4000-8000-000000003483"
      ]
    }
  ]
};
