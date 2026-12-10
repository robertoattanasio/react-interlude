import type { InterludeInitial } from "../types/interlude.js";
import type { InterludeAction, InterludeSnapshot, InterludeState } from "../types/interlude-reducer.js";

export const interludeStateFor = (initialStatus: InterludeInitial): InterludeState => {
  const snapshot: InterludeSnapshot = {
    status: initialStatus,
    ready: initialStatus === "idle",
    cycle: initialStatus === "covered" ? 1 : 0,
  };

  return { ...snapshot, target: "idle", once: snapshot };
};

export const interludeReducer = (state: InterludeState, action: InterludeAction): InterludeState => {
  const next = interludeStepFor(state, action);

  if (next === state || state.once.status === "idle") return next;

  return { ...next, once: { status: next.status, ready: next.ready, cycle: next.cycle } };
};

const interludeStepFor = (state: InterludeState, action: InterludeAction): InterludeState => {
  switch (action.type) {
    case "cover": {
      const next: InterludeState = { ...state, target: "covered", ready: false };

      if (state.status === "covered" || state.status === "entering") return next;

      return { ...next, cycle: state.cycle + 1, status: action.reduced ? "covered" : "entering" };
    }
    case "uncover":
      return { ...state, target: "idle" };
    case "ready":
      return state.target === "idle" ? { ...state, ready: true } : state;
    case "leave":
      if (state.status !== "covered" || state.target !== "idle") return state;

      return { ...state, ready: true, status: action.reduced ? "idle" : "leaving" };
    case "done":
      if (action.status !== state.status) return state;
      if (state.status === "entering") return { ...state, status: "covered" };
      if (state.status === "leaving") return { ...state, status: "idle" };

      return state;
  }
};
