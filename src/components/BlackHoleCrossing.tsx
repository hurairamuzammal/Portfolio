import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { HAPTIC, useScrollBeats } from '../lib/haptics';

export function BlackHoleCrossing() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress: raw } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end']
    });
    const progress = useSpring(raw, { stiffness: 70, damping: 22, restDelta: 0.001 });

    useScrollBeats(progress, [
        { at: 0.22, pattern: HAPTIC.tick },
        { at: 0.52, pattern: HAPTIC.rumble },
        { at: 0.78, pattern: HAPTIC.ignition }
    ]);

    const diskRotate = useTransform(progress, [0, 1], [12, 210]);
    const diskScale = useTransform(progress, [0, 0.45, 0.78, 1], [0.42, 1.15, 2.4, 6]);
    const holeScale = useTransform(progress, [0, 0.5, 0.82, 1], [0.28, 0.7, 1.6, 8]);
    const shear = useTransform(progress, [0, 0.55, 1], [1, 1.35, 2.8]);
    const captionY = useTransform(progress, [0.15, 0.55, 0.85], [40, 0, -80]);
    const captionOp = useTransform(progress, [0.08, 0.2, 0.7, 0.86], [0, 1, 1, 0]);
    const flash = useTransform(progress, [0.74, 0.8, 0.9], [0, 0.85, 0]);
    const fog = useTransform(progress, [0, 0.3, 0.85, 1], [0.15, 0.05, 0.2, 1]);

    return (
        <div ref={containerRef} className="relative z-20 h-[320vh] w-full bg-black">
            <div className="sticky top-0 h-dvh overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a0c08_0%,_#050308_46%,_#000_100%)]" />

                <motion.div
                    className="absolute inset-0"
                    style={{ scaleX: shear, opacity: 0.55 }}
                >
                    {[...Array(28)].map((_, i) => (
                        <span
                            key={i}
                            className="absolute h-px bg-[#f4ead4]/70"
                            style={{
                                top: `${(i * 37) % 100}%`,
                                left: `${(i * 53) % 100}%`,
                                width: `${40 + (i % 7) * 18}px`,
                                transform: `rotate(${i * 13}deg)`,
                                boxShadow: '0 0 8px rgba(244,234,212,0.4)'
                            }}
                        />
                    ))}
                </motion.div>

                <motion.div
                    className="absolute left-1/2 top-1/2 h-[58vmin] w-[58vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
                    style={{
                        rotate: diskRotate,
                        scale: diskScale,
                        background: 'conic-gradient(from 90deg, transparent 0 8%, #c45a12 12%, #f3d39a 18%, #7a2208 28%, transparent 34% 58%, #e8a15a 64%, #f6e2b4 70%, #4a1408 80%, transparent 88%)',
                        filter: 'blur(1px)',
                        boxShadow: '0 0 80px rgba(196,90,18,0.35)'
                    }}
                />
                <motion.div
                    className="absolute left-1/2 top-1/2 h-[42vmin] w-[42vmin] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#f3d39a]/35"
                    style={{ scale: holeScale, boxShadow: '0 0 40px rgba(243,211,154,0.25), inset 0 0 60px #000' }}
                />
                <motion.div
                    className="absolute left-1/2 top-1/2 h-[28vmin] w-[28vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-black"
                    style={{ scale: holeScale }}
                />

                <motion.div
                    className="absolute inset-x-0 top-[18%] z-10 flex flex-col items-center text-center"
                    style={{ y: captionY, opacity: captionOp }}
                >
                    <p className="font-hud text-[11px] tracking-[0.42em] text-[#e8a15a]">Telemetry · BH-09</p>
                    <p className="mt-4 max-w-xl font-future text-4xl uppercase leading-none text-[#f6e2b4] md:text-6xl">
                        Photon ring
                    </p>
                    <p className="mt-4 max-w-md font-serif text-lg text-[#cbb089]">
                        Scroll pulls the camera into the lensing. If your phone can buzz, it will.
                    </p>
                </motion.div>

                <div className="absolute bottom-8 left-6 font-hud text-[11px] tracking-[0.28em] text-[#e8a15a]/80 md:left-10">
                    Δt / slingshot
                </div>
                <div className="absolute bottom-8 right-6 font-mono text-[11px] tracking-[0.2em] text-[#f6e2b4]/70 md:right-10">
                    rs = 2GM/c²
                </div>

                <motion.div className="pointer-events-none absolute inset-0 bg-[#f6e2b4]" style={{ opacity: flash }} />
                <motion.div className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: fog }} />
            </div>
        </div>
    );
}
