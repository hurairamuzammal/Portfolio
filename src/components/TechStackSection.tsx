import { useState } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Boxes,
  Cpu,
  Database,
  Layers,
  Plus,
  Sparkles,
  Workflow
} from 'lucide-react';
import {
  siAnthropic,
  siC,
  siCloudflare,
  siCplusplus,
  siDart,
  siDocker,
  siFastapi,
  siFirebase,
  siFlutter,
  siFramer,
  siGooglecloud,
  siGooglegemini,
  siGtk,
  siHuggingface,
  siKotlin,
  siLangchain,
  siLanggraph,
  siLinux,
  siMake,
  siNextdotjs,
  siNumpy,
  siOllama,
  siOnnx,
  siOpencv,
  siPandas,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siScikitlearn,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTensorflow,
  siTypescript,
  siVercel,
  type SimpleIcon
} from 'simple-icons';

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type EcosystemGroup = {
  label: string;
  items: string[];
};

type EcosystemCard = {
  id: string;
  index: string;
  primaryIcon: string;
  title: string;
  tagline: string;
  architectureNote?: string;
  previewIcons: string[];
  groups: EcosystemGroup[];
  projects: { title: string; slug: string }[];
};

const ECOSYSTEMS: EcosystemCard[] = [
  {
    id: 'python-ai',
    index: '01',
    primaryIcon: 'Python',
    title: 'Python & AI / ML',
    tagline: 'Fine-tuning VLMs, grounded clinical RAG & on-device ML.',
    architectureNote: '3-stage LoRA/GRPO · Dual-Index FAISS · Refusal Gates',
    previewIcons: ['PyTorch', 'Hugging Face', 'LangGraph', 'FastAPI'],
    groups: [
      {
        label: 'ML & Fine-Tuning Libraries',
        items: ['PyTorch', 'Hugging Face', 'Unsloth', 'TensorFlow', 'TFLite', 'ONNX', 'Scikit-learn', 'Pandas', 'NumPy', 'OpenCV']
      },
      {
        label: 'Agents, RAG & Serving',
        items: ['LangGraph', 'LangChain', 'FAISS', 'FastAPI', 'Google Gemini', 'OpenAI', 'Claude', 'Ollama']
      }
    ],
    projects: [
      { title: 'LocalCUA', slug: 'localcua' },
      { title: 'Medical RAG', slug: 'medical-rag' },
      { title: 'World of Cricket', slug: 'world-of-cricket' }
    ]
  },
  {
    id: 'flutter-mobile',
    index: '02',
    primaryIcon: 'Flutter',
    title: 'Flutter & Cross-Platform',
    tagline: '60 FPS Android, Linux & Windows apps with Clean Architecture.',
    architectureNote: 'Clean Architecture · Riverpod State · Offline-First Sync',
    previewIcons: ['Dart', 'Riverpod', 'Kotlin', 'Firebase'],
    groups: [
      {
        label: 'Core SDK & State',
        items: ['Dart', 'Riverpod', 'Kotlin']
      },
      {
        label: 'Edge ML & Cloud Sync',
        items: ['TFLite', 'ONNX', 'Firebase', 'Supabase']
      }
    ],
    projects: [
      { title: 'World of Cricket', slug: 'world-of-cricket' },
      { title: 'Notlyfe', slug: 'notlyfe' },
      { title: 'WiFi Sync', slug: 'wifi-sync' }
    ]
  },
  {
    id: 'fullstack-web',
    index: '03',
    primaryIcon: 'Next.js',
    title: 'Full-Stack Web & SaaS',
    tagline: 'Production client portals, billing flows & fluid interfaces.',
    architectureNote: 'Typed React/Next.js · Stripe Invoicing · Edge CI/CD',
    previewIcons: ['React', 'TypeScript', 'Tailwind CSS', 'Stripe'],
    groups: [
      {
        label: 'Frontend & Motion',
        items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
      },
      {
        label: 'SaaS, Billing & Deploy',
        items: ['Stripe', 'Bubble.io', 'Vercel']
      }
    ],
    projects: [
      { title: 'FieldQuote', slug: 'fieldquote' }
    ]
  },
  {
    id: 'data-cloud-systems',
    index: '04',
    primaryIcon: 'PostgreSQL',
    title: 'Data, Cloud & Systems',
    tagline: 'SQL & NoSQL with RLS, edge workers, automation & Linux C/C++.',
    architectureNote: 'PostgreSQL RLS · Cloudflare Workers · 32 KB C11 Daemons',
    previewIcons: ['Supabase', 'Firebase', 'Cloudflare', 'Make.com'],
    groups: [
      {
        label: 'Databases (SQL & NoSQL)',
        items: ['PostgreSQL', 'Supabase', 'Firebase']
      },
      {
        label: 'Cloud & Automation Services',
        items: ['Cloudflare', 'Google Cloud', 'Docker', 'Make.com']
      },
      {
        label: 'Native Linux Systems',
        items: ['C++', 'C11', 'Linux', 'GTK 4']
      }
    ],
    projects: [
      { title: 'FieldQuote', slug: 'fieldquote' },
      { title: 'Lumen', slug: 'lumen' },
      { title: 'WiFi Sync', slug: 'wifi-sync' }
    ]
  }
];

