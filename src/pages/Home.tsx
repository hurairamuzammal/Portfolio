import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ChevronRight, Github, Linkedin, Download, Code2, Monitor, Brain, Smartphone, Mail } from 'lucide-react';
import {
    SiCplusplus, SiDart, SiPython, SiNumpy, SiTensorflow, SiPandas, SiPytorch, SiKeras,
    SiFirebase, SiVercel, SiFlutter, SiSqlite, SiSupabase, SiFigma, SiCanva, SiGimp
} from 'react-icons/si';
import { UniverseBackground } from '../components/UniverseBackground';
import { RocketLaunch } from '../components/RocketLaunch';
import { MuseumWalk } from '../components/MuseumWalk';
import { BlackHoleCrossing } from '../components/BlackHoleCrossing';
import { StationEVA } from '../components/StationEVA';

const AnimatedClock = () => {
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const hours = time.getHours().toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const seconds = time.getSeconds().toString().padStart(2, '0');

    return (
        <div className="flex items-center gap-2 border border-[#c9a36a]/30 bg-[#0b0d12]/80 px-4 py-2 font-mono text-[#e6c98a]">
            <span className="text-lg tracking-[0.18em]">{hours}</span>
            <span className="text-lg opacity-70">:</span>
            <span className="text-lg tracking-[0.18em]">{minutes}</span>
            <span className="ml-1 mt-0.5 text-xs opacity-50">{seconds}</span>
            <span className="ml-3 border border-[#c9a36a]/20 px-2 py-1 font-label text-[9px] tracking-[0.22em] text-[#cbb089]">PKT</span>
        </div>
    );
};

const LINKEDIN_PROJECTS = [
    {
        name: "Application Developer Intern",
        description: "Developed multiple Flutter applications.",
        role: "KaiRiz Cybersecurity",
        date: "2024"
    }
];

const CERTIFICATES_DATA = [
    {
        title: "Flutter Development",
        issuer: "Google / Certification Authority",
        date: "2024",
        icon: SiFlutter,
        color: "text-[#7ec8e3]",
        bg: "bg-[#7ec8e3]/10",
        border: "border-[#c9a36a]/30"
    },
    {
        title: "Advanced Machine Learning Algorithms",
        issuer: "DeepLearning.AI / Coursera",
        date: "2025",
        icon: Brain,
        color: "text-[#e6c98a]",
        bg: "bg-[#e6c98a]/10",
        border: "border-[#c9a36a]/30"
    }
];

const TECH_LOGOS = [
    { name: "C++", Icon: SiCplusplus, color: "text-[#7ec8e3]" },
    { name: "Dart", Icon: SiDart, color: "text-[#7ec8e3]" },
    { name: "Python", Icon: SiPython, color: "text-[#7ec8e3]" },
    { name: "Firebase", Icon: SiFirebase, color: "text-[#e6c98a]" },
    { name: "Vercel", Icon: SiVercel, color: "text-[#f4ead4]" },
    { name: "Flutter", Icon: SiFlutter, color: "text-[#7ec8e3]" },
    { name: "SQLite", Icon: SiSqlite, color: "text-[#cbb089]" },
    { name: "Supabase", Icon: SiSupabase, color: "text-[#9dcfb2]" },
    { name: "Figma", Icon: SiFigma, color: "text-[#e6c98a]" },
    { name: "Canva", Icon: SiCanva, color: "text-[#7ec8e3]" },
    { name: "GIMP", Icon: SiGimp, color: "text-[#cbb089]" },
    { name: "NumPy", Icon: SiNumpy, color: "text-[#7ec8e3]" },
    { name: "TensorFlow", Icon: SiTensorflow, color: "text-[#e6c98a]" },
    { name: "Pandas", Icon: SiPandas, color: "text-[#cbb089]" },
    { name: "PyTorch", Icon: SiPytorch, color: "text-[#e8a27a]" },
    { name: "Keras", Icon: SiKeras, color: "text-[#e8a27a]" },
];

