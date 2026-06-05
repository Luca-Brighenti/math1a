"use client";

import * as React from "react";
import { useSettingsStore } from "@/lib/state";

export function useReducedMotion() {
  const motionPreference = useSettingsStore((state) => state.settings.motionPreference);
  const [systemPrefersReduced, setSystemPrefersReduced] = React.useState(
    getSystemPrefersReduced
  );

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
      return;
    }

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");

    function updatePreference(event: MediaQueryListEvent) {
      setSystemPrefersReduced(event.matches);
    }

    query.addEventListener("change", updatePreference);
    return () => query.removeEventListener("change", updatePreference);
  }, []);

  return systemPrefersReduced || motionPreference === "reduced";
}

function getSystemPrefersReduced() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
