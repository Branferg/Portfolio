"use client";
import { motion } from "framer-motion";
import { useDarkMode } from "@/hooks/useDarkMode";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function DarkModeToggle() {
  const { dark, toggle } = useDarkMode();
  const reduced = useReducedMotion();

  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="relative w-10 h-10 flex items-center justify-center rounded-full
                 text-[var(--text-secondary)] hover:text-[var(--text-primary)]
                 hover:bg-[var(--bg-secondary)] transition-colors duration-200
                 focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
    >
      <motion.div
        key={dark ? "moon" : "sun"}
        initial={reduced ? false : { rotate: -90, scale: 0.5, opacity: 0 }}
        animate={{ rotate: 0, scale: 1, opacity: 1 }}
        transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
      >
        {dark ? (
          /* Sun icon */
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <circle cx="12" cy="12" r="5" />
            <path strokeLinecap="round" d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
          </svg>
        ) : (
          /* Moon icon */
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
          </svg>
        )}
      </motion.div>
    </button>
  );
}
