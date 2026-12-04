import type { ProjectDiagramKind } from '../data/projects';

type ProjectBlueprintVisualProps = {
  kind: ProjectDiagramKind;
  title: string;
  metric?: string;
  className?: string;
};

export function ProjectBlueprintVisual({
  kind,
  title,
  metric,
  className = ''
}: ProjectBlueprintVisualProps) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '36px 36px'
        }}
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
        <span>SYSTEM BLUEPRINT · {kind.toUpperCase()}</span>
        {metric && <span className="text-[var(--fg)]">{metric}</span>}
      </div>

      <div className="relative z-10 my-auto flex items-center justify-center py-4">
        <svg viewBox="0 0 360 180" preserveAspectRatio="xMidYMid meet" className="h-auto w-full max-w-[360px]" fill="none">
          {kind === 'rag' && (
            <>
              <rect x="20" y="24" width="90" height="44" rx="8" stroke="currentColor" strokeWidth="1.5" />
              <text x="65" y="50" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">GUIDELINES</text>
              <rect x="20" y="112" width="90" height="44" rx="8" stroke="currentColor" strokeWidth="1.5" />
              <text x="65" y="138" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">MIMIC-IV</text>
              <circle cx="180" cy="90" r="28" fill="#65AFFF" fillOpacity="0.2" stroke="#65AFFF" strokeWidth="2" />
              <text x="180" y="94" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">GATE</text>
              <rect x="250" y="64" width="90" height="52" rx="10" stroke="currentColor" strokeWidth="1.5" />
              <text x="295" y="94" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">GEMINI / OLLAMA</text>
              <path d="M110 46 L152 80 M110 134 L152 100 M208 90 L250 90" stroke="#65AFFF" strokeWidth="1.6" />
            </>
          )}

          {kind === 'cua' && (
            <>
              <rect x="24" y="34" width="96" height="112" rx="10" stroke="currentColor" strokeWidth="1.5" />
              <rect x="36" y="48" width="72" height="42" rx="4" stroke="#65AFFF" strokeWidth="1.5" />
              <circle cx="72" cy="118" r="10" fill="#65AFFF" />
              <rect x="148" y="48" width="84" height="84" rx="42" stroke="#65AFFF" strokeWidth="2" fill="#65AFFF" fillOpacity="0.12" />
              <text x="190" y="88" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">QWEN3-VL</text>
              <text x="190" y="102" textAnchor="middle" fill="#65AFFF" fontSize="9" fontFamily="monospace">GRPO 8B</text>
              <rect x="256" y="54" width="80" height="72" rx="8" stroke="currentColor" strokeWidth="1.5" />
              <text x="296" y="94" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">PYAUTOGUI</text>
              <path d="M120 90 L148 90 M232 90 L256 90" stroke="#65AFFF" strokeWidth="1.6" />
            </>
          )}

          {(kind === 'transformer' || kind === 'bilstm' || kind === 'ocr' || kind === 'gan') && (
            <>
              <rect x="26" y="50" width="70" height="80" rx="8" stroke="currentColor" strokeWidth="1.5" />
              <rect x="145" y="32" width="70" height="116" rx="12" stroke="#65AFFF" strokeWidth="2" fill="#65AFFF" fillOpacity="0.12" />
              <rect x="264" y="50" width="70" height="80" rx="8" stroke="currentColor" strokeWidth="1.5" />
              <path d="M96 90 L145 90 M215 90 L264 90" stroke="#65AFFF" strokeWidth="1.8" />
              <line x1="160" y1="62" x2="200" y2="62" stroke="currentColor" strokeWidth="1.4" />
              <line x1="160" y1="90" x2="200" y2="90" stroke="#65AFFF" strokeWidth="1.8" />
              <line x1="160" y1="118" x2="200" y2="118" stroke="currentColor" strokeWidth="1.4" />
              <text x="61" y="94" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">INPUT</text>
              <text x="299" y="94" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">OUTPUT</text>
            </>
          )}

          {(kind === 'linux' || kind === 'sync' || kind === 'systems' || kind === 'regression' || kind === 'fastapi' || kind === 'cricket' || kind === 'saas' || kind === 'workspace') && (
            <>
              <circle cx="180" cy="90" r="56" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="180" cy="90" r="34" stroke="#65AFFF" strokeWidth="2" fill="#65AFFF" fillOpacity="0.12" />
              <circle cx="96" cy="90" r="14" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="264" cy="90" r="14" stroke="currentColor" strokeWidth="1.5" />
              <line x1="110" y1="90" x2="146" y2="90" stroke="#65AFFF" strokeWidth="1.5" />
              <line x1="214" y1="90" x2="250" y2="90" stroke="#65AFFF" strokeWidth="1.5" />
              <circle cx="180" cy="90" r="7" fill="#65AFFF" />
            </>
          )}
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--fg-muted)]">
        <span className="truncate">{title}</span>
        <span>ARCHITECTURE</span>
      </div>
    </div>
  );
}
