import { useState, useEffect, useRef, useCallback, type ElementType, type ReactNode } from 'react';
import { ChevronLeft, Github, Database, Code2, Server, ExternalLink, ArrowRight, Brain, Sparkles, Activity, MoonStar, Telescope, Orbit, Newspaper, ScrollText } from 'lucide-react';
import { Link } from 'react-router';
import { SiFlutter, SiDart, SiFirebase, SiSupabase, SiPython } from 'react-icons/si';

type StackItem = {
    name: string;
    icon: ElementType;
    color: string;
};

type ProjectCard = {
    id: string;
    title: string;
    logo?: string;
    badge: string;
    summary: string;
    problemSolved: string;
    approach: string;
    impact: string;
    technologies: StackItem[];
    infrastructure: string;
    auth: string;
    practices: string;
    github: string;
    theme: {
        glow: string;
        border: string;
        chip: string;
        chipText: string;
        button: string;
        buttonHover: string;
        title: string;
    };
};

const FLUTTER_PROJECTS: ProjectCard[] = [
    {
        id: "notlyfe",
        title: "NotLyfe Organizer",
        logo: "/logo.png",
        badge: "Flutter App",
        summary: "Student productivity app for notes, schedules, and todos.",
        problemSolved: "A comprehensive solution for students to manage lecture notes, schedules, and todos seamlessly across multiple devices with real-time sync.",
        approach: "I designed the app around a calm Material You experience, then tied the workflow together with sync-first data handling so the same study state follows the user across devices.",
        impact: "Helps students keep their academic workflow in one place with a clean, polished mobile experience.",
        technologies: [
            { name: "Flutter", icon: SiFlutter, color: "text-[#02569B]" },
            { name: "Dart", icon: SiDart, color: "text-[#0175C2]" },
            { name: "Supabase", icon: SiSupabase, color: "text-[#3ECF8E]" }
        ],
        infrastructure: "Firebase Firestore",
        auth: "Firebase Authentication",
        practices: "Material You design, state management, cross-device sync",
        github: "https://github.com/hurairamuzammal/Notlyfe-Student-Oragnizer",
        theme: {
            glow: "from-[#02569B]/35 via-cyan-400/10 to-transparent",
            border: "border-[#02569B]/25 hover:border-[#38bdf8]/45",
            chip: "bg-[#02569B]/10",
            chipText: "text-[#67e8f9]",
            button: "bg-[#02569B]/15 border-[#02569B]/30",
            buttonHover: "hover:bg-[#02569B]/25 hover:border-[#67e8f9]/50",
            title: "group-hover:text-[#67e8f9]"
        }
    },
    {
        id: "cricketworld",
        title: "CricketWorld",
        logo: "/logo2.png",
        badge: "Flutter + AI",
        summary: "Real-time scores, predictions, and cricket analytics.",
        problemSolved: "Delivering custom, AI-powered real-time cricket scores, predictions, and detailed analytics for cricket enthusiasts.",
        approach: "The app combines a sport-driven UI with lightweight AI-assisted data interpretation so the experience feels fast, dynamic, and useful during live matches.",
        impact: "Turns live cricket information into a focused, mobile-first experience that is easy to scan during a match.",
        technologies: [
            { name: "Flutter", icon: SiFlutter, color: "text-[#02569B]" },
            { name: "AI custom API", icon: Server, color: "text-[#10b981]" },
            { name: "Open Router", icon: Code2, color: "text-[#8b5cf6]" },
            { name: "Scrapy", icon: SiPython, color: "text-[#3b82f6]" }
        ],
        infrastructure: "Custom architecture DB",
        auth: "Advanced secure auth",
        practices: "Flutter clean architecture, custom AI API integration, scalable backend",
        github: "https://github.com/hurairamuzammal/Cricket-world",
        theme: {
            glow: "from-amber-400/25 via-orange-400/10 to-transparent",
            border: "border-amber-300/20 hover:border-amber-300/45",
            chip: "bg-amber-400/10",
            chipText: "text-amber-200",
            button: "bg-amber-400/10 border-amber-300/30",
            buttonHover: "hover:bg-amber-400/20 hover:border-amber-200/50",
            title: "group-hover:text-amber-200"
        }
    },
    {
        id: "healthsync",
        title: "Health Sync",
        logo: "/logo3.png",
        badge: "Health Flutter App",
        summary: "Health Connect integration for wellness tracking.",
        problemSolved: "Aggregating and synchronizing user health data like steps, heart rate, and workouts centrally by integrating with Health Connect and tracking wellness progress.",
        approach: "I focused on reliable background sync, safe permission handling, and a clean dashboard so the app could behave like a personal health command center.",
        impact: "Makes health data easier to understand without forcing the user to jump between disconnected apps.",
        technologies: [
            { name: "Flutter", icon: SiFlutter, color: "text-[#02569B]" },
            { name: "Health Connect", icon: Activity, color: "text-[#ef4444]" },
            { name: "Firebase", icon: SiFirebase, color: "text-[#FFCA28]" }
        ],
        infrastructure: "SQLite / local storage",
        auth: "Google Sign-In",
        practices: "Native API integration, background processing, secure data handling",
        github: "https://github.com/hurairamuzammal?tab=repositories",
        theme: {
            glow: "from-emerald-400/25 via-cyan-400/10 to-transparent",
            border: "border-emerald-300/20 hover:border-emerald-300/45",
            chip: "bg-emerald-400/10",
            chipText: "text-emerald-200",
            button: "bg-emerald-400/10 border-emerald-300/30",
            buttonHover: "hover:bg-emerald-400/20 hover:border-emerald-200/50",
            title: "group-hover:text-emerald-200"
        }
    }
];

