"use client";

import * as React from "react";

interface MathErrorBoundaryProps {
  children: React.ReactNode;
  fallback: React.ReactNode;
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
    if (previousProps.children !== this.props.children && this.state.hasError) {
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
