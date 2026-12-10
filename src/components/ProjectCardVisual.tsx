import { siLinux } from 'simple-icons';
import type { Project } from '../data/projects';

export function ProjectLogoBadge({
  project,
  size = 'md'
}: {
  project: Project;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizeClass =
    size === 'lg'
      ? 'h-14 w-14 sm:h-16 sm:w-16 rounded-2xl p-2 shadow-md'
      : size === 'sm'
        ? 'h-9 w-9 rounded-xl p-1.5 shadow-sm'
        : 'h-11 w-11 rounded-xl p-1.5 shadow-sm';

  const textSize = size === 'lg' ? 'text-base' : 'text-[10px]';

  const initials = project.title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--bg)]/90 transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.06] ${sizeClass}`}
    >
      {project.logo ? (
        <img
          src={project.logo}
          alt={`${project.title} logo`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      ) : (
        <span className={`font-mono font-bold tracking-tight text-[#65AFFF] ${textSize}`}>
          {initials}
        </span>
      )}
    </span>
  );
}

/**
 * Uniform card header: catalog number + bold top-left logo on left,
 * project title + heroMetric pill right-aligned on right.
 */
export function ProjectCardHeader({ project }: { project: Project }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex flex-col items-start gap-2">
        <span className="font-mono text-xs text-[var(--fg-muted)] transition-colors duration-200 group-hover:text-[#65AFFF]">
          {project.catalog}.
        </span>
        <ProjectLogoBadge project={project} size="lg" />
      </div>

      <div className="flex flex-col items-end text-right">
        <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--fg)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#65AFFF] sm:text-xl">
          {project.title}
        </h3>
        <span className="mt-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)]/80 px-2.5 py-0.5 font-mono text-[10px] text-[var(--fg-muted)]">
          {project.heroMetric}
        </span>
      </div>
    </div>
  );
}

function LaptopFrame({
  children,
  flush = false,
  platform
}: {
  children: React.ReactNode;
  flush?: boolean;
  platform?: Project['platform'];
}) {
  return (
    <div className="relative mx-auto w-[94%] max-w-[330px] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]">
      {/* Screen lid */}
      <div className="relative overflow-hidden rounded-t-xl border-[3px] border-[#2c2f36] bg-[#121418] shadow-[0_18px_42px_rgba(0,0,0,0.45)]">
        {/* Webcam dot */}
        <div className="flex h-3 items-center justify-center bg-[#1b1d22]">
          <span className="h-1 w-1 rounded-full bg-[#444954]" />
        </div>
        <div
          className={`aspect-[16/10] w-full overflow-hidden bg-[#121418] text-[#f5f5f5] ${
            flush ? 'p-0' : 'p-2.5'
          }`}
        >
          {children}
        </div>
      </div>
      {/* Metallic aluminum base lip */}
      <div className="relative mx-auto flex h-3.5 w-[106%] -translate-x-[2.8%] items-center justify-center rounded-b-lg bg-gradient-to-b from-[#454a54] to-[#262930] shadow-md">
        <span className="h-0.5 w-12 rounded-full bg-[#181a1f]" />
      </div>
      {platform === 'linux' && (
        <span
          title="Native Linux Desktop Application"
          className="absolute -bottom-2.5 right-1 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#16191f]/95 px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#f5f5f5] shadow-lg backdrop-blur-md"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 shrink-0"
            fill="#FCC624"
            aria-hidden="true"
          >
            <path d={siLinux.path} />
          </svg>
          Linux
        </span>
      )}
    </div>
  );
}

