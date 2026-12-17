import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue
} from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Grid3X3, Orbit } from 'lucide-react';
import { Parallax3DObject } from '../components/Parallax3DObject';
import { ProjectCardHeader, ProjectCardVisual, ProjectLogoBadge } from '../components/ProjectCardVisual';
import { scrollToTarget } from '../components/SmoothScrollProvider';
import { PROJECT_CATEGORIES, PROJECTS, type Project, type ProjectCategory } from '../data/projects';

const EXHIBIT_SPACING = 960;

const CATEGORY_GLOW: Record<ProjectCategory, string> = {
  'AI & Agents': 'rgba(101, 175, 255, 0.22)',
  'Mobile & Flutter': 'rgba(45, 223, 200, 0.20)',
  'Full-Stack & SaaS': 'rgba(0, 224, 196, 0.20)',
  'Systems & ML Foundations': 'rgba(96, 165, 250, 0.22)'
};

const CorridorPlate = memo(function CorridorPlate({
  project,
  index,
  activeIndex,
  camZ
}: {
  project: Project;
  index: number;
  activeIndex: number;
  camZ: MotionValue<number>;
}) {
  const distance = Math.abs(index - activeIndex);
  const isVisible = distance <= 3;

  const side = index % 2 === 0 ? -1 : 1;
  const viewZ = useTransform(camZ, (z) => z - index * EXHIBIT_SPACING);
  const opacity = useTransform(viewZ, [-1650, -820, -40, 140, 280], [0, 0.92, 1, 0.24, 0]);
  const wallLean = useTransform(viewZ, [-960, -50, 75], [1, 0.02, 0]);
  const x = useTransform(wallLean, (f) => `${side * 32 * f}vw`);
  const y = useTransform(wallLean, (f) => `${(index % 2 === 0 ? -4 : 5) * f}vh`);
  const rotateY = useTransform(wallLean, (f) => `${side * 32 * f}deg`);
  const scale = useTransform(viewZ, [-1500, -40, 110], [0.56, 1.02, 1.18]);

  const transform = useMotionTemplate`translate(-50%, -50%) translateX(${x}) translateY(${y}) translateZ(${-index * EXHIBIT_SPACING}px) rotateY(${rotateY}) scale(${scale})`;

  const isFocused = index === activeIndex;

  if (!isVisible) return null;

  return (
    <motion.div
      style={{
        transform,
        opacity,
        transformStyle: 'preserve-3d',
        zIndex: isFocused ? 40 : Math.max(1, 30 - distance),
        pointerEvents: isFocused ? 'auto' : 'none'
      }}
      className="absolute left-1/2 top-[53%] w-[min(92vw,840px)] will-change-transform"
    >
      <Link
        to={`/gallery/${project.slug}`}
        className={`group relative block overflow-hidden rounded-[28px] border bg-[var(--bg-elevated)]/95 text-[var(--fg)] transition-[transform,border-color,box-shadow] duration-300 ${
          isFocused
            ? 'border-[#65AFFF]/65 shadow-[0_36px_90px_rgba(0,0,0,0.42),0_0_40px_rgba(101,175,255,0.16)]'
            : 'border-[var(--border)] shadow-2xl'
        }`}
      >
        <div className="grid grid-cols-1 md:grid-cols-[1.08fr_0.92fr]">
          {/* Left Visual Showcase — Prominent Top-Left Logo + Centered Device Mockup */}
          <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]/90 p-5 md:min-h-[340px] md:border-b-0 md:border-r md:p-6">
            <div className="flex items-center gap-2.5">
              <ProjectLogoBadge project={project} size="md" />
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--fg)]">
                OBJ / {project.catalog}
              </span>
            </div>
            <div className="my-auto py-2">
              <ProjectCardVisual project={project} />
            </div>
          </div>

          {/* Right Curator Plaque */}
          <div className="flex flex-col justify-between p-6 md:p-8">
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#65AFFF]">
                <span>{project.category}</span>
                <span className="text-[var(--fg-muted)]">{project.year}</span>
              </div>

              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-[var(--fg)] transition-colors group-hover:text-[#65AFFF] md:text-3xl">
                {project.title}
              </h2>
              <p className="mt-1.5 text-xs font-medium text-[var(--fg-muted)]">
                {project.subtitle}
              </p>
              <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                {project.summary}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] pt-4 font-display text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
                <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                  {project.heroMetric}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#65AFFF] px-3.5 py-1.5 text-[#1b1c1e] transition-transform duration-200 group-hover:translate-x-0.5">
                  Inspect Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>

      {/* Floor reflection shadow under focused monolith */}
      {isFocused && (
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto mt-3 h-4 w-[72%] rounded-full bg-[#65AFFF]/20 blur-xl"
        />
      )}
    </motion.div>
  );
});

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'walk' | 'grid'>('walk');
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const galleryHeroRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLElement>(null);

  const { scrollYProgress: galleryHeroScroll } = useScroll({
    target: galleryHeroRef,
    offset: ['start start', 'end end']
  });

  const torusX = useTransform(galleryHeroScroll, [0.04, 0.55], ['0vw', '28vw']);
  const torusScale = useTransform(galleryHeroScroll, [0.04, 0.55, 1], [1.14, 0.76, 0.7]);
  const torusRotate = useTransform(galleryHeroScroll, [0, 0.6, 1], [0, 14, 22]);
  const galleryIntroOpacity = useTransform(galleryHeroScroll, [0.14, 0.48], [0, 1]);
  const galleryIntroY = useTransform(galleryHeroScroll, [0.14, 0.5], [40, 0]);
  const galleryCueOpacity = useTransform(galleryHeroScroll, [0, 0.16], [1, 0]);

  // Pointer-driven 3D camera look-around (zero React re-renders)
  const rawCamX = useMotionValue(0);
  const rawCamY = useMotionValue(0);
  const camTiltX = useSpring(rawCamX, { stiffness: 120, damping: 24, mass: 0.4 });
  const camTiltY = useSpring(rawCamY, { stiffness: 120, damping: 24, mass: 0.4 });

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawCamY.set(nx * 5);
    rawCamX.set(-ny * 3);
  };

  const handleStagePointerLeave = () => {
    rawCamX.set(0);
    rawCamY.set(0);
  };

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? PROJECTS
        : PROJECTS.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  const count = filteredProjects.length;
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end']
  });

  const camZ = useTransform(
    scrollYProgress,
    [0, 1],
    [-480, Math.max(0, count - 1) * EXHIBIT_SPACING + 120]
  );
  const sceneTransform = useMotionTemplate`rotateX(${camTiltX}deg) rotateY(${camTiltY}deg) translateZ(${camZ}px)`;
  const floorBackgroundY = useTransform(scrollYProgress, [0, 1], ['0px', '320px']);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    if (count <= 1) {
      setActiveIndex((prev) => (prev === 0 ? prev : 0));
      return;
    }
    const next = Math.min(count - 1, Math.max(0, Math.round(v * (count - 1))));
    setActiveIndex((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const jumpToExhibit = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || count <= 1) return;
      const clamped = Math.min(count - 1, Math.max(0, index));
      const scrollable = track.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const targetTop = track.offsetTop + (clamped / (count - 1)) * scrollable;
      scrollToTarget(targetTop, { duration: 0.85 });
    },
    [count]
  );

  useEffect(() => {
    if (viewMode !== 'walk' || reducedMotion) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        jumpToExhibit(activeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        jumpToExhibit(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [viewMode, reducedMotion, activeIndex, jumpToExhibit]);

  const currentProject = filteredProjects[activeIndex] ?? filteredProjects[0];
  const activeGlow = currentProject ? CATEGORY_GLOW[currentProject.category] : 'rgba(101, 175, 255, 0.2)';

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--fg)] transition-colors duration-300">
      {/* Centered 3D Chrome Mobius Opening Runway:
          Loads with ONLY the 3D Mobius Torus centered; wheel scrolling smoothly
          moves it to its right-side header position while revealing Gallery controls. */}
      <section
        ref={galleryHeroRef}
        className={`relative border-b border-[var(--border)] bg-[var(--bg)] ${
          reducedMotion ? 'min-h-[100dvh] pt-24' : 'h-[195vh]'
        }`}
      >
        <div className="sticky top-0 flex h-[100dvh] w-full flex-col justify-center overflow-hidden pt-16">
          <div className="editorial-container relative flex h-full w-full items-center">
            {/* Left Gallery Heading + Filters: Reveals smoothly as you scroll */}
            <motion.div
              style={reducedMotion ? undefined : { opacity: galleryIntroOpacity, y: galleryIntroY }}
              className="relative z-20 max-w-2xl will-change-transform lg:w-[62%]"
            >
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#7CC4FA]">
                <span>EXHIBITION HALL</span>
                <span>·</span>
                <span>{filteredProjects.length} CURATED SYSTEMS</span>
              </div>
              <h1 className="mt-4 font-display text-[clamp(2.8rem,7vw,6rem)] font-bold uppercase leading-[0.92] tracking-[-0.04em]">
                Project Gallery
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--fg-muted)] md:text-base">
                Walk the 3D exhibition hall or switch to the index grid. Move your pointer to pan the camera and click any monolith to inspect its architecture, benchmarks, and source code.
              </p>

              {/* Filter & View Mode Toolbar */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap gap-2">
                  {PROJECT_CATEGORIES.map((category) => {
                    const active = selectedCategory === category;
                    return (
                      <motion.button
                        key={category}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setSelectedCategory(category)}
                        className={`cursor-pointer rounded-full border px-4 py-1.5 font-display text-xs uppercase tracking-wider transition-colors ${
                          active
                            ? 'border-[#7CC4FA] bg-[#7CC4FA] font-semibold text-[#1b1c1e]'
                            : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[#7CC4FA] hover:text-[var(--fg)]'
                        }`}
                      >
                        {category}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('walk')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs uppercase transition-colors ${
                      viewMode === 'walk'
                        ? 'bg-[#7CC4FA] font-semibold text-[#1b1c1e]'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <Orbit className="h-3.5 w-3.5" />
                    3D Walk
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs uppercase transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-[#7CC4FA] font-semibold text-[#1b1c1e]'
                        : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
                    }`}
                  >
                    <Grid3X3 className="h-3.5 w-3.5" />
                    Index Grid
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Centered 3D Mobius Sculpture: Starts dead center, glides right on wheel scroll */}
            <motion.div
              style={
                reducedMotion
                  ? undefined
                  : { x: torusX, scale: torusScale, rotate: torusRotate }
              }
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center will-change-transform"
            >
              <div className="w-[min(70vw,360px)]">
                <Parallax3DObject
                  src="/renders/chrome-torus-contact.webp"
                  alt="3D Liquid-Chrome Mobius Sculpture"
                  showRings={false}
                  fetchPriority="high"
                  floatDistance={10}
                  floatDuration={5.8}
                />
              </div>
            </motion.div>
          </div>

          {/* Minimal Scroll Cue */}
          <motion.div
            style={reducedMotion ? undefined : { opacity: galleryCueOpacity }}
            className="absolute inset-x-0 bottom-7 z-30 flex justify-center will-change-transform"
          >
            <button
              type="button"
              onClick={() => scrollToTarget(window.innerHeight * 0.68, { duration: 0.95 })}
              className="group inline-flex cursor-pointer flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--fg-muted)] transition-colors duration-200 hover:text-[var(--fg)]"
            >
              <span>SCROLL</span>
              <motion.span
                animate={reducedMotion ? undefined : { y: [0, 5, 0] }}
                transition={
                  reducedMotion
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

      {/* 3D MUSEUM EXHIBITION HALL */}
      {viewMode === 'walk' && !reducedMotion ? (
        <section
          ref={trackRef}
          className="relative w-full"
          style={{ height: `${Math.max(count * 62, 120)}vh` }}
        >
          <div
            onPointerMove={handleStagePointerMove}
            onPointerLeave={handleStagePointerLeave}
            className="sticky top-0 h-[100dvh] overflow-hidden bg-[var(--bg)]"
            style={{ perspective: '1300px', perspectiveOrigin: '50% 48%' }}
          >
            {/* Dynamic Per-Exhibit Ambient Lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-all duration-700"
              style={{
                background: `radial-gradient(circle at 50% 34%, ${activeGlow}, transparent 58%)`
              }}
            />

            {/* Overhead Museum Skylight Beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-[55%] w-[60vw] -translate-x-1/2 bg-gradient-to-b from-[#65AFFF]/10 via-transparent to-transparent blur-3xl"
            />

            {/* Giant Back-Wall Exhibit Title */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[26%] z-0 flex items-center justify-center overflow-hidden px-4"
            >
              <AnimatePresence mode="wait">
                {currentProject && (
                  <motion.div
                    key={currentProject.slug}
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 0.08, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -24, scale: 1.04 }}
                    transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                    className="select-none whitespace-nowrap text-center font-display text-[clamp(3.6rem,13vw,11.5rem)] font-bold uppercase leading-none tracking-[-0.05em] text-[var(--fg)]"
                  >
                    {currentProject.catalog} · {currentProject.title}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* True CSS 3D Perspective Floor Plane + Runway Light Rails */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[44vh] overflow-hidden"
              style={{ perspective: '420px' }}
            >
              <motion.div
                style={{
                  transform: 'rotateX(76deg) translateY(-10%)',
                  backgroundPositionY: floorBackgroundY,
                  backgroundImage:
                    'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                  backgroundSize: '64px 64px'
                }}
                className="mx-auto h-[200%] w-[160%] -translate-x-[18%] opacity-55 will-change-transform"
              />
              {/* Vanishing runway light rails */}
              <div className="absolute inset-x-0 bottom-0 h-full bg-gradient-to-t from-[var(--bg)] via-transparent to-[var(--bg)]" />
            </div>

            {/* Top HUD Counter */}
            <div className="editorial-container pointer-events-none relative z-30 flex items-center justify-between pt-24">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#65AFFF]">
                  SCROLL OR USE ← / → TO WALK · CLICK MONOLITH TO INSPECT
                </p>
                {currentProject && (
                  <p className="mt-1 font-display text-lg font-semibold text-[var(--fg)]">
                    {currentProject.catalog}. {currentProject.title}
                  </p>
                )}
              </div>
              <div className="text-right font-mono text-sm tracking-widest text-[var(--fg)]">
                {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </div>
            </div>

            {/* 3D Z-Axis Exhibition Hall */}
            <motion.div
              className="absolute inset-0 will-change-transform"
              style={{ transform: sceneTransform, transformStyle: 'preserve-3d' }}
            >
              {filteredProjects.map((project, index) => (
                <CorridorPlate
                  key={project.slug}
                  project={project}
                  index={index}
                  activeIndex={activeIndex}
                  camZ={camZ}
                />
              ))}
            </motion.div>

            {/* Bottom Frosted-Glass Museum HUD Dock */}
            <div className="absolute inset-x-0 bottom-6 z-40 flex flex-col items-center gap-3 px-4">
              <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/85 px-3 py-2 shadow-xl backdrop-blur-xl">
                <button
                  type="button"
                  onClick={() => jumpToExhibit(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Previous project"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg)] transition-colors hover:border-[#65AFFF] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  {filteredProjects.map((p, idx) => (
                    <button
                      key={p.slug}
                      type="button"
                      title={`${p.catalog}. ${p.title}`}
                      onClick={() => jumpToExhibit(idx)}
                      aria-label={`Jump to ${p.title}`}
                      className={`h-2 cursor-pointer rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-7 bg-[#65AFFF]'
                          : 'w-2 bg-[var(--border)] hover:bg-[var(--fg-muted)]'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => jumpToExhibit(activeIndex + 1)}
                  disabled={activeIndex >= count - 1}
                  aria-label="Next project"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--fg)] transition-colors hover:border-[#65AFFF] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

                {currentProject && (
                  <Link
                    to={`/gallery/${currentProject.slug}`}
                    className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-[#65AFFF] px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-wider text-[#1b1c1e] transition-opacity hover:opacity-90"
                  >
                    Inspect
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      ) : (
        /* INDEX GRID MODE */
        <section className="py-16 md:py-24">
          <div className="editorial-container grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.35) }}
                whileHover={reducedMotion ? undefined : { y: -5 }}
              >
                <Link
                  to={`/gallery/${project.slug}`}
                  className="group flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors duration-300 hover:border-[#65AFFF] hover:shadow-xl"
                >
                  <div>
                    <ProjectCardHeader project={project} />

                    <div className="mt-4 flex w-full items-center justify-center rounded-xl border border-[var(--border)]/60 bg-[var(--bg-subtle)] py-3">
                      <ProjectCardVisual project={project} />
                    </div>

                    <p className="mt-4 text-xs font-medium text-[var(--fg-muted)]">
                      {project.subtitle}
                    </p>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono text-xs text-[var(--fg-muted)]">
                    <span>{project.heroMetric}</span>
                    <span className="inline-flex items-center gap-1 font-display font-semibold uppercase text-[var(--fg)] group-hover:text-[#65AFFF]">
                      Inspect <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
