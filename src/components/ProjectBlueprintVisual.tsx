import { motion, useReducedMotion } from 'framer-motion';
import type { ProjectDiagramKind } from '../data/projects';

type ProjectBlueprintVisualProps = {
  kind: ProjectDiagramKind;
  title: string;
  metric?: string;
  className?: string;
};

/**
 * Traveling glowing signal dot that moves continuously along a line segment.
 */
function SignalPacket({
  x1,
  y1,
  x2,
  y2,
  delay = 0,
  duration = 2.2,
  color = '#65AFFF',
  reduce = false
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay?: number;
  duration?: number;
  color?: string;
  reduce?: boolean;
}) {
  if (reduce) return null;
  return (
    <motion.circle
      r="3.2"
      fill={color}
      initial={{ cx: x1, cy: y1, opacity: 0 }}
      animate={{
        cx: [x1, x2],
        cy: [y1, y2],
        opacity: [0, 1, 1, 0]
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    />
  );
}

/**
 * Animated dashed flow line between two points.
 */
function FlowLine({
  d,
  color = '#65AFFF',
  reduce = false,
  duration = 2.6
}: {
  d: string;
  color?: string;
  reduce?: boolean;
  duration?: number;
}) {
  return (
    <>
      <path d={d} stroke={color} strokeOpacity="0.24" strokeWidth="1.8" />
      <motion.path
        d={d}
        stroke={color}
        strokeWidth="1.8"
        strokeDasharray="6 10"
        initial={{ strokeDashoffset: 0 }}
        animate={reduce ? undefined : { strokeDashoffset: -32 }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      />
    </>
  );
}

export function ProjectBlueprintVisual({
  kind,
  title,
  metric,
  className = ''
}: ProjectBlueprintVisualProps) {
  const reduce = Boolean(useReducedMotion());

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-[var(--fg)] ${className}`}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)',
          backgroundSize: '36px 36px'
        }}
      />

      {/* Ambient scanning glow */}
      {!reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-52 w-72 -translate-x-1/2 rounded-full bg-[#65AFFF]/12 blur-3xl"
          animate={{ opacity: [0.45, 0.85, 0.45], scale: [0.95, 1.08, 0.95] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}

      {/* Header bar */}
      <div className="relative z-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--fg-muted)]">
        <span className="inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            {!reduce && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2DDFC8] opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2DDFC8]" />
          </span>
          LIVE ARCHITECTURE · {kind.toUpperCase()}
        </span>
        {metric && <span className="font-semibold text-[#65AFFF]">{metric}</span>}
      </div>

      {/* Animated SVG Blueprint */}
      <div className="relative z-10 my-auto flex items-center justify-center py-6">
        <svg
          viewBox="0 0 460 220"
          preserveAspectRatio="xMidYMid meet"
          className="h-auto w-full max-w-[560px]"
          fill="none"
        >
          {/* 1. LocalCUA Closed-Loop Vision-Action Agent */}
          {kind === 'cua' && (
            <>
              {/* Desktop Screen Node */}
              <rect x="20" y="34" width="118" height="132" rx="12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" />
              <text x="79" y="54" textAnchor="middle" fill="currentColor" opacity="0.65" fontSize="9" fontFamily="monospace">OS VIEWPORT</text>
              <rect x="34" y="66" width="90" height="54" rx="6" stroke="#65AFFF" strokeOpacity="0.6" strokeWidth="1.3" />
              {/* Animated target lock crosshair */}
              <motion.rect
                x="56"
                y="82"
                width="44"
                height="22"
                rx="4"
                stroke="#2DDFC8"
                strokeWidth="1.6"
                fill="#2DDFC8"
                fillOpacity="0.14"
                animate={reduce ? undefined : { opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.8, repeat: Infinity }}
              />
              <text x="78" y="96" textAnchor="middle" fill="#2DDFC8" fontSize="8" fontFamily="monospace">[512,340]</text>
              <text x="79" y="144" textAnchor="middle" fill="#65AFFF" fontSize="8.5" fontFamily="monospace">1000² GRID</text>

              {/* Qwen3-VL Core */}
              <motion.circle
                cx="230"
                cy="100"
                r="50"
                stroke="#65AFFF"
                strokeOpacity="0.4"
                strokeWidth="1.4"
                strokeDasharray="6 6"
                style={{ originX: '230px', originY: '100px' }}
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              />
              <motion.circle
                cx="230"
                cy="100"
                r="38"
                fill="#65AFFF"
                fillOpacity="0.14"
                stroke="#65AFFF"
                strokeWidth="2"
                animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                style={{ originX: '230px', originY: '100px' }}
              />
              <text x="230" y="96" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700" fontFamily="monospace">QWEN3-VL</text>
              <text x="230" y="111" textAnchor="middle" fill="#65AFFF" fontSize="8.5" fontFamily="monospace">GRPO · 8B</text>

              {/* PyAutoGUI Action Engine */}
              <rect x="330" y="54" width="110" height="92" rx="12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.6" />
              <text x="385" y="92" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600" fontFamily="monospace">PYAUTOGUI</text>
              <text x="385" y="109" textAnchor="middle" fill="#2DDFC8" fontSize="8.5" fontFamily="monospace">ACTION LOOP</text>

              {/* Forward Flow */}
              <FlowLine d="M138 100 L180 100" color="#65AFFF" reduce={reduce} />
              <FlowLine d="M280 100 L330 100" color="#2DDFC8" reduce={reduce} />
              {/* Closed-Loop Feedback Arc */}
              <FlowLine d="M385 146 L385 194 L79 194 L79 166" color="#65AFFF" reduce={reduce} duration={3.4} />
              <text x="230" y="188" textAnchor="middle" fill="currentColor" opacity="0.6" fontSize="8" fontFamily="monospace">FRESH SCREENSHOT VERIFICATION</text>

              <SignalPacket x1={138} y1={100} x2={180} y2={100} color="#65AFFF" reduce={reduce} />
              <SignalPacket x1={280} y1={100} x2={330} y2={100} delay={0.9} color="#2DDFC8" reduce={reduce} />
            </>
          )}

          {/* 2. Clinical Medical RAG */}
          {kind === 'rag' && (
            <>
              <rect x="20" y="28" width="112" height="54" rx="10" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
              <text x="76" y="52" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="600" fontFamily="monospace">GUIDELINES KB</text>
              <text x="76" y="67" textAnchor="middle" fill="#65AFFF" fontSize="8" fontFamily="monospace">FAISS · cos 0.91</text>

              <rect x="20" y="138" width="112" height="54" rx="10" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
              <text x="76" y="162" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="600" fontFamily="monospace">MIMIC-IV CASES</text>
              <text x="76" y="177" textAnchor="middle" fill="#2DDFC8" fontSize="8" fontFamily="monospace">FAISS · cos 0.88</text>

              {/* Cosine Refusal Gate */}
              <motion.circle
                cx="230"
                cy="110"
                r="42"
                stroke="#2DDFC8"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                strokeDasharray="5 5"
                style={{ originX: '230px', originY: '110px' }}
                animate={reduce ? undefined : { rotate: -360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              />
              <motion.circle
                cx="230"
                cy="110"
                r="31"
                fill="#65AFFF"
                fillOpacity="0.16"
                stroke="#65AFFF"
                strokeWidth="2"
                animate={reduce ? undefined : { scale: [1, 1.06, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
                style={{ originX: '230px', originY: '110px' }}
              />
              <text x="230" y="107" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">REFUSAL</text>
              <text x="230" y="121" textAnchor="middle" fill="#2DDFC8" fontSize="8.5" fontFamily="monospace">GATE</text>

              {/* LLM Synthesizer */}
              <rect x="328" y="72" width="112" height="76" rx="12" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.6" />
              <text x="384" y="106" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="600" fontFamily="monospace">GEMINI / OLLAMA</text>
              <text x="384" y="122" textAnchor="middle" fill="#65AFFF" fontSize="8" fontFamily="monospace">CITED ANSWER</text>

              <FlowLine d="M132 55 L194 94" color="#65AFFF" reduce={reduce} />
              <FlowLine d="M132 165 L194 126" color="#2DDFC8" reduce={reduce} />
              <FlowLine d="M262 110 L328 110" color="#65AFFF" reduce={reduce} />

              <SignalPacket x1={132} y1={55} x2={194} y2={94} color="#65AFFF" reduce={reduce} />
              <SignalPacket x1={132} y1={165} x2={194} y2={126} delay={0.6} color="#2DDFC8" reduce={reduce} />
              <SignalPacket x1={262} y1={110} x2={328} y2={110} delay={1.2} color="#65AFFF" reduce={reduce} />
            </>
          )}

          {/* 3. Lumen Linux Telemetry (Wayland -> C11 Daemon -> SQLite -> GTK 4) */}
          {kind === 'linux' && (
            <>
              <rect x="18" y="64" width="96" height="92" rx="12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <text x="66" y="103" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="600" fontFamily="monospace">WAYLAND</text>
              <text x="66" y="119" textAnchor="middle" fill="#FCC624" fontSize="8" fontFamily="monospace">X11 · D-BUS</text>

              {/* C11 32 KB Core */}
              <motion.circle
                cx="196"
                cy="110"
                r="40"
                stroke="#2DDFC8"
                strokeOpacity="0.4"
                strokeWidth="1.4"
                strokeDasharray="6 6"
                style={{ originX: '196px', originY: '110px' }}
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              />
              <circle cx="196" cy="110" r="30" fill="#2DDFC8" fillOpacity="0.14" stroke="#2DDFC8" strokeWidth="2" />
              <text x="196" y="106" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">C11 DAEMON</text>
              <text x="196" y="120" textAnchor="middle" fill="#2DDFC8" fontSize="8" fontFamily="monospace">32 KB · 4 MB</text>

              {/* Live GTK 4 Dashboard with animating telemetry bars */}
              <rect x="304" y="42" width="138" height="136" rx="12" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.6" />
              <text x="373" y="64" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="600" fontFamily="monospace">GTK 4 DASHBOARD</text>
              {[30, 52, 40, 62, 46].map((h, idx) => (
                <motion.rect
                  key={idx}
                  x={324 + idx * 21}
                  y={142 - h}
                  width="13"
                  height={h}
                  rx="3"
                  fill={idx === 3 ? '#2DDFC8' : '#FCC624'}
                  fillOpacity={idx === 3 ? 0.9 : 0.65}
                  animate={
                    reduce
                      ? undefined
                      : {
                          height: [h, Math.max(18, h - 14), h + 6, h],
                          y: [142 - h, 142 - Math.max(18, h - 14), 142 - (h + 6), 142 - h]
                        }
                  }
                  transition={{
                    duration: 2.8,
                    delay: idx * 0.25,
                    repeat: Infinity,
                    ease: 'easeInOut'
                  }}
                />
              ))}
              <text x="373" y="164" textAnchor="middle" fill="#2DDFC8" fontSize="8" fontFamily="monospace">100% LOCAL SQLITE</text>

              <FlowLine d="M114 110 L156 110" color="#FCC624" reduce={reduce} />
              <FlowLine d="M236 110 L304 110" color="#2DDFC8" reduce={reduce} />
              <SignalPacket x1={114} y1={110} x2={156} y2={110} color="#FCC624" reduce={reduce} />
              <SignalPacket x1={236} y1={110} x2={304} y2={110} delay={0.9} color="#2DDFC8" reduce={reduce} />
            </>
          )}

          {/* 4. Mobile / SaaS / Cricket / Workspace / Sync */}
          {(kind === 'cricket' || kind === 'saas' || kind === 'workspace' || kind === 'sync') && (
            <>
              <rect x="20" y="64" width="108" height="92" rx="12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <text x="74" y="105" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="600" fontFamily="monospace">
                {kind === 'cricket' ? 'LIVE FEED' : kind === 'saas' ? 'FIELD APP' : kind === 'workspace' ? 'OFFLINE DB' : 'DEVICES'}
              </text>
              <text x="74" y="121" textAnchor="middle" fill="#65AFFF" fontSize="8" fontFamily="monospace">
                {kind === 'cricket' ? 'SCRAPED STATS' : kind === 'saas' ? 'PHOTOS + VOICE' : kind === 'workspace' ? 'LOCAL-FIRST' : 'ANDROID / OS'}
              </text>

              <motion.circle
                cx="230"
                cy="110"
                r="44"
                stroke="#65AFFF"
                strokeOpacity="0.35"
                strokeWidth="1.4"
                strokeDasharray="6 6"
                style={{ originX: '230px', originY: '110px' }}
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              />
              <motion.circle
                cx="230"
                cy="110"
                r="33"
                fill="#65AFFF"
                fillOpacity="0.14"
                stroke="#65AFFF"
                strokeWidth="2"
                animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                style={{ originX: '230px', originY: '110px' }}
              />
              <text x="230" y="106" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="700" fontFamily="monospace">
                {kind === 'cricket' ? 'TFLITE ML' : kind === 'saas' ? 'AI QUOTE' : kind === 'workspace' ? 'RIVERPOD' : 'CHACHA20'}
              </text>
              <text x="230" y="121" textAnchor="middle" fill="#2DDFC8" fontSize="8" fontFamily="monospace">
                {kind === 'cricket' ? '22.8 KB EDGE' : kind === 'saas' ? 'NEXT.JS + API' : kind === 'workspace' ? 'CLEAN ARCH' : 'C++20 E2EE'}
              </text>

              <rect x="332" y="64" width="108" height="92" rx="12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <text x="386" y="105" textAnchor="middle" fill="currentColor" fontSize="9.5" fontWeight="600" fontFamily="monospace">
                {kind === 'cricket' ? 'FLUTTER UI' : kind === 'saas' ? 'STRIPE + PDF' : kind === 'workspace' ? '12 SCREENS' : 'REALTIME'}
              </text>
              <text x="386" y="121" textAnchor="middle" fill="#2DDFC8" fontSize="8" fontFamily="monospace">
                {kind === 'cricket' ? '80.7% ACC' : kind === 'saas' ? '< 2 MIN PAY' : kind === 'workspace' ? 'CROSS-PLATFORM' : 'SUB-SECOND'}
              </text>

              <FlowLine d="M128 110 L186 110" color="#65AFFF" reduce={reduce} />
              <FlowLine d="M274 110 L332 110" color="#2DDFC8" reduce={reduce} />
              <SignalPacket x1={128} y1={110} x2={186} y2={110} color="#65AFFF" reduce={reduce} />
              <SignalPacket x1={274} y1={110} x2={332} y2={110} delay={1.0} color="#2DDFC8" reduce={reduce} />
            </>
          )}

          {/* 5. Deep Learning / ML / Systems fallback */}
          {(kind === 'transformer' ||
            kind === 'bilstm' ||
            kind === 'ocr' ||
            kind === 'gan' ||
            kind === 'regression' ||
            kind === 'fastapi' ||
            kind === 'systems') && (
            <>
              <rect x="26" y="62" width="94" height="96" rx="12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <text x="73" y="114" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600" fontFamily="monospace">INPUT</text>

              <rect x="176" y="38" width="108" height="144" rx="14" stroke="#65AFFF" strokeWidth="2" fill="#65AFFF" fillOpacity="0.1" />
              {[76, 110, 144].map((y, idx) => (
                <motion.line
                  key={y}
                  x1="196"
                  y1={y}
                  x2="264"
                  y2={y}
                  stroke={idx === 1 ? '#2DDFC8' : '#65AFFF'}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  animate={reduce ? undefined : { opacity: [0.35, 1, 0.35] }}
                  transition={{ duration: 1.8, delay: idx * 0.35, repeat: Infinity }}
                />
              ))}
              <text x="230" y="60" textAnchor="middle" fill="#65AFFF" fontSize="8.5" fontFamily="monospace">{kind.toUpperCase()}</text>

              <rect x="340" y="62" width="94" height="96" rx="12" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
              <text x="387" y="114" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="600" fontFamily="monospace">OUTPUT</text>

              <FlowLine d="M120 110 L176 110" color="#65AFFF" reduce={reduce} />
              <FlowLine d="M284 110 L340 110" color="#2DDFC8" reduce={reduce} />
              <SignalPacket x1={120} y1={110} x2={176} y2={110} color="#65AFFF" reduce={reduce} />
              <SignalPacket x1={284} y1={110} x2={340} y2={110} delay={0.9} color="#2DDFC8" reduce={reduce} />
            </>
          )}
        </svg>
      </div>

      {/* Footer bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono text-[11px] text-[var(--fg-muted)]">
        <span className="truncate">{title}</span>
        <span className="text-[#65AFFF]">ANIMATED SYSTEM BLUEPRINT</span>
      </div>
    </div>
  );
}