function PhoneFrame({
  children,
  className = ''
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-[22px] border-[3px] border-[#2c2f36] bg-[#121418] shadow-[0_20px_42px_rgba(0,0,0,0.48)] ${className}`}
    >
      <div className="aspect-[9/19] w-full overflow-hidden bg-[#121418]">{children}</div>
    </div>
  );
}

function LaptopScreenContent({ project }: { project: Project }) {
  if (project.slug === 'localcua') {
    return (
      <div className="flex h-full w-full gap-2 font-mono text-[8.5px]">
        {/* Automated OS Viewport */}
        <div className="relative flex-1 overflow-hidden rounded-md border border-white/10 bg-[#181b21] p-2">
          <div className="mb-1.5 flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f56]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#ffbd2e]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#27c93f]" />
            <span className="ml-1 truncate text-[7.5px] text-white/50">desktop://osworld</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2.5 w-3/4 rounded bg-white/10" />
            <div className="relative flex items-center justify-between rounded border border-[#65AFFF] bg-[#65AFFF]/15 px-1.5 py-1">
              <span className="text-[7.5px] font-semibold text-[#65AFFF]">Submit Order</span>
              <span className="h-2 w-2 rounded-full bg-[#65AFFF]" />
            </div>
            <div className="h-2 w-1/2 rounded bg-white/10" />
            <div className="h-2 w-2/3 rounded bg-white/10" />
          </div>
          <div className="mt-2 flex items-center justify-between text-[7px] text-[#65AFFF]">
            <span>TARGET [512, 340]</span>
            <span>76.97%</span>
          </div>
        </div>
        {/* Thought -> Action Console */}
        <div className="flex w-[42%] flex-col justify-between rounded-md border border-white/10 bg-[#0e1014] p-2">
          <div>
            <div className="text-[7.5px] font-semibold text-[#65AFFF]">QWEN3-VL-8B</div>
            <div className="mt-1 text-[7px] leading-tight text-white/70">
              Thought: Locate target on 1000² grid.
            </div>
          </div>
          <div className="rounded bg-[#65AFFF] px-1 py-1 text-center text-[7px] font-bold text-[#1b1c1e]">
            click(512, 340)
          </div>
        </div>
      </div>
    );
  }

  if (project.slug === 'medical-rag') {
    return (
      <div className="flex h-full w-full flex-col justify-between font-mono text-[8.5px]">
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
          <span className="font-semibold text-[#65AFFF]">CLINICAL RAG · DUAL FAISS</span>
          <span className="rounded-full bg-[#2DDFC8]/20 px-2 py-0.5 text-[7px] font-bold text-[#2DDFC8]">
            GATE · PASS
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded border border-white/10 bg-[#181b21] p-1.5">
            <div className="text-[7px] text-white/55">GUIDELINES KB</div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[91%] bg-[#65AFFF]" />
            </div>
            <div className="mt-1 text-[7.5px] font-bold text-[#65AFFF]">cos 0.91</div>
          </div>
          <div className="rounded border border-white/10 bg-[#181b21] p-1.5">
            <div className="text-[7px] text-white/55">MIMIC-IV CASES</div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[88%] bg-[#2DDFC8]" />
            </div>
            <div className="mt-1 text-[7.5px] font-bold text-[#2DDFC8]">cos 0.88</div>
          </div>
        </div>
        <div className="flex items-center justify-between rounded border border-white/10 bg-[#0e1014] px-2 py-1 text-[7px] text-white/75">
          <span>5-Node LangGraph · PII Scrubbed</span>
          <span className="text-[#65AFFF]">Gemini / Ollama</span>
        </div>
      </div>
    );
  }

  if (project.slug === 'lumen') {
    return (
      <div className="flex h-full w-full flex-col justify-between font-mono text-[8.5px]">
        <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
          <span className="font-semibold text-[#2DDFC8]">LUMEN · GTK 4</span>
          <span className="text-[7px] text-white/60">WAYLAND · 32 KB C11</span>
        </div>
        <div className="flex items-end justify-between gap-1.5 px-1 pt-1">
          {[42, 68, 54, 88, 62, 74, 48].map((h, i) => (
            <div key={i} className="flex flex-1 flex-col items-center">
              <div
                style={{ height: `${Math.round(h * 0.5)}px` }}
                className={`w-full rounded-t ${i === 3 ? 'bg-[#2DDFC8]' : 'bg-[#65AFFF]/65'}`}
              />
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded border border-white/10 bg-[#181b21] px-2 py-1 text-[7px]">
          <span className="text-white/75">Daemon RSS: 4.1 MB</span>
          <span className="font-bold text-[#2DDFC8]">100% OFFLINE</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between font-mono text-[8.5px]">
      <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
        <span className="truncate font-semibold text-[#65AFFF]">{project.title.toUpperCase()}</span>
        <span className="text-[7px] text-white/55">{project.year}</span>
      </div>
      <div className="my-auto space-y-1.5">
        <div className="text-[11px] font-bold tracking-tight text-white">{project.heroMetric}</div>
        <div className="flex flex-wrap gap-1">
          {project.techStack.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 text-[7px] text-white/80"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-white/10 pt-1 text-[7px] text-white/55">
        <span className="truncate">{project.category}</span>
        <span className="text-[#65AFFF]">CASE STUDY</span>
      </div>
    </div>
  );
}

function FieldQuotePhoneScreen() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0D1117] p-2.5 font-sans text-[8.5px] text-white">
      <div className="pt-3 text-center font-mono text-[7.5px] font-bold tracking-wider text-[#00E0C4]">
        TECH DASHBOARD
      </div>
      <div className="rounded-xl border border-white/10 bg-[#161b22] p-2">
        <div className="font-semibold text-white">Electrical Panel</div>
        <div className="mt-0.5 text-[7px] text-white/55">EICR · Quote Ready</div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div className="h-full w-[75%] bg-[#00E0C4]" />
        </div>
        <div className="mt-2 flex gap-1.5">
          <span className="flex-1 rounded bg-[#00E0C4] py-1 text-center text-[7px] font-bold text-[#0D1117]">
            Approve
          </span>
          <span className="flex-1 rounded border border-white/20 py-1 text-center text-[7px] text-white/85">
            Pay
          </span>
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between rounded-md bg-[#161b22] px-2 py-1.5 text-[7px]">
          <span>EV Charger</span>
          <span className="font-semibold text-[#00E0C4]">PAID</span>
        </div>
        <div className="flex items-center justify-between rounded-md bg-[#161b22] px-2 py-1.5 text-[7px]">
          <span>Rewire</span>
          <span className="font-semibold text-[#65AFFF]">1:30 PM</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectCardVisual({ project }: { project: Project }) {
  const mode = project.deviceType ?? 'laptop';
  const screens = project.previewScreens ?? [];

  if (mode === 'dual-phone' && screens.length >= 2) {
    return (
      <div className="relative flex h-[235px] w-full items-center justify-center sm:h-[255px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-52 rounded-full bg-[#65AFFF]/15 blur-2xl"
        />
        <div className="relative flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]">
          <PhoneFrame className="-mr-8 w-[104px] -rotate-6 opacity-90 sm:w-[114px]">
            <img
              src={screens[1]}
              alt={`${project.title} secondary screen`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </PhoneFrame>
          <PhoneFrame className="relative z-10 w-[118px] rotate-2 sm:w-[128px]">
            <img
              src={screens[0]}
              alt={`${project.title} primary screen`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </PhoneFrame>
        </div>
      </div>
    );
  }

  if (mode === 'phone') {
    return (
      <div className="relative flex h-[235px] w-full items-center justify-center sm:h-[255px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-40 w-40 rounded-full bg-[#00E0C4]/15 blur-2xl"
        />
        <PhoneFrame className="w-[124px] transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.05] sm:w-[136px]">
          {screens[0] ? (
            <img
              src={screens[0]}
              alt={`${project.title} app screen`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <FieldQuotePhoneScreen />
          )}
        </PhoneFrame>
      </div>
    );
  }

  const laptopScreenshot = screens[0];

  return (
    <div className="relative flex h-[220px] w-full items-center justify-center sm:h-[240px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-32 w-56 rounded-full bg-[#65AFFF]/12 blur-2xl"
      />
      <LaptopFrame flush={Boolean(laptopScreenshot)} platform={project.platform}>
        {laptopScreenshot ? (
          <img
            src={laptopScreenshot}
            alt={`${project.title} preview screenshot`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <LaptopScreenContent project={project} />
        )}
      </LaptopFrame>
    </div>
  );
}
