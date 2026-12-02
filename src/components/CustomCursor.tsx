import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const rawScale = useMotionValue(1);
  const rawOpacity = useMotionValue(0);

  const x = useSpring(rawX, { stiffness: 950, damping: 48, mass: 0.08 });
  const y = useSpring(rawY, { stiffness: 950, damping: 48, mass: 0.08 });
  const scale = useSpring(rawScale, { stiffness: 480, damping: 30, mass: 0.15 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return;

    setEnabled(true);
    document.documentElement.classList.add('custom-cursor-active');
    let isHovered = false;

    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX - 6);
      rawY.set(e.clientY - 6);
      rawOpacity.set(1);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      const next = Boolean(target?.closest('a, button, [role="button"], input, select'));
      if (next !== isHovered) {
        isHovered = next;
        rawScale.set(next ? 2.6 : 1);
      }
    };

    const onLeave = () => {
      rawOpacity.set(0);
    };

    const onEnter = () => {
      rawOpacity.set(1);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
    };
  }, [rawX, rawY, rawScale, rawOpacity]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, scale, opacity: rawOpacity }}
      className="pointer-events-none fixed left-0 top-0 z-[90] h-3 w-3 rounded-full bg-white mix-blend-difference will-change-transform"
    />
  );
}
