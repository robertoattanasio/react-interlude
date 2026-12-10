import type { InterludeStatus } from "./interlude.js";

export type InterludeSnapshot = {
  status: InterludeStatus;
  ready: boolean;
  cycle: number;
};

export type InterludeState = InterludeSnapshot & {
  target: "covered" | "idle";
  once: InterludeSnapshot;
};

export type InterludeAction =
  | { type: "cover"; reduced: boolean }
  | { type: "leave"; reduced: boolean }
  | { type: "uncover" }
  | { type: "ready" }
  | { type: "done"; status: InterludeStatus };
