export type ProjectCategory =
  | 'AI & Agents'
  | 'Mobile & Flutter'
  | 'Full-Stack & SaaS'
  | 'Systems & ML Foundations';

export type ProjectDiagramKind =
  | 'cua'
  | 'rag'
  | 'cricket'
  | 'saas'
  | 'workspace'
  | 'linux'
  | 'sync'
  | 'ocr'
  | 'transformer'
  | 'gan'
  | 'bilstm'
  | 'regression'
  | 'fastapi'
  | 'systems';

export type Project = {
  slug: string;
  catalog: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  year: string;
  affiliation: string;
  featured: boolean;
  heroMetric: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  techStack: string[];
  deepDive: { title: string; body: string }[];
  engineeringDecisions: { challenge: string; solution: string }[];
  benchmarks?: { metric: string; value: string; notes: string }[];
  github: string;
  liveUrl?: string;
  secondaryLinks?: { label: string; url: string }[];
  logo?: string;
  coverImage?: string;
  deviceType?: 'laptop' | 'phone' | 'dual-phone';
  platform?: 'linux' | 'android' | 'web' | 'desktop';
  previewScreens?: string[];
  galleryImages?: { src: string; caption: string }[];
  accentDiagram: ProjectDiagramKind;
};

export const PROJECT_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'AI & Agents',
  'Mobile & Flutter',
  'Full-Stack & SaaS',
  'Systems & ML Foundations'
];

