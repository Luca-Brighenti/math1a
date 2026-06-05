import type { Options } from "canvas-confetti";

interface LaunchConfettiOptions {
  reducedMotion: boolean;
  variant?: "quest" | "boss";
}

export async function launchConfetti({
  reducedMotion,
  variant = "quest"
}: LaunchConfettiOptions) {
  if (
    reducedMotion ||
    typeof window === "undefined" ||
    typeof document === "undefined"
  ) {
    return;
  }

  if (process.env.NODE_ENV === "test") {
    return;
  }

  if (!canUseCanvas()) {
    return;
  }

  try {
    const { default: confetti } = await import("canvas-confetti");
    const options: Options =
      variant === "boss"
        ? {
            colors: ["#F6C945", "#EF4444", "#FFFFFF"],
            disableForReducedMotion: true,
            origin: { y: 0.66 },
            particleCount: 110,
            scalar: 0.9,
            spread: 72,
            ticks: 120
          }
        : {
            colors: ["#F6C945", "#126B63", "#FFFFFF"],
            disableForReducedMotion: true,
            origin: { y: 0.62 },
            particleCount: 90,
            scalar: 0.85,
            spread: 64,
            ticks: 110
          };

    void confetti(options);
  } catch {
    // Celebration should never block the learning flow.
  }
}

function canUseCanvas() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("2d"));
  } catch {
    return false;
  }
}
