"use client";

import { Sigma } from "lucide-react";
import * as React from "react";
import { Math as InlineMath, MathBlock } from "@/components/math";
import { Button } from "@/components/ui/button";
import { WidgetFrame, useWidgetXp } from "../shared/widget-frame";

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
          <InlineMath latex={"\\operatorname{simplify}"} /> and numeric evaluation. Full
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
