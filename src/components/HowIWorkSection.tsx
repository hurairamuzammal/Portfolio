import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Check, ShieldCheck } from 'lucide-react';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type ProcessChapter = {
  number: string;
  verb: string;
  title: string;
  summary: string;
  bullets: string[];
  readoutTitle: string;
  readoutItems: string[];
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
    readoutItems: ['Problem · Defined', 'Scope · Mapped', 'Milestones · Locked']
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
    readoutItems: ['01 · Spec Input', '02 · Agent Blueprint', '03 · Human Decision']
  },
  {
    number: '03',
    verb: 'BUILD',
    title: 'Build in Modular Stages',
    summary:
      'Systems ship in clean vertical increments — responsive client surfaces first, tailored backend services and database rules next, and the right AI layer on top.',
    bullets: [
      'Client: Flutter, Next.js, or React built for native responsiveness',
      'Backend & AI: Supabase/FastAPI + LLM APIs, grounded RAG, or edge models'
    ],
    readoutTitle: 'STACK LAYERS',
    readoutItems: ['Flutter · Next.js', 'Supabase · FastAPI', 'FAISS · PyTorch · TFLite']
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
    readoutItems: ['Diffs Reviewed', 'Secrets Server-Side', 'Real-Device QA']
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
    readoutItems: ['Working System', 'Clean Source Code', 'Handover Docs']
  }
];

export function HowIWorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'end 0.6']
  });

  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.3
  });

  return (
    <section
      ref={sectionRef}
      id="process"
      className="scroll-mt-24 border-b border-[var(--border)] bg-[var(--bg)] py-24 md:py-36"
    >
      <div className="editorial-container">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
              04 · ENGINEERING PROCESS
            </span>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase tracking-[-0.04em] md:text-6xl">
              How I Work
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--fg-muted)] md:text-base">
            From initial problem framing to audited, production-ready delivery — five engineering chapters uniting AI speed with strict human ownership.
          </p>
        </motion.div>

        {/* Architectural Editorial Sequence with Live Scroll-Driven Progress Spine */}
        <div className="relative pl-6 md:pl-10">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-0 top-2 w-[2px] bg-[var(--border)]"
          />
          {/* Live scroll-driven #65AFFF spine */}
          <motion.div
            aria-hidden="true"
            style={
              reduce
                ? { scaleY: 1, transformOrigin: '50% 0%' }
                : { scaleY: spineScaleY, transformOrigin: '50% 0%' }
            }
            className="absolute bottom-2 left-0 top-2 w-[2px] bg-[#65AFFF] will-change-transform"
          />

          <div className="divide-y divide-[var(--border)]">
            {PROCESS_CHAPTERS.map((chapter, idx) => (
              <motion.article
                key={chapter.number}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: EASE_OUT }}
                className="group grid grid-cols-1 gap-6 py-10 transition-all duration-200 md:grid-cols-12 md:items-start md:gap-8 md:py-12"
              >
                {/* Cols 1-2: Sculptural Index + Verb */}
                <div className="flex items-baseline gap-4 md:col-span-2 md:flex-col md:gap-1.5">
                  <span className="font-display text-5xl font-bold tracking-[-0.04em] text-[var(--fg)] transition-colors duration-200 group-hover:text-[#65AFFF] md:text-6xl">
                    {chapter.number}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#65AFFF]">
                    {chapter.verb}
                  </span>
                </div>

                {/* Cols 3-8: Title + Summary + Inline Deliverables */}
                <div className="space-y-4 md:col-span-6">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1.5 group-hover:text-[#65AFFF] md:text-3xl">
                    {chapter.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[var(--fg-muted)]">
                    {chapter.summary}
                  </p>
                  <ul className="space-y-2 pt-1 text-sm text-[var(--fg)]">
                    {chapter.bullets.map((b) => (
                      <li key={b} className="hover-text-shift flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#65AFFF]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cols 9-12: Minimal Inline Architectural Readout (No Heavy Card Boxes) */}
                <div className="border-t border-[var(--border)]/70 pt-4 md:col-span-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#65AFFF]" />
                    {chapter.readoutTitle}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {chapter.readoutItems.map((item) => (
                      <span
                        key={item}
                        className="hover-fluid inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-3 py-1 font-mono text-xs text-[var(--fg)]"
                      >
                        <Check className="h-3 w-3 text-[#65AFFF]" />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
