
"use client";

import { motion, useScroll, useSpring } from "motion/react";

export function ReadingProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed inset-x-0 top-0 z-100 h-1 pointer-events-none"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <motion.div
        className="h-full w-full origin-center bg-accent"
        style={{ scaleX }}
      />
    </div>
  );
}
