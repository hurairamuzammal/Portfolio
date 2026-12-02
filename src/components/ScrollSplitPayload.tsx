import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Parallax3DObject } from './Parallax3DObject';

const TELEMETRY_PILLS = [
  { label: '76.97% ScreenSpot', pos: 'left-[4%] top-[20%] md:left-[10%]', offset: [-16, 16] as [number, number] },
  { label: '0.887 ROC-AUC', pos: 'right-[4%] top-[24%] md:right-[10%]', offset: [18, -18] as [number, number] },
  { label: '22.8 KB Edge ML', pos: 'left-[5%] bottom-[16%] md:left-[14%]', offset: [14, -14] as [number, number] },
  { label: '32 KB C11 Daemon', pos: 'right-[5%] bottom-[18%] md:right-[13%]', offset: [-18, 14] as [number, number] }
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
  const pillOpacity = useTransform(smoothProgress, [0.16, 0.36, 0.78, 0.94], [0, 1, 1, 0.2]);
  const pillY1 = useTransform(smoothProgress, [0, 1], TELEMETRY_PILLS[0].offset);
  const pillY2 = useTransform(smoothProgress, [0, 1], TELEMETRY_PILLS[1].offset);
  const pillY3 = useTransform(smoothProgress, [0, 1], TELEMETRY_PILLS[2].offset);
  const pillY4 = useTransform(smoothProgress, [0, 1], TELEMETRY_PILLS[3].offset);
  const pillYs = [pillY1, pillY2, pillY3, pillY4];

  return (
    <div ref={containerRef} className="relative h-[145vh] w-full overflow-x-clip">
      <div className="sticky top-0 flex h-[100dvh] w-full items-center justify-center overflow-hidden">
        {/* Giant background kinetic word */}
        <motion.div
          aria-hidden="true"
          style={reduce ? undefined : { x: textX }}
          className="pointer-events-none select-none whitespace-nowrap font-display text-[21vw] font-bold uppercase leading-none tracking-[-0.05em] text-[#f5f5f5]/85 will-change-transform"
        >
          INTELLIGENCE · SYSTEMS ·
        </motion.div>

        {/* Telemetry callout pills */}
        {TELEMETRY_PILLS.map((pill, idx) => (
          <motion.div
            key={pill.label}
            style={reduce ? undefined : { opacity: pillOpacity, y: pillYs[idx] }}
            className={`pointer-events-none absolute z-20 hidden rounded-full border border-[#1b1c1e]/35 bg-[#f5f5f5]/95 px-4 py-1.5 font-mono text-xs font-medium tracking-tight text-[#1b1c1e] shadow-sm will-change-transform sm:block ${pill.pos}`}
          >
            {pill.label}
          </motion.div>
        ))}

        {/* Centered 3D Studio Render: Deep-Space AI Telemetry Probe */}
        <div className="relative z-10 w-[min(78vw,440px)] text-[#1b1c1e]">
          <Parallax3DObject
            src="/renders/space-probe.webp"
            alt="3D Deep-Space AI Telemetry Satellite"
            scrollProgress={scrollYProgress}
            showRings
            floatDistance={14}
            floatDuration={6.2}
            parallaxY={[36, -42]}
            parallaxRotate={[-9, 11]}
            parallaxScale={[0.88, 1.08]}
          />
        </div>
      </div>
    </div>
  );
}
