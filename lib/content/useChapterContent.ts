"use client";

import * as React from "react";
import type { ChapterContentBundle } from "./types";
import { loadChapterContentBundle } from "./chapterBundles/index";

export interface ChapterContentState {
  bundle: ChapterContentBundle | null;
  error: string;
  loading: boolean;
}

interface InternalChapterContentState extends ChapterContentState {
  chapterCode: string;
}

export function useChapterContent(chapterCode: string | null): ChapterContentState {
  const [state, setState] = React.useState<InternalChapterContentState>({
    bundle: null,
    chapterCode: "",
    error: "",
    loading: true
  });

  React.useEffect(() => {
    let cancelled = false;

    if (!chapterCode) {
      return () => {
        cancelled = true;
      };
    }

    loadChapterContentBundle(chapterCode)
      .then((bundle) => {
        if (!cancelled) {
          setState({ bundle, chapterCode, error: "", loading: false });
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setState({
            bundle: null,
            chapterCode,
            error: error instanceof Error ? error.message : "Could not load chapter.",
            loading: false
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [chapterCode]);

  if (!chapterCode) {
    return { bundle: null, error: "", loading: false };
  }

  if (state.chapterCode !== chapterCode) {
    return { bundle: null, error: "", loading: true };
  }

  return {
    bundle: state.bundle,
    error: state.error,
    loading: state.loading
  };
}
