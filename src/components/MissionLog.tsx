import { useEffect, useRef } from 'react';
import {
    motion,
    useInView,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform
} from 'framer-motion';
import { haptic, HAPTIC } from '../lib/haptics';

const LOG = {
    id: 'EVA-24',
    title: 'Application Developer Intern',
    org: 'KaiRiz Cybersecurity',
    year: '2024',
    summary: 'Developed multiple Flutter applications.',
    signals: ['Flutter shipping', 'Live product constraints', 'Cross-device UI']
};

const TICKER = [
    'EVA-24',
    'KAIRIZ CYBERSECURITY',
    'FLUTTER',
    'SHIFT · INTERNSHIP',
    'SITE · LHR',
    'STATUS · COMPLETE'
];

const ease = [0.16, 1, 0.3, 1] as const;

function HudCorner({ className }: { className: string }) {
    return (
        <motion.span
            aria-hidden
            initial={{ opacity: 0, scale: 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.35 }}
            className={`pointer-events-none absolute h-4 w-4 ${className}`}
        />
    );
}

export function MissionLog() {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const inView = useInView(ref, { once: true, amount: 0.35 });
    const fired = useRef(false);

    useEffect(() => {
        if (!inView || fired.current) return;
        fired.current = true;
        haptic(HAPTIC.tick);
    }, [inView]);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start 0.85', 'end 0.45']
    });
    const line = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
        stiffness: 90,
        damping: 24
    });
    const lineHeight = useTransform(line, (v) => `${v * 100}%`);
    const yearShift = useTransform(scrollYProgress, [0, 1], [18, 0]);
    const glow = useTransform(scrollYProgress, [0, 0.6, 1], [0.08, 0.28, 0.12]);

    return (
        <section
            id="experience"
            ref={ref}
            className="scroll-mt-32 relative overflow-hidden border border-[#7ec8e3]/22 bg-[#07090f]/75 p-8 md:p-12 lg:p-16"
        >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7ec8e3]/80 to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-px overflow-hidden">
                <motion.div className="w-full bg-[#7ec8e3]" style={{ height: reduce ? '100%' : lineHeight }} />
            </div>
            {!reduce && (
                <div
                    className="pointer-events-none absolute inset-x-8 top-0 h-28 opacity-[0.18]"
                    style={{
                        background: 'linear-gradient(#7ec8e3, transparent)',
                        animation: 'log-scan 5.5s linear infinite'
                    }}
                />
            )}
            <motion.div
                aria-hidden
                className="pointer-events-none absolute -left-24 top-10 h-64 w-64 rounded-full bg-[#7ec8e3]/10 blur-3xl"
                style={{ opacity: glow }}
            />

            <div className="flex items-end justify-between gap-6">
                <div>
                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, ease }}
                        className="font-hud text-[12px] tracking-[0.32em] text-[#7ec8e3]"
                    >
                        Mission log
                    </motion.p>
                    <motion.h2
                        initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
                        whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease, delay: 0.06 }}
                        className="mt-3 font-future text-4xl font-semibold uppercase leading-none tracking-[0.06em] text-[#f4ead4] md:text-6xl"
                    >
                        Experience
                    </motion.h2>
                </div>
                <motion.span
                    style={{ y: reduce ? 0 : yearShift }}
                    className="hidden items-center gap-2 font-hud text-[12px] tracking-[0.22em] text-[#e6c98a] sm:flex"
                >
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#9dcfb2] shadow-[0_0_10px_#9dcfb2]" />
                    {LOG.id}
                </motion.span>
            </div>

            <motion.article
                initial={
                    reduce
                        ? false
                        : { opacity: 0, y: 36, rotateX: 9, filter: 'blur(10px)' }
                }
                whileInView={{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.95, ease }}
                whileHover={reduce ? undefined : { y: -4 }}
                style={{ transformPerspective: 1100 }}
                className="relative mt-12 grid gap-8 border border-[#7ec8e3]/18 bg-[#0b1018]/85 p-6 md:grid-cols-[150px_1fr] md:p-10"
            >
                <HudCorner className="left-0 top-0 border-l border-t border-[#7ec8e3]" />
                <HudCorner className="right-0 top-0 border-r border-t border-[#7ec8e3]" />
                <HudCorner className="bottom-0 left-0 border-b border-l border-[#7ec8e3]" />
                <HudCorner className="bottom-0 right-0 border-b border-r border-[#7ec8e3]" />

                <div className="flex flex-col gap-3">
                    <span className="font-hud text-[11px] tracking-[0.22em] text-[#7ec8e3]">Stardate</span>
                    <motion.span
                        initial={reduce ? false : { opacity: 0, scale: 0.86 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: 'spring', stiffness: 160, damping: 18, delay: 0.18 }}
                        className="font-future text-5xl tracking-[0.08em] text-[#f4ead4]"
                    >
                        {LOG.year}
                    </motion.span>
                    <span className="inline-flex w-fit items-center gap-2 font-hud text-[11px] tracking-[0.2em] text-[#9dcfb2]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#9dcfb2] shadow-[0_0_10px_#9dcfb2]" />
                        Complete
                    </span>
                    <div className="mt-2 h-px w-16 overflow-hidden bg-[#7ec8e3]/20">
                        <motion.div
                            initial={reduce ? false : { scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.1, ease, delay: 0.4 }}
                            className="h-full origin-left bg-[#7ec8e3]"
                        />
                    </div>
                </div>

                <div>
                    <motion.h3
                        initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
                        whileInView={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease, delay: 0.12 }}
                        className="font-future text-2xl font-semibold uppercase leading-tight tracking-[0.04em] text-[#f4ead4] md:text-4xl"
                    >
                        {LOG.title}
                    </motion.h3>
                    <motion.p
                        initial={reduce ? false : { opacity: 0, x: -14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.65, ease, delay: 0.26 }}
                        className="mt-3 font-hud text-lg tracking-[0.08em] text-[#7ec8e3]"
                    >
                        {LOG.org}
                    </motion.p>
                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease, delay: 0.34 }}
                        className="mt-5 max-w-xl font-hud text-[15px] leading-relaxed tracking-[0.04em] text-[#cbb089] md:text-base"
                    >
                        {LOG.summary}
                    </motion.p>
                    <div className="mt-7 flex flex-wrap gap-2">
                        {LOG.signals.map((signal, i) => (
                            <motion.span
                                key={signal}
                                initial={reduce ? false : { opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, ease, delay: 0.42 + i * 0.09 }}
                                whileHover={reduce ? undefined : { y: -2, borderColor: 'rgba(126,200,227,0.7)' }}
                                className="border border-[#7ec8e3]/25 px-3 py-1.5 font-hud text-[11px] tracking-[0.16em] text-[#d7eef7]"
                            >
                                {signal}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </motion.article>

            <div className="log-ticker relative mt-8 overflow-hidden border-t border-[#7ec8e3]/15 pt-4">
                <motion.div
                    className="flex w-max gap-10 font-hud text-[11px] tracking-[0.28em] text-[#7ec8e3]/65"
                    animate={reduce ? undefined : { x: ['0%', '-50%'] }}
                    transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
                >
                    {[0, 1].map((copy) => (
                        <span key={copy} className="flex gap-10">
                            {TICKER.map((item) => (
                                <span key={`${copy}-${item}`}>{item}</span>
                            ))}
                        </span>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
