import { INTERLUDE_REDUCED_MOTION } from "./interlude.constant.js";

export const isInterludeReduced = () => window.matchMedia(INTERLUDE_REDUCED_MOTION).matches;

export const interludeWait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    const timer = window.setTimeout(resolve, ms);

    signal.addEventListener(
      "abort",
      () => {
        window.clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });
