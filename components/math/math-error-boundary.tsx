"use client";

import * as React from "react";

interface MathErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
  /**
   * A stable value (typically the LaTeX source). The boundary only clears a
   * captured error when this value changes, so a failed render is not
   * retried on every unrelated re-render.
   */
  resetKey?: string;
}

interface MathErrorBoundaryState {
  hasError: boolean;
}

export class MathErrorBoundary extends React.Component<
  MathErrorBoundaryProps,
  MathErrorBoundaryState
> {
  state: MathErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): MathErrorBoundaryState {
    return { hasError: true };
  }

  componentDidUpdate(previousProps: MathErrorBoundaryProps) {
    if (previousProps.resetKey !== this.props.resetKey && this.state.hasError) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }

    return this.props.children;
  }
}
