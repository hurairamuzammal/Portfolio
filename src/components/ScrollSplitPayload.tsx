import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Parallax3DObject } from './Parallax3DObject';

const TELEMETRY_PILLS = [
  {
    label: '01 · Model Fine-Tuning (LoRA · GRPO · VLMs)',
    pos: 'left-[4%] top-[20%] md:left-[8%]',
    offset: [-24, 14] as [number, number],
    xOffset: [-32, 0] as [number, number]
  },
  {
    label: '02 · Autonomous AI Systems & RAG',
    pos: 'right-[4%] top-[24%] md:right-[8%]',
    offset: [22, -16] as [number, number],
    xOffset: [32, 0] as [number, number]
  },
  {
    label: '03 · Flutter Cross-Platform Apps',
    pos: 'left-[5%] bottom-[16%] md:left-[10%]',
    offset: [18, -14] as [number, number],
    xOffset: [-26, 0] as [number, number]
  },
  {
    label: '04 · Full-Stack APIs & Edge ML',
    pos: 'right-[5%] bottom-[18%] md:right-[10%]',
    offset: [-20, 14] as [number, number],
    xOffset: [26, 0] as [number, number]
  }
];

export function ScrollSplitPayload() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35
  });

  // Kinetic background text glides horizontally across the band
  const textX = useTransform(smoothProgress, [0, 1], ['22%', '-30%']);
  const pillOpacity = useTransform(smoothProgress, [0.14, 0.34, 0.78, 0.94], [0, 1, 1, 0.2]);
  const pillScale = useTransform(smoothProgress, [0.14, 0.42, 0.85], [0.9, 1, 0.96]);
  const pillY1 = useTransform(smoothProgress, [0, 1], TELEMETRY_PILLS[0].offset);
  const pillY2 = useTransform(smoothProgress, [0, 1], TELEMETRY_PILLS[1].offset);
  const pillY3 = useTransform(smoothProgress, [0, 1], TELEMETRY_PILLS[2].offset);
  const pillY4 = useTransform(smoothProgress, [0, 1], TELEMETRY_PILLS[3].offset);
  const pillX1 = useTransform(smoothProgress, [0.14, 0.48], TELEMETRY_PILLS[0].xOffset);
  const pillX2 = useTransform(smoothProgress, [0.14, 0.48], TELEMETRY_PILLS[1].xOffset);
  const pillX3 = useTransform(smoothProgress, [0.14, 0.48], TELEMETRY_PILLS[2].xOffset);
  const pillX4 = useTransform(smoothProgress, [0.14, 0.48], TELEMETRY_PILLS[3].xOffset);
  const pillYs = [pillY1, pillY2, pillY3, pillY4];
  const pillXs = [pillX1, pillX2, pillX3, pillX4];

  return (
    <div ref={containerRef} className="relative h-[145vh] w-full overflow-x-clip">
      <div className="sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden">
        {/* Giant background kinetic word */}
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { x: textX }}
          className="pointer-events-none select-none whitespace-nowrap font-display text-[21vw] font-bold uppercase leading-none tracking-[-0.05em] text-[#f5f5f5]/85 will-change-transform"
        >
          AI SYSTEMS · FINE-TUNING · FLUTTER ·
        </motion.div>

        {/* Scroll-reactive capability callout pills */}
        {TELEMETRY_PILLS.map((pill, idx) => (
          <motion.div
            key={pill.label}
            style={
              reduce
                ? undefined
                : { opacity: pillOpacity, scale: pillScale, x: pillXs[idx], y: pillYs[idx] }
            }
            className={`pointer-events-none absolute z-20 hidden rounded-full border border-[#1b1c1e]/35 bg-[#f5f5f5]/95 px-4 py-1.5 font-mono text-xs font-medium tracking-tight text-[#1b1c1e] shadow-sm will-change-transform sm:block ${pill.pos}`}
          >
            {pill.label}
          </motion.div>
        ))}

        {/* Centered 3D Studio Render: Cracked Obsidian AI Capsule Rising From Bottom */}
        <div className="relative z-10 w-[min(82vw,470px)] text-[#1b1c1e]">
          <Parallax3DObject
            src="/renders/obsidian-ai-capsule.webp"
            alt="3D Cracked Obsidian AI Capsule Blooming Chrome Crystals"
            scrollProgress={scrollYProgress}
            showRings={false}
            floatDistance={12}
            floatDuration={6.2}
            parallaxY={['46vh', '-8vh']}
            parallaxRotate={[-14, 8]}
            parallaxScale={[0.8, 1.12]}
          />
        </div>
      </div>
    </div>
  );
}
