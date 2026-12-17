import { useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export const SCROLL_SPRING = {
  stiffness: 130,
  damping: 24,
  mass: 0.35
} as const;

type ScrollZoomSectionProps = {
  children: ReactNode;
  id?: string;
  className?: string;
};

/**
 * Unified scroll-driven zoom & lift entrance for non-sticky sections.
 * Uses overflow-x-clip and GPU transform/opacity only.
 */
export function ScrollZoomSection({ children, id, className = '' }: ScrollZoomSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start 0.3']
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [32, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.55, 1]);

  return (
    <section ref={ref} id={id} className={`overflow-x-clip ${className}`}>
      <motion.div
        style={reduce ? undefined : { scale, y, opacity }}
        className="origin-top will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}

type SlideZoomRevealProps = {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right';
  delay?: number;
};

/**
 * Standardized masked directional slide + subtle zoom reveal for content blocks.
 */
export function SlideZoomReveal({
  children,
  className = '',
  direction = 'up',
  delay = 0
}: SlideZoomRevealProps) {
  const reduce = useReducedMotion();

  const initialOffset =
    direction === 'left'
      ? { x: -24, y: 0 }
      : direction === 'right'
        ? { x: 24, y: 0 }
        : { x: 0, y: 28 };

  return (
    <motion.div
      initial={
        reduce
          ? false
          : { opacity: 0, clipPath: 'inset(0 0 14% 0)', ...initialOffset }
      }
      whileInView={{ opacity: 1, clipPath: 'inset(0 0 0% 0)', x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.62, delay, ease: EASE_OUT }}
      className={`will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
}
