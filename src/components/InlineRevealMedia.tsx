import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type InlineRevealMediaProps = {
  /** One or more images/GIFs; when multiple are given, cycles like an editorial flipbook GIF */
  frames: readonly string[];
  alt?: string;
  /** Direction the clip-path wipes open from */
  from?: 'left' | 'right';
  /** Frame interval in ms when cycling multiple frames */
  intervalMs?: number;
  className?: string;
};

/**
 * Danilo De Marco-inspired inline media window embedded inside giant display typography.
 * Uses GPU-composited clip-path + transform (never animates width/height) to wipe open
 * smoothly on scroll, and optionally cycles frames like an animated editorial GIF.
 */
export function InlineRevealMedia({
  frames,
  alt = '',
  from = 'left',
  intervalMs = 950,
  className = ''
}: InlineRevealMediaProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { margin: '-12% 0px -12% 0px', amount: 0.35 });
  const reduce = useReducedMotion();
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    if (reduce || !inView || frames.length <= 1) return;
    const id = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [inView, reduce, frames.length, intervalMs]);

  const hiddenClip = from === 'left' ? 'inset(0 100% 0 0 round 8px)' : 'inset(0 0 0 100% round 8px)';
  const visibleClip = 'inset(0 0% 0 0 round 8px)';

  return (
    <span
      ref={ref}
      className={`relative inline-flex h-[0.78em] w-[1.42em] shrink-0 overflow-hidden rounded-lg align-middle ${className}`}
    >
      <motion.span
        initial={reduce ? false : { clipPath: hiddenClip, opacity: 0.4 }}
        animate={
          reduce
            ? { opacity: 1 }
            : inView
              ? { clipPath: visibleClip, opacity: 1 }
              : { clipPath: hiddenClip, opacity: 0.4 }
        }
        transition={{ duration: 0.65, ease: EASE_OUT }}
        className="relative block h-full w-full overflow-hidden rounded-lg border border-white/15 bg-[#111214] will-change-transform"
      >
        <motion.img
          src={frames[frameIndex]}
          alt={alt}
          aria-hidden={alt === '' ? true : undefined}
          loading="lazy"
          decoding="async"
          initial={reduce ? false : { scale: 1.12 }}
          animate={reduce ? { scale: 1 } : inView ? { scale: 1 } : { scale: 1.12 }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="h-full w-full object-cover will-change-transform"
        />
      </motion.span>
    </span>
  );
}
