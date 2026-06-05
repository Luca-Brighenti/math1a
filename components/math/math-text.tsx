"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { studentFacingText } from "@/lib/content/displayCopy";
import { Math, MathBlock } from "./math";

interface MathTextProps {
  as?: "div" | "span";
  className?: string;
  inlineClassName?: string;
  text: string;
}

type MathToken =
  | {
      kind: "block";
      latex: string;
    }
  | {
      kind: "inline";
      latex: string;
    }
  | {
      kind: "text";
      value: string;
    };

const mathTokenPattern =
  /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\))/g;

export function MathText({
  as: Component = "span",
  className,
  inlineClassName,
  text
}: MathTextProps) {
  const tokens = React.useMemo(() => tokenizeMathText(studentFacingText(text)), [text]);

  return (
    <Component className={cn("whitespace-pre-wrap", className)}>
      {tokens.map((token, index) => {
        if (token.kind === "block") {
          return (
            <MathBlock
              className="my-2 bg-white"
              key={`${token.kind}-${index}`}
              latex={token.latex}
            />
          );
        }

        if (token.kind === "inline") {
          return (
            <Math
              className={inlineClassName}
              key={`${token.kind}-${index}`}
              latex={token.latex}
            />
          );
        }

        return (
          <React.Fragment key={`${token.kind}-${index}`}>{token.value}</React.Fragment>
        );
      })}
    </Component>
  );
}

export function tokenizeMathText(text: string): MathToken[] {
  const tokens: MathToken[] = [];
  let cursor = 0;

  for (const match of text.matchAll(mathTokenPattern)) {
    const raw = match[0];
    const index = match.index ?? 0;

    if (index > cursor) {
      tokens.push({ kind: "text", value: text.slice(cursor, index) });
    }

    if (raw.startsWith("$$") && raw.endsWith("$$")) {
      tokens.push({ kind: "block", latex: raw.slice(2, -2).trim() });
    } else if (raw.startsWith("\\[") && raw.endsWith("\\]")) {
      tokens.push({ kind: "block", latex: raw.slice(2, -2).trim() });
    } else if (raw.startsWith("\\(") && raw.endsWith("\\)")) {
      tokens.push({ kind: "inline", latex: raw.slice(2, -2).trim() });
    } else {
      tokens.push({ kind: "inline", latex: raw.slice(1, -1).trim() });
    }

    cursor = index + raw.length;
  }

  if (cursor < text.length) {
    tokens.push({ kind: "text", value: text.slice(cursor) });
  }

  return tokens.length > 0 ? tokens : [{ kind: "text", value: text }];
}
