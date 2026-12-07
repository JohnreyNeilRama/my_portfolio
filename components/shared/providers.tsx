"use client";

import { MotionConfig } from "motion/react";

// reducedMotion="user": visitors whose device asks for less motion
// get fades only, with no sliding or scaling.
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