const AI_PROJECTS: ProjectCard[] = [
    {
        id: "localcua",
        title: "LocalCua / FYP",
        badge: "FYP Concept",
        summary: "A personal AI research and final year project lane.",
        problemSolved: "This lane represents the larger AI work where I experiment with local-first assistants, final year project ideas, and practical NLP workflows.",
        approach: "I usually start with the problem statement, then shape the dataset, model choice, and evaluation plan so the prototype stays practical instead of becoming a demo-only experiment.",
        impact: "Shows the direction of my applied AI work: local reasoning, usable prototypes, and clear research value.",
        technologies: [
            { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
            { name: "NLP", icon: Brain, color: "text-[#22c55e]" },
            { name: "Research", icon: Sparkles, color: "text-[#f59e0b]" }
        ],
        infrastructure: "Experiment tracking and local inference",
        auth: "Project-specific access",
        practices: "Dataset prep, prompt/model iteration, research-driven evaluation",
        github: "https://github.com/hurairamuzammal?tab=repositories",
        theme: {
            glow: "from-violet-500/25 via-fuchsia-400/10 to-transparent",
            border: "border-violet-300/20 hover:border-violet-300/45",
            chip: "bg-violet-500/10",
            chipText: "text-violet-200",
            button: "bg-violet-500/10 border-violet-300/30",
            buttonHover: "hover:bg-violet-500/20 hover:border-violet-200/50",
            title: "group-hover:text-violet-200"
        }
    },
    {
        id: "image-captioning",
        title: "Image Captioning Model",
        badge: "Vision + NLP",
        summary: "Turns visual input into natural language captions.",
        problemSolved: "An end-to-end image captioning system that combines computer vision and NLP to generate descriptive text from images.",
        approach: "I connected the vision encoder with the language decoder, then iterated on the training loop so the model could better align visual features with fluent captions.",
        impact: "A strong example of multimodal AI where the output is immediately readable and useful.",
        technologies: [
            { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
            { name: "NLP", icon: Brain, color: "text-[#22c55e]" },
            { name: "Captioning", icon: Sparkles, color: "text-[#f59e0b]" }
        ],
        infrastructure: "Training notebooks and model checkpoints",
        auth: "N/A",
        practices: "Encoder-decoder architecture, evaluation on generated text quality",
        github: "https://github.com/hurairamuzammal/image_captioning_model",
        theme: {
            glow: "from-cyan-500/25 via-sky-400/10 to-transparent",
            border: "border-cyan-300/20 hover:border-cyan-300/45",
            chip: "bg-cyan-500/10",
            chipText: "text-cyan-200",
            button: "bg-cyan-500/10 border-cyan-300/30",
            buttonHover: "hover:bg-cyan-500/20 hover:border-cyan-200/50",
            title: "group-hover:text-cyan-200"
        }
    },
    {
        id: "nlp-finetuning",
        title: "NLP_Finetuning_Bert_GPT2_T5",
        badge: "LLM Finetuning",
        summary: "Fine-tuning BERT, GPT-2, and T5 for NLP tasks.",
        problemSolved: "Finetuning various large language models including BERT, GPT-2, and T5 for advanced NLP tasks.",
        approach: "I treat this as an experimentation suite: prepare task-specific data, compare model behavior, and keep the benchmark loop tight so improvements are measurable.",
        impact: "Shows hands-on model adaptation across multiple transformer families.",
        technologies: [
            { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
            { name: "BERT", icon: Brain, color: "text-[#22c55e]" },
            { name: "T5", icon: Sparkles, color: "text-[#f59e0b]" }
        ],
        infrastructure: "Notebook-based experimentation",
        auth: "N/A",
        practices: "Finetuning, prompt/data iteration, task evaluation",
        github: "https://github.com/hurairamuzammal/NLP_Finetuning_Bert_GPT2_T5",
        theme: {
            glow: "from-rose-500/20 via-orange-400/10 to-transparent",
            border: "border-rose-300/20 hover:border-rose-300/45",
            chip: "bg-rose-500/10",
            chipText: "text-rose-200",
            button: "bg-rose-500/10 border-rose-300/30",
            buttonHover: "hover:bg-rose-500/20 hover:border-rose-200/50",
            title: "group-hover:text-rose-200"
        }
    },
    {
        id: "nlp-rag",
        title: "NLP_Project04_RAG",
        badge: "RAG Project",
        summary: "Retrieval-assisted NLP experiments.",
        problemSolved: "A project focused on retrieval-augmented generation workflows and practical document-grounded answers.",
        approach: "I combine retrieval, context selection, and response generation so the model can stay grounded in source material rather than guessing.",
        impact: "Useful for showing how I think about modern AI pipelines beyond a single model call.",
        technologies: [
            { name: "Python", icon: SiPython, color: "text-[#3776AB]" },
            { name: "Retrieval", icon: Database, color: "text-[#22c55e]" },
            { name: "Generation", icon: Sparkles, color: "text-[#f59e0b]" }
        ],
        infrastructure: "Notebook research stack",
        auth: "N/A",
        practices: "RAG pipeline design, document retrieval, grounded answers",
        github: "https://github.com/hurairamuzammal/NLP_Project04_RAG",
        theme: {
            glow: "from-emerald-500/20 via-teal-400/10 to-transparent",
            border: "border-emerald-300/20 hover:border-emerald-300/45",
            chip: "bg-emerald-500/10",
            chipText: "text-emerald-200",
            button: "bg-emerald-500/10 border-emerald-300/30",
            buttonHover: "hover:bg-emerald-500/20 hover:border-emerald-200/50",
            title: "group-hover:text-emerald-200"
        }
    }
];

function PlaqueBox({ title, icon: Icon, children }: { title: string; icon?: ElementType; children: ReactNode }) {
    return (
        <div className="flex min-h-0 flex-col rounded-2xl border border-[#7c4a31]/12 bg-white/60 p-4">
            <h4 className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.28em] text-[#8b4f30]">
                {Icon ? <Icon className="h-3.5 w-3.5" /> : null}
                {title}
            </h4>
            <div className="text-[13px] leading-relaxed text-[#573326]">{children}</div>
        </div>
    );
}

function ProjectShowcase({ project }: { project: ProjectCard }) {
    return (
        <article className={`relative flex h-full min-h-0 flex-col overflow-hidden rounded-[1.75rem] border bg-[#f7ead4] text-[#402217] shadow-[0_24px_50px_rgba(0,0,0,0.28)] ${project.theme.border}`}>
            <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.theme.glow} opacity-50`} />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.32),transparent_42%)]" />

            <div className="relative grid min-h-0 flex-1 grid-cols-1 gap-3 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] md:gap-6 md:p-6 lg:p-7">
                <div className="flex min-h-0 flex-col gap-4">
                    <span className={`w-fit rounded-full border border-[#7c4a31]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.26em] text-[#402217] ${project.theme.chip}`}>
                        {project.badge}
                    </span>

                    <div className="flex items-start gap-3">
                        {project.logo ? (
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/50 bg-white p-1.5 shadow-md">
                                <img src={project.logo} alt={`${project.title} logo`} className="h-full w-full object-contain" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
                            </div>
                        ) : (
                            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/40 bg-white/80 text-[#6a3c28]">
                                <Brain className="h-8 w-8" />
                            </div>
                        )}
                        <div className="min-w-0 space-y-1.5">
                            <h3 className="text-[1.65rem] font-black leading-tight tracking-tight text-[#2f1a12] md:text-[1.85rem]">
                                {project.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-[#573326]">
                                {project.summary}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold text-[#402217] transition-colors ${project.theme.button} ${project.theme.buttonHover}`}
                        >
                            <Github className="h-4 w-4" /> View on GitHub
                            <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                        <Link
                            to="/"
                            className="inline-flex items-center gap-2 rounded-full border border-[#7c4a31]/15 bg-white/75 px-4 py-2 text-sm font-semibold text-[#402217] transition-colors hover:bg-white"
                        >
                            Back to Home <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>

                    <PlaqueBox title="My approach">
                        {project.approach}
                    </PlaqueBox>
                </div>

                <div className="flex min-h-0 flex-col gap-3 border-[#7c4a31]/12 md:border-l md:pl-6">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <PlaqueBox title="Problem solved">{project.problemSolved}</PlaqueBox>
                        <PlaqueBox title="Impact">{project.impact}</PlaqueBox>
                    </div>

                    <div className="rounded-2xl border border-[#7c4a31]/12 bg-white/60 p-4">
                        <h4 className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-[#8b4f30]">Technologies</h4>
                        <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <div key={tech.name} className="flex items-center gap-2 rounded-xl border border-[#7c4a31]/12 bg-white/80 px-3 py-2">
                                    <tech.icon className={`h-4 w-4 ${tech.color}`} />
                                    <span className="text-sm font-medium text-[#402217]">{tech.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                        <PlaqueBox title="Infrastructure" icon={Database}>
                            <p>{project.infrastructure}</p>
                            <p className="mt-1.5 text-[#6a3c28]">Auth: {project.auth}</p>
                        </PlaqueBox>
                        <PlaqueBox title="Practices" icon={Server}>
                            {project.practices}
                        </PlaqueBox>
                    </div>
                </div>
            </div>
        </article>
    );
}

type ExhibitCardProps = {
    title: string;
    subtitle: string;
    note: string;
    icon: ElementType;
};

function ExhibitCard({ title, subtitle, note, icon: Icon }: ExhibitCardProps) {
    return (
        <div className="relative overflow-hidden rounded-[1.35rem] border border-white/25 bg-[#fff4df] text-[#402217] shadow-[0_18px_40px_rgba(0,0,0,0.2)]">
            <div className="pointer-events-none absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.5), transparent 42%)' }} />
            <div className="relative p-3.5 md:p-5">
                <div className="flex items-center justify-between gap-2 border-b border-[#8d5c3c]/15 pb-2">
                    <span className="text-[9px] font-black uppercase tracking-[0.32em] text-[#7b432d] md:text-[10px] md:tracking-[0.38em]">Wall card</span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#6a3c28] md:text-[10px] md:tracking-[0.28em]">{subtitle}</span>
                </div>
                <div className="mt-3 flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8d5c3c]/15 bg-white/75 md:h-12 md:w-12">
                        <Icon className="h-5 w-5 text-[#6a3c28] md:h-6 md:w-6" />
                    </div>
                    <div className="min-w-0 space-y-1">
                        <div className="text-[11px] font-black uppercase tracking-[0.16em] text-[#6a3c28] md:text-[13px] md:tracking-[0.22em]">{title}</div>
                        <p className="text-[12px] leading-relaxed text-[#573326] md:text-[13px]">{note}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

function RoomBackdrop() {
    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,236,200,0.34),_transparent_30%),linear-gradient(180deg,#c96b3f_0%,#9f4d35_36%,#6d3227_100%)]" />
            <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#ffd3a0]/35 to-transparent" />
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
            <div className="absolute left-[6%] top-[11%] h-[52%] w-[18%] rounded-t-[999px] border-[18px] border-[#f0b67d]/20" />
            <div className="absolute left-[41%] top-[8%] h-[58%] w-[18%] rounded-t-[999px] border-[18px] border-[#f0b67d]/18" />
            <div className="absolute right-[6%] top-[12%] h-[50%] w-[18%] rounded-t-[999px] border-[18px] border-[#f0b67d]/20" />
            <div className="absolute left-[10%] top-[13%] h-40 w-44 rounded-[1.6rem] border border-[#f4ca9b]/30 bg-[#f3caa0]/20 shadow-[0_0_80px_rgba(255,220,160,0.18)] rotate-[-4deg]" />
            <div className="absolute right-[12%] top-[14%] h-44 w-52 rounded-[1.8rem] border border-[#f4ca9b]/28 bg-[#f3caa0]/18 shadow-[0_0_80px_rgba(255,220,160,0.14)] rotate-[4deg]" />
            <div className="absolute left-[22%] bottom-[18%] h-44 w-11 rounded-t-[2rem] bg-[#9d5934] shadow-[0_0_30px_rgba(0,0,0,0.18)]" />
            <div className="absolute left-[19.8%] bottom-[18%] h-24 w-20 rounded-t-[1rem] bg-[#d79a6f] shadow-[0_0_30px_rgba(0,0,0,0.1)]" />
            <div className="absolute right-[16%] bottom-[15%] h-40 w-40 rounded-[2rem] border border-[#f0cf9e]/25 bg-[#f9e7c9]/12 backdrop-blur-sm" />
            <div className="absolute left-[50%] top-[29%] h-20 w-20 -translate-x-1/2 rounded-full border border-[#fff1d6]/30 bg-[#fff1d6]/12 blur-[1px] shadow-[0_0_60px_rgba(255,240,210,0.35)]" />
            <div className="absolute left-[15%] bottom-[19%] h-px w-[70%] bg-gradient-to-r from-transparent via-[#ffd7a0]/40 to-transparent" />
        </div>
    );
}

function RoomFloor() {
    return (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[35vh] overflow-hidden">
            <div
                className="absolute inset-x-[-10%] bottom-[-6vh] h-[44vh] origin-bottom skew-x-[-12deg] rotate-[-2deg] opacity-90"
                style={{
                    backgroundImage: [
                        'linear-gradient(rgba(81, 41, 27, 0.12) 1px, transparent 1px)',
                        'linear-gradient(90deg, rgba(81, 41, 27, 0.12) 1px, transparent 1px)',
                        'linear-gradient(180deg, rgba(255, 242, 224, 0.22), rgba(235, 159, 110, 0.1) 42%, rgba(64, 33, 22, 0.42) 100%)'
                    ].join(', '),
                    backgroundSize: '72px 72px, 72px 72px, 100% 100%',
                    clipPath: 'polygon(0 24%, 100% 0, 100% 100%, 0 100%)'
                }}
            />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#26120d] to-transparent" />
        </div>
    );
}

function SpaceProps() {
    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute left-[14%] top-[5%] h-28 w-[2px] bg-[#f7d9ae]/30" />
            <div className="absolute left-[13%] top-[6.5%] h-20 w-20 rounded-[1.5rem] border border-[#f7d9ae]/18 bg-[#2b1a13]/70 shadow-[0_18px_40px_rgba(0,0,0,0.25)] rotate-[-8deg]">
                <div className="absolute inset-x-4 top-1/2 h-[2px] -translate-y-1/2 bg-[#f7d9ae]/25" />
                <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#ffd59d]/30 bg-[#0f172a]" />
            </div>
            <div className="absolute left-[52%] top-[3%] h-32 w-[2px] bg-[#f7d9ae]/30" />
            <div className="absolute left-[49.8%] top-[11%] h-16 w-24 -translate-x-1/2 rounded-[1.25rem] border border-[#ffd8aa]/20 bg-[#efc38a]/18 shadow-[0_18px_50px_rgba(0,0,0,0.22)] rotate-[6deg]">
                <div className="absolute left-1/2 top-[-0.6rem] h-5 w-12 -translate-x-1/2 rounded-full bg-[#7c3d2a]" />
                <div className="absolute left-1/2 top-3 h-8 w-20 -translate-x-1/2 rounded-[1rem] bg-[#f8b76d]/70" />
            </div>
            <div className="absolute right-[10%] top-[8%] h-24 w-[2px] bg-[#f7d9ae]/30" />
            <div className="absolute right-[6%] top-[15%] h-24 w-24 rounded-[1.8rem] border border-[#f7d9ae]/18 bg-[#f7e7c8]/10 shadow-[0_16px_40px_rgba(0,0,0,0.18)] rotate-[7deg]">
                <div className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#7ae0ff]/15 bg-[#0f172a]" />
            </div>
            <div className="absolute left-[8%] bottom-[14%] h-36 w-36 rounded-full border border-[#f0cf9e]/20 bg-[#f7e6c8]/15" />
            <div className="absolute left-[23%] bottom-[16%] h-24 w-20 rounded-t-[1rem] bg-[#d79a6f]" />
            <div className="absolute left-[24.5%] bottom-[23%] h-20 w-4 rounded-full bg-[#6cb043] rotate-[-10deg]" />
            <div className="absolute right-[18%] bottom-[16%] h-14 w-36 rounded-full bg-[#000000]/18 blur-[18px]" />
            <div className="absolute right-[16.4%] bottom-[18%] h-24 w-12 rounded-t-[2rem] bg-[#9d5934]" />
        </div>
    );
}

type MuseumRoom = {
    id: string;
    kind: 'intro' | 'project' | 'bridge' | 'outro';
    title: string;
    subtitle: string;
    project?: ProjectCard;
    exhibitCards?: ExhibitCardProps[];
};

const MUSEUM_ROOMS: MuseumRoom[] = [
    {
        id: 'intro',
        kind: 'intro',
        title: 'The Gallery Wing',
        subtitle: 'Scroll to walk the hall.',
        exhibitCards: [
            {
                title: 'Apollo 11 Dispatch',
                subtitle: 'Wall note',
                note: 'Entry card and first visual anchor for the room sequence.',
                icon: Newspaper
            },
            {
                title: 'Voyager 1 Record',
                subtitle: 'Wall note',
                note: 'The next exhibit along the wall — one step further into the hall.',
                icon: Orbit
            },
            {
                title: 'Lunar Mission Tag',
                subtitle: 'Catalog label',
                note: 'A compact catalog tag, closer to a project label than a framed picture.',
                icon: ScrollText
            },
            {
                title: 'Mission Logbook',
                subtitle: 'Handwritten notes',
                note: 'Closes the opening room and points toward the project halls ahead.',
                icon: MoonStar
            }
        ]
    },
    ...FLUTTER_PROJECTS.map((project) => ({
        id: project.id,
        kind: 'project' as const,
        title: project.title,
        subtitle: 'Flutter wing exhibit',
        project
    })),
    {
        id: 'bridge',
        kind: 'bridge',
        title: 'Across the Corridor',
        subtitle: 'Mobile work turns into research work.'
    },
    ...AI_PROJECTS.map((project) => ({
        id: project.id,
        kind: 'project' as const,
        title: project.title,
        subtitle: 'AI wing exhibit',
        project
    })),
    {
        id: 'outro',
        kind: 'outro',
        title: 'The Archive Exit',
        subtitle: 'The full source collection.'
    }
];

function RoomStage({ children }: { children: ReactNode }) {
    return (
        <div className="mx-auto flex h-full min-h-0 w-full max-w-6xl flex-col pt-20 pb-20 md:pt-24 md:pb-24">
            {children}
        </div>
    );
}

function Projects() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [scrollProgress, setScrollProgress] = useState(0);
    const sceneRef = useRef<HTMLDivElement>(null);
    const activeRoomRef = useRef(0);

    const lastIndex = MUSEUM_ROOMS.length - 1;
    const activeRoom = scrollProgress * lastIndex;
    const currentIndex = Math.round(activeRoom);
    activeRoomRef.current = currentIndex;

    const goToRoom = useCallback((index: number) => {
        const scene = sceneRef.current;
        if (!scene) return;
        const next = Math.min(lastIndex, Math.max(0, index));
        const scrollable = scene.offsetHeight - window.innerHeight;
        window.scrollTo({
            top: scene.offsetTop + (next / lastIndex) * scrollable,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
    }, [lastIndex]);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };
        const handleScroll = () => {
            const scene = sceneRef.current;
            if (!scene) return;
            const rect = scene.getBoundingClientRect();
            const scrollable = rect.height - window.innerHeight;
            if (scrollable <= 0) {
                setScrollProgress(0);
                return;
            }
            setScrollProgress(Math.min(1, Math.max(0, -rect.top / scrollable)));
        };
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowRight') {
                e.preventDefault();
                goToRoom(activeRoomRef.current + 1);
            }
            if (e.key === 'ArrowLeft') {
                e.preventDefault();
                goToRoom(activeRoomRef.current - 1);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        window.addEventListener('scroll', handleScroll, { passive: true });
        window.addEventListener('resize', handleScroll);
        window.addEventListener('keydown', handleKey);
        handleScroll();
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleScroll);
            window.removeEventListener('keydown', handleKey);
        };
    }, [goToRoom]);

    return (
        <div className="relative min-h-screen w-full max-w-[100vw] overflow-x-hidden bg-[#140a07] font-sans text-white" style={{ overflowX: 'clip' }}>
            <div
                className="pointer-events-none fixed inset-0 z-30"
                style={{
                    background: `radial-gradient(700px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 221, 168, 0.16), transparent 45%)`
                }}
            />

            <nav className="fixed top-5 z-50 w-full px-5">
                <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#f0d2ac]/20 bg-[#2a1711]/70 px-6 py-3 shadow-[0_0_20px_rgba(0,0,0,0.2)] backdrop-blur-xl">
                    <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-[#f3ddc4] transition-colors hover:text-white">
                        <ChevronLeft className="h-5 w-5" /> Home
                    </Link>
                    <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.28em] text-[#ffe7c6] md:text-base">
                        <Telescope className="h-4 w-4" /> Space Museum
                    </div>
                    <span className="hidden w-[88px] text-right text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d7ae84] sm:block">
                        {String(currentIndex + 1).padStart(2, '0')} / {String(MUSEUM_ROOMS.length).padStart(2, '0')}
                    </span>
                    <span className="w-[88px] sm:hidden" />
                </div>
            </nav>

            <section
                ref={sceneRef}
                className="relative w-full overscroll-none"
                style={{ height: `${MUSEUM_ROOMS.length * 100}vh` }}
            >
                <div className="sticky top-0 h-dvh overflow-hidden [perspective:1800px]">
                    <RoomBackdrop />
                    <RoomFloor />
                    <SpaceProps />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(29,16,10,0.28),rgba(29,16,10,0.1)_40%,rgba(29,16,10,0.45)_100%)]" />
                    <div className="pointer-events-none absolute left-0 top-0 h-full w-[12vw] bg-gradient-to-r from-[#3b2017]/50 to-transparent" />
                    <div className="pointer-events-none absolute right-0 top-0 h-full w-[12vw] bg-gradient-to-l from-[#3b2017]/50 to-transparent" />

                    <div
                        className="relative z-10 flex h-full w-max will-change-transform [transform-style:preserve-3d]"
                        style={{ transform: `translate3d(-${scrollProgress * lastIndex * 100}vw, 0, 0)` }}
                    >
                        {MUSEUM_ROOMS.map((room, index) => {
                            const delta = activeRoom - index;
                            const reveal = Math.max(0, 1 - Math.abs(delta));
                            const focused = reveal > 0.55;

                            return (
                                <div key={room.id} className="relative flex h-full w-screen flex-shrink-0 px-5 md:px-10 lg:px-16">
                                    <div
                                        className="h-full w-full min-h-0"
                                        style={{
                                            opacity: focused ? 1 : Math.max(0, reveal * 0.35),
                                            transform: `translate3d(${delta * -8}px, 0, 0) scale(${0.96 + reveal * 0.04})`,
                                            transformOrigin: 'center center',
                                            pointerEvents: focused ? 'auto' : 'none'
                                        }}
                                    >
                                        {room.kind === 'intro' && room.exhibitCards && (
                                            <RoomStage>
                                                <div className="flex h-full min-h-0 flex-col justify-center gap-4 md:gap-5">
                                                    <header className="shrink-0 space-y-2.5 text-center md:space-y-3">
                                                        <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-[#ffe1b7]">
                                                            <Newspaper className="h-4 w-4" /> Gallery Wing
                                                        </div>
                                                        <h1 className="mx-auto max-w-4xl text-[1.45rem] font-black leading-[1.12] tracking-tight text-white sm:text-[1.85rem] md:text-4xl lg:text-[2.75rem]">
                                                            A 3D space museum that reveals my work one hanging card at a time.
                                                        </h1>
                                                        <p className="mx-auto max-w-2xl text-[13px] leading-relaxed text-[#f0d0ab] md:text-base">
                                                            The hall starts wide. Scroll to pan right — telescope, shuttle, vases, and wall props stay in the scene.
                                                        </p>
                                                        <div className="flex flex-wrap justify-center gap-2 pt-1">
                                                            {['Hanging cards', 'Camera pan', 'Zoom focus'].map((label) => (
                                                                <span key={label} className="rounded-full border border-[#f0d2ac]/20 bg-[#f3c38f]/12 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.28em] text-[#ffe6c5]">
                                                                    {label}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    </header>

                                                    <div className="grid shrink-0 grid-cols-2 gap-2.5 md:gap-3">
                                                        {room.exhibitCards.map((artifact) => (
                                                            <ExhibitCard key={artifact.title} {...artifact} />
                                                        ))}
                                                    </div>
                                                </div>
                                            </RoomStage>
                                        )}

                                        {room.kind === 'project' && room.project && (
                                            <RoomStage>
                                                <div className="flex h-full min-h-0 flex-col gap-3">
                                                    <div className="flex shrink-0 items-center justify-between gap-4 text-[#f0d0ab]">
                                                        <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.28em]">
                                                            {room.subtitle.includes('Flutter') ? <SiFlutter className="h-4 w-4 text-[#67e8f9]" /> : <Brain className="h-4 w-4 text-violet-200" />}
                                                            {room.subtitle}
                                                        </div>
                                                        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#d7ae84]">Room {index + 1}</span>
                                                    </div>
                                                    <div className="relative min-h-0 flex-1">
                                                        <div className="pointer-events-none absolute left-1/2 top-[-18px] z-20 h-8 w-[2px] -translate-x-1/2 bg-[#f7d9ae]/35" />
                                                        <div className="pointer-events-none absolute inset-x-10 top-4 h-16 rounded-full bg-[#ffd59d]/10 blur-2xl" />
                                                        <div className="relative h-full min-h-0">
                                                            <ProjectShowcase project={room.project} />
                                                        </div>
                                                    </div>
                                                </div>
                                            </RoomStage>
                                        )}

                                        {room.kind === 'bridge' && (
                                            <RoomStage>
                                                <div className="flex h-full min-h-0 flex-col items-center justify-center gap-8 text-center">
                                                    <div className="w-full max-w-3xl space-y-4 rounded-[1.75rem] border border-[#f0d2ac]/12 bg-[#2a1711]/50 p-8 shadow-[0_30px_80px_rgba(0,0,0,0.22)] backdrop-blur-sm">
                                                        <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-[#ffe1b7]">
                                                            <Telescope className="h-4 w-4" /> Corridor
                                                        </div>
                                                        <h2 className="text-3xl font-black leading-tight text-white md:text-5xl">
                                                            Flutter blue turns into AI violet.
                                                        </h2>
                                                        <p className="mx-auto max-w-2xl text-base leading-relaxed text-[#f0d0ab] md:text-lg">
                                                            A pause between mobile work and research projects — the same museum wall, a little farther along.
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-3 rounded-full border border-[#f0d2ac]/20 bg-[#f0c38f]/10 px-5 py-3 text-[#ffe7c6]">
                                                        <ArrowRight className="h-5 w-5" />
                                                        <span>Flutter wing to AI wing</span>
                                                    </div>
                                                </div>
                                            </RoomStage>
                                        )}

                                        {room.kind === 'outro' && (
                                            <RoomStage>
                                                <div className="flex h-full min-h-0 flex-col justify-center gap-5">
                                                    <header className="shrink-0 space-y-3 text-center">
                                                        <div className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.32em] text-[#ffe1b7]">
                                                            <Orbit className="h-4 w-4" /> Archive Exit
                                                        </div>
                                                        <h2 className="mx-auto max-w-3xl text-2xl font-black leading-tight text-white md:text-5xl">
                                                            The camera lands at the full source archive.
                                                        </h2>
                                                        <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#f0d0ab] md:text-base">
                                                            The public GitHub profile carries the rest of the repository trail.
                                                        </p>
                                                        <div className="flex flex-wrap justify-center gap-3 pt-1">
                                                            <a href="https://github.com/hurairamuzammal?tab=repositories" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#f0d2ac]/25 bg-[#f3c38f]/12 px-5 py-2.5 text-sm font-semibold text-[#ffe7c6] transition-colors hover:bg-[#f3c38f]/20">
                                                                Open repositories <ExternalLink className="h-4 w-4" />
                                                            </a>
                                                            <a href="https://github.com/hurairamuzammal" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[#f0d2ac]/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
                                                                Open profile <Github className="h-4 w-4" />
                                                            </a>
                                                        </div>
                                                    </header>
                                                    <div className="grid shrink-0 grid-cols-1 gap-3 sm:grid-cols-2">
                                                        <ExhibitCard
                                                            title="Repository Catalog"
                                                            subtitle="GitHub index"
                                                            note="A catalog wall for Flutter apps, NLP notebooks, and experimental AI repos."
                                                            icon={Newspaper}
                                                        />
                                                        <ExhibitCard
                                                            title="Mission Notes"
                                                            subtitle="Source trail"
                                                            note="The last case in the museum keeps the source trail visible for anyone browsing the archive."
                                                            icon={ScrollText}
                                                        />
                                                    </div>
                                                </div>
                                            </RoomStage>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {currentIndex < lastIndex && (
                        <button
                            type="button"
                            onClick={() => goToRoom(currentIndex + 1)}
                            className="absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-center gap-2 rounded-full border border-[#f0d2ac]/20 bg-[#2a1711]/70 px-3 py-4 text-[#ffe7c6] shadow-lg backdrop-blur-md transition-colors hover:bg-[#2a1711]/90 md:flex"
                            aria-label="Next room"
                        >
                            <span className="text-[10px] font-black uppercase tracking-[0.28em] text-[#ffd59d]">Next</span>
                            <ArrowRight className="h-6 w-6" />
                        </button>
                    )}

                    <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#f0d2ac]/18 bg-[#2a1711]/75 px-3 py-2.5 shadow-[0_10px_30px_rgba(0,0,0,0.2)] backdrop-blur-xl">
                        {MUSEUM_ROOMS.map((room, index) => (
                            <button
                                key={room.id}
                                type="button"
                                onClick={() => goToRoom(index)}
                                aria-label={`${room.title}, room ${index + 1}`}
                                aria-current={index === currentIndex ? 'true' : undefined}
                                className={`h-2.5 rounded-full transition-all duration-300 ${index === currentIndex ? 'w-7 bg-[#ffd59d] shadow-[0_0_10px_rgba(255,213,157,0.6)]' : 'w-2.5 bg-white/25 hover:bg-white/50'}`}
                            />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Projects;
