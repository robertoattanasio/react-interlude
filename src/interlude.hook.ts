"use client";

import { useCallback, useContext, useEffect, useEffectEvent, useMemo, useReducer, useRef } from "react";
import type { ActionDispatch, SyntheticEvent } from "react";

import { INTERLUDE_CONTEXT, INTERLUDE_ONCE_CONTEXT } from "./interlude.constant.js";
import { interludeWait, isInterludeReduced } from "./interlude.helper.js";
import { interludeReducer, interludeStateFor } from "./interlude.reducer.js";
import type {
  InterludeAction,
  InterludeInitial,
  InterludeState,
  InterludeStatus,
  InterludeTimeline,
  InterludeTiming,
} from "./interlude.type.js";

export const useInterlude = (): InterludeTimeline => {
  const value = useContext(INTERLUDE_CONTEXT);

  if (!value) throw new Error("useInterlude must be used inside an Interlude.");

  return value;
};

export const useInterludeOnce = (): InterludeTimeline => {
  const value = useContext(INTERLUDE_ONCE_CONTEXT);

  if (!value) throw new Error("useInterludeOnce must be used inside an Interlude.");

  return value;
};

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

export const useInterludeRelease = (
  { status, target }: InterludeState,
  dispatch: ActionDispatch<[InterludeAction]>,
  { hold = 0, until }: InterludeTiming,
) => {
  const heldUntil = useRef(0);
  const isSettled = useRef(false);

  const startHold = useEffectEvent(() => {
    heldUntil.current = Date.now() + hold;
  });

  const waitUntil = useEffectEvent(async (signal: AbortSignal) => {
    await Promise.resolve();
    if (signal.aborted) return;

    if (!isSettled.current) {
      try {
        await until?.(signal);
      } catch (error) {
        if (!signal.aborted) window.reportError(error);
      }
    }

    if (signal.aborted) return;

    isSettled.current = true;
    dispatch({ type: "ready" });
  });

  useEffect(() => {
    if (status === "covered") startHold();
  }, [status]);

  useEffect(() => {
    if (status !== "covered" || target !== "idle") return;

    const controller = new AbortController();
    const { signal } = controller;

    const leave = async () => {
      await Promise.all([waitUntil(signal), interludeWait(heldUntil.current - Date.now(), signal)]);

      if (!signal.aborted) dispatch({ type: "leave", reduced: isInterludeReduced() });
    };

    void leave();

    return () => controller.abort();
  }, [status, target, dispatch]);
};

export const useInterludeWaiter = (state: InterludeState, isSettled: boolean) => {
  const waiters = useRef<(() => void)[]>([]);
  const isUnmounted = useRef(false);

  const resolveAll = useCallback(() => {
    for (const resolve of waiters.current.splice(0)) resolve();
  }, []);

  useEffect(() => {
    if (isSettled) resolveAll();
  }, [state, isSettled, resolveAll]);

  useEffect(() => {
    isUnmounted.current = false;

    return () => {
      isUnmounted.current = true;

      queueMicrotask(() => {
        if (isUnmounted.current) resolveAll();
      });
    };
  }, [resolveAll]);

  return useCallback(
    (run: () => void) =>
      new Promise<void>((resolve) => {
        if (isUnmounted.current) return resolve();

        waiters.current.push(resolve);
        run();
      }),
    [],
  );
};