const ICON_MAP: Record<string, { icon: SimpleIcon; color?: string }> = {
  Python: { icon: siPython, color: '#3776AB' },
  PyTorch: { icon: siPytorch, color: '#EE4C2C' },
  'Hugging Face': { icon: siHuggingface, color: '#FFD21E' },
  TensorFlow: { icon: siTensorflow, color: '#FF6F00' },
  ONNX: { icon: siOnnx, color: '#4B8BBE' },
  'Scikit-learn': { icon: siScikitlearn, color: '#F7931E' },
  Pandas: { icon: siPandas, color: '#65AFFF' },
  NumPy: { icon: siNumpy, color: '#4DABCF' },
  OpenCV: { icon: siOpencv, color: '#5C3EE8' },
  LangChain: { icon: siLangchain, color: '#2DDFC8' },
  LangGraph: { icon: siLanggraph, color: '#65AFFF' },
  'Google Gemini': { icon: siGooglegemini, color: '#8E75B2' },
  Claude: { icon: siAnthropic, color: '#D97757' },
  Ollama: { icon: siOllama },
  FastAPI: { icon: siFastapi, color: '#009688' },
  Flutter: { icon: siFlutter, color: '#45D1FD' },
  Dart: { icon: siDart, color: '#0175C2' },
  Kotlin: { icon: siKotlin, color: '#7F52FF' },
  'Next.js': { icon: siNextdotjs },
  React: { icon: siReact, color: '#61DAFB' },
  TypeScript: { icon: siTypescript, color: '#3178C6' },
  'Tailwind CSS': { icon: siTailwindcss, color: '#06B6D4' },
  'Framer Motion': { icon: siFramer, color: '#0099FF' },
  Stripe: { icon: siStripe, color: '#635BFF' },
  PostgreSQL: { icon: siPostgresql, color: '#4169E1' },
  Supabase: { icon: siSupabase, color: '#3FCF8E' },
  Firebase: { icon: siFirebase, color: '#FFCA28' },
  Cloudflare: { icon: siCloudflare, color: '#F38020' },
  'Google Cloud': { icon: siGooglecloud, color: '#4285F4' },
  Vercel: { icon: siVercel },
  Docker: { icon: siDocker, color: '#2496ED' },
  'Make.com': { icon: siMake, color: '#8B5CF6' },
  'C++': { icon: siCplusplus, color: '#00599C' },
  C11: { icon: siC, color: '#A8B9CC' },
  Linux: { icon: siLinux, color: '#FCC624' },
  'GTK 4': { icon: siGtk, color: '#7FE719' }
};

function BrandLogo({ name, size = 'sm' }: { name: string; size?: 'sm' | 'lg' }) {
  const cls = size === 'lg' ? 'h-8 w-8' : 'h-4 w-4';
  const entry = ICON_MAP[name];

  if (entry) {
    return (
      <svg viewBox="0 0 24 24" fill={entry.color ?? 'currentColor'} aria-hidden="true" className={`${cls} shrink-0`}>
        <path d={entry.icon.path} />
      </svg>
    );
  }

  switch (name) {
    case 'OpenAI':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#10A37F" strokeWidth="1.9" aria-hidden="true" className={`${cls} shrink-0`}>
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 2.8a4.6 4.6 0 0 1 4.4 3.2 4.6 4.6 0 0 1 3.7 7.1 4.6 4.6 0 0 1-4.1 6.7 4.6 4.6 0 0 1-8 0 4.6 4.6 0 0 1-4.1-6.7 4.6 4.6 0 0 1 3.7-7.1A4.6 4.6 0 0 1 12 2.8Z" />
        </svg>
      );
    case 'Unsloth':
      return <Sparkles className={`${cls} shrink-0 text-[#65AFFF]`} />;
    case 'TFLite':
      return <Cpu className={`${cls} shrink-0 text-[#FF6F00]`} />;
    case 'FAISS':
      return <Database className={`${cls} shrink-0 text-[#3B82F6]`} />;
    case 'Riverpod':
      return <Workflow className={`${cls} shrink-0 text-[#45D1FD]`} />;
    case 'Bubble.io':
      return <Boxes className={`${cls} shrink-0 text-[#6366F1]`} />;
    default:
      return <Layers className={`${cls} shrink-0 text-[#65AFFF]`} />;
  }
}

