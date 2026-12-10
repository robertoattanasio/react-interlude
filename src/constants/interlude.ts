import { createContext } from "react";

import type { InterludeTimeline } from "../types/interlude.js";

export const INTERLUDE_CONTEXT = createContext<InterludeTimeline | null>(null);

export const INTERLUDE_ONCE_CONTEXT = createContext<InterludeTimeline | null>(null);

export const INTERLUDE_REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