export const PROJECTS: Project[] = [
  {
    slug: 'localcua',
    catalog: '01',
    title: 'LocalCUA',
    subtitle: 'Fine-Tuned Multimodal Computer Use Agent (FYP)',
    category: 'AI & Agents',
    year: '2025 – 2026',
    affiliation: 'Final Year Project · FAST NUCES',
    featured: true,
    heroMetric: '76.97% ScreenSpot',
    summary:
      'End-to-end offline desktop & web Computer-Using Agent powered by Qwen3-VL-8B, trained across 200k GUI trajectories with 3-stage fine-tuning, critic-free GRPO reinforcement learning, and closed-loop PyAutoGUI execution.',
    problem:
      'DOM-based scrapers (Selenium/Playwright) break on dynamic classes, fixed pixel macros fail across 1080p/4K display scaling, and cloud CUA APIs stream sensitive desktop screens externally.',
    architecture:
      'Standardized all GUI coordinates onto an invariant 1000 x 1000 normalized grid, distilled synthetic Thought->Action reasoning traces from UI-TARS-7B-DPO across 200k samples (AutoGUI-v1-702k, OS-Atlas, Mind2Web), and fine-tuned Qwen3-VL-8B via Unsloth in three stages: Stage 1 Frozen Vision Tower grounding, Stage 2 Multi-Turn SFT with smart_resize_and_pad aspect-ratio defense, and Stage 4 Critic-Free GRPO RL.',
    highlights: [
      '76.97% accuracy on ScreenSpot, 46.6% on ScreenSpot-Pro, and 31.4% on OSWorld (~25s per multi-step task).',
      'Critic-Free GRPO with dual reward functions: Format (+0.5 Thought +0.5 [x, y]) and Proximity max(0.0, 1.0 - dist / 150.0).',
      'Closed-loop PyAutoGUI ActionEngine captures fresh screenshots after every action to self-heal past unexpected popups.'
    ],
    metrics: [
      { label: 'ScreenSpot', value: '76.97%' },
      { label: 'ScreenSpot-Pro', value: '46.6%' },
      { label: 'OSWorld', value: '31.4%' },
      { label: 'Dataset', value: '200k Samples' }
    ],
    techStack: ['Python', 'PyTorch', 'Qwen3-VL-8B', 'Unsloth', 'GRPO', 'PyAutoGUI', 'OSWorld', 'ScreenSpot'],
    deepDive: [
      {
        title: 'Phase 1 — 200k Multi-Domain Normalization',
        body: 'Unified AutoGUI (LTRB web boxes), OS-Atlas (normalized [0,1] desktop boxes), and Mind2Web episodes onto a single 1000 x 1000 integer grid where (500, 500) is always screen center, augmented with synthetic Thought traces distilled via UI-TARS-7B-DPO and Qwen2.5-VL-7B.'
      },
      {
        title: 'Phase 2 & 3 — Frozen-Tower Grounding + SFT',
        body: 'Stage 1 freezes the SigLIP/CLIP vision encoder while training LoRA attention/MLP layers (r=16, alpha=16) on coordinate tokens. Stage 2 runs full multi-turn trajectory SFT using smart_resize_and_pad to prevent extreme aspect ratios (> 5) from distorting tokens.'
      },
      {
        title: 'Phase 4 — Critic-Free GRPO Alignment',
        body: 'Eliminated coordinate hallucination and format drift using Group Relative Policy Optimization with deterministic syntax rewards and continuous Euclidean proximity rewards against ground-truth target centers.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Extreme aspect-ratio screenshots (> 5:1) caused vision token distortion ("Spaghetti Effect") during SFT.',
        solution: 'Implemented smart_resize_and_pad preprocessing to preserve aspect geometry and pad cleanly before VLM tokenization.'
      },
      {
        challenge: 'Cloud CUA models leak private desktop screens and incur high multi-step API latency.',
        solution: 'Deployed quantized open-weights Qwen3-VL-8B locally with an ActionEngine loop that executes mouse/keyboard calls completely offline.'
      }
    ],
    benchmarks: [
      { metric: 'ScreenSpot', value: '76.97%', notes: 'Multi-domain GUI grounding accuracy' },
      { metric: 'ScreenSpot-Pro', value: '46.6%', notes: 'High-resolution professional software UIs' },
      { metric: 'OSWorld', value: '31.4%', notes: 'End-to-end Dockerized OS tasks (~25s avg latency)' }
    ],
    github: 'https://github.com/hurairamuzammal/localcua',
    secondaryLinks: [
      { label: 'FYP Research Poster (PDF)', url: '/projects/localcua/LocalCUA-FYP-Poster.pdf' }
    ],
    logo: '/projects/localcua/logo-clean.webp',
    deviceType: 'laptop',
    accentDiagram: 'cua'
  },
  {
    slug: 'medical-rag',
    catalog: '02',
    title: 'Medical RAG',
    subtitle: 'Dual-Index Clinical Diagnosis Support & LangGraph Port',
    category: 'AI & Agents',
    year: '2025 – 2026',
    affiliation: 'FAST NUCES · Clinical NLP',
    featured: true,
    heroMetric: 'Dual FAISS + Refusal Gate',
    summary:
      'Hallucination-resistant clinical decision-support system pairing segregated FAISS indexes (clinical guidelines + MIMIC-IV patient cases), an automated evidence-sufficiency refusal gate, and a 5-node LangGraph StateGraph.',
    problem:
      'Single-index clinical RAG pipelines conflate general medical guidelines with individual patient histories and hallucinate diagnoses when retrieved evidence is sparse or conflicting.',
    architecture:
      'Built a FastAPI + Streamlit backend indexing authoritative guidelines (medical_kb_index.faiss) and MIMIC-IV patient cases (patient_cases_index.faiss) using 768-dim L2-normalized nomic-embed-text-v1.5 vectors (IndexFlatIP). Added PII de-identification, a pre-generation similarity refusal gate, Gemini 2.0 Flash + local Ollama/DeepSeek fallback, and a 5-node LangGraph StateGraph port with MemorySaver.',
    highlights: [
      'Retrieves top-2 clinical guidelines and top-2 similar MIMIC-IV patient cases with cosine similarity scores.',
      'Pre-generation refusal gate automatically declines to diagnose when context is weak or contradictory.',
      'Includes a modular 5-node LangGraph StateGraph port (retrieve_guidelines -> retrieve_cases -> check_evidence_gate -> generate_answer / refuse_answer) with offline pytest coverage.'
    ],
    metrics: [
      { label: 'Embedding Dim', value: '768-d L2' },
      { label: 'Vector Stores', value: '2x FAISS' },
      { label: 'LangGraph', value: '5-Node Graph' },
      { label: 'Privacy', value: 'PII Scrubbed' }
    ],
    techStack: ['Python', 'FastAPI', 'FAISS', 'LangGraph', 'LangChain', 'nomic-embed-text-v1.5', 'Gemini API', 'Ollama', 'Streamlit'],
    deepDive: [
      {
        title: 'Dual-Index Semantic Retrieval',
        body: 'Segregates evidence-based clinical guidelines from historical MIMIC-IV patient presentations into two independent FAISS IndexFlatIP stores so diagnostic reasoning grounds in both medical protocol and real case precedent.'
      },
      {
        title: 'Hallucination Refusal-Gate & LangGraph Port',
        body: 'Before invoking the LLM, check_evidence_gate evaluates similarity thresholds across both indexes. Weak or conflicting matches route directly to refuse_answer rather than fabricating clinical guidance, backed by MemorySaver checkpointing and mocked unit tests.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Cloud LLM APIs are unacceptable in air-gapped or sensitive clinical environments.',
        solution: 'Designed a unified model builder that executes on Gemini 2.0 Flash by default and falls back seamlessly to local Ollama + DeepSeek.'
      },
      {
        challenge: 'Patient case records risk exposing personally identifiable information in prompts.',
        solution: 'Built a pre-indexing PII de-identification pipeline and strict citation-grounded prompt templates.'
      }
    ],
    github: 'https://github.com/hurairamuzammal/NLP-RAG-medical-LLM',
    logo: '/projects/medical-rag/logo.svg',
    deviceType: 'laptop',
    accentDiagram: 'rag'
  },
  {
    slug: 'world-of-cricket',
    catalog: '03',
    title: 'World of Cricket',
    subtitle: 'Live Sports ETL Pipeline & 22.8 KB On-Device ML Predictor',
    category: 'Mobile & Flutter',
    year: '2025 – 2026',
    affiliation: 'Independent Flagship',
    featured: true,
    heroMetric: '80.7% Acc · 22.8 KB Edge',
    summary:
      'Real-time cricket intelligence Flutter app pairing an automated ESPN Python ETL pipeline with dual predictive neural networks compressed to 22.8 KB in TFLite and ONNX for zero-latency mobile inference.',
    problem:
      'Live sports apps typically lack leakage-free, zero-latency win probability and death-over score forecasts that run directly on-device without recurring ML server costs.',
    architecture:
      'Engineered 11 situational features across 72,000+ ball-by-ball deliveries (600+ international matches) with strict match-level grouped splits and rolling momentum lookbacks to eliminate temporal leakage. Trained a chase MLP classifier (80.7% accuracy, 0.887 ROC-AUC, 0.20 Brier) and an ensemble death-over regressor (+/- 7.5 runs MAE), quantized to 22.8 KB in TFLite/ONNX inside a Clean Architecture Flutter + Riverpod app.',
    highlights: [
      '80.7% chase win-probability accuracy, 0.887 ROC-AUC, and 0.20 Brier score across 72,000+ deliveries.',
      'Death-over ensemble regressor predicts final scores within +/- 7.5 runs margin.',
      'Automated Python ETL scrapes live ESPN feeds and uses structured LLM parsing to emit validated JSON schemas.'
    ],
    metrics: [
      { label: 'Win Accuracy', value: '80.7%' },
      { label: 'ROC-AUC', value: '0.887' },
      { label: 'Edge Footprint', value: '22.8 KB' },
      { label: 'Dataset', value: '72k+ Balls' }
    ],
    techStack: ['Flutter', 'Dart', 'Riverpod', 'Python', 'TensorFlow', 'TFLite', 'ONNX', 'Pandas', 'Scikit-learn'],
    deepDive: [
      {
        title: 'Leakage-Free Situational Feature Engineering',
        body: 'Constructed 11 domain features (required run rate, wickets in hand, recent 30-ball momentum, venue par) across 600+ matches using match-level grouped train/test splits so future deliveries never leak into validation.'
      },
      {
        title: 'Edge Quantization (22.8 KB) & Live ETL',
        body: 'Exported trained Keras/MLP weights to TFLite and ONNX Runtime (22.8 KB total), enabling millisecond per-ball inference inside the Flutter client while a Python ETL server normalizes live ESPN commentary.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Random row splits inflate cricket prediction accuracy via same-match data leakage.',
        solution: 'Enforced strict match-level grouped splits and causal rolling momentum windows.'
      },
      {
        challenge: 'Unstructured live ESPN text feeds break rigid regex scrapers.',
        solution: 'Added structured LLM JSON validation in the Python ETL layer before pushing updates to Flutter.'
      }
    ],
    benchmarks: [
      { metric: 'Chase Win Classifier (MLP)', value: '80.7% Acc / 0.887 AUC', notes: '0.20 Brier score on held-out matches' },
      { metric: 'Death-Over Score Regressor', value: '+/- 7.5 Runs MAE', notes: 'Ensemble pipeline across overs 16–20' },
      { metric: 'Quantized Edge Bundle', value: '22.8 KB', notes: 'TFLite + ONNX zero-server mobile execution' }
    ],
    github: 'https://github.com/hurairamuzammal/Cricket-world',
    logo: '/projects/cricket/logo.png',
    coverImage: '/projects/cricket/banner.webp',
    deviceType: 'dual-phone',
    previewScreens: ['/projects/cricket/matches_screen.webp', '/projects/cricket/live_score.webp'],
    galleryImages: [
      { src: '/projects/cricket/banner.webp', caption: 'World of Cricket — Feature Banner & Win Predictor' },
      { src: '/projects/cricket/live_score.webp', caption: 'Live Match Scorecard & On-Device Inference Gauge' },
      { src: '/projects/cricket/matches_screen.webp', caption: 'Match Fixtures & Commentary Feed' }
    ],
    accentDiagram: 'cricket'
  },
  {
    slug: 'fieldquote',
    catalog: '04',
    title: 'FieldQuote',
    subtitle: 'AI-Powered Field Service Quoting SaaS',
    category: 'Full-Stack & SaaS',
    year: '2026',
    affiliation: 'RaftWorks',
    featured: true,
    heroMetric: '< 2 Min Quote Turnaround',
    summary:
      'Production B2B SaaS engineered at RaftWorks converting plain-text customer requests into itemized quotes using PostgreSQL pricing catalogs, Supabase Edge Functions, multi-LLM APIs, Stripe billing, and Make.com webhooks.',
    problem:
      'Field-service contractors lose hours manually cross-referencing spreadsheets, labor rates, and PDF invoice templates before replying to customer leads.',
    architecture:
      'Built end-to-end on Bubble.io and Next.js backed by multi-tenant Supabase (Auth, PostgreSQL pricing tables, Row-Level Security, Edge Functions), multi-provider LLM orchestration, Stripe invoicing/digital receipts, Make.com automation webhooks, and Cloudflare Workers / Vercel CI/CD.',
    highlights: [
      'Cut itemized quote preparation turnaround from manual spreadsheet entry to under 2 minutes.',
      'Configured multi-tenant Supabase Auth and Row-Level Security (RLS) policies audited for tenant isolation.',
      'Paired with 240-defect functional/API QA across live RaftWorks apps and automated Cloudflare Worker deploys.'
    ],
    metrics: [
      { label: 'Turnaround', value: '< 2 min' },
      { label: 'Isolation', value: 'Postgres RLS' },
      { label: 'Billing', value: 'Stripe API' },
      { label: 'QA Logged', value: '240 Defects' }
    ],
    techStack: ['Next.js', 'Bubble.io', 'Supabase', 'PostgreSQL', 'Edge Functions', 'LLM APIs', 'Stripe', 'Make.com', 'Cloudflare Workers'],
    deepDive: [
      {
        title: 'LLM-to-PostgreSQL Quoting Engine',
        body: 'Supabase Edge Functions parse plain-text customer job requests via LLM APIs, match line items against structured PostgreSQL pricing catalogs, and generate itemized quotes with margin and tax calculations.'
      },
      {
        title: 'Multi-Tenant Security & Automated Ops',
        body: 'Enforced strict PostgreSQL Row-Level Security policies per organization, wired Stripe checkout and digital receipt generation, and connected Make.com webhooks for job scheduling notifications.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Free-form LLM pricing outputs can hallucinate labor rates or invent SKUs.',
        solution: 'Grounded quote assembly directly against relational PostgreSQL pricing tables inside Supabase Edge Functions.'
      },
      {
        challenge: 'Multi-tenant SaaS data requires strict row-level isolation across contractor accounts.',
        solution: 'Audited and enforced Supabase RLS policies alongside systematic API and functional QA (240 logged defects, 14 critical blockers resolved).'
      }
    ],
    github: 'https://github.com/hurairamuzammal/Field-Quote',
    liveUrl: 'https://field-quote-six.vercel.app/',
    logo: '/projects/fieldquote/logo-fq.svg',
    coverImage: '/projects/fieldquote/app-mockup.webp',
    deviceType: 'phone',
    galleryImages: [
      { src: '/projects/fieldquote/app-mockup.webp', caption: 'FieldQuote — AI Quoting Workspace Mockup' },
      { src: '/projects/fieldquote/digital-receipt.webp', caption: 'Itemized Digital Receipt & Stripe Invoice Flow' }
    ],
    accentDiagram: 'saas'
  },
  {
    slug: 'notlyfe',
    catalog: '05',
    title: 'Notlyfe',
    subtitle: 'Encrypted Offline-First Student Workspace (Android, Linux & Windows)',
    category: 'Mobile & Flutter',
    year: '2024 – 2025',
    affiliation: 'Independent · Open Source',
    featured: true,
    heroMetric: '12-Screen Cross-Platform',
    summary:
      'Open-source, end-to-end encrypted academic workspace in Flutter uniting 12 core student workflows: subject folders, 5 MB file sync, audio transcription/summarization, flashcards, CGPA calculator, calendar, and a BYO-key AI tutor.',
    problem:
      'Engineering students scatter lecture PDFs, audio recordings, study notes, deadlines, and GPA tracking across disconnected apps with weak offline support.',
    architecture:
      'Built a unified 12-screen Material 3 Expressive Flutter codebase for Android, Linux, and Windows using Riverpod state management, offline-first local caching, Supabase (PostgreSQL, Storage, Auth) + Google Drive sync, and a pluggable BYO-key AI tutor supporting OpenAI, Anthropic, and Groq.',
    highlights: [
      '12 SRS-specified functional modules: file storage, subject folders, AI search, audio transcription & summarization, flashcards, calendar, to-dos, and CGPA calculator.',
      'Runs natively at 60 FPS across Android, Linux, and Windows from a single Flutter + Riverpod codebase.',
      'End-to-end encrypted real-time cloud sync (up to 5 MB PDFs/images) via Supabase and Google Drive API.'
    ],
    metrics: [
      { label: 'Targets', value: 'Android / Linux / Win' },
      { label: 'Modules', value: '12 Use Cases' },
      { label: 'Cloud Sync', value: 'Supabase + Drive' },
      { label: 'AI Tutor', value: 'BYO-Key LLM' }
    ],
    techStack: ['Flutter', 'Dart', 'Riverpod', 'Supabase', 'PostgreSQL', 'Google Drive API', 'LLM APIs', 'Material 3'],
    deepDive: [
      {
        title: '12-Module SRS Architecture',
        body: 'Formally specified in a 29-page Software Requirements Specification covering Use Cases 1–12: File Upload & Storage, Subject Folders, AI Search, Audio Transcription, Audio Summarization, AI Tutor Assistance, Flashcard Generation, To-Dos, Calendar, CGPA Calculator, Rich Note-Taking, and Real-Time Sync.'
      },
      {
        title: 'Cross-Platform Encrypted Sync & BYO-Key AI',
        body: 'Combines offline-friendly local caching with Supabase PostgreSQL/Storage and persistent Google Drive integration, while allowing students to plug in their own OpenAI, Anthropic, or Groq keys for private study assistance.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Hardcoding a single commercial LLM key makes open-source student apps unsustainable.',
        solution: 'Built a provider-agnostic BYO-key AI adapter supporting OpenAI, Anthropic, and Groq directly from user preferences.'
      },
      {
        challenge: 'Students switch continuously between mobile phones in class and Linux/Windows laptops at home.',
        solution: 'Designed responsive Material 3 layouts and Riverpod state containers targeting Android, Linux, and Windows uniformly.'
      }
    ],
    github: 'https://github.com/hurairamuzammal/Notlyfe-Student-Oragnizer',
    liveUrl: 'https://hurairamuzammal.github.io/notlyfe/',
    secondaryLinks: [
      { label: 'SRS Architecture Document (PDF)', url: '/projects/notlyfe/Notlyfe-SRS-Documents.pdf' }
    ],
    logo: '/projects/notlyfe/logo.png',
    coverImage: '/projects/notlyfe/banner.webp',
    deviceType: 'dual-phone',
    previewScreens: ['/projects/notlyfe/screen-dark.webp', '/projects/notlyfe/screen-light.webp'],
    galleryImages: [
      { src: '/projects/notlyfe/banner.webp', caption: 'Notlyfe — Cross-Platform Academic Workspace' },
      { src: '/projects/notlyfe/poster1.webp', caption: 'Notlyfe Design Showcase Poster I' },
      { src: '/projects/notlyfe/poster2.webp', caption: 'Notlyfe Design Showcase Poster II' }
    ],
    accentDiagram: 'workspace'
  },
  {
    slug: 'lumen',
    catalog: '06',
    title: 'Lumen',
    subtitle: 'Privacy-First Linux Digital Wellbeing & Battery Telemetry',
    category: 'Systems & ML Foundations',
    year: '2026',
    affiliation: 'Independent · Linux Systems',
    featured: true,
    heroMetric: '32 KB C11 · 3–5 MB RSS',
    summary:
      '100% offline Linux screen-time and battery telemetry suite pairing a 32 KB C11 background collector daemon (3–5 MB RSS) with a native GTK 4 + libadwaita analytics dashboard for Wayland and X11.',
    problem:
      'Linux desktops lack a lightweight, privacy-respecting digital wellbeing tracker that supports both Wayland and X11 without heavy Electron runtimes or cloud telemetry.',
    architecture:
      'Engineered a low-overhead C11 collector daemon (~32 KB binary, 3–5 MB RSS) that samples active application focus and battery telemetry without logging sensitive window titles, feeding a Python GTK 4 / libadwaita dashboard packaged as v1.0.1 for Ubuntu, Fedora, Arch, Zorin OS, and Debian.',
    highlights: [
      'Ultra-lightweight 32 KB C11 background daemon consuming only 3–5 MB RSS memory.',
      'Dual Wayland and X11 session support with zero external network calls or cloud telemetry.',
      'Native GNOME-aligned GTK 4 + libadwaita interface visualizing daily screen time, app breakdowns, and battery health.'
    ],
    metrics: [
      { label: 'Daemon Size', value: '32 KB C11' },
      { label: 'Memory', value: '3–5 MB RSS' },
      { label: 'Sessions', value: 'Wayland & X11' },
      { label: 'Release', value: 'v1.0.1' }
    ],
    techStack: ['C (C11)', 'Python', 'GTK 4', 'libadwaita', 'Wayland', 'X11', 'Linux Packaging'],
    deepDive: [
      {
        title: '32 KB C11 Telemetry Collector',
        body: 'Separates high-frequency background sampling into a minimal C11 binary (~32 KB) so the always-on daemon stays under 5 MB RSS and never wakes heavy Python/GTK runtimes until the user opens the dashboard.'
      },
      {
        title: 'Privacy-Strict Wayland & X11 Support',
        body: 'Records only anonymized application identifiers and battery metrics locally on disk—explicitly avoiding window-title logging—and ships cross-distro v1.0.1 packages for major Linux distributions.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Running a GUI framework continuously in the background wastes RAM and battery.',
        solution: 'Split the architecture into a 32 KB C11 headless collector and an on-demand GTK 4 / libadwaita viewer.'
      }
    ],
    github: 'https://github.com/hurairamuzammal/linux-lumen',
    logo: '/projects/lumen/logo.svg',
    deviceType: 'laptop',
    platform: 'linux',
    previewScreens: [
      '/projects/lumen/screen-month.webp',
      '/projects/lumen/screen-week.webp'
    ],
    galleryImages: [
      {
        src: '/projects/lumen/screen-month.webp',
        caption: 'Lumen · Monthly Screen-Time Calendar, Per-App Breakdown & Active Day Rings'
      },
      {
        src: '/projects/lumen/screen-week.webp',
        caption: 'Lumen · Weekly Usage, Idle & Lock Stacked Telemetry (GTK 4 / Wayland)'
      }
    ],
    accentDiagram: 'linux'
  },
  {
    slug: 'wifi-sync',
    catalog: '07',
    title: 'WiFi Sync',
    subtitle: 'Polyglot Cross-Platform Clipboard & Device Hub (Android / Linux / Windows)',
    category: 'Mobile & Flutter',
    year: '2026',
    affiliation: 'Independent · Systems & Mobile',
    featured: false,
    heroMetric: 'C++20 Daemon + ChaCha20 E2EE',
    summary:
      'Polyglot cross-platform clipboard and device-command hub combining a Flutter client, Android Kotlin Accessibility/SSE services, a zero-dependency C++20 headless daemon, a Python ChaCha20 E2EE agent, and Firebase RTDB.',
    problem:
      'Sharing clipboard snippets and device commands across Android, Linux, and Windows desktops usually compromises end-to-end privacy or fails when desktop apps are minimized.',
    architecture:
      'Engineered a 5-layer polyglot system: (1) Flutter UI with pure Dart models, ChangeNotifier ClipboardSyncManager, WidgetsBindingObserver lifecycle sync, and native MethodChannels; (2) Android Kotlin Accessibility, Foreground, SSE, and E2EE services; (3) Zero-dependency C++20 headless clipboard daemon; (4) Python desktop agent with ChaCha20 encryption and Linux D-Bus SNI tray; (5) Custom Linux GTK3 & Windows Win32 theme-synced titlebars backed by per-user Firebase RTDB rules.',
    highlights: [
      'Sub-second bidirectional clipboard sync across Android, Linux (Wayland/X11), and Windows.',
      'Zero-dependency C++20 headless daemon + Python ChaCha20 E2EE agent + Linux D-Bus SNI system tray.',
      'Native MethodChannel bridges for Android Kotlin Accessibility/SSE services and Linux GTK3 / Windows Win32 titlebars.'
    ],
    metrics: [
      { label: 'Encryption', value: 'ChaCha20 E2EE' },
      { label: 'Daemon', value: 'C++20 Headless' },
      { label: 'Targets', value: 'Android / Linux / Win' }
    ],
    techStack: ['Flutter', 'Dart', 'C++20', 'Kotlin', 'Python', 'ChaCha20', 'Firebase RTDB', 'GTK3 / Win32'],
    deepDive: [
      {
        title: '5-Layer Polyglot Architecture',
        body: 'Flutter handles cross-platform UI and Firebase RTDB streams (watchDevices, watchClipboard, watchCommands) while native Kotlin services on Android, a C++20 headless daemon, and a Python ChaCha20/D-Bus SNI agent handle OS-level clipboard capture.'
      },
      {
        title: 'Native OS Bridges & Theme-Synced Runners',
        body: 'Implemented custom MethodChannels (background_sync on Android, window on Linux GTK3) alongside Windows Win32 dark/light titlebar synchronization and SharedPreferences E2EE passphrase storage.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Background clipboard access is restricted on modern Android and fragmented across Linux X11/Wayland.',
        solution: 'Paired Kotlin Foreground/Accessibility services on Android with a dedicated C++20 daemon and Python D-Bus SNI tray on desktop.'
      }
    ],
    github: 'https://github.com/hurairamuzammal/WiFi-Sync',
    logo: '/projects/wifisync/logo-clean.svg',
    accentDiagram: 'sync'
  },
  {
    slug: 'qwen2-vl-ocr',
    catalog: '08',
    title: 'Qwen2-VL Document OCR',
    subtitle: 'Fine-Tuned Vision-Language Model for Document-to-Markdown',
    category: 'AI & Agents',
    year: '2026',
    affiliation: 'FAST NUCES · Generative AI',
    featured: false,
    heroMetric: '4-Bit LoRA + Live HF Space',
    summary:
      'Fine-tuned Qwen2-VL-2B-Instruct with Unsloth 4-bit LoRA to convert raw document page images directly into structured Markdown preserving headers, tables, layouts, and mathematical equations.',
    problem:
      'Conventional OCR pipelines strip structural hierarchy, flattening multi-column tables and mathematical equations into messy plain text.',
    architecture:
      'Applied Unsloth 4-bit QLoRA fine-tuning to Qwen2-VL-2B-Instruct within consumer GPU VRAM limits, merged adapter weights into qwen2-2b-vl-merged on Hugging Face Hub, and deployed an interactive Gradio demo on Hugging Face Spaces.',
    highlights: [
      'Preserves Markdown headers, nested tables, and mathematical equations directly from raw page scans.',
      '4-bit LoRA fine-tuning via Unsloth with merged weights published on Hugging Face Hub.',
      'Live public Gradio inference Space for interactive document-to-Markdown testing.'
    ],
    metrics: [
      { label: 'Base VLM', value: 'Qwen2-VL-2B' },
      { label: 'Method', value: '4-Bit LoRA' },
      { label: 'Deployment', value: 'HF Spaces' }
    ],
    techStack: ['Python', 'Qwen2-VL', 'Unsloth', 'PyTorch', 'Hugging Face', 'Gradio', 'OCR'],
    deepDive: [
      {
        title: 'Nougat-Style Structured Document Parsing',
        body: 'Trains the vision-language model to emit clean Markdown syntax directly from document images, retaining section hierarchy, table columns, and formula notation.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Full-parameter VLM fine-tuning exceeds single-GPU consumer VRAM budgets.',
        solution: 'Used Unsloth 4-bit LoRA adapters and merged weights post-training for fast standalone inference.'
      }
    ],
    github: 'https://github.com/hurairamuzammal/GENAI-Qwen2-vl-finetuning-ocr',
    liveUrl: 'https://huggingface.co/spaces/hurairamuzammal/qwen2-vl-document-ocr',
    secondaryLinks: [
      { label: 'Merged Model Weights (HF)', url: 'https://huggingface.co/hurairamuzammal/qwen2-2b-vl-merged' }
    ],
    accentDiagram: 'ocr'
  },
  {
    slug: 'urdu-transformer',
    catalog: '09',
    title: 'Custom Urdu Transformer',
    subtitle: 'Seq2Seq Transformer & BPE Tokenizer From Scratch in PyTorch',
    category: 'AI & Agents',
    year: '2025',
    affiliation: 'FAST NUCES · NLP',
    featured: false,
    heroMetric: '20k+ Sentence BPE',
    summary:
      'From-scratch PyTorch implementation of "Attention Is All You Need" for Urdu language modeling, paired with a custom SentencePiece BPE tokenizer (20k+ sentences), T5 span corruption + CLM training, and Streamlit decoding.',
    problem:
      'High-level model wrappers obscure attention mechanics, while generic tokenizers fragment right-to-left Urdu script morphology inefficiently.',
    architecture:
      'Implemented multi-head scaled dot-product attention (Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V), sinusoidal positional encodings, Pre-LN residual blocks, position-wise FFNs, and causal decoder masking without prebuilt Transformer layers. Trained SentencePiece BPE on 20k+ Urdu sentences with T5 span-corruption pre-training, CLM fine-tuning, and Greedy/Beam/Top-K Streamlit decoding.',
    highlights: [
      'Line-by-line pure PyTorch encoder-decoder Transformer with Pre-LN stability and causal masking.',
      'Custom SentencePiece Byte-Pair Encoding tokenizer trained on 20,000+ Urdu sentences.',
      'Interactive Streamlit chatbot comparing Greedy, Beam Search, and Top-K sampling strategies.'
    ],
    metrics: [
      { label: 'Corpus', value: '20k+ Sentences' },
      { label: 'Tokenizer', value: 'Custom BPE' },
      { label: 'Decoding', value: 'Greedy / Beam / Top-K' }
    ],
    techStack: ['Python', 'PyTorch', 'SentencePiece', 'Streamlit', 'Transformers', 'NLP'],
    deepDive: [
      {
        title: 'From-Scratch Attention & Pre-LN Blocks',
        body: 'Built scaled dot-product attention, parallel multi-head projections, sinusoidal encodings, and lower-triangular autoregressive decoder masks directly in PyTorch tensors.'
      },
      {
        title: 'Two-Phase Pre-Training & Decoding Lab',
        body: 'Pre-trained via T5-style span corruption on custom Urdu BPE tokens, fine-tuned for conversational causal LM, and exposed decoding strategy comparisons in Streamlit.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Standard multilingual tokenizers over-split Urdu subwords, inflating sequence length.',
        solution: 'Trained a dedicated SentencePiece BPE vocabulary directly on 20,000+ Urdu sentences.'
      }
    ],
    github: 'https://github.com/hurairamuzammal/NLP-Transformer_using_Pytorch',
    accentDiagram: 'transformer'
  },
  {
    slug: 'genai-gans',
    catalog: '10',
    title: 'Generative AI & GANs Suite',
    subtitle: 'WGAN-GP, Pix2Pix, CycleGAN, Image Captioning & Transformer Tuning',
    category: 'AI & Agents',
    year: '2025 – 2026',
    affiliation: 'FAST NUCES · Deep Learning',
    featured: false,
    heroMetric: 'WGAN-GP · CycleGAN · BERT/T5',
    summary:
      'Multi-architecture deep generative and NLP suite covering WGAN-GP gradient-penalty stabilization, Pix2Pix & CycleGAN sketch-to-photo translation, CNN-LSTM image captioning, and BERT/GPT-2/T5 fine-tuning.',
    problem:
      'Unstable adversarial training, mode collapse, and unpaired domain translation require careful loss formulation and controlled architecture comparisons.',
    architecture:
      'Implemented Wasserstein GAN with Gradient Penalty (WGAN-GP), paired Pix2Pix, and unpaired CycleGAN with cycle-consistency loss (L1 reconstruction across G_AB and G_BA), alongside a CNN encoder + LSTM captioning pipeline and comparative BERT, GPT-2, and T5 fine-tuning notebooks.',
    highlights: [
      'WGAN-GP critic with gradient-penalty Lipschitz enforcement alongside Pix2Pix and CycleGAN.',
      'End-to-end CNN vision encoder + LSTM language decoder for natural-language image captioning.',
      'Controlled fine-tuning benchmarks across BERT, GPT-2, and T5 transformer families.'
    ],
    metrics: [
      { label: 'GANs', value: 'WGAN-GP / CycleGAN' },
      { label: 'Multimodal', value: 'CNN + LSTM' },
      { label: 'LLMs', value: 'BERT / GPT-2 / T5' }
    ],
    techStack: ['Python', 'PyTorch', 'Hugging Face', 'GANs', 'VAEs', 'LSTM', 'BERT', 'T5'],
    deepDive: [
      {
        title: 'Adversarial Stabilization & Cycle Consistency',
        body: 'Implemented WGAN-GP critic objectives (E[D(x_fake)] - E[D(x_real)] + lambda_gp * gradient_penalty) and CycleGAN L1 cycle-consistency losses for unpaired sketch-to-photo translation.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Vanilla GANs suffer from vanishing gradients and mode collapse on high-detail image synthesis.',
        solution: 'Switched to WGAN-GP gradient penalties and paired/unpaired perceptual reconstruction losses.'
      }
    ],
    github: 'https://github.com/hurairamuzammal/image_captioning_model',
    secondaryLinks: [
      { label: 'BERT / GPT-2 / T5 Suite', url: 'https://github.com/hurairamuzammal/NLP_Finetuning_Bert_GPT2_T5' }
    ],
    accentDiagram: 'gan'
  },
  {
    slug: 'urdu-transliterator',
    catalog: '11',
    title: 'Urdu Neural Transliterator',
    subtitle: 'BiLSTM Encoder-Decoder Deployed on Streamlit',
    category: 'AI & Agents',
    year: '2025',
    affiliation: 'FAST NUCES · NLP',
    featured: false,
    heroMetric: 'Live Streamlit Web App',
    summary:
      'Sequence-to-sequence PyTorch BiLSTM encoder-decoder converting Perso-Arabic Urdu script into phonetic Roman Urdu, complete with controlled 50/25/25 generalization analysis and a live Streamlit web app.',
    problem:
      'Urdu-to-Roman-Urdu transliteration must infer unwritten short vowels and context-dependent phonetic rules across inconsistent informal spellings.',
    architecture:
      'Built a custom Bidirectional LSTM encoder and LSTM decoder from scratch in PyTorch, evaluated generalization across a 50/25/25 train-validation-test split, and deployed an interactive Streamlit app with quick presets, history tracking, and one-click copy.',
    highlights: [
      'Custom PyTorch BiLSTM encoder-decoder modeling character and word-level phonetic mappings.',
      'Diagnosed overfitting bottlenecks across 50/25/25 splits caused by corpus scale and fixed-context bottlenecks.',
      'Live public Streamlit application with transliteration history and clipboard export.'
    ],
    metrics: [
      { label: 'Architecture', value: 'BiLSTM Seq2Seq' },
      { label: 'Split', value: '50 / 25 / 25' },
      { label: 'Interface', value: 'Streamlit Live' }
    ],
    techStack: ['Python', 'PyTorch', 'BiLSTM', 'Seq2Seq', 'Streamlit', 'NLP'],
    deepDive: [
      {
        title: 'Controlled Sequence-to-Sequence Analysis',
        body: 'Evaluated fixed-bottleneck BiLSTM generalization across 50/25/25 splits to quantify where attention mechanisms become essential on longer Urdu phrases.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Fixed-size hidden states degrade on longer multi-word Urdu sentences.',
        solution: 'Documented error modes systematically across split sizes, directly informing the follow-up self-attention Transformer project.'
      }
    ],
    github: 'https://github.com/hurairamuzammal/NLP-LSTM-BiLSTM-Urdu-to-RomanUrdu',
    liveUrl: 'https://nlpa01-6zvdk3bw4vtxaqwnhjkg77.streamlit.app/',
    accentDiagram: 'bilstm'
  },
  {
    slug: 'laptop-price-predictor',
    catalog: '12',
    title: 'Laptop Price Predictor',
    subtitle: 'End-to-End Regression Pipeline, Streamlit UI & Docker',
    category: 'Systems & ML Foundations',
    year: '2025',
    affiliation: 'Applied ML · Learning From Start',
    featured: false,
    heroMetric: 'Dockerized ML Pipeline',
    summary:
      'Production-packaged Scikit-learn regression pipeline predicting laptop prices from hardware specs, computed display PPI, and CPU/GPU/SSD/HDD tiers via a containerized Streamlit interface.',
    problem:
      'Raw laptop listings mix unstructured resolution strings, hybrid SSD+HDD storage, and brand tiers that break naive tabular regression models.',
    architecture:
      'Parsed screen resolution + diagonal inches into display PPI, normalized CPU/GPU/OS categories, serialized a unified Scikit-learn preprocessing + regression Pipeline (pipe.pkl), and packaged the Streamlit inference UI with Dockerfile and Procfile.',
    highlights: [
      'Feature engineering transforms raw resolution strings, IPS/touch flags, and dual storage into clean numeric predictors.',
      'Serialized unified Scikit-learn Pipeline eliminates train-vs-inference preprocessing skew.',
      'Containerized with Dockerfile and Procfile for reproducible cloud deployment.'
    ],
    metrics: [
      { label: 'Pipeline', value: 'Sklearn + Pickle' },
      { label: 'Frontend', value: 'Streamlit' },
      { label: 'Container', value: 'Docker Ready' }
    ],
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'Docker'],
    deepDive: [
      {
        title: 'Unified Preprocessing & Docker Serving',
        body: 'Bundles column transformers and the trained regressor inside a single serialized Scikit-learn Pipeline served behind a responsive Streamlit hardware configurator.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Users input raw screen resolutions like 2560x1600 and screen size separately.',
        solution: 'Derived Pixel Per Inch (PPI) deterministically at both training and inference time.'
      }
    ],
    github: 'https://github.com/hurairamuzammal?tab=repositories',
    accentDiagram: 'regression'
  },
  {
    slug: 'insurance-fastapi-ml',
    catalog: '13',
    title: 'Insurance Risk FastAPI',
    subtitle: 'Pydantic v2 Computed-Feature ML Inference Microservice',
    category: 'Full-Stack & SaaS',
    year: '2025',
    affiliation: 'Backend ML · Learning From Start',
    featured: false,
    heroMetric: 'FastAPI + Pydantic v2',
    summary:
      'Typed FastAPI microservice serving health insurance risk/premium predictions using Pydantic v2 @computed_field properties to derive BMI, lifestyle risk, and city tiers at request validation time.',
    problem:
      'Duplicating derived feature logic between training notebooks and REST API handlers causes silent schema drift in production ML backends.',
    architecture:
      'Defined strict Pydantic v2 UserInput schemas with @computed_field properties computing BMI (weight / height^2), lifestyle_risk (smoker + BMI > 30), and Tier-1/2/3 city classifications automatically before feeding the serialized Scikit-learn model behind FastAPI and Streamlit.',
    highlights: [
      'Pydantic v2 @computed_field properties compute BMI and lifestyle risk deterministically during request validation.',
      'Automated Tier-1 / Tier-2 / Tier-3 city classification and strict Literal occupation typing.',
      'Clean decoupling between FastAPI JSON inference backend and Streamlit frontend client.'
    ],
    metrics: [
      { label: 'API Layer', value: 'FastAPI' },
      { label: 'Validation', value: 'Pydantic v2' },
      { label: 'Inference', value: 'Typed JSON' }
    ],
    techStack: ['Python', 'FastAPI', 'Pydantic', 'Scikit-learn', 'Pandas', 'Streamlit', 'REST API'],
    deepDive: [
      {
        title: 'Schema-Driven Feature Computation',
        body: 'Encapsulates BMI and composite risk bucketing inside Pydantic v2 @computed_field properties so invalid physical inputs (age <= 0, height >= 2.5m) fail fast with HTTP 422 before touching model inference.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Manual feature calculation in route handlers easily diverges from model expectations.',
        solution: 'Co-located derived feature properties directly inside the validated Pydantic v2 input model.'
      }
    ],
    github: 'https://github.com/hurairamuzammal?tab=repositories',
    accentDiagram: 'fastapi'
  },
  {
    slug: 'cs-systems-foundations',
    catalog: '14',
    title: 'CS Systems, SQL & Interview Vault',
    subtitle: 'C++ Trie Engine, C# .NET 8.0 Apps, PostgreSQL Lab & 530+ DSA Patterns',
    category: 'Systems & ML Foundations',
    year: '2023 – 2026',
    affiliation: 'FAST NUCES · Core CS & Prep',
    featured: false,
    heroMetric: '530+ Patterns · 32 SQL Labs',
    summary:
      'Comprehensive CS foundations vault spanning a C++ Trie + Hash-Map dictionary, C# .NET 8.0 desktop management apps, a 32-task PostgreSQL + PL/pgSQL auto-checker lab, and 530+ company-wise DSA & AI revision guides.',
    problem:
      'Production AI and full-stack engineering depends on deep fluency in data structures, relational SQL semantics, OOP architecture, and systems fundamentals.',
    architecture:
      'Unites (1) a C++ Trie + Hash-Map dictionary; (2) C# .NET 8.0 WinForms Flight & Flex Management Systems with relational DBs and Excel I/O; (3) a 32-task PostgreSQL + PL/pgSQL sql-practice lab with automated Python diff-checking (DDL/DML, LEFT JOIN, NOT EXISTS, self-FK manager hierarchies); and (4) 530+ company-wise LeetCode sets plus DBMS, Networks, XGBoost, and LLM-RAG revision guides.',
    highlights: [
      'C++ Trie + Hash-Map dictionary supporting fast prefix lookup, insertion, and deletion.',
      '32-task PostgreSQL + PL/pgSQL practice engine with automated CLI runner and solution verifier.',
      '530+ company-wise LeetCode sets, C++ algorithmic patterns, C# .NET 8.0 apps, and AI/DBMS/Networks guides.'
    ],
    metrics: [
      { label: 'DSA Sets', value: '530+ Curated' },
      { label: 'SQL Lab', value: '32 Tasks + PL/pgSQL' },
      { label: 'Systems', value: 'C++ / C# .NET 8' }
    ],
    techStack: ['C++', 'C# .NET 8.0', 'PostgreSQL', 'PL/pgSQL', 'Python', 'Data Structures', 'Algorithms'],
    deepDive: [
      {
        title: '32-Task PostgreSQL & PL/pgSQL Lab',
        body: 'Built an automated Python CLI (practice_tool.py) against seeded departments/employees schemas covering DDL/DML, NULL-safe joins, NOT EXISTS anti-joins, self-referential manager FKs, and PL/pgSQL stored routines.'
      },
      {
        title: 'C++ Core DS, C# .NET 8.0 & 530+ DSA Vault',
        body: 'Combines C++ Trie/HashMap, Kadane/Sorting/Recursion patterns, C# .NET 8.0 Flight & Flex Management apps, and 530+ company-ranked LeetCode & AI Engineer revision guides.'
      }
    ],
    engineeringDecisions: [
      {
        challenge: 'Passive SQL reading does not build muscle memory for tricky NULLs, self-joins, and anti-joins.',
        solution: 'Designed edge-case seeded rows (zero-employee Research dept, NULL dept_id, salary ties) with an automated query checker.'
      }
    ],
    github: 'https://github.com/hurairamuzammal/Dictionary-DataStructure-Project',
    secondaryLinks: [
      { label: 'Flight Management System (C#)', url: 'https://github.com/hurairamuzammal/Flight-Management-System' },
      { label: 'AI & DSA Collection Repo', url: 'https://github.com/hurairamuzammal/AI_ML-Projects_Collection' }
    ],
    accentDiagram: 'systems'
  }
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
