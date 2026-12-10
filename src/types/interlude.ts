import type { ComponentType, ReactNode, SyntheticEvent } from "react";

export type InterludeStatus = "idle" | "entering" | "covered" | "leaving";

export type InterludeInitial = "covered" | "idle";

export type InterludeCurtainProps = {
  interlude: {
    status: InterludeStatus;
    done: (event?: SyntheticEvent) => void;
  };
};

export type InterludeCurtain = ComponentType<InterludeCurtainProps>;

export type InterludeTiming = {
  hold?: number;
  until?: (signal: AbortSignal) => Promise<unknown>;
};

export type InterludeProps = InterludeTiming & {
  children?: ReactNode;
  curtain: InterludeCurtain;
  initialStatus?: InterludeInitial;
  persist?: boolean;
};

export type InterludeTimeline = {
  status: InterludeStatus;
  cycle: number;
  isIdle: boolean;
  isEntering: boolean;
  isCovered: boolean;
  isLeaving: boolean;
  isReady: boolean;
  cover: () => Promise<void>;
  uncover: () => Promise<void>;
};
