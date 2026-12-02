import { useCallback, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue
} from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';
import { EASE_OUT, SCROLL_SPRING } from './ScrollStage';
import { SectionHeader } from './SectionHeader';
import { scrollToTarget } from './SmoothScrollProvider';

type ProcessChapter = {
  number: string;
  verb: string;
  title: string;
  summary: string;
  bullets: string[];
  readoutTitle: string;
  readoutItems: string[];
  tone: string;
};

const PROCESS_CHAPTERS: ProcessChapter[] = [
  {
    number: '01',
    verb: 'SCOPE',
    title: 'Define Scope & Architecture',
    summary:
      'Every engagement starts by locking down the core problem statement, technical constraints, success metrics, and delivery milestones before writing code.',
    bullets: [
      'Align on requirements, user flows, and edge cases upfront',
      'Establish architecture boundaries, data contracts, and milestones'
    ],
    readoutTitle: 'ALIGNMENT CHECK',
    readoutItems: ['Problem · Defined', 'Scope · Mapped', 'Milestones · Locked'],
    tone: '#65AFFF'
  },
  {
    number: '02',
    verb: 'PLAN',
    title: 'AI-Accelerated Planning, Human Ownership',
    summary:
      'AI coding agents rapidly explore flows, database schemas, and edge cases while I evaluate tradeoffs and make every architectural decision.',
    bullets: [
      'Agents draft structural blueprints, schemas, and test matrices',
      'Engineer audits every tradeoff, security boundary, and interface'
    ],
    readoutTitle: 'DECISION FLOW',
    readoutItems: ['01 · Spec Input', '02 · Agent Blueprint', '03 · Human Decision'],
    tone: '#5BA6FA'
  },
  {
    number: '03',
    verb: 'BUILD',
    title: 'Build in Modular Stages',
    summary:
      'Systems ship in clean vertical increments — responsive Flutter and Next.js client apps first, tailored backend services and database rules next, and fine-tuned models or grounded AI pipelines on top.',
    bullets: [
      'Apps: Flutter cross-platform mobile/desktop and Next.js/React web interfaces',
      'AI & Backend: Fine-tuned VLMs (LoRA/GRPO), FAISS RAG, TFLite edge models, Supabase & FastAPI'
    ],
    readoutTitle: 'STACK LAYERS',
    readoutItems: ['Flutter · Next.js', 'LoRA · GRPO · RAG', 'Supabase · FastAPI'],
    tone: '#509DF5'
  },
  {
    number: '04',
    verb: 'VERIFY',
    title: 'Reviewed, Secure & Verified',
    summary:
      'Agents write fast, so verification is stricter. Every diff is manually audited line by line, secrets stay server-side behind RLS/env boundaries, and builds are tested on real hardware.',
    bullets: [
      'Manual line-by-line review of every agent-assisted diff',
      'Secrets kept strictly server-side; verified on real mobile and desktop devices'
    ],
    readoutTitle: 'AUDIT GATES',
    readoutItems: ['Diffs Reviewed', 'Secrets Server-Side', 'Real-Device QA'],
    tone: '#4694F0'
  },
  {
    number: '05',
    verb: 'SHIP',
    title: 'Production Delivery & Handover',
    summary:
      'Delivery means a working, reproducible system backed by clean version-controlled source code and a concise engineering handover so any team can extend it immediately.',
    bullets: [
      'Working production deployment with reproducible setup',
      'Modular, typed source repository and architecture handover notes'
    ],
    readoutTitle: 'DELIVERABLES',
    readoutItems: ['Working System', 'Clean Source Code', 'Handover Docs'],
    tone: '#65AFFF'
  }
];

