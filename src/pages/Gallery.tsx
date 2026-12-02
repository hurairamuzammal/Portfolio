import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Grid3X3, Orbit } from 'lucide-react';
import { Parallax3DObject } from '../components/Parallax3DObject';
import { ProjectBlueprintVisual } from '../components/ProjectBlueprintVisual';
import { PROJECT_CATEGORIES, PROJECTS, type Project, type ProjectCategory } from '../data/projects';

const EXHIBIT_SPACING = 900;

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
  const opacity = useTransform(viewZ, [-1550, -780, -35, 130, 260], [0, 1, 1, 0.22, 0]);
  const wallLean = useTransform(viewZ, [-900, -50, 75], [1, 0.03, 0]);
  const x = useTransform(wallLean, (f) => `${side * 30 * f}vw`);
  const y = useTransform(wallLean, (f) => `${(index % 2 === 0 ? -4 : 5) * f}vh`);
  const rotateY = useTransform(wallLean, (f) => `${side * 28 * f}deg`);
  const scale = useTransform(viewZ, [-1400, -60, 80], [0.62, 1.03, 1.09]);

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
      className="absolute left-1/2 top-[52%] w-[min(88vw,680px)] will-change-transform"
    >
      <Link
        to={`/gallery/${project.slug}`}
        className="group relative block overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg)] shadow-2xl transition-colors duration-300 hover:border-[#65AFFF]"
      >
        <div className="grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr]">
          {/* Visual Plate */}
          <div className="relative flex h-52 items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)] md:h-auto md:min-h-[300px] md:border-b-0 md:border-r">
            {project.coverImage ? (
              <img
                src={project.coverImage}
                alt={project.title}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            ) : project.logo ? (
              <img
                src={project.logo}
                alt={`${project.title} logo`}
                decoding="async"
                className="h-28 w-28 object-contain transition-transform duration-500 group-hover:scale-110"
              />
            ) : (
              <ProjectBlueprintVisual
                kind={project.accentDiagram}
                title={project.title}
                metric={project.heroMetric}
                className="h-full rounded-none border-none bg-transparent"
              />
            )}
            <span className="absolute left-4 top-4 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--fg)]">
              OBJ / {project.catalog}
            </span>
          </div>

          {/* Editorial Metadata */}
          <div className="flex flex-col justify-between p-6 md:p-7">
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
                    className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border)] pt-3.5 font-display text-xs font-semibold uppercase tracking-wider text-[var(--fg)]">
                <span>{project.heroMetric}</span>
                <span className="inline-flex items-center gap-1.5 text-[#65AFFF]">
                  Open Case Study
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
});

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [viewMode, setViewMode] = useState<'walk' | 'grid'>('walk');
  const [activeIndex, setActiveIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const trackRef = useRef<HTMLElement>(null);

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

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 165,
    damping: 28,
    mass: 0.35
  });

  const camZ = useTransform(
    smoothScroll,
    [0, 1],
    [-460, Math.max(0, count - 1) * EXHIBIT_SPACING + 120]
  );
  const sceneTransform = useMotionTemplate`translateZ(${camZ}px)`;
  const floorShift = useTransform(smoothScroll, [0, 1], ['0%', '-38%']);

  useMotionValueEvent(smoothScroll, 'change', (v) => {
    if (count <= 1) {
      setActiveIndex(0);
      return;
    }
    const next = Math.min(count - 1, Math.max(0, Math.round(v * (count - 1))));
    setActiveIndex(next);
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
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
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

  return (
    <main className="min-h-screen bg-[var(--bg)] pt-20 text-[var(--fg)] transition-colors duration-300">
      {/* Gallery Header with 3D Celestial Sphere Render */}
      <section className="relative overflow-hidden border-b border-[var(--border)] py-12 md:py-16">
        <div className="editorial-container relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
              <span>ARCHIVE WING</span>
              <span>·</span>
              <span>{filteredProjects.length} EXHIBITS</span>
            </div>
            <h1 className="mt-3 font-display text-[clamp(3rem,8vw,6.8rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em]">
              Project Gallery
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--fg-muted)] md:text-base">
              Scroll to walk the 3D corridor or switch to the index grid. Click any project plate to inspect its architecture, benchmarks, and source links.
            </p>
          </div>

          <div className="hidden w-56 shrink-0 text-[var(--fg)] lg:block">
            <Parallax3DObject
              src="/renders/celestial-sphere.webp"
              alt="3D Celestial Ringed Gyroscope Sphere"
              showRings={false}
              floatDistance={10}
              floatDuration={5.8}
            />
          </div>
        </div>

        {/* Filter & View Mode Toolbar */}
        <div className="editorial-container relative z-10 mt-8 flex flex-wrap items-center justify-between gap-4">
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
                      ? 'border-[#65AFFF] bg-[#65AFFF] font-semibold text-[#1b1c1e]'
                      : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[#65AFFF] hover:text-[var(--fg)]'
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
                  ? 'bg-[#65AFFF] font-semibold text-[#1b1c1e]'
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
                  ? 'bg-[#65AFFF] font-semibold text-[#1b1c1e]'
                  : 'text-[var(--fg-muted)] hover:text-[var(--fg)]'
              }`}
            >
              <Grid3X3 className="h-3.5 w-3.5" />
              Index Grid
            </button>
          </div>
        </div>
      </section>

      {/* 3D WALKING CORRIDOR MODE (Fast & spring-smoothed: ~60vh per exhibit) */}
      {viewMode === 'walk' && !reducedMotion ? (
        <section
          ref={trackRef}
          className="relative w-full"
          style={{ height: `${Math.max(count * 60, 115)}vh` }}
        >
          <div
            className="sticky top-0 h-[100dvh] overflow-hidden bg-[var(--bg)]"
            style={{ perspective: '1300px', perspectiveOrigin: '50% 48%' }}
          >
            {/* Architectural Gallery Backdrop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 50% 25%, rgba(101, 175, 255, 0.14), transparent 55%)'
              }}
            />

            {/* Architectural Wall Arches */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[8%] top-[14%] h-[58%] w-[16%] rounded-t-full border border-[var(--border)]/70"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-[8%] top-[14%] h-[58%] w-[16%] rounded-t-full border border-[var(--border)]/70"
            />

            {/* Perspective Floor Grid */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[6%] bottom-0 h-[38vh] origin-bottom opacity-60 will-change-transform"
              style={{
                y: floorShift,
                backgroundImage:
                  'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
                backgroundSize: '68px 68px',
                clipPath: 'polygon(12% 0, 88% 0, 100% 100%, 0 100%)'
              }}
            />

            {/* Top HUD Counter */}
            <div className="editorial-container pointer-events-none relative z-30 flex items-center justify-between pt-24">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#65AFFF]">
                  SCROLL TO WALK · CLICK PLATE TO INSPECT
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

            {/* 3D Z-Axis Exhibit Corridor */}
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

            {/* Bottom Corridor Controls */}
            <div className="absolute inset-x-0 bottom-6 z-40 flex flex-col items-center gap-3 px-4">
              <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)]/95 px-3 py-2 shadow-lg">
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
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--fg-muted)]">
                        {project.catalog}.
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-[#65AFFF]">
                        {project.category}
                      </span>
                    </div>

                    <div className="mt-5 flex h-44 w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border)]/60 bg-[var(--bg-subtle)]">
                      {project.coverImage ? (
                        <img
                          src={project.coverImage}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : project.logo ? (
                        <img
                          src={project.logo}
                          alt={`${project.title} logo`}
                          loading="lazy"
                          decoding="async"
                          className="h-20 w-20 object-contain transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <ProjectBlueprintVisual
                          kind={project.accentDiagram}
                          title={project.title}
                          metric={project.heroMetric}
                          className="h-full rounded-none border-none bg-transparent p-3"
                        />
                      )}
                    </div>

                    <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-[var(--fg)] group-hover:text-[#65AFFF]">
                      {project.title}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[var(--fg-muted)]">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--fg-muted)]">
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
