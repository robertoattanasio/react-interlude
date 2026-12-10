import { useCallback, useMemo, useReducer } from "react";
import type { SyntheticEvent } from "react";

import { interludeReducer, interludeStateFor } from "../reducer/interlude-reducer.js";
import type { InterludeInitial, InterludeStatus, InterludeTiming } from "../types/interlude.js";
import { isInterludeReduced, useInterludeRelease } from "./use-interlude-release.js";
import { useInterludeWaiter } from "./use-interlude-waiter.js";

export const useInterludeTimeline = (initialStatus: InterludeInitial, timing: InterludeTiming) => {
  const [state, dispatch] = useReducer(interludeReducer, initialStatus, interludeStateFor);
  const { status, ready, cycle, once } = state;

  const waitCovered = useInterludeWaiter(state, status === "covered");
  const waitIdle = useInterludeWaiter(state, status === "idle");

  useInterludeRelease(state, dispatch, timing);

  const cover = useCallback(
    () => waitCovered(() => dispatch({ type: "cover", reduced: isInterludeReduced() })),
    [waitCovered],
  );

  const uncover = useCallback(() => waitIdle(() => dispatch({ type: "uncover" })), [waitIdle]);

  const done = useCallback(
    (event?: SyntheticEvent) => {
      if (event && event.target !== event.currentTarget) return;

      dispatch({ type: "done", status });
    },
    [status],
  );

  const timeline = useMemo(
    () => ({ ...interludeFlagsFor(status, ready, cycle), cover, uncover }),
    [status, ready, cycle, cover, uncover],
  );

  const onceTimeline = useMemo(
    () => ({ ...interludeFlagsFor(once.status, once.ready, once.cycle), cover, uncover }),
    [once, cover, uncover],
  );

  return { status, timeline, onceTimeline, done };
};

const interludeFlagsFor = (status: InterludeStatus, ready: boolean, cycle: number) => ({
  status,
  cycle,
  isIdle: status === "idle",
  isEntering: status === "entering",
  isCovered: status === "covered",
  isLeaving: status === "leaving",
  isReady: ready,
});
