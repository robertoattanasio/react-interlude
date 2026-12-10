"use client";

import { useMemo } from "react";

import { INTERLUDE_CONTEXT, INTERLUDE_ONCE_CONTEXT } from "../constants/interlude.js";
import { useInterludeTimeline } from "../hooks/use-interlude-timeline.js";
import type { InterludeProps } from "../types/interlude.js";

export const Interlude = ({
  children,
  curtain: Curtain,
  initialStatus = "covered",
  hold,
  until,
  persist,
}: InterludeProps) => {
  const { status, timeline, onceTimeline, done } = useInterludeTimeline(initialStatus, { hold, until });

  const curtain = useMemo(
    () => (status === "idle" && !persist ? null : <Curtain interlude={{ status, done }} />),
    [Curtain, status, done, persist],
  );

  return (
    <INTERLUDE_CONTEXT value={timeline}>
      <INTERLUDE_ONCE_CONTEXT value={onceTimeline}>
        {curtain}
        {children}
      </INTERLUDE_ONCE_CONTEXT>
    </INTERLUDE_CONTEXT>
  );
};
