import React from "react";
import { motion, useScroll, useSpring } from "motion/react";

/**
 * ScrollProgressBar
 * A subtle, horizontal scroll progress bar pinned to the top of the viewport.
 * Uses Framer Motion's useScroll & useSpring for fluid, spring-damped updates
 * giving users immediate orientation on long-form product pages.
 */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] z-[100] pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#FE3C5B] via-[#ff6b7d] to-[#FE3C5B] shadow-[0_1px_8px_rgba(254,60,91,0.5)]"
      />
    </div>
  );
};
