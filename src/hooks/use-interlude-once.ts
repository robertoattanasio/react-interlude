"use client";

import { useContext } from "react";

import { INTERLUDE_ONCE_CONTEXT } from "../constants/interlude.js";
import type { InterludeTimeline } from "../types/interlude.js";

export const useInterludeOnce = (): InterludeTimeline => {
  const value = useContext(INTERLUDE_ONCE_CONTEXT);

  if (!value) throw new Error("useInterludeOnce must be used inside an Interlude.");

  return value;
};
