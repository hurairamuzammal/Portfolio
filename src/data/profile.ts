export type ExperienceEntry = {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
};

export type SkillGroup = {
  category: string;
  items: string[];
};

export type Certification = {
  title: string;
  issuer: string;
  details: string;
};

export const PROFILE = {
  name: 'Muhammad Abu Huraira',
  shortName: 'M. Abu Huraira',
  monogram: 'MAH',
  headline: 'AI / ML & Systems Engineer',
  location: 'Lahore, Pakistan',
  timezoneLabel: 'PKT',
  email: 'huraira.eqeel@gmail.com',
  github: 'https://github.com/hurairamuzammal',
  linkedin: 'https://www.linkedin.com/in/muhammad-abu-huraira-a44a60248/',
  rolesStack: [
    'AI / ML Engineer',
    'Full-Stack & Flutter',
    'Systems Builder',
    'FAST NUCES · CS'
  ],
  bioLead:
    'Computer Science engineer from FAST NUCES building fine-tuned multimodal agents, dual-index clinical RAG pipelines, quantized on-device neural models, and cross-platform apps.',
  bioSecondary:
    'From 8B vision-language models trained with GRPO and 22.8 KB edge networks inside Flutter apps to 32 KB C11 Linux daemons and LLM-powered SaaS platforms — every system is engineered to run fast, stay grounded, and ship cleanly.',
  resumes: [
    {
      label: 'AI / ML Engineer Resume',
      subtitle: 'VLM Fine-Tuning · RAG · Deep Learning',
      href: '/resumes/Abu-Huraira-AI-Resume.pdf'
    },
    {
      label: 'Software Engineer Resume',
      subtitle: 'Full-Stack · Flutter · Cloud & QA',
      href: '/resumes/Abu-Huraira-Software-Resume.pdf'
    }
  ],
  education: {
    degree: 'Bachelor of Science in Computer Science',
    institution: 'FAST NUCES',
    period: 'Aug 2022 – June 2026',
    cgpa: '3.11',
    coursework: [
      'Data Structures & Algorithms',
      'Natural Language Processing',
      'Deep Learning',
      'Generative AI',
      'Machine Learning',
      'Database Systems',
      'Software Engineering',
      'Mobile Applications'
    ]
  }
} as const;

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'raftworks',
    role: 'Trainee Developer Intern',
    organization: 'RaftWorks',
    period: 'July 2026 – Sep 2026',
    location: 'Remote / Lahore',
    summary:
      'Engineered and shipped LLM-powered SaaS products, full-stack client portals, and automated cloud deployments with strict QA and database security audits.',
    highlights: [
      'Built FieldQuote end-to-end using Bubble.io, Next.js, and Supabase (PostgreSQL pricing tables, Edge Functions, multi-provider LLM APIs, and Stripe billing).',
      'Shipped a full-stack client portal and RaftWorks Health using Next.js, Supabase, and Google Cloud integrations with Cloudflare Workers & Vercel CI/CD.',
      'Executed functional and API QA across two live applications, logging 240 defects (14 critical) with reproducible traces and auditing Supabase Row-Level Security (RLS).'
    ]
  },
  {
    id: 'kairiz',
    role: 'Application Developer Intern',
    organization: 'KaiRiz Cybersecurity',
    period: '2024',
    location: 'Lahore, Pakistan',
    summary:
      'Built and shipped cross-platform Flutter applications under live product constraints with clean responsive UI.',
    highlights: [
      'Developed multiple production Flutter modules with structured state management and cross-device UI consistency.',
      'Collaborated with engineering teams to iterate rapidly on mobile features and live release constraints.'
    ]
  },
  {
    id: 'gdsc',
    role: 'Social Media & Community Team',
    organization: 'Google Developer Student Clubs (GDSC) — FAST NUCES',
    period: '1 Year',
    location: 'Lahore, Pakistan',
    summary:
      'Organized university tech seminars, developer workshops, and technical community outreach at FAST NUCES.',
    highlights: [
      'Coordinated technical seminar logistics and speaker sessions for CS students across campus.',
      'Produced technical event communications and community campaigns over a 1-year tenure.'
    ]
  }
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: ['Python', 'Dart', 'SQL', 'C++', 'C11', 'TypeScript', 'C#']
  },
  {
    category: 'AI / ML & Agents',
    items: [
      'PyTorch',
      'TensorFlow',
      'Hugging Face',
      'Unsloth (LoRA / GRPO)',
      'Computer Use Agents',
      'Agentic Workflows',
      'FAISS',
      'LangChain',
      'LangGraph',
      'Prompt Engineering',
      'Gemini / OpenAI / Claude',
      'Ollama',
      'TFLite',
      'ONNX',
      'Scikit-learn'
    ]
  },
  {
    category: 'Mobile, Web & Motion',
    items: [
      'Flutter',
      'Riverpod',
      'Next.js',
      'React',
      'Framer Motion',
      'Tailwind CSS',
      'Vite',
      'FastAPI',
      'Streamlit',
      'Bubble.io',
      'GTK 4'
    ]
  },
  {
    category: 'Systems, Cloud & Tooling',
    items: [
      'Supabase + RLS',
      'PostgreSQL',
      'Firebase',
      'Google Cloud',
      'Cloudflare Workers',
      'Vercel',
      'Docker',
      'Linux / Wayland',
      'Stripe',
      'Make.com',
      'Claude Code / Cursor'
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    title: 'Machine Learning Specialization',
    issuer: 'Andrew Ng · Coursera',
    details: 'Supervised & Unsupervised Learning, Regression, Classification, Clustering, Model Evaluation'
  },
  {
    title: 'Flutter & Dart App Development',
    issuer: 'IBM · Coursera',
    details: 'Cross-Platform UI Architecture, Widgets, Navigation, Riverpod State Management, API Integration'
  }
];
