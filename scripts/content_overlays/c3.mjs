function overlay({
  conclusionMarkdown,
  lessonBodyLatex,
  lessonBodyMarkdown,
  lessonTitle,
  promptMarkdown,
  stepsMarkdown,
  workedExampleTitle
}) {
  return {
    lessonBodyLatex,
    lessonBodyMarkdown,
    lessonTitle,
    reviewStatus: "C3 manual authored exam-quality pass",
    workedExample: {
      conclusionMarkdown,
      promptMarkdown,
      stepsMarkdown,
      title: workedExampleTitle
    }
  };
}

export const C3_AUTHORED_OVERLAYS = {
  "C3.1-H#195": overlay({
    lessonTitle: "C3.1 Combining Continuous Functions",
    lessonBodyLatex:
      "f,g\\text{ continuous at }a\\Rightarrow f+g,\\ f-g,\\ fg\\text{ continuous at }a",
    lessonBodyMarkdown:
      "Continuity is stable under the main algebraic operations. If $f$ and $g$ are continuous at $a$, then\n\n$$f+g,\\qquad f-g,\\qquad fg$$\n\nare continuous at $a$. The quotient $f/g$ is continuous at $a$ when $g(a)\\ne0$. Composition has its own hypothesis: if $f$ is continuous at $a$ and $g$ is continuous at $f(a)$, then $g\\circ f$ is continuous at $a$.",
    workedExampleTitle: "Prove a quotient is continuous",
    promptMarkdown: "Explain why $r(x)=\\frac{x^2+1}{x-2}$ is continuous at $x=1$.",
    stepsMarkdown: [
      "Both $x^2+1$ and $x-2$ are polynomials, so they are continuous at $1$.",
      "The denominator value is $1-2=-1$, which is non-zero.",
      "The quotient rule for continuous functions applies."
    ],
    conclusionMarkdown:
      "Therefore $r$ is continuous at $1$. The same argument would fail at $x=2$."
  }),

  "C3.1-C#196": overlay({
    lessonTitle: "C3.1 Classifying Continuity of Combined Functions",
    lessonBodyLatex: "\\lim_{x\\to0^-}f(x)=f(0)=\\lim_{x\\to0^+}f(x)",
    lessonBodyMarkdown:
      "For combined and piecewise functions, use the theorem when the function is built from known continuous pieces, but check joins separately. At a join point $a$, continuity requires\n\n$$\\lim_{x\\to a^-}f(x)=f(a)=\\lim_{x\\to a^+}f(x).$$\n\nThis is the common exam move for split functions.",
    workedExampleTitle: "Match a piecewise join",
    promptMarkdown:
      "Let $f(x)=e^{ax+b}$ for $x\\ge0$ and $f(x)=\\cos x$ for $x<0$. Find the condition for continuity at $0$.",
    stepsMarkdown: [
      "The left-hand limit is $\\lim_{x\\to0^-}\\cos x=1$.",
      "The value and right-hand limit are both $e^b$.",
      "Continuity at $0$ requires $e^b=1$."
    ],
    conclusionMarkdown: "The condition is $b=0$. There is no restriction on $a$."
  }),

  "C3.2-D#197": overlay({
    lessonTitle: "C3.2 Continuity on Open and Closed Intervals",
    lessonBodyLatex: "\\lim_{x\\to a^+}f(x)=f(a),\\qquad \\lim_{x\\to b^-}f(x)=f(b)",
    lessonBodyMarkdown:
      "Continuity on an open interval means continuity at every point inside the interval. For a closed interval $[a,b]$, endpoints are checked one-sidedly:\n\n$$\\lim_{x\\to a^+}f(x)=f(a),\\qquad \\lim_{x\\to b^-}f(x)=f(b).$$\n\nThus $f$ is continuous on $[a,b]$ when it is continuous on $(a,b)$ and continuous from the correct side at both endpoints.",
    workedExampleTitle: "Check endpoint continuity",
    promptMarkdown:
      "State the endpoint condition at the left endpoint $a$ for continuity on $[a,b]$.",
    stepsMarkdown: [
      "At the left endpoint, the interval only approaches from the right.",
      "Use the right-hand limit $x\\to a^+$.",
      "Compare that limit with the actual endpoint value $f(a)$."
    ],
    conclusionMarkdown: "The required condition is $\\lim_{x\\to a^+}f(x)=f(a)$."
  }),

  "C3.2-C#198": overlay({
    lessonTitle: "C3.2 Worked Interval Continuity Checks",
    lessonBodyLatex: "\\frac{x^2-16}{x-4}=x+4\\quad(x\\ne4)",
    lessonBodyMarkdown:
      "Interval-continuity questions combine domain restrictions with join checks. If a formula is changed at one point, compute the limiting value from nearby points and choose the defined value to match it when possible.",
    workedExampleTitle: "Choose a removable value",
    promptMarkdown:
      "Let $f(x)=\\frac{x^2-16}{x-4}$ for $x\\ne4$ and $f(4)=k$. Find $k$ so that $f$ is continuous everywhere.",
    stepsMarkdown: [
      "For $x\\ne4$, factor and cancel: $\\frac{x^2-16}{x-4}=x+4$.",
      "The limit as $x\\to4$ is $8$.",
      "Continuity requires $f(4)=8$."
    ],
    conclusionMarkdown: "Choose $k=8$."
  }),

  "C3.3-H#199": overlay({
    lessonTitle: "C3.3 Intermediate Value Theorem",
    lessonBodyLatex:
      "f\\text{ continuous on }[a,b],\\ z\\text{ between }f(a)\\text{ and }f(b)\\Rightarrow \\exists c\\in[a,b]:f(c)=z",
    lessonBodyMarkdown:
      "The intermediate value theorem says that a continuous function on a closed interval takes every value between its endpoint values. Formally, if $f$ is continuous on $[a,b]$ and $z$ lies between $f(a)$ and $f(b)$, then\n\n$$\\exists c\\in[a,b]\\quad\\text{such that}\\quad f(c)=z.$$\n\nFor root-existence questions, set $z=0$ and look for opposite signs at the endpoints.",
    workedExampleTitle: "Use IVT to guarantee a root",
    promptMarkdown: "Show that $f(x)=x^3-5x+3$ has a zero in $[0,1]$.",
    stepsMarkdown: [
      "The polynomial $f$ is continuous on $[0,1]$.",
      "Compute $f(0)=3$ and $f(1)=-1$.",
      "Since $0$ lies between $3$ and $-1$, IVT applies."
    ],
    conclusionMarkdown: "There is at least one $c\\in[0,1]$ with $f(c)=0$."
  }),

  "C3.3-C#200": overlay({
    lessonTitle: "C3.3 Existence and Location Examples",
    lessonBodyLatex: "F(x)=e^{2x}-\\sin x-4",
    lessonBodyMarkdown:
      "To prove an equation has a solution, move all terms to one side and apply IVT to the new continuous function. The notes' model is\n\n$$F(x)=e^{2x}-\\sin x-4.$$\n\nIf $F$ changes sign on a closed interval, then the original equation has a solution inside that interval.",
    workedExampleTitle: "Convert an equation into an IVT problem",
    promptMarkdown: "Show that $e^{2x}=\\sin x+4$ has a positive solution.",
    stepsMarkdown: [
      "Define $F(x)=e^{2x}-\\sin x-4$.",
      "Compute $F(0)=-3$.",
      "Compute $F(\\pi/2)=e^{\\pi}-5$, which is positive."
    ],
    conclusionMarkdown:
      "By IVT, some $c\\in(0,\\pi/2)$ satisfies $F(c)=0$, so $e^{2c}=\\sin c+4$."
  }),

  "C3.4-H#201": overlay({
    lessonTitle: "C3.4 Maximum-Minimum Theorem and Boundedness",
    lessonBodyLatex:
      "\\exists c,d\\in[a,b]\\quad\\text{such that}\\quad f(c)\\le f(x)\\le f(d)",
    lessonBodyMarkdown:
      "The maximum-minimum theorem gives existence, not a recipe for finding the points. If $f$ is continuous on a closed interval $[a,b]$, then $f$ attains both an absolute minimum and an absolute maximum:\n\n$$\\exists c,d\\in[a,b]\\quad\\text{such that}\\quad f(c)\\le f(x)\\le f(d)\\quad\\text{for all }x\\in[a,b].$$\n\nA corollary is that every continuous function on a closed interval is bounded.",
    workedExampleTitle: "Check the theorem hypotheses",
    promptMarkdown:
      "Why does $f(x)=\\sin(e^x)+2\\ln(x)/(x-1)$ attain a maximum and minimum on $[2,4]$?",
    stepsMarkdown: [
      "Each building block is continuous where it is defined.",
      "On $[2,4]$, the denominator $x-1$ is never zero and $\\ln x$ is defined.",
      "The interval $[2,4]$ is closed and bounded."
    ],
    conclusionMarkdown:
      "The maximum-minimum theorem guarantees both absolute extrema on $[2,4]$."
  }),

  "C3.4-C#202": overlay({
    lessonTitle: "C3.4 Worked Extrema and Hypothesis Checks",
    lessonBodyLatex: "f(x)=x^2-10x+16",
    lessonBodyMarkdown:
      "Worked extrema questions in C3 focus on whether the theorem guarantees existence and on simple cases where the graph is easy to read. Hypotheses matter: continuity alone on an open interval does not force a maximum or minimum to be attained.",
    workedExampleTitle: "Find extrema from a parabola",
    promptMarkdown:
      "Find the absolute minimum and maximum values of $f(x)=x^2-10x+16$ on $[1,10]$.",
    stepsMarkdown: [
      "Rewrite $f(x)=(x-5)^2-9$, so the vertex is at $x=5$.",
      "The minimum value is $f(5)=-9$.",
      "Check endpoints: $f(1)=7$ and $f(10)=16$."
    ],
    conclusionMarkdown:
      "The absolute minimum value is $-9$ and the absolute maximum value is $16$."
  }),

  "C3.P-Q#203": overlay({
    lessonTitle: "C3.P Chapter 3 Exam Practice Checklist",
    lessonBodyLatex: "\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}",
    lessonBodyMarkdown:
      "C3 practice is theorem-driven. The reliable workflow is\n\n$$\\text{hypotheses}\\to\\text{theorem}\\to\\text{conclusion}.$$\n\nCheck continuity, interval type, endpoint values, and domain first. Then name the theorem: combination rule, interval-continuity definition, IVT, maximum-minimum theorem, or boundedness corollary. Only then write the guaranteed conclusion.",
    workedExampleTitle: "Choose the theorem",
    promptMarkdown:
      "You know $f$ is continuous on $[a,b]$ and $f(a)<0<f(b)$. Which theorem proves a root exists?",
    stepsMarkdown: [
      "The interval is closed.",
      "The function is continuous on the interval.",
      "$0$ lies between the endpoint values."
    ],
    conclusionMarkdown: "Use IVT to conclude that some $c\\in[a,b]$ satisfies $f(c)=0$."
  })
};