export function TechStackSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <div id="skills" className="scroll-mt-28 space-y-10">
      {/* Minimalist Section Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#65AFFF]">
            ECOSYSTEMS &amp; ARCHITECTURE
          </span>
          <h3 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight md:text-5xl">
            Technical Stack
          </h3>
        </div>
        <p className="max-w-sm text-sm text-[var(--fg-muted)]">
          Hover or tap any primary ecosystem to inspect its libraries, architecture, and shipped projects.
        </p>
      </div>

      {/* Clean 2x2 Minimalist Expanding Cards */}
      <div
        onMouseLeave={() => setActiveId(null)}
        className="grid grid-cols-1 items-start gap-5 md:grid-cols-2"
      >
        {ECOSYSTEMS.map((eco) => {
          const isOpen = activeId === eco.id;
          return (
            <div
              key={eco.id}
              onMouseEnter={() => setActiveId(eco.id)}
              onClick={() => setActiveId((prev) => (prev === eco.id ? null : eco.id))}
              className={`group cursor-pointer rounded-[24px] border bg-[var(--bg-elevated)] p-7 transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                isOpen
                  ? 'border-[#65AFFF] shadow-xl'
                  : 'border-[var(--border)] hover:border-[#65AFFF]/60'
              }`}
            >
              {/* Top Row: Large Primary Colored Logo + Index + Toggle */}
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg)] shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <BrandLogo name={eco.primaryIcon} size="lg" />
                  </div>
                  <div>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-[#65AFFF]">
                      {eco.index}
                    </span>
                    <h4 className="font-display text-2xl font-bold tracking-tight text-[var(--fg)]">
                      {eco.title}
                    </h4>
                  </div>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border)] transition-all duration-300 ${
                    isOpen
                      ? 'rotate-45 border-[#65AFFF] text-[#65AFFF]'
                      : 'text-[var(--fg-muted)] group-hover:border-[#65AFFF]/60'
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </span>
              </div>

              {/* Clean 1-line Purpose */}
              <p className="mt-4 text-sm leading-relaxed text-[var(--fg-muted)]">
                {eco.tagline}
              </p>

              {/* Subtle 4-icon Preview Row when Collapsed */}
              {!isOpen && (
                <div className="mt-5 flex items-center justify-between border-t border-[var(--border)]/70 pt-4">
                  <div className="flex items-center gap-3">
                    {eco.previewIcons.map((iconName) => (
                      <span
                        key={iconName}
                        title={iconName}
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)]/70 bg-[var(--bg)]/80"
                      >
                        <BrandLogo name={iconName} size="sm" />
                      </span>
                    ))}
                  </div>
                  <span className="font-mono text-[10.5px] uppercase tracking-wider text-[var(--fg-muted)] transition-colors group-hover:text-[#65AFFF]">
                    Expand
                  </span>
                </div>
              )}

              {/* Smoothly Expanded Libraries, Architecture & Shipped Projects */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT }}
                    className="overflow-hidden"
                  >
                    <div className="mt-6 space-y-5 border-t border-[var(--border)] pt-5">
                      {eco.architectureNote && (
                        <div className="font-mono text-[11px] text-[#65AFFF]">
                          {eco.architectureNote}
                        </div>
                      )}

                      {eco.groups.map((group) => (
                        <div key={group.label}>
                          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                            {group.label}
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {group.items.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--fg)]"
                              >
                                <BrandLogo name={item} size="sm" />
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}

                      <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border)]/70 pt-4">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--fg-muted)]">
                          Projects:
                        </span>
                        {eco.projects.map((proj) => (
                          <Link
                            key={proj.slug}
                            to={`/gallery/${proj.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 rounded-full bg-[#65AFFF]/15 px-3 py-1 font-display text-xs font-semibold text-[#65AFFF] transition-colors hover:bg-[#65AFFF] hover:text-[#1b1c1e]"
                          >
                            {proj.title}
                            <ArrowUpRight className="h-3 w-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
