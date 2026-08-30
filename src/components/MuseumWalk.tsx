import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { motion, useScroll, useTransform, useMotionTemplate, useMotionValueEvent, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { haptic, HAPTIC } from '../lib/haptics';

type WallProject = {
    catalog: string;
    title: string;
    description: string;
    language: string;
    link: string;
};

const WALL_PROJECTS: WallProject[] = [
    {
        catalog: 'OBJ / 01',
        title: 'Trie Dictionary',
        description: 'A C++ dictionary that stores, edits, and deletes words through Trie and hash-map work — the first plate on the wall.',
        language: 'C++',
        link: 'https://github.com/hurairamuzammal/Dictionary-DataStructure-Project'
    },
    {
        catalog: 'OBJ / 02',
        title: 'NotLyfe Organizer',
        description: 'A Flutter study companion for lecture notes and todos that keeps the same academic state across devices.',
        language: 'Dart',
        link: 'https://github.com/hurairamuzammal/Notlyfe-Student-Oragnizer'
    },
    {
        catalog: 'OBJ / 03',
        title: 'Image Captioning',
        description: 'Vision into language: an end-to-end captioning model that writes a sentence for what the camera sees.',
        language: 'Python',
        link: 'https://github.com/hurairamuzammal/image_captioning_model'
    },
    {
        catalog: 'OBJ / 04',
        title: 'BERT · GPT-2 · T5',
        description: 'A finetuning suite across three transformer families, kept as a measurable experiment wall rather than a demo.',
        language: 'Python',
        link: 'https://github.com/hurairamuzammal/NLP_Finetuning_Bert_GPT2_T5'
    },
    {
        catalog: 'OBJ / 05',
        title: 'Flight Management',
        description: 'A C# .NET backend for destinations, reporting, and ticketing — object-oriented work hung like a schematic.',
        language: 'C#',
        link: 'https://github.com/hurairamuzammal/Flight-Management-System'
    }
];

const SPACING = 980;

function WallFrame({
    project,
    index,
    camZ,
    reduced
}: {
    project: WallProject;
    index: number;
    camZ: MotionValue<number>;
    reduced: boolean;
}) {
    const side = index % 2 === 0 ? -1 : 1;
    const viewZ = useTransform(camZ, (z) => z - index * SPACING);
    const opacity = useTransform(viewZ, [-1600, -780, -30, 140, 260], [0, 1, 1, 0.28, 0]);
    const face = useTransform(viewZ, [-980, -70, 80], [1, 0.04, 0]);
    const x = useTransform(face, (f) => `${side * 34 * f}vw`);
    const y = useTransform(face, (f) => `${(index % 2 === 0 ? -6 : 8) * f}vh`);
    const rotateY = useTransform(face, (f) => `${side * 32 * f}deg`);
    const scale = useTransform(viewZ, [-1500, -90, 70], [0.58, 1.06, 1.12]);
    const transform = useMotionTemplate`translate(-50%, -50%) translateX(${x}) translateY(${y}) translateZ(${-index * SPACING}px) rotateY(${rotateY}) scale(${scale})`;

    if (reduced) {
        return (
            <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="block border border-[#c9a36a]/35 bg-[#f4ead4] p-6 text-[#2c1810]"
            >
                <p className="font-label text-[10px] tracking-[0.28em] text-[#7a4e24]">{project.catalog}</p>
                <h3 className="mt-3 font-display text-3xl">{project.title}</h3>
                <p className="mt-3 font-serif text-base leading-relaxed">{project.description}</p>
            </a>
        );
    }

    return (
        <motion.a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            style={{ transform, opacity, transformStyle: 'preserve-3d' }}
            className="absolute left-1/2 top-[58%] w-[min(86vw,560px)] md:top-1/2"
        >
            <div className="absolute left-1/2 top-[-7.5rem] h-[7.5rem] w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#e6c98a]/70 to-[#c9a36a]" />
            <div className="absolute left-1/2 top-[-0.55rem] h-3 w-3 -translate-x-1/2 rounded-full border border-[#e6c98a] bg-[#8a5a22] shadow-[0_0_16px_rgba(230,201,138,0.7)]" />
            <div
                className="pointer-events-none absolute inset-x-8 top-[-2.75rem] h-16 blur-2xl"
                style={{ background: 'radial-gradient(ellipse at center, rgba(255,214,150,0.55), transparent 70%)', animation: 'picture-light 5.5s ease-in-out infinite' }}
            />

            <article className="relative overflow-hidden rounded-[4px] border-[10px] border-[#b0894a] bg-[#f3e6cc] shadow-[0_40px_80px_rgba(0,0,0,0.45),inset_0_0_0_1px_rgba(80,48,16,0.25)]">
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.28),transparent_28%),repeating-linear-gradient(0deg,transparent,transparent_27px,rgba(90,50,20,0.04)_28px)]" />
                <div className="relative grid gap-5 p-6 md:p-8">
                    <div className="flex items-center justify-between gap-3">
                        <span className="font-label text-[9px] tracking-[0.34em] text-[#7a4e24]">{project.catalog}</span>
                        <span className="rounded-sm border border-[#7a4e24]/25 px-2 py-1 font-label text-[9px] tracking-[0.22em] text-[#5c3516]">{project.language}</span>
                    </div>
                    <h3 className="font-display text-[2rem] leading-[1.05] text-[#24140c] md:text-[2.55rem]">{project.title}</h3>
                    <p className="max-w-[36ch] font-serif text-[1.05rem] leading-relaxed text-[#4a2f1c]">{project.description}</p>
                    <div className="flex items-center gap-2 pt-1 font-label text-[10px] tracking-[0.22em] text-[#6a4018]">
                        <Github className="h-3.5 w-3.5" />
                        Open plate
                        <ArrowUpRight className="h-3.5 w-3.5" />
                    </div>
                </div>
            </article>
        </motion.a>
    );
}

