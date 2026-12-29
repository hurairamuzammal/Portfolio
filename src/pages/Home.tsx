import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail
} from 'lucide-react';
import { Parallax3DObject } from '../components/Parallax3DObject';
import { ScrollSplitPayload } from '../components/ScrollSplitPayload';
import { EditorialButton } from '../components/EditorialButton';
import { InlineRevealMedia } from '../components/InlineRevealMedia';
import { ProjectCardHeader, ProjectCardVisual } from '../components/ProjectCardVisual';
import { ResumeMenuButton } from '../components/ResumeMenuButton';
import { BrandMark } from '../components/BrandMark';
import { GoalsInterlude } from '../components/GoalsInterlude';
import { HowIWorkSection } from '../components/HowIWorkSection';
import { LiveClock } from '../components/LiveClock';
import { ScrollZoomSection, SlideZoomReveal } from '../components/ScrollStage';
import { SectionHeader } from '../components/SectionHeader';
import { scrollToTarget } from '../components/SmoothScrollProvider';
import { TechStackSection } from '../components/TechStackSection';
import { CERTIFICATIONS, EXPERIENCES, PROFILE } from '../data/profile';
import { FEATURED_PROJECTS, PROJECTS } from '../data/projects';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const HERO_CYCLES = [
  'AI MODELS',
  'AI AGENTS',
  'RAG SYSTEMS',
  'FLUTTER APPS',
  'FULL-STACK AI'
] as const;

const MANIFESTO_AI_FRAMES = [
  '/renders/obsidian-ai-capsule.webp',
  '/renders/chrome-neural-core.webp',
  '/portrait-bw.webp?v=4'
] as const;

const MANIFESTO_APP_FRAMES = [
  '/projects/notlyfe/banner.webp',
  '/projects/fieldquote/app-mockup.webp',
  '/projects/lumen/screen-month.webp'
] as const;

