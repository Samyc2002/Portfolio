"use client";

import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

/**
 * Scroll-triggered reveal. Reduced-motion is handled in globals.css via
 * [data-reveal] so server and client markup stay identical.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  blur = true,
  once = true,
  amount = 0.2,
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y, filter: blur ? "blur(10px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** A line of text that masks up from below. Used in the hero. */
export function MaskLine({ children, delay = 0, className }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className || ""}`}>
      <motion.span
        data-reveal
        className="block"
        initial={{ y: "115%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}
