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
import { ProjectBlueprintVisual } from '../components/ProjectBlueprintVisual';
import { BrandMark } from '../components/BrandMark';
import { HowIWorkSection } from '../components/HowIWorkSection';
import { CERTIFICATIONS, EXPERIENCES, PROFILE, SKILL_GROUPS } from '../data/profile';
import { FEATURED_PROJECTS, PROJECTS } from '../data/projects';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const HERO_CYCLES = [
  'AI AGENTS',
  'CLINICAL RAG',
  'EDGE ML',
  'FLUTTER APPS',
  'LINUX SYSTEMS'
] as const;

const HERO_TICKER = [
  'QWEN3-VL-8B',
  'GRPO RL',
  'DUAL-INDEX FAISS',
  'TFLITE 22.8 KB',
  'FLUTTER + RIVERPOD',
  'SUPABASE RLS',
  'C++20 DAEMON',
  'GTK 4 WAYLAND',
  'LANGGRAPH'
];

function LiveLahoreClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const formatted = now.toLocaleTimeString('en-GB', {
    timeZone: 'Asia/Karachi',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  return (
    <span className="font-mono text-xs tracking-wider md:text-sm">
      {formatted} {PROFILE.timezoneLabel}
    </span>
  );
}

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const manifestoRef = useRef<HTMLElement>(null);
  const worksRef = useRef<HTMLElement>(null);
  const experienceRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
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
    target: footerRef,
    offset: ['start end', 'end end']
  });

  const smoothManifesto = useSpring(manifestoScroll, { stiffness: 150, damping: 26, mass: 0.35 });
  const portraitY = useTransform(smoothManifesto, [0, 1], [36, -36]);
  const portraitScale = useTransform(smoothManifesto, [0, 0.5, 1], [0.96, 1.02, 0.99]);
  const manifestoTextX = useTransform(smoothManifesto, [0, 1], [-14, 14]);

  const smoothWorks = useSpring(worksScroll, { stiffness: 150, damping: 28, mass: 0.35 });
  const col1Y = useTransform(smoothWorks, [0, 1], [24, -24]);
  const col2Y = useTransform(smoothWorks, [0, 1], [-18, 22]);
  const col3Y = useTransform(smoothWorks, [0, 1], [30, -26]);

  const expSpineScaleY = useSpring(expScroll, { stiffness: 180, damping: 28, mass: 0.3 });

  const smoothFooter = useSpring(footerScroll, { stiffness: 155, damping: 26, mass: 0.35 });
  const footerHeadlineY = useTransform(smoothFooter, [0, 1], [58, 0]);
  const footerHeadlineScale = useTransform(smoothFooter, [0, 1], [0.94, 1]);
  const footerBadgeY = useTransform(smoothFooter, [0, 1], [-24, 0]);

  const colLeft = FEATURED_PROJECTS.filter((_, i) => i % 3 === 0);
  const colMid = FEATURED_PROJECTS.filter((_, i) => i % 3 === 1);
  const colRight = FEATURED_PROJECTS.filter((_, i) => i % 3 === 2);

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
      {/* 1. LIVELY PORTFOLIO HERO */}
      <section
        ref={heroRef}
        id="hero"
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden border-b border-[var(--border)] pt-20 md:pt-24"
      >
        {/* Top Telemetry Strip */}
        <div className="editorial-container relative z-20 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)]/70 py-3.5">
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            <span className="inline-flex items-center gap-2 text-[var(--fg)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#65AFFF] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#65AFFF]" />
              </span>
              OPEN FOR AI / ML & FULL-STACK ROLES
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">BUILDING SINCE — Y:2022</span>
          </div>

          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
            <span className="hidden md:inline">31.52°N 74.36°E</span>
            <span className="hidden md:inline">·</span>
            <LiveLahoreClock />
            <span>·</span>
            <span className="text-[var(--fg)]">{PROJECTS.length} SHIPPED SYSTEMS</span>
          </div>
        </div>

        {/* Center Split Asymmetric Portfolio Stage */}
        <div className="editorial-container relative z-20 my-auto grid grid-cols-1 items-center gap-10 py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
          {/* Left / Main Column */}
          <div className="lg:col-span-7">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT }}
              className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]"
            >
              {PROFILE.name} · COMPUTER SCIENCE & APPLIED AI
            </motion.p>

            <h1 className="mt-4 font-display text-[clamp(2.6rem,6.4vw,5.8rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em] text-[var(--fg)]">
              <motion.span
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT }}
                className="block"
              >
                ENGINEERING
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
                THAT SHIP.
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
                label="AI Resume"
                href={PROFILE.resumes[0].href}
                download
                icon={<Download className="h-4 w-4" />}
              />
              <EditorialButton
                label="Software Resume"
                href={PROFILE.resumes[1].href}
                download
                icon={<Download className="h-4 w-4" />}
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
              <a href="#process" className="hover-text-shift inline-flex items-center gap-1.5 text-[var(--fg)]">
                <span className="text-[#65AFFF]">~</span> PROCESS
              </a>
              <a href="#experience" className="hover-text-shift inline-flex items-center gap-1.5 text-[var(--fg)]">
                <span className="text-[#65AFFF]">#</span> FLIGHT LOG
              </a>
              <a href="#contact" className="hover-text-shift inline-flex items-center gap-1.5 text-[var(--fg)]">
                <span className="text-[#65AFFF]">@</span> CONTACT
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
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
                      initial={reduce ? false : { opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduce ? undefined : { opacity: 0, scale: 0.94 }}
                      transition={{ duration: 0.28, ease: EASE_OUT }}
                      className="relative mx-auto w-[min(74vw,380px)] text-[var(--fg)]"
                    >
                      <Parallax3DObject
                        src="/renders/hero-astronaut.webp"
                        alt="3D Orbital Astronaut Explorer"
                        scrollProgress={heroScroll}
                        showRings
                        floatDistance={12}
                        floatDuration={5.6}
                        parallaxY={[0, -36]}
                        parallaxRotate={[-3, 8]}
                        parallaxScale={[1, 1.07]}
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
                        src="/portrait-bw.webp"
                        alt="Muhammad Abu Huraira"
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <Link
                to="/gallery/localcua"
                className="hover-fluid absolute -left-2 top-8 z-30 hidden rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-md sm:inline-flex"
              >
                76.97% ScreenSpot
              </Link>
              <Link
                to="/gallery/world-of-cricket"
                className="hover-fluid absolute -right-2 top-1/2 z-30 hidden rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-md sm:inline-flex"
              >
                22.8 KB Edge ML
              </Link>
              <Link
                to="/gallery/lumen"
                className="hover-fluid absolute bottom-4 left-4 z-30 hidden rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--fg)] shadow-md sm:inline-flex"
              >
                32 KB C11
              </Link>
            </div>

            <div className="mt-4 hidden self-end lg:block">
              <RotatingBadge to="/gallery" />
            </div>
          </div>
        </div>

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

          <a
            href="#manifesto"
            className="hover-text-shift hidden shrink-0 items-center gap-1.5 border-l border-[var(--border)] px-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg)] md:inline-flex"
          >
            SCROLL <ArrowDown className="h-3.5 w-3.5 text-[#65AFFF]" />
          </a>
        </div>
      </section>

      {/* 2. EDITORIAL B&W ARCHITECTURAL PORTRAIT & MANIFESTO BAND */}
      <section
        ref={manifestoRef}
        id="manifesto"
        className="relative z-20 bg-[var(--bg-invert)] py-24 text-[var(--fg-invert)] md:py-36"
      >
        <div className="editorial-container">
          <div className="mb-12 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
            <span>01 · IDENTITY & PHILOSOPHY</span>
            <span>SPACE · SYSTEMS · INTELLIGENCE</span>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Kinetic Statement with Scroll-Driven Drift */}
            <motion.div
              style={reduce ? undefined : { x: manifestoTextX }}
              className="will-change-transform lg:col-span-7"
            >
              <h2 className="space-y-1.5 font-display text-[clamp(2.4rem,6vw,5.4rem)] font-bold uppercase leading-[0.94] tracking-[-0.04em]">
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, ease: EASE_OUT }}
                  className="transition-colors duration-200 hover:text-[#65AFFF]"
                >
                  ROOTS IN SYSTEMS
                </motion.div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, delay: 0.06, ease: EASE_OUT }}
                  className="transition-colors duration-200 hover:text-[#65AFFF] md:pl-[5vw]"
                >
                  ENGINEERING,
                </motion.div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, delay: 0.12, ease: EASE_OUT }}
                  className="text-[#65AFFF]"
                >
                  BUILT FOR APPLIED AI
                </motion.div>

                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT }}
                  className="transition-colors duration-200 hover:text-[#65AFFF] md:pl-[3vw]"
                >
                  & PRODUCTION CRAFT.
                </motion.div>
              </h2>

              <motion.p
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
                className="mt-8 max-w-xl text-base leading-relaxed text-[#f5f5f5]/75 md:text-lg"
              >
                {PROFILE.bioSecondary}
              </motion.p>
            </motion.div>

            {/* Right: Seamless 1:1 Architectural B&W Portrait */}
            <div className="lg:col-span-5">
              <motion.figure
                style={reduce ? undefined : { y: portraitY, scale: portraitScale }}
                className="group relative mx-auto w-full max-w-[440px] will-change-transform"
              >
                <div className="relative aspect-square overflow-hidden rounded-[22px] border border-white/15 bg-[#141517] shadow-2xl transition-colors duration-300 group-hover:border-[#65AFFF]/60">
                  <img
                    src="/portrait-bw.webp"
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
            </div>
          </div>
        </div>
      </section>

      {/* 3. CELESTIAL BLUE 3D PARALLAX FEATURE BAND */}
      <section id="orbital-ai" className="relative bg-[#65AFFF] pt-24 text-[#1b1c1e] md:pt-32">
        <div className="editorial-container">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="flex flex-col justify-between gap-4 border-b border-[#1b1c1e]/20 pb-8 md:flex-row md:items-end"
          >
            <h2 className="font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
              Applied AI & Systems
            </h2>
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#1b1c1e]/75">
              02 · DEEP-SPACE TELEMETRY & EDGE ML
            </span>
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
            className="editorial-indent ml-auto mt-12 max-w-4xl font-display text-2xl font-medium leading-[1.22] tracking-[-0.02em] md:mt-16 md:text-4xl"
          >
            Multimodal computer-use agents, dual-index clinical RAG pipelines with refusal gates, and quantized neural networks engineered for real-world deployment.
          </motion.p>
        </div>

        <ScrollSplitPayload />
      </section>

      {/* 4. SELECTED WORKS (3-column staggered showcase) */}
      <section
        ref={worksRef}
        id="selected-work"
        className="relative border-b border-[var(--border)] bg-[var(--bg)] py-24 md:py-36"
      >
        <div className="editorial-container">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                03 · SELECTED ARCHIVE
              </span>
              <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] md:text-6xl">
                Flagship Builds
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--fg-muted)] md:text-base">
              Six flagship systems across Multimodal AI, Clinical RAG, On-Device ML, SaaS, and Linux C11. Walk the full {PROJECTS.length}-project hall in the 3D Gallery.
            </p>
          </motion.div>

          {/* 3-Column Staggered Grid */}
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
            {[
              { items: colLeft, y: col1Y, offsetClass: '' },
              { items: colMid, y: col2Y, offsetClass: 'md:mt-14' },
              { items: colRight, y: col3Y, offsetClass: 'md:mt-6' }
            ].map((col, colIdx) => (
              <motion.div
                key={colIdx}
                style={reduce ? undefined : { y: col.y }}
                className={`flex flex-col gap-6 md:gap-7 will-change-transform ${col.offsetClass}`}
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
                      className="group relative flex aspect-square flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-[#65AFFF] hover:shadow-xl"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-mono text-xs text-[var(--fg-muted)] transition-colors duration-200 group-hover:text-[#65AFFF]">
                          {project.catalog}.
                        </span>
                        <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--fg)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#65AFFF]">
                          {project.title}
                        </h3>
                      </div>

                      <div className="my-auto flex h-44 w-full items-center justify-center overflow-hidden rounded-xl">
                        {project.coverImage ? (
                          <img
                            src={project.coverImage}
                            alt={project.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
                          />
                        ) : project.logo ? (
                          <img
                            src={project.logo}
                            alt={`${project.title} logo`}
                            loading="lazy"
                            decoding="async"
                            className="h-24 w-24 object-contain transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110"
                          />
                        ) : (
                          <ProjectBlueprintVisual
                            kind={project.accentDiagram}
                            title={project.title}
                            metric={project.heroMetric}
                            className="h-full border-none bg-transparent p-3"
                          />
                        )}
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
      </section>

      {/* 5. HOW I WORK (Danilo Editorial Sequence + Scroll-Driven Spine) */}
      <HowIWorkSection />

      {/* 6. EXPERIENCE, EDUCATION, SKILLS & RESUMES */}
      <section ref={experienceRef} id="experience" className="scroll-mt-24 bg-[var(--bg)] py-24 md:py-36">
        <div className="editorial-container space-y-24">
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
                    rel="noreferrer"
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
      </section>

      {/* 7. RICH EDITORIAL FOOTER — Scroll-driven reveal + 4-column index + MA. mark */}
      <footer
        ref={footerRef}
        id="contact"
        className="scroll-mt-20 overflow-hidden bg-[#65AFFF] py-20 text-[#1b1c1e] md:py-28"
      >
        <div className="editorial-container">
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
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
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
          <div className="mt-16 grid grid-cols-1 gap-10 border-t border-[#1b1c1e]/20 pt-12 sm:grid-cols-2 lg:grid-cols-4">
            {/* Col 1: Navigation */}
            <div>
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#1b1c1e]/70">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2 font-display text-base font-semibold">
                <li>
                  <a href="#hero" className="inline-block transition-transform duration-200 hover:translate-x-1 hover:underline">
                    Overview
                  </a>
                </li>
                <li>
                  <Link to="/gallery" className="inline-block transition-transform duration-200 hover:translate-x-1 hover:underline">
                    3D Gallery ({PROJECTS.length})
                  </Link>
                </li>
                <li>
                  <a href="#process" className="inline-block transition-transform duration-200 hover:translate-x-1 hover:underline">
                    How I Work
                  </a>
                </li>
                <li>
                  <a href="#experience" className="inline-block transition-transform duration-200 hover:translate-x-1 hover:underline">
                    Flight Log & Stack
                  </a>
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
                <ul className="space-y-1.5 pt-2 font-mono text-xs">
                  {PROFILE.resumes.map((r) => (
                    <li key={r.href}>
                      <a
                        href={r.href}
                        download
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        <Download className="h-3.5 w-3.5" /> {r.label}
                      </a>
                    </li>
                  ))}
                </ul>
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
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-transform duration-200 hover:translate-x-1 hover:underline"
                  >
                    <Github className="h-4 w-4" /> GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 transition-transform duration-200 hover:translate-x-1 hover:underline"
                  >
                    <Linkedin className="h-4 w-4" /> LinkedIn
                  </a>
                </li>
              </ul>
              <div className="mt-5 space-y-1 border-t border-[#1b1c1e]/20 pt-4">
                <p className="text-sm font-medium">{PROFILE.location}</p>
                <LiveLahoreClock />
                <p className="pt-1 font-mono text-[11px] uppercase tracking-wider text-[#1b1c1e]/80">
                  ● Available for AI / ML & Full-Stack Roles
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#1b1c1e]/20 pt-6 font-mono text-xs text-[#1b1c1e]/75 sm:flex-row sm:items-center">
            <span>© 2026 {PROFILE.name}. All rights reserved.</span>
            <span>Built with React, TypeScript, Framer Motion & Lenis.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