const COL_LEFT = FEATURED_PROJECTS.filter((_, i) => i % 3 === 0);
const COL_MID = FEATURED_PROJECTS.filter((_, i) => i % 3 === 1);
const COL_RIGHT = FEATURED_PROJECTS.filter((_, i) => i % 3 === 2);

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const worksRef = useRef<HTMLDivElement>(null);
  const experienceRef = useRef<HTMLDivElement>(null);
  const footerTrackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const [cycleIndex, setCycleIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Pointer-driven 3D tilt for hero visual stage (zero React re-renders)
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 24, mass: 0.3 });
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 24, mass: 0.3 });

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % HERO_CYCLES.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [reduce]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawTiltY.set(nx * 8);
    rawTiltX.set(-ny * 5);
  };

  const handleHeroPointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end end']
  });

  const { scrollYProgress: manifestoScroll } = useScroll({
    target: manifestoRef,
    offset: ['start end', 'end start']
  });

  const { scrollYProgress: worksScroll } = useScroll({
    target: worksRef,
    offset: ['start end', 'end start']
  });

  const { scrollYProgress: expScroll } = useScroll({
    target: experienceRef,
    offset: ['start 0.75', 'end 0.65']
  });

  const { scrollYProgress: footerScroll } = useScroll({
    target: footerTrackRef,
    offset: ['start end', 'end end']
  });

  // Smooth spring-damped scroll progress for ultra-fluid 60/120fps hero choreography
  const smoothHeroScroll = useSpring(heroScroll, {
    stiffness: 140,
    damping: 26,
    mass: 0.18
  });

  // Sticky 210vh Editorial Portrait Hero Choreography:
  // 0.00 -> 0.05: Centered monochrome portrait cutout overlapping giant "M. Abu Huraira" backdrop + floating pills
  // 0.05 -> 0.52: Backdrop & pills fade out while portrait glides smoothly right and headline rises on the left
  // 0.52 -> 1.00: Balanced composition holds, then softly yields to Manifesto
  const heroPortraitX = useTransform(smoothHeroScroll, [0.04, 0.52], ['0vw', '22vw']);
  const heroPortraitScale = useTransform(smoothHeroScroll, [0.04, 0.52, 1], [1.0, 0.94, 0.9]);
  const heroBackdropOpacity = useTransform(smoothHeroScroll, [0.02, 0.24], [1, 0]);
  const heroBackdropY = useTransform(smoothHeroScroll, [0, 0.3], [0, -36]);
  const heroBackdropScale = useTransform(smoothHeroScroll, [0, 0.3], [1, 0.96]);

  const heroTextOpacity = useTransform(smoothHeroScroll, [0.16, 0.46, 0.9, 1], [0, 1, 1, 0.4]);
  const heroTextY = useTransform(smoothHeroScroll, [0.16, 0.48], [44, 0]);
  const heroCueOpacity = useTransform(smoothHeroScroll, [0, 0.16], [1, 0]);

  const portraitY = useTransform(manifestoScroll, [0, 1], [32, -32]);
  const portraitScale = useTransform(manifestoScroll, [0, 0.5, 1], [0.96, 1.02, 0.99]);
  const manifestoTextX = useTransform(manifestoScroll, [0, 1], [-10, 10]);
  const portraitPillLeftY = useTransform(manifestoScroll, [0, 1], [20, -20]);
  const portraitPillRightY = useTransform(manifestoScroll, [0, 1], [-16, 18]);

  const col1Y = useTransform(worksScroll, [0, 1], [20, -20]);
  const col2Y = useTransform(worksScroll, [0, 1], [-16, 18]);
  const col3Y = useTransform(worksScroll, [0, 1], [24, -22]);

  const expSpineScaleY = expScroll;

  const pageCurtainScale = useTransform(footerScroll, [0, 1], [1, 0.945]);
  const pageCurtainY = useTransform(footerScroll, [0, 1], [0, -16]);
  const footerZoomScale = useTransform(footerScroll, [0, 1], [0.92, 1]);
  const footerLiftY = useTransform(footerScroll, [0, 1], [64, 0]);
  const footerRevealOpacity = useTransform(footerScroll, [0, 0.75, 1], [0.25, 0.95, 1]);
  const footerHeadlineY = useTransform(footerScroll, [0, 1], [30, 0]);
  const footerHeadlineScale = useTransform(footerScroll, [0, 1], [0.96, 1]);
  const footerBadgeY = useTransform(footerScroll, [0, 1], [-18, 0]);
  const footerGridY = useTransform(footerScroll, [0, 1], [20, 0]);
  const footerSculptureY = useTransform(footerScroll, [0, 1], [100, 0]);
  const footerSculptureRotate = useTransform(footerScroll, [0, 1], [-14, 6]);
  const footerSculptureScale = useTransform(footerScroll, [0, 1], [0.85, 1]);
  const footerSculptureOpacity = useTransform(footerScroll, [0, 0.7, 1], [0, 0.8, 0.95]);

  const manifestoOpacity1 = useTransform(manifestoScroll, [0.04, 0.22], [0.22, 1]);
  const manifestoOpacity2 = useTransform(manifestoScroll, [0.1, 0.3], [0.2, 1]);
  const manifestoOpacity3 = useTransform(manifestoScroll, [0.16, 0.38], [0.18, 1]);
  const manifestoOpacity4 = useTransform(manifestoScroll, [0.22, 0.46], [0.18, 1]);

  return (
    <main className="relative bg-[#65AFFF] text-[var(--fg)]">
      {/* 1. EDITORIAL PORTRAIT HERO RUNWAY
           Loads with the background-removed monochrome portrait centered over giant "PORTFOLIO"
           typography and floating editorial pills; scrolling smoothly glides the portrait right
           while revealing the kinetic headline on the left. */}
      <section
        ref={heroRef}
        id="hero"
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className={`relative z-20 border-b border-[var(--border)] bg-[var(--bg)] transition-colors duration-300 ${
          reduce ? 'min-h-[100dvh]' : 'h-[210vh]'
        }`}
      >
        <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-center overflow-hidden pt-16 [contain:layout_style_paint]">
          {/* Giant "M. Abu Huraira" Editorial Backdrop in Title Case (behind portrait, fades out on scroll) */}
          <motion.div
            aria-hidden="true"
            style={
              reduce
                ? undefined
                : {
                    opacity: heroBackdropOpacity,
                    y: heroBackdropY,
                    scale: heroBackdropScale
                  }
            }
            className="pointer-events-none absolute inset-x-0 top-[15%] z-[5] flex justify-center px-4 select-none will-change-transform md:top-[12%]"
          >
            <span className="whitespace-nowrap font-display text-[clamp(2.8rem,11vw,10.5rem)] font-bold leading-[0.88] tracking-[-0.04em] text-[var(--fg)]/[0.88]">
              {PROFILE.shortName}
            </span>
          </motion.div>

          <div className="editorial-container relative flex h-full w-full items-center">
            {/* Initial-state Editorial Meta: Bottom-Left Tagline + Right Stats (fade out on scroll) */}
            {!reduce && (
              <>
                <motion.div
                  style={{ opacity: heroBackdropOpacity }}
                  className="pointer-events-none absolute bottom-12 left-0 z-20 hidden max-w-[270px] will-change-transform lg:block"
                >
                  <p className="font-display text-[1.15rem] font-semibold leading-[1.22] tracking-[-0.02em] text-[var(--fg)]">
                    I fine-tune AI models.
                    <span className="block font-normal text-[var(--fg-muted)]">
                      I ship them in apps.
                    </span>
                  </p>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3 py-1 font-mono text-[10px] tracking-[0.04em] text-[var(--fg-muted)] shadow-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    <span>{PROFILE.shortName} · open to AI / SWE roles</span>
                  </div>
                </motion.div>

                <motion.div
                  style={{ opacity: heroBackdropOpacity }}
                  className="pointer-events-none absolute right-0 bottom-14 z-20 hidden flex-col items-end gap-5 text-right will-change-transform lg:flex"
                >
                  <div>
                    <p className="font-display text-2xl font-bold leading-none tracking-[-0.03em] text-[var(--fg)]">
                      {PROJECTS.length}+
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                      SHIPPED SYSTEMS
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold leading-none tracking-[-0.03em] text-[var(--fg)]">
                      240
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                      DEFECTS AUDITED
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold leading-none tracking-[-0.03em] text-[var(--fg)]">
                      2
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                      INDUSTRY ROLES
                    </p>
                  </div>
                </motion.div>
              </>
            )}

            {/* Left Headline: Hidden at scroll=0, glides cleanly into place as you scroll */}
            <motion.div
              style={reduce ? undefined : { opacity: heroTextOpacity, y: heroTextY }}
              className="relative z-20 max-w-2xl will-change-transform lg:w-[58%]"
            >
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                AI / ML ENGINEER · FLUTTER DEVELOPER
              </p>

              <h1 className="mt-6 space-y-3 font-display text-[clamp(2.35rem,5.1vw,5rem)] font-bold uppercase leading-[1.08] tracking-[-0.03em] text-[var(--fg)]">
                <span className="block whitespace-nowrap">FINE-TUNING AI</span>

                <span className="relative block h-[1.18em] overflow-hidden text-[#7CC4FA]">
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={HERO_CYCLES[cycleIndex]}
                      initial={reduce ? false : { y: '108%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={reduce ? undefined : { y: '-108%', opacity: 0 }}
                      transition={{ duration: 0.52, ease: EASE_OUT }}
                      className="absolute inset-x-0 top-0 block whitespace-nowrap will-change-transform"
                    >
                      {HERO_CYCLES[cycleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>

                <span className="block whitespace-nowrap">BUILT TO SHIP.</span>
              </h1>
            </motion.div>

            {/* Centered Cutout Portrait: Starts dead center overlapping "M. Abu Huraira", glides smoothly right on scroll */}
            <motion.div
              style={
                reduce
                  ? undefined
                  : {
                      x: heroPortraitX,
                      scale: heroPortraitScale
                    }
              }
              className="pointer-events-none absolute inset-x-0 bottom-0 top-0 z-10 flex origin-bottom items-end justify-center will-change-transform"
            >
              <div
                style={{ perspective: '1100px' }}
                className="relative -mb-[3px] flex w-[min(86vw,540px)] items-end justify-center md:w-[min(56vw,560px)]"
              >
                {/* Floating Editorial Pills around the portrait (fade out cleanly on scroll) */}
                {!reduce && (
                  <motion.div
                    style={{ opacity: heroBackdropOpacity }}
                    className="pointer-events-none absolute inset-0 z-20 hidden sm:block will-change-transform"
                  >
                    <div className="absolute top-[46%] left-[-8%] inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--fg)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--bg)]" />
                      </span>
                      <span>PyTorch → Flutter</span>
                    </div>

                    <div className="absolute top-[42%] right-[-10%] inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>Shipping AI systems</span>
                    </div>

                    <div className="absolute right-[-4%] bottom-[16%] inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-[0_8px_24px_rgba(0,0,0,0.08)]">
                      <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#65AFFF]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#1b1c1e]" />
                      </span>
                      <span>FAST NUCES · CS &apos;26</span>
                    </div>
                  </motion.div>
                )}

                <motion.div
                  style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY }}
                  className="w-full origin-bottom will-change-transform"
                >
                  <motion.div
                    initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.85, delay: 0.35, ease: EASE_OUT }}
                    className="w-full origin-bottom will-change-transform"
                  >
                    <img
                      src="/hero-portrait-cutout.webp?v=2"
                      alt={`${PROFILE.name} — Monochrome Editorial Portrait`}
                      width={828}
                      height={916}
                      fetchPriority="high"
                      decoding="async"
                      className="mx-auto block h-auto max-h-[78dvh] w-full transform-gpu object-contain object-bottom select-none"
                    />
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Minimal Centered Scroll Cue (fades out as soon as you start scrolling) */}
          <motion.div
            style={reduce ? undefined : { opacity: heroCueOpacity }}
            className="absolute inset-x-0 bottom-7 z-30 flex justify-center will-change-transform"
          >
            <button
              type="button"
              onClick={() => {
                const targetY = window.innerHeight * 0.72;
                scrollToTarget(targetY, { duration: 1.0 });
              }}
              className="group inline-flex cursor-pointer flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-muted)] transition-colors duration-200 hover:text-[var(--fg)]"
            >
              <span>SCROLL</span>
              <motion.span
                animate={reduce ? undefined : { y: [0, 5, 0] }}
                transition={
                  reduce
                    ? undefined
                    : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
                }
                className="will-change-transform"
              >
                <ArrowDown className="h-3.5 w-3.5 text-[#7CC4FA]" />
              </motion.span>
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. KINETIC EDITORIAL MANIFESTO WITH INLINE ANIMATED MEDIA REVEALS & SCROLL-REVEALED INFO */}
      <ScrollZoomSection
        id="manifesto"
        className="relative z-20 bg-[var(--bg-invert)] py-24 text-[var(--fg-invert)] md:py-36"
      >
        <div ref={manifestoRef} className="editorial-container">
          <div className="mb-14 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[#7CC4FA]">
            <span>01 · MANIFESTO</span>
            <span>AI ENGINEERING · APP DEVELOPMENT</span>
          </div>

          {/* Full-Width Danilo-Style Kinetic Statement with Inline Animated Image Windows */}
          <motion.div
            style={reduce ? undefined : { x: manifestoTextX }}
            className="will-change-transform"
          >
            <h2 className="space-y-2 font-display text-[clamp(2.3rem,6.8vw,6.2rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em]">
              <motion.div
                style={reduce ? undefined : { opacity: manifestoOpacity1 }}
                className="transition-colors duration-200 hover:text-[#7CC4FA]"
              >
                ROOTED IN SYSTEMS
              </motion.div>

              <motion.div
                style={reduce ? undefined : { opacity: manifestoOpacity2 }}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 md:pl-[7vw]"
              >
                <InlineRevealMedia frames={MANIFESTO_AI_FRAMES} from="left" intervalMs={1100} />
                <span className="transition-colors duration-200 hover:text-[#7CC4FA]">
                  FINE-TUNING AI
                </span>
              </motion.div>

              <motion.div
                style={reduce ? undefined : { opacity: manifestoOpacity3 }}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 md:pl-[2vw]"
              >
                <span className="transition-colors duration-200 hover:text-[#7CC4FA]">
                  MODELS &amp; ARCHITECTING
                </span>
                <InlineRevealMedia frames={MANIFESTO_APP_FRAMES} from="right" intervalMs={1050} />
              </motion.div>

              <motion.div
                style={reduce ? undefined : { opacity: manifestoOpacity4 }}
                className="text-[#7CC4FA] md:pl-[5vw]"
              >
                FLUTTER APPS THAT SHIP.
              </motion.div>
            </h2>
          </motion.div>

          {/* Scroll-Revealed Bio, CTAs & Architectural Portrait */}
          <div className="mt-20 grid grid-cols-1 items-center gap-12 border-t border-white/10 pt-14 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-6 lg:col-span-7">
              <SlideZoomReveal delay={0.08}>
                <p className="max-w-xl text-lg leading-relaxed text-[#f5f5f5]/90 md:text-xl">
                  {PROFILE.bioLead}
                </p>
              </SlideZoomReveal>

              <SlideZoomReveal delay={0.16}>
                <p className="max-w-xl text-base leading-relaxed text-[#f5f5f5]/68 md:text-lg">
                  {PROFILE.bioSecondary}
                </p>
              </SlideZoomReveal>

              <SlideZoomReveal delay={0.22}>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <EditorialButton label="Explore 3D Gallery" to="/gallery" />
                  <EditorialButton
                    label="Get in Touch"
                    onClick={() => scrollToTarget('bottom')}
                  />
                </div>
              </SlideZoomReveal>
            </div>

            {/* Right: Seamless 1:1 3D Chrome Neural Core Stage + Framing Craft Badges */}
            <div className="relative lg:col-span-5">
              <motion.figure
                style={reduce ? undefined : { y: portraitY, scale: portraitScale }}
                className="group relative mx-auto w-full max-w-[440px] will-change-transform"
              >
                <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-[22px] border border-white/15 bg-[radial-gradient(circle_at_50%_45%,rgba(101,175,255,0.14),rgba(20,21,23,1)_70%)] p-8 shadow-2xl transition-colors duration-300 group-hover:border-[#7CC4FA]/60">
                  <Parallax3DObject
                    src="/renders/chrome-neural-core.webp"
                    alt="3D Liquid-Chrome Neural Core"
                    scrollProgress={manifestoScroll}
                    showRings={true}
                    floatDistance={10}
                    floatDuration={6}
                    parallaxY={[18, -18]}
                    parallaxRotate={[-6, 10]}
                    parallaxScale={[0.96, 1.05]}
                    className="h-full w-full"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5f5f5]/75">
                  <span className="transition-colors duration-200 group-hover:text-white">{PROFILE.name}</span>
                  <span className="text-[#7CC4FA]">LAHORE · PKT</span>
                </figcaption>
              </motion.figure>

              {/* Orbiting Craft Callouts around Portrait */}
              <motion.span
                style={reduce ? undefined : { y: portraitPillLeftY }}
                className="pointer-events-none absolute -left-3 top-8 hidden rounded-full border border-white/20 bg-[#1b1c1e]/95 px-3.5 py-1.5 font-mono text-[11px] text-[#f5f5f5] shadow-md will-change-transform sm:inline-flex"
              >
                AI / ML Engineer
              </motion.span>
              <motion.span
                style={reduce ? undefined : { y: portraitPillRightY }}
                className="pointer-events-none absolute -right-3 top-20 hidden rounded-full border border-[#7CC4FA]/45 bg-[#1b1c1e]/95 px-3.5 py-1.5 font-mono text-[11px] text-[#7CC4FA] shadow-md will-change-transform sm:inline-flex"
              >
                Fine-Tuning · LoRA &amp; GRPO
              </motion.span>
              <motion.span
                style={reduce ? undefined : { y: portraitPillLeftY }}
                className="pointer-events-none absolute -left-2 bottom-16 hidden rounded-full border border-[#7CC4FA]/45 bg-[#1b1c1e]/95 px-3.5 py-1.5 font-mono text-[11px] text-[#7CC4FA] shadow-md will-change-transform sm:inline-flex"
              >
                Flutter Developer
              </motion.span>
              <motion.span
                style={reduce ? undefined : { y: portraitPillRightY }}
                className="pointer-events-none absolute -right-2 bottom-12 hidden rounded-full border border-white/20 bg-[#1b1c1e]/95 px-3.5 py-1.5 font-mono text-[11px] text-[#f5f5f5] shadow-md will-change-transform sm:inline-flex"
              >
                AI Systems
              </motion.span>

              {/* Mobile-only craft badges under portrait */}
              <div className="mt-4 flex flex-wrap gap-2 sm:hidden">
                <span className="rounded-full border border-white/20 bg-[#1b1c1e]/90 px-3 py-1 font-mono text-[11px] text-[#f5f5f5]">
                  AI / ML Engineer
                </span>
                <span className="rounded-full border border-[#65AFFF]/45 bg-[#1b1c1e]/90 px-3 py-1 font-mono text-[11px] text-[#65AFFF]">
                  Fine-Tuning · LoRA &amp; GRPO
                </span>
                <span className="rounded-full border border-[#65AFFF]/45 bg-[#1b1c1e]/90 px-3 py-1 font-mono text-[11px] text-[#65AFFF]">
                  Flutter Developer
                </span>
                <span className="rounded-full border border-white/20 bg-[#1b1c1e]/90 px-3 py-1 font-mono text-[11px] text-[#f5f5f5]">
                  AI Systems
                </span>
              </div>
            </div>
          </div>
        </div>
      </ScrollZoomSection>

      {/* 3. CELESTIAL BLUE 3D PARALLAX FEATURE BAND (sticky child stays free of transformed ancestors) */}
      <section id="orbital-ai" className="relative z-20 bg-[#65AFFF] pt-24 text-[#1b1c1e] md:pt-32">
        <div className="editorial-container">
          <SlideZoomReveal>
            <div className="flex flex-col justify-between gap-4 border-b border-[#1b1c1e]/20 pb-8 md:flex-row md:items-end">
              <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
                AI Systems × App Craft
              </h2>
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#1b1c1e]/75">
                02 · TWO DISCIPLINES, ONE ENGINE
              </span>
            </div>
          </SlideZoomReveal>

          <SlideZoomReveal delay={0.08}>
            <p className="editorial-indent ml-auto mt-12 max-w-4xl font-display text-2xl font-medium leading-[1.22] tracking-[-0.02em] md:mt-16 md:text-4xl">
              From fine-tuning multimodal vision-language models and grounding clinical RAG pipelines with strict refusal gates, to delivering fast Flutter mobile &amp; desktop apps that put intelligence directly in users&apos; hands.
            </p>
          </SlideZoomReveal>
        </div>

        <ScrollSplitPayload />
      </section>

      {/* 3.5 SCULPTURAL GOALS INTERLUDE (Danilo Tribute) */}
      <GoalsInterlude />

      {/* 4. SELECTED WORKS (3-column staggered showcase) */}
      <ScrollZoomSection
        id="selected-work"
        className="relative z-20 border-b border-[var(--border)] bg-[var(--bg)] py-24 md:py-36"
      >
        <div ref={worksRef} className="editorial-container">
          <SectionHeader
            eyebrow="03 · SELECTED ARCHIVE"
            title="Flagship Builds"
            subtitle={`Six flagship systems spanning model fine-tuning, grounded clinical RAG, Flutter mobile apps, SaaS platforms, and Linux C11. Walk the full ${PROJECTS.length}-project hall in the 3D Gallery.`}
          />

          {/* 3-Column Staggered Grid (1-col mobile, 2-col tablet, 3-col desktop) */}
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {[
              { items: COL_LEFT, y: col1Y, offsetClass: '' },
              { items: COL_MID, y: col2Y, offsetClass: 'lg:mt-14' },
              { items: COL_RIGHT, y: col3Y, offsetClass: 'lg:mt-6' }
            ].map((col, colIdx) => (
              <motion.div
                key={colIdx}
                style={reduce ? undefined : { y: col.y }}
                className={`flex flex-col gap-6 lg:gap-7 will-change-transform ${col.offsetClass}`}
              >
                {col.items.map((project, itemIdx) => (
                  <motion.div
                    key={project.slug}
                    initial={reduce ? false : { opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: itemIdx * 0.08, ease: EASE_OUT }}
                    whileHover={reduce ? undefined : { y: -6 }}
                  >
                    <Link
                      to={`/gallery/${project.slug}`}
                      className="group relative flex min-h-[410px] flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors duration-200 hover:border-[#65AFFF] hover:shadow-xl sm:min-h-[440px] sm:p-6"
                    >
                      <ProjectCardHeader project={project} />

                      <div className="my-auto flex w-full flex-1 items-center justify-center py-3">
                        <ProjectCardVisual project={project} />
                      </div>

                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--fg-muted)]">
                        <span>{project.category}</span>
                        <span className="inline-flex items-center gap-1 font-mono">
                          {project.year}
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#65AFFF]" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            ))}
          </div>

          {/* Gallery Walk Invitation Bar */}
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="mt-20 flex flex-col items-start justify-between gap-6 rounded-[24px] border border-[var(--border)] bg-[var(--bg-elevated)] p-8 transition-colors duration-200 hover:border-[#65AFFF] md:flex-row md:items-center md:p-12"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
                COMPLETE ARCHIVE · {PROJECTS.length} EXHIBITS
              </span>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
                Walk the 3D Project Gallery
              </h3>
              <p className="mt-2 max-w-xl text-sm text-[var(--fg-muted)] md:text-base">
                Explore every AI model, Flutter app, FastAPI microservice, and systems project in a fast 3D perspective corridor — click any plate for full architecture, benchmarks, and source links.
              </p>
            </div>
            <EditorialButton label={`Open Gallery (${PROJECTS.length})`} to="/gallery" />
          </motion.div>
        </div>
      </ScrollZoomSection>

      {/* 5. HOW I WORK (Celestial Blue Scroll-Tilting Card Deck) */}
      <div className="relative z-20 bg-[var(--bg)]">
        <HowIWorkSection />
      </div>

      {/* 6. EXPERIENCE, EDUCATION, SKILLS & RESUMES (acts as rounded physical curtain lifting off sticky footer) */}
      <motion.div
        style={reduce ? undefined : { scale: pageCurtainScale, y: pageCurtainY }}
        className="relative z-20 origin-bottom rounded-b-[28px] bg-[var(--bg)] shadow-[0_32px_90px_rgba(0,0,0,0.30)] transition-colors duration-300 will-change-transform md:rounded-b-[44px]"
      >
      <ScrollZoomSection id="experience" className="scroll-mt-24 py-24 md:py-36">
        <div ref={experienceRef} className="editorial-container space-y-24">
          {/* Experience Timeline */}
          <div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-end"
            >
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  05 · EXPERIENCE & EDUCATION
                </span>
                <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] md:text-6xl">
                  Flight Log
                </h2>
              </div>
              <span className="font-mono text-xs text-[var(--fg-muted)]">
                {PROFILE.education.institution} · {PROFILE.education.period}
              </span>
            </motion.div>

            <div className="relative pl-6 md:pl-10">
              <div
                aria-hidden="true"
                className="absolute bottom-2 left-0 top-2 w-[2px] bg-[var(--border)]"
              />
              <motion.div
                aria-hidden="true"
                style={
                  reduce
                    ? { scaleY: 1, transformOrigin: '50% 0%' }
                    : { scaleY: expSpineScaleY, transformOrigin: '50% 0%' }
                }
                className="absolute bottom-2 left-0 top-2 w-[2px] bg-[#65AFFF] will-change-transform"
              />

              <div className="divide-y divide-[var(--border)]">
                {EXPERIENCES.map((exp, idx) => (
                  <motion.article
                    key={exp.id}
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE_OUT }}
                    className="group relative grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8"
                  >
                    <div className="md:col-span-4">
                      <h3 className="font-display text-2xl font-bold uppercase tracking-tight transition-colors duration-200 group-hover:text-[#65AFFF]">
                        {exp.organization}
                      </h3>
                      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#65AFFF]">
                        {exp.period}
                      </p>
                      <p className="mt-1 text-sm text-[var(--fg-muted)]">
                        {exp.role} · {exp.location}
                      </p>
                    </div>

                    <div className="space-y-4 md:col-span-8">
                      <p className="text-lg leading-relaxed text-[var(--fg)]">{exp.summary}</p>
                      <ul className="space-y-2 text-sm leading-relaxed text-[var(--fg-muted)]">
                        {exp.highlights.map((item) => (
                          <li key={item} className="hover-text-shift flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65AFFF]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.article>
                ))}

                {/* Education Row — FAST NUCES + Bachelor in Computer Science + Graduation Icon */}
                <motion.article
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, ease: EASE_OUT }}
                  className="group relative grid grid-cols-1 gap-6 py-10 md:grid-cols-12 md:gap-8"
                >
                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight transition-colors duration-200 group-hover:text-[#65AFFF]">
                      {PROFILE.education.institution}
                    </h3>
                    <p className="mt-2 inline-flex items-center gap-2 font-display text-sm font-semibold text-[var(--fg)]">
                      <GraduationCap className="h-4 w-4 shrink-0 text-[#65AFFF]" />
                      Bachelor in Computer Science
                    </p>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#65AFFF]">
                      {PROFILE.education.period} · CGPA: {PROFILE.education.cgpa}
                    </p>
                  </div>

                  <div className="space-y-3 md:col-span-8">
                    <p className="text-lg font-medium text-[var(--fg)]">
                      {PROFILE.education.degree}
                    </p>
                    <p className="text-sm leading-relaxed text-[var(--fg-muted)]">
                      Core computer science curriculum anchored in systems programming, algorithms, machine learning, deep generative modeling, and applied NLP.
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {PROFILE.education.coursework.map((course) => (
                        <span
                          key={course}
                          className="hover-fluid rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--fg-muted)]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              </div>
            </div>
          </div>

          {/* Interactive Technical Stack with Monochrome Logos */}
          <TechStackSection />

          {/* Certifications & Dual Resumes */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight">
                Certifications
              </h3>
              <div className="space-y-4">
                {CERTIFICATIONS.map((cert, idx) => (
                  <motion.div
                    key={cert.title}
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                    className="group rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#65AFFF]"
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-[#65AFFF]">
                      {cert.issuer}
                    </p>
                    <h4 className="mt-1.5 font-display text-xl font-semibold transition-colors duration-200 group-hover:text-[#65AFFF]">
                      {cert.title}
                    </h4>
                    <p className="mt-2 text-sm text-[var(--fg-muted)]">{cert.details}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight">
                Resumes (PDF)
              </h3>
              <div className="space-y-4">
                {PROFILE.resumes.map((resume, idx) => (
                  <motion.a
                    key={resume.href}
                    href={resume.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                    whileHover={reduce ? undefined : { y: -3 }}
                    className="group flex items-center justify-between gap-4 rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-[#65AFFF]"
                  >
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                        {resume.subtitle}
                      </p>
                      <h4 className="mt-1.5 font-display text-xl font-semibold transition-colors duration-200 group-hover:text-[#65AFFF]">
                        {resume.label}
                      </h4>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-200 group-hover:scale-105 group-hover:border-[#65AFFF] group-hover:bg-[#65AFFF] group-hover:text-[#1b1c1e]">
                      <Download className="h-4 w-4" />
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </ScrollZoomSection>
      </motion.div>

      {/* 7. PHYSICAL MAIN-PAGE -> FOOTER CURTAIN & ZOOM REVEAL (contentarchitecture.dev inspired) */}
      <div ref={footerTrackRef} id="contact" className="relative z-10 scroll-mt-20 overflow-hidden bg-[#65AFFF]">
        <footer className="relative flex min-h-[82vh] flex-col justify-between bg-[#65AFFF] py-16 text-[#1b1c1e] md:sticky md:bottom-0 md:py-24">
          {/* Rising 3D Chrome Mobius Sculpture inside Contact Me Footer */}
          <motion.div
            aria-hidden="true"
            style={
              reduce
                ? undefined
                : {
                    y: footerSculptureY,
                    rotate: footerSculptureRotate,
                    scale: footerSculptureScale,
                    opacity: footerSculptureOpacity
                  }
            }
            className="pointer-events-none absolute -bottom-10 right-[2%] z-0 hidden w-[min(36vw,380px)] will-change-transform lg:block"
          >
            <img
              src="/renders/chrome-torus-contact.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="h-auto w-full object-contain"
            />
          </motion.div>

          <motion.div
            style={
              reduce
                ? undefined
                : { scale: footerZoomScale, y: footerLiftY, opacity: footerRevealOpacity }
            }
            className="editorial-container relative z-10 origin-center will-change-transform"
          >
            <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
              <motion.h2
                style={
                  reduce ? undefined : { y: footerHeadlineY, scale: footerHeadlineScale }
                }
                className="origin-bottom-left font-display text-[clamp(3.2rem,11vw,9.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em] will-change-transform"
              >
                Let&apos;s
                <br />
                Build
              </motion.h2>

              <motion.div
                style={reduce ? undefined : { y: footerBadgeY }}
                className="flex items-center gap-3 will-change-transform"
              >
                <button
                  type="button"
                  onClick={() => scrollToTarget(0)}
                  aria-label="Scroll back to top"
                  className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full border border-[#1b1c1e]/35 px-4 font-mono text-xs uppercase tracking-wider text-[#1b1c1e] transition-colors duration-200 hover:bg-[#1b1c1e] hover:text-[#f5f5f5]"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                  Top
                </button>
                <Link
                  to="/"
                  aria-label="Muhammad Abu Huraira — Home"
                  className="w-fit rounded-2xl bg-[#1b1c1e] px-5 py-4 text-[#f5f5f5] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-1 hover:scale-[1.03]"
                >
                  <BrandMark size="lg" />
                </Link>
              </motion.div>
            </div>

            {/* 4-Column Editorial Footer Grid */}
            <motion.div
              style={reduce ? undefined : { y: footerGridY }}
              className="mt-16 grid grid-cols-1 gap-10 border-t border-[#1b1c1e]/20 pt-12 will-change-transform sm:grid-cols-2 lg:grid-cols-4"
            >
            {/* Col 1: Navigation */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#1b1c1e]/70">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2 font-display text-base font-semibold">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToTarget(0)}
                    className="inline-block cursor-pointer transition-transform duration-200 hover:translate-x-1 hover:underline"
                  >
                    Overview
                  </button>
                </li>
                <li>
                  <Link to="/gallery" className="inline-block transition-transform duration-200 hover:translate-x-1 hover:underline">
                    3D Gallery ({PROJECTS.length})
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToTarget('#process', { offset: -12 })}
                    className="inline-block cursor-pointer transition-transform duration-200 hover:translate-x-1 hover:underline"
                  >
                    How I Work
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToTarget('#experience', { offset: -72 })}
                    className="inline-block cursor-pointer transition-transform duration-200 hover:translate-x-1 hover:underline"
                  >
                    Flight Log &amp; Stack
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 2: Flagship Systems */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#1b1c1e]/70">
                Flagship Systems
              </h3>
              <ul className="mt-4 space-y-2 font-display text-base font-semibold">
                {FEATURED_PROJECTS.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to={`/gallery/${p.slug}`}
                      className="inline-flex items-center gap-1.5 transition-transform duration-200 hover:translate-x-1 hover:underline"
                    >
                      <span className="font-mono text-xs opacity-70">{p.catalog}.</span>
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Direct & Resumes */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#1b1c1e]/70">
                Direct & Resumes
              </h3>
              <div className="mt-4 space-y-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-display text-lg font-bold underline-offset-4 transition-transform duration-200 hover:translate-x-1 hover:underline"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {PROFILE.email}
                </a>
                <div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1b1c1e]/35 px-3 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 hover:bg-[#1b1c1e] hover:text-[#f5f5f5]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy Email
                      </>
                    )}
                  </button>
                </div>
                <div>
                  <ResumeMenuButton />
                </div>
              </div>
            </div>

            {/* Col 4: Connect & Status */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#1b1c1e]/70">
                Connect & Status
              </h3>
              <ul className="mt-4 space-y-2 font-display text-base font-semibold">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-transform duration-200 hover:translate-x-1 hover:underline"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-transform duration-200 hover:translate-x-1 hover:underline"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                </li>
              </ul>
              <div className="mt-5 space-y-1 border-t border-[#1b1c1e]/20 pt-4">
                <p className="text-sm font-medium">{PROFILE.location}</p>
                <LiveClock />
                <p className="pt-1 font-mono text-[11px] uppercase tracking-wider text-[#1b1c1e]/80">
                  ● Available for AI / ML &amp; Flutter Roles
                </p>
              </div>
            </div>
          </motion.div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#1b1c1e]/20 pt-6 font-mono text-xs text-[#1b1c1e]/75 sm:flex-row sm:items-center">
            <span>© 2026 {PROFILE.name}. All rights reserved.</span>
            <span>Built with React, TypeScript, Framer Motion & Lenis.</span>
          </div>
          </motion.div>
        </footer>
      </div>
    </main>
  );
}