function ProcessBlueCard({ chapter }: { chapter: ProcessChapter }) {
  return (
    <article
      style={{ backgroundColor: chapter.tone }}
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#1b1c1e]/15 p-7 text-[#1b1c1e] shadow-[0_24px_60px_rgba(0,0,0,0.22)] md:p-9"
    >
      {/* Subtle glossy top sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/25 to-transparent"
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1b1c1e]/75">
            CHAPTER {chapter.number} / 05
          </span>
          <span className="rounded-full bg-[#1b1c1e] px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f5f5f5]">
            {chapter.verb}
          </span>
        </div>

        <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#1b1c1e] md:text-3xl">
          {chapter.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#1b1c1e]/85 md:text-base">
          {chapter.summary}
        </p>

        <ul className="mt-5 space-y-2 text-sm font-medium text-[#1b1c1e]">
          {chapter.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1b1c1e]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-6 border-t border-[#1b1c1e]/15 pt-4">
        <p className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1b1c1e]/75">
          <ShieldCheck className="h-3.5 w-3.5 text-[#1b1c1e]" />
          {chapter.readoutTitle}
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {chapter.readoutItems.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1b1c1e] px-3 py-1 font-mono text-[11px] font-medium text-[#f5f5f5]"
            >
              <Check className="h-3 w-3 text-[#65AFFF]" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function DesktopDeckCard({
  chapter,
  index,
  total,
  progress
}: {
  chapter: ProcessChapter;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const step = 1 / (total - 1);
  const center = index * step;

  const y = useTransform(
    progress,
    [center - step, center, center + step, 1],
    index === 0
      ? ['0%', '0%', '-5%', '-14%']
      : ['108%', '0%', '-5%', `${-5 - (total - 1 - index) * 3.5}%`]
  );

  const scale = useTransform(
    progress,
    [center - step, center, center + step, 1],
    index === 0
      ? [1, 1, 0.955, 0.87]
      : [0.9, 1, 0.955, Math.max(0.84, 1 - (total - 1 - index) * 0.04)]
  );

  const restTilt = index % 2 === 0 ? -3.4 : 2.9;
  const rotateZ = useTransform(
    progress,
    [center - step, center, center + step, 1],
    index === 0
      ? [0, 0, restTilt, restTilt * 1.4]
      : [5.2, 0, restTilt, restTilt * 1.35]
  );

  const rotateX = useTransform(
    progress,
    [center - step, center, center + step],
    index === 0 ? [0, 0, -2.5] : [9, 0, -2.5]
  );

  const opacity = useTransform(
    progress,
    [center - step * 0.85, center - step * 0.25, center, center + step, center + step * 2.2],
    index === 0 ? [1, 1, 1, 0.78, 0.32] : [0, 0.92, 1, 0.78, 0.32]
  );

  return (
    <motion.div
      style={{
        y,
        scale,
        rotateZ,
        rotateX,
        opacity,
        zIndex: index + 1
      }}
      className="absolute inset-0 origin-center will-change-transform"
    >
      <ProcessBlueCard chapter={chapter} />
    </motion.div>
  );
}

function MobileTiltCard({
  chapter,
  index,
  reduce
}: {
  chapter: ProcessChapter;
  index: number;
  reduce: boolean | null;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center']
  });
  const smooth = useSpring(scrollYProgress, SCROLL_SPRING);
  const rotateZ = useTransform(smooth, [0, 1], [index % 2 === 0 ? -2.2 : 2.2, 0]);
  const scale = useTransform(smooth, [0, 1], [0.95, 1]);

  return (
    <motion.div
      ref={cardRef}
      style={reduce ? undefined : { rotateZ, scale }}
      className="will-change-transform"
    >
      <ProcessBlueCard chapter={chapter} />
    </motion.div>
  );
}

export function HowIWorkSection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ['start start', 'end end']
  });

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const barScaleX = useTransform(smoothProgress, [0, 1], [0.2, 1]);

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    const next = Math.min(
      PROCESS_CHAPTERS.length - 1,
      Math.max(0, Math.round(latest * (PROCESS_CHAPTERS.length - 1)))
    );
    if (activeRef.current !== next) {
      activeRef.current = next;
      setActiveIndex(next);
    }
  });

  const jumpToChapter = useCallback((idx: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const runwayTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY = runwayTop + (idx / (PROCESS_CHAPTERS.length - 1)) * scrollable;
    scrollToTarget(targetY, { duration: 0.85 });
  }, []);

  return (
    <section
      id="process"
      className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--bg)]"
    >
      {/* Desktop / Tablet Sticky Tilting Blue Card Runway */}
      <div ref={runwayRef} className="relative hidden h-[310vh] md:block">
        <div className="sticky top-0 flex h-[100dvh] items-center overflow-x-clip py-20">
          <div className="editorial-container grid grid-cols-12 items-center gap-10 lg:gap-14">
            {/* Left Column: Header + Live Chapter Selector */}
            <div className="col-span-5 space-y-8">
              <SectionHeader
                eyebrow="04 · ENGINEERING PROCESS"
                title="How I Work"
                eyebrowClassName="text-[#65AFFF]"
                borderClassName="border-[var(--border)] pb-6"
              />

              <p className="text-sm leading-relaxed text-[var(--fg-muted)] lg:text-base">
                From initial problem framing to audited, production-ready delivery — scroll to cycle through the five engineering chapters.
              </p>

              {/* Progress indicator */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em]">
                  <span className="text-[var(--fg-muted)]">ACTIVE CHAPTER</span>
                  <span className="text-[#65AFFF]">
                    0{activeIndex + 1} / 0{PROCESS_CHAPTERS.length}
                  </span>
                </div>
                <div className="h-[2px] w-full overflow-hidden rounded-full bg-[var(--border)]">
                  <motion.div
                    style={
                      reduce
                        ? { scaleX: (activeIndex + 1) / PROCESS_CHAPTERS.length, transformOrigin: '0% 50%' }
                        : { scaleX: barScaleX, transformOrigin: '0% 50%' }
                    }
                    className="h-full w-full bg-[#65AFFF]"
                  />
                </div>
              </div>

              {/* Clickable Chapter Rail */}
              <div className="flex flex-wrap gap-2">
                {PROCESS_CHAPTERS.map((ch, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={ch.number}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                        isActive
                          ? 'border-[#65AFFF] bg-[#65AFFF] font-semibold text-[#1b1c1e]'
                          : 'border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--fg-muted)] hover:border-[#65AFFF] hover:text-[var(--fg)]'
                      }`}
                    >
                      {ch.number} · {ch.verb}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: 3D Perspective Celestial Blue Tilting Deck */}
            <div className="col-span-7 flex items-center justify-center">
              <div
                style={{ perspective: '1200px' }}
                className="relative h-[430px] w-full max-w-[600px] lg:h-[465px]"
              >
                {PROCESS_CHAPTERS.map((chapter, idx) =>
                  reduce ? (
                    idx === activeIndex ? (
                      <div key={chapter.number} className="h-full w-full">
                        <ProcessBlueCard chapter={chapter} />
                      </div>
                    ) : null
                  ) : (
                    <DesktopDeckCard
                      key={chapter.number}
                      chapter={chapter}
                      index={idx}
                      total={PROCESS_CHAPTERS.length}
                      progress={smoothProgress}
                    />
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Clean Vertical Tilting Stack */}
      <div className="editorial-container py-20 md:hidden">
        <SectionHeader
          eyebrow="04 · ENGINEERING PROCESS"
          title="How I Work"
          eyebrowClassName="text-[#65AFFF]"
          subtitle="Five engineering chapters uniting AI speed with strict human ownership."
        />

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="mt-10 space-y-6"
        >
          {PROCESS_CHAPTERS.map((chapter, idx) => (
            <MobileTiltCard
              key={chapter.number}
              chapter={chapter}
              index={idx}
              reduce={reduce}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
