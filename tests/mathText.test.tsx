import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MathText, tokenizeMathText } from "@/components/math";

describe("MathText", () => {
  it("tokenizes inline and display math without losing surrounding text", () => {
    expect(tokenizeMathText("Use $a+b$ and $$c=d$$.")).toEqual([
      { kind: "text", value: "Use " },
      { kind: "inline", latex: "a+b" },
      { kind: "text", value: " and " },
      { kind: "block", latex: "c=d" },
      { kind: "text", value: "." }
    ]);
  });

  it("renders student-facing math instead of visible delimiter text", () => {
    const { container } = render(
      <MathText as="div" text={"The length is $\\|\\mathbf{x}\\|$."} />
    );

    expect(screen.getByText(/The length is/i)).toBeInTheDocument();
    expect(container.textContent).not.toContain("$\\|\\mathbf{x}\\|$");
    expect(container.querySelector(".katex")).not.toBeNull();
  });

  it("filters generated editorial labels from rendered lesson text", () => {
    const { container } = render(
      <MathText
        as="div"
        text="Treat the leaf as optional background for source logistics and back matter."
      />
    );

    expect(container.textContent).toContain(
      "Treat this idea as optional background for reference setup and reference material."
    );
    expect(container.textContent).not.toContain("leaf");
    expect(container.textContent).not.toContain("source logistics");
    expect(container.textContent).not.toContain("back matter");
  });
});
