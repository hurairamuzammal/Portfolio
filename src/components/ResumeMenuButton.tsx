import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronUp, Download } from 'lucide-react';
import { PROFILE } from '../data/profile';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ResumeMenuButton() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className="relative inline-block pt-2"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 6, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_OUT }}
            className="absolute bottom-full left-0 z-40 w-72 pb-2.5"
          >
            <div
              role="menu"
              aria-label="Resume versions"
              className="rounded-2xl border border-white/15 bg-[#1b1c1e] p-2 text-[#f5f5f5] shadow-2xl"
            >
              {PROFILE.resumes.map((resume) => (
                <a
                  key={resume.href}
                  href={resume.href}
                  download
                  role="menuitem"
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-white/10"
                >
                  <div className="min-w-0">
                    <div className="truncate font-display text-sm font-semibold text-[#f5f5f5] transition-colors group-hover:text-[#65AFFF]">
                      {resume.label}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[10px] text-[#9c9fa6]">
                      {resume.subtitle}
                    </div>
                  </div>
                  <Download className="h-4 w-4 shrink-0 text-[#65AFFF] transition-transform duration-150 group-hover:translate-y-0.5" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#1b1c1e] px-4 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f5f5] shadow-md transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-0.5"
      >
        <Download className="h-3.5 w-3.5 text-[#65AFFF]" />
        <span>Resume</span>
        <ChevronUp
          className={`h-3.5 w-3.5 text-[#f5f5f5]/70 transition-transform duration-200 ${
            open ? 'rotate-180 text-[#65AFFF]' : ''
          }`}
        />
      </button>
    </div>
  );
}
