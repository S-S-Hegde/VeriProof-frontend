import { motion, useReducedMotion } from "framer-motion";

/**
 * ═══════════════════════════════════════════════════════════════
 * VERIPROOF — HIGH-PERFORMANCE CINEMATIC PAGE TRANSITION
 * ═══════════════════════════════════════════════════════════════
 * 100% GPU Composited with zero heavy filters or layout shifts.
 * Smoothly interpolates opacity and vertical elevation without
 * blocking Lenis scroll physics or user inputs.
 */

const pageVariants = {
  initial: {
    opacity: 0,
    y: 6,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.16,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    transition: {
      duration: 0.08,
      ease: [0.4, 0, 1, 1],
    },
  },
};

const reducedVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.12 } },
  exit: { opacity: 0, transition: { duration: 0.08 } },
};

export default function PageTransition({ children }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={shouldReduceMotion ? reducedVariants : pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{
        width: "100%",
        minHeight: "100%",
        willChange: "transform, opacity",
        transform: "translate3d(0, 0, 0)",
        backfaceVisibility: "hidden",
      }}
      className="page-transition-wrapper flex flex-col flex-1"
    >
      {children}
    </motion.div>
  );
}
