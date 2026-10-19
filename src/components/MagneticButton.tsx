import React, { useRef, useState } from "react";
import { motion } from "motion/react";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  id?: string;
  ariaLabel?: string;
  strength?: number; // Distance multiplier (default 0.3)
  as?: "button" | "a" | "div";
}

/**
 * MagneticButton
 * Creates a tactile, high-end magnetic pull effect on hover using Framer Motion.
 * Tracks cursor offset from the element center and springs toward it,
 * resetting smoothly on mouse leave.
 */
export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = "",
  onClick,
  href,
  target,
  rel,
  id,
  ariaLabel,
  strength = 0.28,
  as = "button",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = (clientX - centerX) * strength;
    const distanceY = (clientY - centerY) * strength;

    setPosition({ x: distanceX, y: distanceY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const springConfig = {
    type: "spring" as const,
    stiffness: 150,
    damping: 14,
    mass: 0.12,
  };

  const content = (
    <motion.div
      animate={{ x: position.x * 0.4, y: position.y * 0.4 }}
      transition={springConfig}
      className="flex items-center justify-center gap-2 w-full h-full pointer-events-none"
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ x: position.x, y: position.y }}
        transition={springConfig}
        className="inline-block"
      >
        <a
          href={href}
          target={target}
          rel={rel}
          id={id}
          aria-label={ariaLabel}
          onClick={onClick}
          className={className}
        >
          {content}
        </a>
      </motion.div>
    );
  }

  if (as === "div") {
    return (
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={{ x: position.x, y: position.y }}
        transition={springConfig}
        onClick={onClick}
        id={id}
        aria-label={ariaLabel}
        className={`cursor-pointer ${className}`}
      >
        {content}
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={springConfig}
      className="inline-block"
    >
      <button
        type="button"
        id={id}
        aria-label={ariaLabel}
        onClick={onClick}
        className={className}
      >
        {content}
      </button>
    </motion.div>
  );
};
