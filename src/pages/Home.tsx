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
import { RotatingBadge } from '../components/RotatingBadge';
import { ProjectCardHeader, ProjectCardVisual } from '../components/ProjectCardVisual';
import { ResumeMenuButton } from '../components/ResumeMenuButton';
import { BrandMark } from '../components/BrandMark';
import { GoalsInterlude } from '../components/GoalsInterlude';
import { HowIWorkSection } from '../components/HowIWorkSection';
import { LiveClock } from '../components/LiveClock';
import { SCROLL_SPRING, ScrollZoomSection, SlideZoomReveal } from '../components/ScrollStage';
import { SectionHeader } from '../components/SectionHeader';
import { scrollToTarget } from '../components/SmoothScrollProvider';
import { CERTIFICATIONS, EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/profile';
import { FEATURED_PROJECTS, PROJECTS } from '../data/projects';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const HERO_CYCLES = [
  'MODELS & AGENTS',
  'AI SYSTEMS',
  'GROUNDED RAG',
  'FLUTTER APPS',
  'FULL-STACK AI'
] as const;

const HERO_TICKER = [
  'AI / ML ENGINEERING',
  'MODEL FINE-TUNING (LORA / GRPO)',
  'AUTONOMOUS AI AGENTS',
  'CLINICAL RAG SYSTEMS',
  'FLUTTER MOBILE & DESKTOP',
  'NEXT.JS & FASTAPI',
  'ON-DEVICE TFLITE',
  'PYTORCH & HUGGING FACE'
];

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
  const [heroVisualMode, setHeroVisualMode] = useState<'3d' | 'portrait'>('3d');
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
    rawTiltY.set(nx * 14);
    rawTiltX.set(-ny * 10);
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
    offset: ['start start', 'end start']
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

  const smoothHero = useSpring(heroScroll, SCROLL_SPRING);
  const heroExitScale = useTransform(smoothHero, [0, 1], [1, 0.94]);
  const heroExitY = useTransform(smoothHero, [0, 1], [0, -34]);
  const heroExitOpacity = useTransform(smoothHero, [0, 0.88, 1], [1, 0.55, 0.35]);

  const smoothManifesto = useSpring(manifestoScroll, SCROLL_SPRING);
  const portraitY = useTransform(smoothManifesto, [0, 1], [36, -36]);
  const portraitScale = useTransform(smoothManifesto, [0, 0.5, 1], [0.95, 1.02, 0.99]);
  const manifestoTextX = useTransform(smoothManifesto, [0, 1], [-14, 14]);
  const portraitPillLeftY = useTransform(smoothManifesto, [0, 1], [22, -24]);
  const portraitPillRightY = useTransform(smoothManifesto, [0, 1], [-18, 22]);

  const smoothWorks = useSpring(worksScroll, SCROLL_SPRING);
  const col1Y = useTransform(smoothWorks, [0, 1], [24, -24]);
  const col2Y = useTransform(smoothWorks, [0, 1], [-18, 22]);
  const col3Y = useTransform(smoothWorks, [0, 1], [30, -26]);

  const expSpineScaleY = useSpring(expScroll, { stiffness: 180, damping: 28, mass: 0.3 });

  const footerRevealProgress = useSpring(footerScroll, SCROLL_SPRING);
  const pageCurtainScale = useTransform(footerRevealProgress, [0, 1], [1, 0.942]);
  const pageCurtainY = useTransform(footerRevealProgress, [0, 1], [0, -18]);
  const footerZoomScale = useTransform(footerRevealProgress, [0, 1], [0.9, 1]);
  const footerLiftY = useTransform(footerRevealProgress, [0, 1], [72, 0]);
  const footerRevealOpacity = useTransform(footerRevealProgress, [0, 0.75, 1], [0.25, 0.95, 1]);
  const footerHeadlineY = useTransform(footerRevealProgress, [0, 1], [34, 0]);
  const footerHeadlineScale = useTransform(footerRevealProgress, [0, 1], [0.95, 1]);
  const footerBadgeY = useTransform(footerRevealProgress, [0, 1], [-20, 0]);
  const footerGridY = useTransform(footerRevealProgress, [0, 1], [24, 0]);
  const footerSculptureY = useTransform(footerRevealProgress, [0, 1], [115, 0]);
  const footerSculptureRotate = useTransform(footerRevealProgress, [0, 1], [-16, 6]);
  const footerSculptureScale = useTransform(footerRevealProgress, [0, 1], [0.82, 1]);
  const footerSculptureOpacity = useTransform(footerRevealProgress, [0, 0.7, 1], [0, 0.78, 0.95]);

  const manifestoOpacity1 = useTransform(smoothManifesto, [0.05, 0.25], [0.28, 1]);
  const manifestoOpacity2 = useTransform(smoothManifesto, [0.12, 0.34], [0.24, 1]);
  const manifestoOpacity3 = useTransform(smoothManifesto, [0.18, 0.42], [0.22, 1]);
  const manifestoOpacity4 = useTransform(smoothManifesto, [0.24, 0.5], [0.2, 1]);

  return (
    <main className="relative bg-[#65AFFF] text-[var(--fg)]">
      {/* 1. LIVELY PORTFOLIO HERO (direct child of <main> so sticky sections below work cleanly) */}
      <section
        ref={heroRef}
        id="hero"
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative z-20 flex min-h-[100dvh] flex-col justify-between overflow-hidden border-b border-[var(--border)] bg-[var(--bg)] pt-20 transition-colors duration-300 md:pt-24"
      >
          {/* Top Telemetry Strip */}
          <div className="editorial-container relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)]/70 py-3.5">
            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              <span className="inline-flex items-center gap-2 text-[var(--fg)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#65AFFF] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#65AFFF]" />
                </span>
                OPEN FOR AI / ML & FLUTTER ROLES
              </span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">BUILDING SINCE — Y:2022</span>
            </div>

            <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
              <span className="hidden md:inline">31.52°N 74.36°E</span>
              <span className="hidden md:inline">·</span>
              <LiveClock />
              <span>·</span>
              <span className="text-[var(--fg)]">{PROJECTS.length} SHIPPED SYSTEMS</span>
            </div>
          </div>

          {/* Center Split Asymmetric Portfolio Stage */}
          <motion.div
            style={
              reduce
                ? undefined
                : { scale: heroExitScale, y: heroExitY, opacity: heroExitOpacity }
            }
            className="editorial-container relative z-20 my-auto grid grid-cols-1 items-center gap-10 py-8 will-change-transform lg:grid-cols-12 lg:gap-8 lg:py-10"
          >
            {/* Left / Main Column */}
            <div className="lg:col-span-7">
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
                className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]"
              >
                {PROFILE.name} · AI / ML ENGINEER & FLUTTER DEVELOPER
              </motion.p>

              <h1 className="mt-4 font-display text-[clamp(2.6rem,6.4vw,5.8rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-[var(--fg)]">
                <motion.span
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT }}
                  className="block"
                >
                  FINE-TUNING AI
                </motion.span>

                <span className="relative my-1 block h-[1.06em] overflow-hidden text-[#65AFFF]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={HERO_CYCLES[cycleIndex]}
                      initial={reduce ? false : { y: '80%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      exit={reduce ? undefined : { y: '-80%', opacity: 0 }}
                      transition={{ duration: 0.38, ease: EASE_OUT }}
                      className="block will-change-transform"
                    >
                      {HERO_CYCLES[cycleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </span>

                <motion.span
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT }}
                  className="block"
                >
                  BUILT TO SHIP.
                </motion.span>
              </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: EASE_OUT }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[var(--fg-muted)] md:text-lg"
            >
              {PROFILE.bioLead}
            </motion.p>

            {/* Primary Pill CTAs */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EASE_OUT }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <EditorialButton label="Explore 3D Gallery" to="/gallery" />
              <EditorialButton
                label="Get in Touch"
                onClick={() => scrollToTarget('bottom')}
              />
            </motion.div>

            {/* Quick-Index Rail */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: EASE_OUT }}
              className="mt-7 flex flex-wrap items-center gap-5 border-t border-[var(--border)]/70 pt-5 font-mono text-xs uppercase tracking-[0.14em]"
            >
              <Link to="/gallery" className="hover-text-shift inline-flex items-center gap-1.5 text-[var(--fg)]">
                <span className="text-[#65AFFF]">&gt;</span> {PROJECTS.length} PROJECTS
              </Link>
              <button
                type="button"
                onClick={() => scrollToTarget('#process', { offset: -12 })}
                className="hover-text-shift inline-flex cursor-pointer items-center gap-1.5 text-[var(--fg)]"
              >
                <span className="text-[#65AFFF]">~</span> PROCESS
              </button>
              <button
                type="button"
                onClick={() => scrollToTarget('#experience', { offset: -72 })}
                className="hover-text-shift inline-flex cursor-pointer items-center gap-1.5 text-[var(--fg)]"
              >
                <span className="text-[#65AFFF]">#</span> FLIGHT LOG
              </button>
              <button
                type="button"
                onClick={() => scrollToTarget('bottom')}
                className="hover-text-shift inline-flex cursor-pointer items-center gap-1.5 text-[var(--fg)]"
              >
                <span className="text-[#65AFFF]">@</span> CONTACT
              </button>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-text-shift inline-flex items-center gap-1 text-[var(--fg)]"
              >
                <span className="text-[#65AFFF]">↗</span> GITHUB
              </a>
            </motion.div>
          </div>

          {/* Right Visual Stage: Interactive 3D Space Explorer / Portrait Toggle */}
          <div className="relative flex flex-col items-center lg:col-span-5">
            <div className="relative z-30 mb-3 inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1 shadow-sm">
              <button
                type="button"
                onClick={() => setHeroVisualMode('3d')}
                className={`cursor-pointer rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 ${
                  heroVisualMode === '3d'
                    ? 'bg-[#65AFFF] font-semibold text-[#1b1c1e]'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                3D Explorer
              </button>
              <button
                type="button"
                onClick={() => setHeroVisualMode('portrait')}
                className={`cursor-pointer rounded-full px-3.5 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors duration-200 ${
                  heroVisualMode === 'portrait'
                    ? 'bg-[#65AFFF] font-semibold text-[#1b1c1e]'
                    : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                }`}
              >
                Portrait
              </button>
            </div>

            <div style={{ perspective: '1000px' }} className="relative flex w-full max-w-[400px] items-center justify-center">
              <motion.div
                style={reduce ? undefined : { rotateX: tiltX, rotateY: tiltY }}
                className="relative w-full will-change-transform"
              >
                <AnimatePresence mode="wait">
                  {heroVisualMode === '3d' ? (
                    <motion.div
                      key="hero-3d"
                      initial={reduce ? false : { opacity: 0, y: 80, scale: 0.88, rotate: -6 }}
                      animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: 40, scale: 0.92 }}
                      transition={{ duration: 0.85, ease: EASE_OUT }}
                      className="relative mx-auto w-[min(78vw,400px)] text-[var(--fg)]"
                    >
                      <Parallax3DObject
                        src="/renders/chrome-neural-core.webp"
                        alt="3D Liquid-Chrome Neural Core with Cobalt Glass Torus"
                        scrollProgress={heroScroll}
                        showRings={false}
                        fetchPriority="high"
                        floatDistance={10}
                        floatDuration={5.8}
                        parallaxY={[0, -40]}
                        parallaxRotate={[-4, 9]}
                        parallaxScale={[1, 1.08]}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="hero-portrait"
                      initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="mx-auto aspect-square w-[min(76vw,360px)] overflow-hidden rounded-[22px] border border-[var(--border)] bg-[#141517] shadow-2xl"
                    >
                      <img
                        src="/portrait-bw.webp?v=4"
                        alt="Muhammad Abu Huraira"
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <button
                type="button"
                onClick={() => scrollToTarget('#manifesto', { offset: -64 })}
                className="hover-fluid absolute -left-4 top-6 z-30 hidden cursor-pointer rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-md sm:inline-flex"
              >
                AI / ML Engineer
              </button>
              <Link
                to="/gallery/localcua"
                className="hover-fluid absolute -right-4 top-14 z-30 hidden rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-md sm:inline-flex"
              >
                Model Fine-Tuning
              </Link>
              <button
                type="button"
                onClick={() => scrollToTarget('#orbital-ai', { offset: -64 })}
                className="hover-fluid absolute -right-3 bottom-16 z-30 hidden cursor-pointer rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-md sm:inline-flex"
              >
                AI Systems & RAG
              </button>
              <Link
                to="/gallery/world-of-cricket"
                className="hover-fluid absolute bottom-4 left-2 z-30 hidden rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-md sm:inline-flex"
              >
                Flutter App Dev
              </Link>
            </div>

            {/* Mobile-only identity pills under hero visual */}
            <div className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
              <button
                type="button"
                onClick={() => scrollToTarget('#manifesto', { offset: -64 })}
                className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--fg)]"
              >
                AI / ML Engineer
              </button>
              <Link
                to="/gallery/localcua"
                className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--fg)]"
              >
                Model Fine-Tuning
              </Link>
              <button
                type="button"
                onClick={() => scrollToTarget('#orbital-ai', { offset: -64 })}
                className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--fg)]"
              >
                AI Systems &amp; RAG
              </button>
              <Link
                to="/gallery/world-of-cricket"
                className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[11px] text-[var(--fg)]"
              >
                Flutter App Dev
              </Link>
            </div>

            <div className="mt-4 hidden self-end lg:block">
              <RotatingBadge to="/gallery" />
            </div>
          </div>
        </motion.div>

        {/* Bottom Live Kinetic Ticker Bar */}
        <div className="marquee-wrap relative z-20 flex items-center justify-between border-t border-[var(--border)]/70 bg-[var(--bg-elevated)]/60 py-3">
          <div className="flex-1 overflow-hidden">
            <div className="marquee-track">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-center gap-8 pr-8 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                  {HERO_TICKER.map((item) => (
                    <span key={`${dup}-${item}`} className="inline-flex items-center gap-8">
                      <span className="transition-colors duration-200 hover:text-[#65AFFF]">{item}</span>
                      <span className="text-[#65AFFF]">·</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollToTarget('#manifesto', { offset: -64 })}
            className="hover-text-shift hidden shrink-0 cursor-pointer items-center gap-1.5 border-l border-[var(--border)] px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg)] md:inline-flex"
          >
            SCROLL <ArrowDown className="h-3.5 w-3.5 text-[#65AFFF]" />
          </button>
        </div>
      </section>

      {/* 2. EDITORIAL B&W ARCHITECTURAL PORTRAIT & MANIFESTO BAND */}
      <ScrollZoomSection
        id="manifesto"
        className="relative z-20 bg-[var(--bg-invert)] py-24 text-[var(--fg-invert)] md:py-36"
      >
        <div ref={manifestoRef} className="editorial-container">
          <div className="mb-12 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
            <span>01 · WHO I AM</span>
            <span>AI ENGINEERING · APP DEVELOPMENT</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Kinetic Statement with Scroll-Driven Drift */}
            <motion.div
              style={reduce ? undefined : { x: manifestoTextX }}
              className="will-change-transform lg:col-span-7"
            >
              <h2 className="space-y-1.5 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em]">
                <motion.div
                  style={reduce ? undefined : { opacity: manifestoOpacity1 }}
                  className="transition-colors duration-200 hover:text-[#65AFFF]"
                >
                  I FINE-TUNE
                </motion.div>

                <motion.div
                  style={reduce ? undefined : { opacity: manifestoOpacity2 }}
                  className="flex items-center gap-4 transition-colors duration-200 hover:text-[#65AFFF] md:pl-[4vw]"
                >
                  <span className="hidden h-[0.95em] w-[1.35em] shrink-0 overflow-hidden rounded-lg border border-white/20 md:inline-flex">
                    <img
                      src="/portrait-bw.webp?v=4"
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </span>
                  <span>MODELS, ARCHITECT</span>
                </motion.div>

                <motion.div
                  style={reduce ? undefined : { opacity: manifestoOpacity3 }}
                  className="text-[#65AFFF]"
                >
                  AI SYSTEMS,
                </motion.div>

                <motion.div
                  style={reduce ? undefined : { opacity: manifestoOpacity4 }}
                  className="transition-colors duration-200 hover:text-[#65AFFF] md:pl-[3vw]"
                >
                  &amp; BUILD FLUTTER APPS.
                </motion.div>
              </h2>

              <SlideZoomReveal delay={0.24}>
                <p className="mt-8 max-w-xl text-base leading-relaxed text-[#f5f5f5]/75 md:text-lg">
                  {PROFILE.bioSecondary}
                </p>
              </SlideZoomReveal>
            </motion.div>

            {/* Right: Seamless 1:1 Architectural B&W Portrait + Framing Craft Badges */}
            <div className="relative lg:col-span-5">
              <motion.figure
                style={reduce ? undefined : { y: portraitY, scale: portraitScale }}
                className="group relative mx-auto w-full max-w-[440px] will-change-transform"
              >
                <div className="relative aspect-square overflow-hidden rounded-[22px] border border-white/15 bg-[#141517] shadow-2xl transition-colors duration-300 group-hover:border-[#65AFFF]/60">
                  <img
                    src="/portrait-bw.webp?v=4"
                    alt="Muhammad Abu Huraira — Architectural Studio Portrait"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between px-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f5f5f5]/75">
                  <span className="transition-colors duration-200 group-hover:text-white">{PROFILE.name}</span>
                  <span className="text-[#65AFFF]">LAHORE · PKT</span>
                </figcaption>
              </motion.figure>

              {/* Orbiting Craft Callouts around Portrait */}
              <motion.span
                style={reduce ? undefined : { y: portraitPillLeftY }}
                className="pointer-events-none absolute -left-3 top-8 hidden rounded-full border border-white/20 bg-[#1b1c1e]/90 px-3.5 py-1.5 font-mono text-[11px] text-[#f5f5f5] shadow-lg backdrop-blur-md will-change-transform sm:inline-flex"
              >
                AI / ML Engineer
              </motion.span>
              <motion.span
                style={reduce ? undefined : { y: portraitPillRightY }}
                className="pointer-events-none absolute -right-3 top-20 hidden rounded-full border border-[#65AFFF]/45 bg-[#1b1c1e]/90 px-3.5 py-1.5 font-mono text-[11px] text-[#65AFFF] shadow-lg backdrop-blur-md will-change-transform sm:inline-flex"
              >
                Fine-Tuning · LoRA &amp; GRPO
              </motion.span>
              <motion.span
                style={reduce ? undefined : { y: portraitPillLeftY }}
                className="pointer-events-none absolute -left-2 bottom-16 hidden rounded-full border border-[#65AFFF]/45 bg-[#1b1c1e]/90 px-3.5 py-1.5 font-mono text-[11px] text-[#65AFFF] shadow-lg backdrop-blur-md will-change-transform sm:inline-flex"
              >
                Flutter Developer
              </motion.span>
              <motion.span
                style={reduce ? undefined : { y: portraitPillRightY }}
                className="pointer-events-none absolute -right-2 bottom-12 hidden rounded-full border border-white/20 bg-[#1b1c1e]/90 px-3.5 py-1.5 font-mono text-[11px] text-[#f5f5f5] shadow-lg backdrop-blur-md will-change-transform sm:inline-flex"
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

          {/* Technical Skills Grid */}
          <div>
            <div className="mb-10 flex items-end justify-between border-b border-[var(--border)] pb-5">
              <h3 className="font-display text-3xl font-bold uppercase tracking-tight md:text-4xl">
                Technical Stack
              </h3>
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                CORE CAPABILITIES
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SKILL_GROUPS.map((group, idx) => (
                <motion.div
                  key={group.category}
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE_OUT }}
                  className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-[#65AFFF]"
                >
                  <h4 className="font-mono text-xs uppercase tracking-[0.16em] text-[#65AFFF]">
                    {group.category}
                  </h4>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="hover-fluid rounded-full border border-[var(--border)] px-3 py-1 text-xs font-medium text-[var(--fg)]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>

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
              className="h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.22)]"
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