function Home() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="relative w-full max-w-[100vw] overflow-x-hidden bg-black text-[#f3ebe0]" style={{ overflowX: 'clip' }}>
            <div
                className="pointer-events-none fixed inset-0 z-30"
                style={{
                    background: `radial-gradient(620px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(230, 201, 138, 0.07), transparent 42%)`
                }}
            />

            <UniverseBackground mousePosition={mousePosition} />

            <nav className="fixed top-5 z-50 w-full px-5">
                <div className="mx-auto flex max-w-6xl items-center justify-between border border-[#c9a36a]/20 bg-[#07090f]/70 px-6 py-3 backdrop-blur-xl">
                    <div className="font-display text-lg tracking-wide text-[#f4ead4] md:text-xl">
                        Muhammad Abu Huraira
                    </div>
                    <div className="hidden items-center gap-7 md:flex">
                        <a href="#about" className="font-label text-[10px] tracking-[0.22em] text-[#cbb089] transition-colors hover:text-[#f4ead4]">About</a>
                        <a href="#projects" className="font-label text-[10px] tracking-[0.22em] text-[#cbb089] transition-colors hover:text-[#f4ead4]">Gallery</a>
                        <a href="#experience" className="font-label text-[10px] tracking-[0.22em] text-[#cbb089] transition-colors hover:text-[#f4ead4]">Log</a>
                        <a href="#contact" className="font-label text-[10px] tracking-[0.22em] text-[#cbb089] transition-colors hover:text-[#f4ead4]">Contact</a>
                    </div>
                </div>
            </nav>

            <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-28 px-6 pb-24 pt-36 lg:px-12">
                <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="flex min-h-[72vh] w-full flex-col-reverse items-center gap-16 border border-[#c9a36a]/15 bg-[#07090f]/35 p-8 backdrop-blur-sm md:p-12 lg:flex-row lg:gap-20 lg:p-16"
                    id="about"
                >
                    <div className="flex flex-1 flex-col items-start gap-8">
                        <div className="inline-flex items-center gap-2.5 border border-[#9dcfb2]/30 px-4 py-1.5 font-label text-[10px] tracking-[0.28em] text-[#9dcfb2]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#9dcfb2]" />
                            Open for new projects
                        </div>

                        <h1 className="max-w-3xl font-display leading-[1.08]">
                            <span className="mb-3 block text-3xl text-[#f4ead4]/70 sm:text-4xl lg:text-5xl">Hello. I am</span>
                            <TypeAnimation
                                sequence={[
                                    'Muhammad Abu Huraira.', 2500,
                                    'a Flutter app developer.', 2500,
                                    'an AI model builder.', 2500,
                                    'an AI app creator.', 2500
                                ]}
                                wrapper="span"
                                speed={50}
                                className="block font-display text-[1.7rem] leading-[1.12] text-[#7ec8e3] break-words sm:text-4xl lg:text-[3.5rem]"
                                repeat={Infinity}
                            />
                        </h1>

                        <p className="mt-1 max-w-2xl font-serif text-xl leading-relaxed text-[#cbb089]">
                            High-performance work with custom AI inside, and mobile surfaces that feel native rather than bolted on.
                        </p>

                        <div className="mt-2 flex items-center gap-5">
                            <a href="#projects" className="inline-flex items-center gap-2 border border-[#c9a36a] bg-[#c9a36a] px-7 py-3 font-label text-[11px] tracking-[0.2em] text-[#1a100c] transition-colors hover:bg-transparent hover:text-[#e6c98a]">
                                Enter the gallery <ChevronRight className="h-4 w-4" />
                            </a>
                            <a href="mailto:huraira.eqeel@gmail.com" className="text-[#cbb089] transition-colors hover:text-[#7ec8e3]">
                                <Mail className="h-6 w-6" />
                            </a>
                            <a href="https://github.com/hurairamuzammal" target="_blank" rel="noreferrer" className="text-[#cbb089] transition-colors hover:text-[#f4ead4]">
                                <Github className="h-6 w-6" />
                            </a>
                            <a href="https://www.linkedin.com/in/muhammad-abu-huraira-a44a60248/" target="_blank" rel="noreferrer" className="text-[#cbb089] transition-colors hover:text-[#f4ead4]">
                                <Linkedin className="h-6 w-6" />
                            </a>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="group relative w-full max-w-[300px] flex-shrink-0 lg:max-w-[380px]"
                    >
                        <div className="absolute -left-6 top-20 z-20 flex h-16 w-16 items-center justify-center border border-[#c9a36a]/25 bg-[#0b0d12] lg:-left-10 lg:h-20 lg:w-20">
                            <Code2 className="h-7 w-7 text-[#e6c98a] lg:h-8 lg:w-8" />
                        </div>
                        <div className="absolute -right-4 bottom-32 z-20 flex h-14 w-14 items-center justify-center border border-[#c9a36a]/25 bg-[#0b0d12] lg:-right-8 lg:h-16 lg:w-16">
                            <Brain className="h-6 w-6 text-[#7ec8e3] lg:h-7 lg:w-7" />
                        </div>
                        <div className="absolute -bottom-5 left-8 z-20 flex h-12 w-12 items-center justify-center border border-[#c9a36a]/25 bg-[#0b0d12] lg:h-14 lg:w-14">
                            <Smartphone className="h-5 w-5 text-[#cbb089] lg:h-6 lg:w-6" />
                        </div>
                        <div className="relative aspect-[3.5/5] overflow-hidden border border-[#c9a36a]/30">
                            <img src="/me.jpg" alt="Muhammad Abu Huraira" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-70" />
                        </div>
                    </motion.div>
                </motion.section>
            </main>

            <div className="relative left-1/2 right-1/2 w-screen -ml-[50vw] -mr-[50vw]">
                <section className="relative overflow-hidden border-y border-[#c9a36a]/20 bg-[#07090f] py-20">
                    <div className="flex w-max animate-marquee items-center gap-16 py-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="flex shrink-0 flex-nowrap items-center gap-16">
                                {['Flutter', 'Dart', 'Python', 'Model finetuning', 'Full-stack apps'].map((tech) => (
                                    <span key={`${i}-${tech}`} className="whitespace-nowrap px-4 font-future text-5xl uppercase tracking-tight text-[#f4ead4]/30 lg:text-7xl">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <RocketLaunch />
            <BlackHoleCrossing />
            <StationEVA />

            <section className="relative z-10 flex min-h-[80vh] flex-col items-center justify-center bg-gradient-to-b from-black via-[#140c08] to-[#110b08] px-6 py-32 text-center">
                <p className="font-hud text-[11px] tracking-[0.4em] text-[#e6c98a]">Hatch open · gallery air</p>
                <h2 className="mt-6 max-w-3xl font-display text-4xl leading-tight text-[#f4ead4] md:text-6xl">
                    The sky stays outside. The work hangs in here.
                </h2>
                <p className="mt-6 max-w-xl font-serif text-xl leading-relaxed text-[#cbb089]">
                    You left the pad, skimmed a photon ring, and drifted a truss. Now the camera walks the hall.
                </p>
            </section>

            <MuseumWalk />

            <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-32 px-6 py-28 lg:px-12">
                <section id="tech-stack" className="scroll-mt-32 w-full border border-[#c9a36a]/15 bg-[#07090f]/40 p-8 md:p-12 lg:p-16">
                    <div className="mb-14 flex flex-col items-center gap-4 text-center">
                        <p className="font-label text-[10px] tracking-[0.34em] text-[#e6c98a]">Instrument rack</p>
                        <h2 className="font-display text-4xl text-[#f4ead4] md:text-5xl">Tools & technologies</h2>
                        <p className="max-w-2xl font-serif text-lg text-[#cbb089]">
                            The instruments used to build the plates in the hall.
                        </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-4 pt-2 md:gap-5">
                        {TECH_LOGOS.map((tech) => (
                            <div
                                key={tech.name}
                                className="group flex h-28 w-28 flex-col items-center justify-center gap-3 border border-[#c9a36a]/15 bg-[#0b0d12] transition-colors hover:border-[#c9a36a]/45 md:h-32 md:w-32"
                            >
                                <tech.Icon className={`h-9 w-9 md:h-10 md:w-10 ${tech.color}`} />
                                <span className="font-label text-[9px] tracking-[0.16em] text-[#cbb089] group-hover:text-[#f4ead4]">
                                    {tech.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="flex flex-col gap-24">
                    <div id="experience" className="scroll-mt-32 w-full border border-[#c9a36a]/15 bg-[#07090f]/40 p-8 md:p-12 lg:p-16">
                        <p className="font-label text-[10px] tracking-[0.34em] text-[#e6c98a]">Observation log</p>
                        <h2 className="mt-4 font-display text-4xl text-[#f4ead4] md:text-5xl">Experience</h2>
                        <div className="mt-12 flex flex-col">
                            {LINKEDIN_PROJECTS.map((exp) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    key={exp.name}
                                    className="border-t border-[#c9a36a]/20 py-10"
                                >
                                    <div className="mb-3 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                                        <h3 className="font-display text-3xl text-[#f4ead4]">{exp.name}</h3>
                                        <span className="font-mono text-sm tracking-[0.18em] text-[#cbb089]">{exp.date}</span>
                                    </div>
                                    <h4 className="mb-5 font-serif text-lg text-[#7ec8e3]">{exp.role}</h4>
                                    <p className="font-serif text-lg leading-relaxed text-[#cbb089]">{exp.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div id="certificates" className="scroll-mt-32 w-full border border-[#c9a36a]/15 bg-[#07090f]/40 p-8 md:p-12 lg:p-16">
                        <p className="font-label text-[10px] tracking-[0.34em] text-[#e6c98a]">Papers</p>
                        <h2 className="mt-4 font-display text-4xl text-[#f4ead4] md:text-5xl">Certifications</h2>
                        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
                            {CERTIFICATES_DATA.map((cert) => (
                                <motion.div
                                    initial={{ opacity: 0, y: 16 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    key={cert.title}
                                    className={`flex items-start gap-5 border ${cert.border} bg-[#0b0d12]/70 p-7`}
                                >
                                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center ${cert.bg} ${cert.color}`}>
                                        <cert.icon className="h-7 w-7" />
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <h3 className="font-display text-2xl text-[#f4ead4]">{cert.title}</h3>
                                        <span className="font-serif text-[#cbb089]">{cert.issuer}</span>
                                        <span className="mt-2 font-mono text-xs tracking-[0.2em] text-[#8d6e4a]">{cert.date}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div id="resources" className="scroll-mt-32 w-full border border-[#c9a36a]/15 bg-[#07090f]/40 p-8 md:p-12 lg:p-16">
                        <p className="font-label text-[10px] tracking-[0.34em] text-[#e6c98a]">Drawer</p>
                        <h2 className="mt-4 font-display text-4xl text-[#f4ead4] md:text-5xl">Resources</h2>
                        <div className="mt-12 flex flex-col gap-5 md:flex-row">
                            <motion.a
                                href="/cricket_world.pdf"
                                target="_blank"
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-6 border border-[#c9a36a]/20 bg-[#0b0d12]/80 p-7 transition-colors hover:border-[#c9a36a]/50"
                            >
                                <div className="flex h-14 w-14 items-center justify-center border border-[#c9a36a]/20 text-[#e6c98a]">
                                    <Code2 className="h-7 w-7" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-display text-2xl text-[#f4ead4]">Resume profile</h3>
                                    <p className="font-label text-[10px] tracking-[0.18em] text-[#cbb089]">PDF · 1.4MB</p>
                                </div>
                                <Download className="h-5 w-5 text-[#8d6e4a]" />
                            </motion.a>

                            <motion.a
                                href="/Notlyfe Posters-1 conv 3_compressed.pdf"
                                target="_blank"
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="flex items-center gap-6 border border-[#c9a36a]/20 bg-[#0b0d12]/80 p-7 transition-colors hover:border-[#c9a36a]/50"
                            >
                                <div className="flex h-14 w-14 items-center justify-center border border-[#c9a36a]/20 text-[#7ec8e3]">
                                    <Monitor className="h-7 w-7" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-display text-2xl text-[#f4ead4]">NotLyfe posters</h3>
                                    <p className="font-label text-[10px] tracking-[0.18em] text-[#cbb089]">PDF · 835KB</p>
                                </div>
                                <Download className="h-5 w-5 text-[#8d6e4a]" />
                            </motion.a>
                        </div>
                    </div>
                </section>
            </main>

            <footer id="contact" className="relative z-10 border-t border-[#c9a36a]/20 bg-[#07090f] px-6 py-16 lg:px-12">
                <div className="mx-auto flex max-w-6xl flex-col gap-12">
                    <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
                        <div className="flex max-w-sm flex-col gap-4">
                            <span className="font-display text-4xl text-[#f4ead4]">Muhammad Abu Huraira.</span>
                            <p className="font-serif leading-relaxed text-[#cbb089]">
                                Intelligent work, quiet interfaces, and a long walk through the hall where the projects hang.
                            </p>
                        </div>

                        <div className="flex flex-col gap-12 sm:flex-row sm:gap-24 md:text-right">
                            <div className="flex flex-col gap-4">
                                <h4 className="mb-1 font-label text-[10px] tracking-[0.28em] text-[#e6c98a]">Get in touch</h4>
                                <a href="mailto:huraira.eqeel@gmail.com" className="font-serif text-[#cbb089] transition-colors hover:text-[#7ec8e3]">
                                    huraira.eqeel@gmail.com
                                </a>
                                <span className="font-serif text-[#8d6e4a]">Lahore, Pakistan</span>
                                <div className="mt-2 flex md:justify-end">
                                    <AnimatedClock />
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                <h4 className="mb-1 font-label text-[10px] tracking-[0.28em] text-[#e6c98a]">Socials</h4>
                                <div className="flex items-center gap-4 md:justify-end">
                                    <a href="https://github.com/hurairamuzammal" target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center border border-[#c9a36a]/25 text-[#cbb089] transition-colors hover:border-[#c9a36a] hover:text-[#f4ead4]">
                                        <Github className="h-5 w-5" />
                                    </a>
                                    <a href="https://www.linkedin.com/in/muhammad-abu-huraira-a44a60248/" target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center border border-[#c9a36a]/25 text-[#cbb089] transition-colors hover:border-[#c9a36a] hover:text-[#f4ead4]">
                                        <Linkedin className="h-5 w-5" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="h-px w-full bg-gradient-to-r from-transparent via-[#c9a36a]/30 to-transparent" />

                    <div className="flex flex-col items-center justify-between gap-4 font-serif text-sm text-[#8d6e4a] sm:flex-row">
                        <span>© 2026 Muhammad Abu Huraira.</span>
                        <span>Set from an observatory desk.</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default Home;
