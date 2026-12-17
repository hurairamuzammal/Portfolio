import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const GOALS_PILLARS = [
  {
    index: '01',
    title: 'Grounded Local AI',
    detail: 'Private, deterministic models and dual-index RAG pipelines with strict refusal gates.'
  },
  {
    index: '02',
    title: 'Precision Fine-Tuning',
    detail: 'Three-stage VLM adaptation, LoRA, and critic-free GRPO reinforcement alignment.'
  },
  {
    index: '03',
    title: 'Native-Feel Flutter Apps',
    detail: '60 FPS cross-platform mobile and desktop interfaces running edge ML on-device.'
  }
] as const;

export function GoalsInterlude() {
  const containerRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  // 1:1 Lenis-driven GPU transforms (zero double-spring lag, zero drop-shadow repaints)
  const sculptureY = useTransform(scrollYProgress, [0, 0.55, 1], ['28vh', '-2vh', '-14vh']);
  const sculptureScale = useTransform(scrollYProgress, [0, 0.55, 1], [0.84, 1.04, 1.08]);
  const sculptureRotate = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const wordLeftX = useTransform(scrollYProgress, [0, 0.5, 1], ['4vw', '0vw', '-5vw']);
  const wordRightX = useTransform(scrollYProgress, [0, 0.5, 1], ['-4vw', '0vw', '5vw']);
  const wordOpacity = useTransform(scrollYProgress, [0.05, 0.35, 0.85, 1], [0.15, 0.95, 0.95, 0.25]);

  return (
    <section
      ref={containerRef}
      id="goals"
      className="relative z-20 overflow-x-clip border-b border-[var(--border)] bg-[var(--bg)] py-20 md:py-28"
    >
      <div className="editorial-container">
        <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]">
          <span>02.5 · NORTH STAR</span>
          <span className="text-[#7CC4FA]">CHROME CORE · GLASS PRECISION</span>
        </div>

        {/* Giant Split-Drift GOALS Display Word Opening Around Rising 3D Core */}
        <div className="relative my-8 flex min-h-[340px] items-center justify-center overflow-hidden py-8 sm:min-h-[440px] md:min-h-[520px]">
          <motion.div
            aria-hidden="true"
            style={reduce ? undefined : { opacity: wordOpacity }}
            className="pointer-events-none flex select-none items-center justify-center font-display text-[22vw] font-bold uppercase leading-[0.82] tracking-[-0.06em] text-[var(--fg)] md:text-[18vw]"
          >
            <motion.span
              style={reduce ? undefined : { x: wordLeftX }}
              className="inline-block will-change-transform"
            >
              GO
            </motion.span>
            <motion.span
              style={reduce ? undefined : { x: wordRightX }}
              className="inline-block will-change-transform"
            >
              ALS
            </motion.span>
          </motion.div>

          <motion.div
            style={
              reduce
                ? undefined
                : { y: sculptureY, scale: sculptureScale, rotate: sculptureRotate }
            }
            className="pointer-events-none absolute z-10 w-[min(74vw,430px)] will-change-transform"
          >
            <img
              src="/renders/chrome-neural-core.webp"
              alt="3D Liquid-Chrome Neural Core with Cobalt Glass Torus"
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-contain"
            />
          </motion.div>
        </div>

        {/* 3-Column Engineering Goals Strip */}
        <div className="grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-8 md:grid-cols-3 md:gap-8">
          {GOALS_PILLARS.map((pillar) => (
            <div key={pillar.index} className="group space-y-2">
              <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#65AFFF]">
                <span>{pillar.index}</span>
                <span className="h-[1px] w-6 bg-[#65AFFF]/50 transition-all duration-300 group-hover:w-10" />
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[var(--fg)] transition-colors duration-200 group-hover:text-[#65AFFF]">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--fg-muted)]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
