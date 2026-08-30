import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { haptic, HAPTIC, useScrollBeats } from '../lib/haptics';

function Astronaut() {
    return (
        <svg viewBox="0 0 120 180" className="h-full w-full drop-shadow-[0_20px_30px_rgba(0,0,0,0.55)]">
            <ellipse cx="60" cy="168" rx="22" ry="6" fill="#000" opacity="0.35" />
            <rect x="44" y="78" width="32" height="46" rx="10" fill="#e8eef4" />
            <rect x="38" y="84" width="14" height="38" rx="7" fill="#d5dee8" />
            <rect x="68" y="84" width="14" height="38" rx="7" fill="#d5dee8" />
            <rect x="28" y="72" width="18" height="10" rx="4" fill="#cfd8e3" transform="rotate(-18 37 77)" />
            <rect x="74" y="70" width="22" height="10" rx="4" fill="#cfd8e3" transform="rotate(22 85 75)" />
            <rect x="46" y="120" width="12" height="28" rx="6" fill="#d9e2ec" />
            <rect x="62" y="120" width="12" height="28" rx="6" fill="#d9e2ec" />
            <rect x="34" y="68" width="22" height="28" rx="8" fill="#9aa7b5" />
            <circle cx="60" cy="48" r="22" fill="#e8eef4" />
            <circle cx="60" cy="48" r="16" fill="#1b2430" />
            <path d="M48 44 Q60 38 74 48 Q62 58 48 50Z" fill="#e6c98a" opacity="0.92" />
            <circle cx="70" cy="42" r="3" fill="#fff" opacity="0.45" />
        </svg>
    );
}

export function StationEVA() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress: raw } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });
    const progress = useSpring(raw, { stiffness: 80, damping: 24, restDelta: 0.001 });

    useScrollBeats(progress, [
        { at: 0.18, pattern: HAPTIC.tick },
        { at: 0.46, pattern: HAPTIC.hatch },
        { at: 0.72, pattern: HAPTIC.ignition }
    ]);

    const stationX = useTransform(progress, [0, 1], ['18%', '-22%']);
    const stationScale = useTransform(progress, [0, 0.4, 1], [0.72, 1, 1.35]);
    const astroX = useTransform(progress, [0, 0.35, 0.7, 1], ['62%', '28%', '8%', '-20%']);
    const astroY = useTransform(progress, [0, 0.5, 1], ['18%', '6%', '-10%']);
    const astroRot = useTransform(progress, [0, 1], [18, -12]);
    const hatchScale = useTransform(progress, [0.62, 0.92], [1, 14]);
    const hatchOp = useTransform(progress, [0.58, 0.7, 1], [0.4, 1, 1]);
    const copyOp = useTransform(progress, [0, 0.12, 0.62, 0.78], [0, 1, 1, 0]);
    const earthY = useTransform(progress, [0, 1], ['8%', '18%']);

    return (
        <div ref={containerRef} className="relative z-20 h-[300vh] w-full bg-[#05070d]">
            <div className="sticky top-0 h-dvh overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(80,140,180,0.16),transparent_28%),linear-gradient(180deg,#070b14,#03050a)]" />

                <motion.div
                    className="absolute right-[-10%] h-[50vh] w-[50vh] rounded-full"
                    style={{
                        y: earthY,
                        background: 'radial-gradient(circle at 35% 35%, #67a0c8 0%, #1d4e6c 42%, #0b1c28 70%)',
                        boxShadow: 'inset -30px -10px 60px rgba(0,0,0,0.55)'
                    }}
                />

                <motion.div className="absolute left-1/2 top-[38%] w-[140vw] -translate-x-1/2" style={{ x: stationX, scale: stationScale }}>
                    <div className="relative mx-auto h-24 w-[70vw] max-w-5xl">
                        <div className="absolute left-0 top-1/2 h-2 w-full -translate-y-1/2 bg-[#8ea0b5]" />
                        <div className="absolute left-[8%] top-1/2 h-16 w-[18%] -translate-y-1/2 border border-[#9fb0c2] bg-[#1b2530]/80" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(180,220,255,0.2) 0 8px, transparent 8px 16px)' }} />
                        <div className="absolute right-[8%] top-1/2 h-16 w-[18%] -translate-y-1/2 border border-[#9fb0c2] bg-[#1b2530]/80" style={{ backgroundImage: 'repeating-linear-gradient(90deg, rgba(180,220,255,0.2) 0 8px, transparent 8px 16px)' }} />
                        <div className="absolute left-1/2 top-1/2 h-20 w-40 -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border border-[#cfd8e3] bg-[#9aa7b8] shadow-[inset_0_0_20px_rgba(255,255,255,0.25)]" />
                        <div className="absolute left-[38%] top-1/2 h-14 w-24 -translate-y-1/2 rounded-lg border border-[#b9c4d0] bg-[#6d7b8a]" />
                        <div className="absolute left-[58%] top-1/2 h-12 w-16 -translate-y-1/2 rounded-md border border-[#b9c4d0] bg-[#5c6a78]" />
                    </div>
                </motion.div>

                <div className="absolute left-1/2 top-[42%] h-px w-[30vw] origin-left bg-gradient-to-r from-[#e6c98a] to-transparent opacity-70" />

                <motion.button
                    type="button"
                    aria-label="Ping the visor"
                    onClick={() => haptic([12, 30, 12, 30, 80])}
                    className="absolute h-44 w-32 cursor-pointer bg-transparent md:h-56 md:w-40"
                    style={{ left: astroX, top: astroY, rotate: astroRot }}
                >
                    <Astronaut />
                </motion.button>

                <motion.div
                    className="absolute left-[18%] top-[40%] z-20 h-24 w-24 rounded-full border-[10px] border-[#d7e0ea] bg-[#0b1018]"
                    style={{ scale: hatchScale, opacity: hatchOp, boxShadow: '0 0 40px rgba(126,200,227,0.35)' }}
                />

                <motion.div className="absolute left-6 top-24 max-w-lg md:left-10" style={{ opacity: copyOp }}>
                    <p className="font-hud text-[11px] tracking-[0.42em] text-[#7ec8e3]">ISS-adjacent · EVA</p>
                    <h2 className="mt-4 font-future text-4xl uppercase leading-none text-[#f4ead4] md:text-6xl">
                        Tether live
                    </h2>
                    <p className="mt-4 font-serif text-lg text-[#cbb089]">
                        The suit drifts the truss. Hatch lock is a haptic click if the device allows it.
                    </p>
                </motion.div>

                <div className="absolute bottom-8 left-6 font-hud text-[11px] tracking-[0.24em] text-[#7ec8e3] md:left-10">
                    O2 99.1 · suit ΔP nominal
                </div>
                <div className="absolute bottom-8 right-6 font-future text-[11px] uppercase tracking-[0.28em] text-[#e6c98a] md:right-10">
                    Hatch 14
                </div>
            </div>
        </div>
    );
}
