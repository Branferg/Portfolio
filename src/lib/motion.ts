/**
 * Shared Framer Motion variants.
 * All variants respect prefers-reduced-motion via `custom` prop.
 */
import type { Variants } from "framer-motion";

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (reduced: boolean = false) => ({
    opacity: 1,
    y: 0,
    transition: reduced
      ? { duration: 0 }
      : { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  }),
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: (reduced: boolean = false) => ({
    opacity: 1,
    transition: reduced ? { duration: 0 } : { duration: 0.5, ease: "easeOut" },
  }),
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const slideIn: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: (reduced: boolean = false) => ({
    opacity: 1,
    x: 0,
    transition: reduced
      ? { duration: 0 }
      : { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  }),
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (reduced: boolean = false) => ({
    opacity: 1,
    scale: 1,
    transition: reduced
      ? { duration: 0 }
      : { duration: 0.4, ease: [0.34, 1.56, 0.64, 1] },
  }),
};

export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
};