export function MuseumWalk() {
    const trackRef = useRef<HTMLElement>(null);
    const [frame, setFrame] = useState(0);
    const [reduced, setReduced] = useState(false);
    const count = WALL_PROJECTS.length;

    const { scrollYProgress } = useScroll({
        target: trackRef,
        offset: ['start start', 'end end']
    });

    const camZ = useTransform(scrollYProgress, [0, 1], [-640, (count - 1) * SPACING + 180]);
    const sceneTransform = useMotionTemplate`translateZ(${camZ}px)`;
    const fog = useTransform(scrollYProgress, [0, 0.12, 0.88, 1], [0.55, 0.12, 0.12, 0.4]);
    const floorShift = useTransform(scrollYProgress, [0, 1], ['0%', '-42%']);
    const introOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);

    const lastFrame = useRef(0);

    useMotionValueEvent(scrollYProgress, 'change', (value) => {
        const next = Math.min(count - 1, Math.max(0, Math.round(value * (count - 1))));
        if (next !== lastFrame.current) {
            lastFrame.current = next;
            haptic(HAPTIC.frame);
        }
        setFrame(next);
    });

    useEffect(() => {
        const media = window.matchMedia('(prefers-reduced-motion: reduce)');
        const apply = () => setReduced(media.matches);
        apply();
        media.addEventListener('change', apply);
        return () => media.removeEventListener('change', apply);
    }, []);

    if (reduced) {
        return (
            <section id="projects" className="relative bg-[#140c08] px-6 py-24">
                <div className="mx-auto flex max-w-3xl flex-col gap-8">
                    <p className="font-label text-[10px] tracking-[0.34em] text-[#e6c98a]">Observatory gallery</p>
                    <h2 className="font-display text-4xl text-[#f4ead4]">Projects hung on the hall wall.</h2>
                    {WALL_PROJECTS.map((project, index) => (
                        <WallFrame key={project.catalog} project={project} index={index} camZ={camZ} reduced />
                    ))}
                    <Link to="/projects" className="font-label text-[11px] tracking-[0.28em] text-[#e6c98a]">
                        Enter the full space museum →
                    </Link>
                </div>
            </section>
        );
    }

    return (
        <section
            id="projects"
            ref={trackRef}
            className="relative bg-[#110b08]"
            style={{ height: `${count * 135}vh` }}
        >
            <div className="sticky top-0 h-dvh overflow-hidden" style={{ perspective: '1260px', perspectiveOrigin: '50% 46%' }}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,196,120,0.16),transparent_28%),linear-gradient(180deg,#3a2418_0%,#1a100c_46%,#0c0705_100%)]" />
                <div className="absolute inset-y-0 left-0 w-[18%] bg-gradient-to-r from-[#2a1810] via-[#2a1810]/70 to-transparent" />
                <div className="absolute inset-y-0 right-0 w-[18%] bg-gradient-to-l from-[#2a1810] via-[#2a1810]/70 to-transparent" />
                <div className="absolute left-[11%] top-[8%] h-[62%] w-[16%] rounded-t-[999px] border-[14px] border-[#e6c98a]/10" />
                <div className="absolute right-[11%] top-[10%] h-[58%] w-[16%] rounded-t-[999px] border-[14px] border-[#e6c98a]/10" />

                <motion.div
                    className="absolute inset-x-[10%] bottom-0 h-[42vh] origin-bottom"
                    style={{
                        y: floorShift,
                        backgroundImage: [
                            'linear-gradient(rgba(90,48,22,0.22) 1px, transparent 1px)',
                            'linear-gradient(90deg, rgba(90,48,22,0.18) 1px, transparent 1px)',
                            'linear-gradient(180deg, rgba(255,220,170,0.12), rgba(20,10,6,0.8))'
                        ].join(','),
                        backgroundSize: '72px 72px, 72px 72px, 100% 100%',
                        clipPath: 'polygon(8% 0, 92% 0, 100% 100%, 0 100%)'
                    }}
                />

                <div className="pointer-events-none absolute inset-0 opacity-40" style={{ animation: 'hall-dust 18s linear infinite', backgroundImage: 'radial-gradient(rgba(255,224,180,0.35) 1px, transparent 1px)', backgroundSize: '140px 140px' }} />
                <div className="museum-grain" />

                <motion.div style={{ opacity: introOpacity }} className="absolute left-6 top-24 z-20 md:left-10">
                    <p className="font-label text-[10px] tracking-[0.38em] text-[#e6c98a]">Observatory gallery</p>
                    <h2 className="mt-3 max-w-xl font-display text-3xl leading-tight text-[#f7ead3] md:text-5xl">
                        Walk the hall. The camera leans into each hanging plate.
                    </h2>
                    <p className="mt-4 max-w-md font-serif text-lg text-[#e2c8a4]">
                        Scroll to dolly forward. Frames start on the walls, then square up as you arrive.
                    </p>
                </motion.div>

                <div className="absolute right-6 top-24 z-20 text-right md:right-10">
                    <p className="font-mono text-sm tracking-[0.2em] text-[#e6c98a]">
                        {String(frame + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                    </p>
                    <p className="mt-2 font-label text-[10px] tracking-[0.28em] text-[#cbb089]">Frame {WALL_PROJECTS[frame]?.catalog}</p>
                </div>

                <motion.div
                    className="absolute inset-0 will-change-transform"
                    style={{ transform: sceneTransform, transformStyle: 'preserve-3d' }}
                >
                    {WALL_PROJECTS.map((project, index) => (
                        <WallFrame key={project.catalog} project={project} index={index} camZ={camZ} reduced={false} />
                    ))}
                </motion.div>

                <motion.div
                    className="pointer-events-none absolute inset-0 bg-[#0b0705]"
                    style={{ opacity: fog }}
                />

                <div className="absolute bottom-7 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-[#e6c98a]/20 bg-[#1a100c]/80 px-3 py-2 backdrop-blur-md">
                        {WALL_PROJECTS.map((project, index) => (
                            <span
                                key={project.catalog}
                                className={`h-1.5 rounded-full transition-all ${index === frame ? 'w-8 bg-[#e6c98a]' : 'w-1.5 bg-white/25'}`}
                            />
                        ))}
                    </div>
                    <Link
                        to="/projects"
                        className="font-label text-[10px] tracking-[0.28em] text-[#e6c98a] transition-colors hover:text-white"
                    >
                        Full space museum →
                    </Link>
                </div>
            </div>
        </section>
    );
}
