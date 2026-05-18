declare module "react-katex" {
  import type { ComponentType, ReactNode } from "react";

  export interface KatexProps {
    children?: ReactNode;
    errorColor?: string;
    math?: string;
    renderError?: (error: unknown) => ReactNode;
  }

  export const InlineMath: ComponentType<KatexProps>;
  export const BlockMath: ComponentType<KatexProps>;
}
