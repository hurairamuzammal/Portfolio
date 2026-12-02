import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ExternalLink, FileText, Github, X } from 'lucide-react';
import { EditorialButton } from '../components/EditorialButton';
import { ProjectBlueprintVisual } from '../components/ProjectBlueprintVisual';
import { PROJECTS } from '../data/projects';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index === -1) {
    return <Navigate to="/gallery" replace />;
  }

  const project = PROJECTS[index];
  const prevProject = PROJECTS[(index - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main className="min-h-screen bg-[var(--bg)] pb-24 pt-24 text-[var(--fg)] transition-colors duration-300 md:pt-28">
      <div className="editorial-container">
        {/* Top Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
          <Link
            to="/gallery"
            className="hover-text-shift inline-flex items-center gap-2 font-display text-sm font-medium uppercase tracking-wider text-[var(--fg)]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Gallery
          </Link>

          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
            <span className="text-[#65AFFF]">OBJ / {project.catalog}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>
        </div>

        {/* Hero Title & Links */}
        <header className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--fg-muted)]"
            >
              {project.affiliation}
            </motion.p>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05, ease: EASE_OUT }}
              className="mt-3 font-display text-[clamp(2.5rem,6.5vw,5.4rem)] font-bold uppercase leading-[0.9] tracking-[-0.04em]"
            >
              {project.title}
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
              className="mt-4 max-w-2xl text-lg leading-relaxed text-[var(--fg-muted)] md:text-xl"
            >
              {project.subtitle}
            </motion.p>
          </div>

          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <EditorialButton
              label="GitHub Repo"
              href={project.github}
              external
              icon={<Github className="h-4 w-4" />}
            />
            {project.liveUrl && (
              <EditorialButton
                label="Live Demo"
                href={project.liveUrl}
                external
                icon={<ExternalLink className="h-4 w-4" />}
              />
            )}
          </div>
        </header>

        {/* Secondary Links */}
        {project.secondaryLinks && project.secondaryLinks.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.secondaryLinks.map((sec) => (
              <a
                key={sec.url}
                href={sec.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover-fluid inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-2 font-mono text-xs text-[var(--fg)]"
              >
                <FileText className="h-3.5 w-3.5 text-[#65AFFF]" />
                {sec.label}
              </a>
            ))}
          </div>
        )}

        {/* Quantified Metrics Strip */}
        <section className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {project.metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 + idx * 0.04, ease: EASE_OUT }}
              className="hover-fluid rounded-[18px] border border-[var(--border)] bg-[var(--bg-elevated)] p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                {metric.label}
              </p>
              <p className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--fg)] md:text-3xl">
                {metric.value}
              </p>
            </motion.div>
          ))}
        </section>

        {/* Visual Showcase */}
        <section className="mt-12">
          {project.galleryImages && project.galleryImages.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.galleryImages.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightboxSrc(img.src)}
                  className={`group cursor-pointer overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--bg-elevated)] text-left transition-colors duration-200 hover:border-[#65AFFF] ${
                    i === 0 && project.galleryImages!.length % 2 === 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--bg-subtle)]">
                    <img
                      src={img.src}
                      alt={img.caption}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between px-5 py-3.5 font-mono text-xs text-[var(--fg-muted)]">
                    <span>{img.caption}</span>
                    <span className="text-[#65AFFF]">Click to zoom</span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="min-h-[300px] lg:col-span-8">
                <ProjectBlueprintVisual
                  kind={project.accentDiagram}
                  title={project.title}
                  metric={project.heroMetric}
                  className="min-h-[300px]"
                />
              </div>
              {project.logo && (
                <div className="flex flex-col items-center justify-center rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-10 lg:col-span-4">
                  <img
                    src={project.logo}
                    alt={`${project.title} emblem`}
                    className="h-28 w-28 object-contain"
                  />
                  <span className="mt-4 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                    Project Mark
                  </span>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Editorial Case Study Narrative */}
        <section className="mt-16 grid grid-cols-1 gap-10 border-t border-[var(--border)] pt-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
                01 · Problem & Context
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--fg)] md:text-lg">
                {project.problem}
              </p>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
                02 · Architecture & Approach
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--fg-muted)] md:text-lg">
                {project.architecture}
              </p>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
                03 · Key Engineering Highlights
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--fg)]">
                {project.highlights.map((item) => (
                  <li key={item} className="hover-text-shift flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65AFFF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
                04 · Tech Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="hover-fluid rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--fg)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* System Architecture Deep Dive */}
        <section className="mt-16 border-t border-[var(--border)] pt-12">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">
              System Architecture Deep Dive
            </h2>
            <span className="font-mono text-xs uppercase tracking-wider text-[#65AFFF]">
              TECHNICAL BREAKDOWN
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {project.deepDive.map((block, i) => (
              <motion.div
                key={block.title}
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: i * 0.06, ease: EASE_OUT }}
                className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-[#65AFFF]"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#65AFFF]">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[var(--fg)]">
                  {block.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {block.body}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Benchmarks Table (if present) */}
        {project.benchmarks && project.benchmarks.length > 0 && (
          <section className="mt-16 border-t border-[var(--border)] pt-12">
            <h2 className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">
              Evaluation & Benchmarks
            </h2>
            <div className="mt-6 overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)]">
              <div className="divide-y divide-[var(--border)]">
                {project.benchmarks.map((row) => (
                  <div
                    key={row.metric}
                    className="grid grid-cols-1 gap-2 px-6 py-4 transition-colors duration-200 hover:bg-[var(--bg-subtle)] sm:grid-cols-12 sm:items-center"
                  >
                    <span className="font-display text-base font-semibold sm:col-span-4">
                      {row.metric}
                    </span>
                    <span className="font-mono text-sm font-semibold text-[#65AFFF] sm:col-span-3">
                      {row.value}
                    </span>
                    <span className="text-sm text-[var(--fg-muted)] sm:col-span-5">
                      {row.notes}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Engineering Challenges & Solutions */}
        <section className="mt-16 border-t border-[var(--border)] pt-12">
          <h2 className="font-display text-2xl font-bold uppercase tracking-tight md:text-3xl">
            Engineering Tradeoffs & Solutions
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {project.engineeringDecisions.map((item) => (
              <div
                key={item.challenge}
                className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-colors duration-200 hover:border-[#65AFFF]"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--fg-muted)]">
                  Challenge
                </p>
                <p className="mt-1.5 text-sm font-medium leading-relaxed text-[var(--fg)]">
                  {item.challenge}
                </p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-wider text-[#65AFFF]">
                  Solution
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Prev / Next Exhibit Navigation */}
        <nav className="mt-20 grid grid-cols-1 gap-4 border-t border-[var(--border)] pt-10 sm:grid-cols-2">
          <Link
            to={`/gallery/${prevProject.slug}`}
            className="group flex items-center justify-between rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#65AFFF]"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                <ArrowLeft className="h-3.5 w-3.5" /> Previous · {prevProject.catalog}
              </span>
              <p className="mt-1.5 font-display text-xl font-bold group-hover:text-[#65AFFF]">
                {prevProject.title}
              </p>
            </div>
          </Link>

          <Link
            to={`/gallery/${nextProject.slug}`}
            className="group flex items-center justify-between rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-right transition-all duration-200 hover:-translate-y-0.5 hover:border-[#65AFFF]"
          >
            <div className="ml-auto">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--fg-muted)]">
                Next · {nextProject.catalog} <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <p className="mt-1.5 font-display text-xl font-bold group-hover:text-[#65AFFF]">
                {nextProject.title}
              </p>
            </div>
          </Link>
        </nav>
      </div>

      {/* Lightbox Modal */}
      {lightboxSrc && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxSrc(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
        >
          <button
            type="button"
            aria-label="Close image preview"
            onClick={() => setLightboxSrc(null)}
            className="absolute right-6 top-6 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white hover:border-[#65AFFF]"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={lightboxSrc}
            alt="Project preview"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] max-w-[92vw] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </main>
  );
}
