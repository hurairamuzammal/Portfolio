import { useEffect, useRef, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router';
import Lenis from 'lenis';

let activeLenis: Lenis | null = null;

type ScrollOptions = {
  offset?: number;
  immediate?: boolean;
  duration?: number;
};

/**
 * Scroll smoothly via the active Lenis instance (or native fallback).
 * Supports numeric positions, 'bottom', or CSS selectors like '#process'.
 */
export function scrollToTarget(
  target: string | number,
  options: ScrollOptions = {}
) {
  const { offset = -64, immediate = false, duration = 0.95 } = options;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const useImmediate = immediate || reduceMotion;

  const scrollNumber = (top: number) => {
    if (activeLenis && !useImmediate) {
      activeLenis.scrollTo(top, { duration });
    } else if (activeLenis && useImmediate) {
      activeLenis.scrollTo(top, { immediate: true });
    } else {
      window.scrollTo({ top, left: 0, behavior: useImmediate ? 'auto' : 'smooth' });
    }
  };

  if (typeof target === 'number') {
    scrollNumber(target);
    return;
  }

  if (target === 'bottom') {
    const bottomY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    scrollNumber(bottomY);
    return;
  }

  const el = document.querySelector<HTMLElement>(target);
  if (!el) return;

  if (activeLenis) {
    activeLenis.scrollTo(el, {
      offset,
      duration: useImmediate ? 0 : duration,
      immediate: useImmediate
    });
  } else {
    const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
    window.scrollTo({ top, left: 0, behavior: useImmediate ? 'auto' : 'smooth' });
  }
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 0.85,
      wheelMultiplier: 1.12,
      smoothWheel: true,
      easing: (t) => 1 - Math.pow(1 - t, 4)
    });

    lenisRef.current = lenis;
    activeLenis = lenis;
    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      activeLenis = null;
    };
  }, []);

  useEffect(() => {
    const state = location.state as { scrollTo?: string } | null;
    const targetSection = state?.scrollTo;

    if (targetSection) {
      let raf1 = 0;
      let raf2 = 0;
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          if (targetSection === 'contact') {
            scrollToTarget('bottom');
          } else {
            scrollToTarget(`#${targetSection}`, {
              offset: targetSection === 'process' ? -12 : -72
            });
          }
          navigate(location.pathname, { replace: true, state: null });
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    scrollToTarget(0, { immediate: true });
  }, [location.pathname, location.state, navigate]);

  return <>{children}</>;
}
