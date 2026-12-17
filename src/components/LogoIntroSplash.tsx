import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Cinematic logo + name intro reveal inspired by Danilo De Marco's loader:
 * Plays on every page load/refresh (and respects prefers-reduced-motion).
 * 1. Soft-Rounded MAH (CS1) + MUHAMMAD ABU HURAIRA rise cleanly out of overflow masks.
 * 2. Glacial Blue A-arch draws in smoothly.
 * 3. Scales smoothly forward and fades the curtain out to reveal the hero.
 */
export function LogoIntroSplash() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<'enter' | 'exit' | 'done'>('enter');

  useEffect(() => {
    if (phase === 'done') return;

    if (reduce) {
      const t = window.setTimeout(() => setPhase('done'), 250);
      return () => window.clearTimeout(t);
    }

    const exitTimer = window.setTimeout(() => setPhase('exit'), 980);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1580);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase, reduce]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'exit' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1b1c1e]"
        >
          {/* Mask container: logo rises out of the baseline */}
          <div className="overflow-hidden px-4 py-3">
            <motion.div
              initial={reduce ? { opacity: 0 } : { y: '105%', opacity: 0.9, scale: 0.96 }}
              animate={
                phase === 'exit'
                  ? reduce
                    ? { opacity: 0 }
                    : { y: '-6%', scale: 1.28, opacity: 0 }
                  : { y: '0%', scale: 1, opacity: 1 }
              }
              transition={{
                duration: phase === 'exit' ? 0.58 : 0.72,
                ease: EASE_OUT
              }}
              className="will-change-transform"
            >
              <svg
                viewBox="12 16 186 88"
                className="h-20 w-40 text-[#f5f5f5] sm:h-24 sm:w-48"
                fill="none"
              >
                <line
                  x1="103"
                  y1="29"
                  x2="103"
                  y2="94"
                  stroke="currentColor"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 22 94 L 22 44 C 22 22, 36 20, 44 35 L 56 61 C 62 74, 70 74, 77 61 L 91 35"
                  stroke="currentColor"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <motion.path
                  d="M 90 36 C 98 20, 110 21, 117 36 L 142 94"
                  stroke="#7CC4FA"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduce ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.6, delay: 0.22, ease: EASE_OUT }}
                />
                <line
                  x1="107"
                  y1="62"
                  x2="188"
                  y2="62"
                  stroke="currentColor"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                <line
                  x1="188"
                  y1="26"
                  x2="188"
                  y2="94"
                  stroke="currentColor"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                />
                <motion.circle
                  cx="156"
                  cy="31"
                  r="6"
                  fill="#7CC4FA"
                  initial={reduce ? false : { scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.35, delay: 0.45, ease: EASE_OUT }}
                />
              </svg>
            </motion.div>
          </div>

          <div className="mt-5 overflow-hidden">
            <motion.span
              initial={reduce ? { opacity: 0 } : { y: '105%', opacity: 0 }}
              animate={
                phase === 'exit'
                  ? { y: '-40%', opacity: 0 }
                  : { y: '0%', opacity: 0.78 }
              }
              transition={{
                duration: phase === 'exit' ? 0.45 : 0.65,
                delay: phase === 'exit' ? 0 : 0.16,
                ease: EASE_OUT
              }}
              className="block font-mono text-[11px] uppercase tracking-[0.28em] text-[#f5f5f5] will-change-transform"
            >
              MUHAMMAD ABU HURAIRA · LAHORE
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
