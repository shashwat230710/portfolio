export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  index: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export type ProjectCategory = 'ai-ml' | 'systems' | 'hackathon';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  summary: string;
  highlights: string[];
  metrics: ProjectMetric[];
  techStack: string[];
  tagsLine: string;
  githubUrl?: string;
  liveUrl?: string;
  visualType: 'argos' | 'rag' | 'terraspectra' | 'beacon' | 'rift';
  featuredSpan: 'wide' | 'compact' | 'full';
}

export interface FutureConceptItem {
  id: string;
  eyebrow: string;
  title: string;
  summary: string;
  architecturePoints: string[];
  stack: string[];
  githubUrl?: string;
}

export interface ToolkitRowItem {
  id: string;
  category: string;
  description: string;
  skills: string[];
}

export interface ClassroomAchievementItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  url?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  organizationUrl?: string;
  organizationLinkLabel?: string;
  period: string;
  location: string;
  bullets: string[];
  tags: string[];
}

export interface SkillGroup {
  id: string;
  index: string;
  domain: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  institutionUrl?: string;
  graduationYear: string;
  location: string;
  cgpa: string;
}

export interface HackathonItem {
  id: string;
  title: string;
  year: string;
  description: string;
  projectLabel: string;
  githubUrl?: string;
}

export interface AchievementItem {
  id: string;
  category: 'Competitive Programming' | 'Certification';
  title: string;
  issuerOrPlatform: string;
  detail: string;
  year?: string;
  url?: string;
  linkLabel?: string;
}

export interface AboutTabItem {
  id: string;
  number: string;
  label: string;
  title: string;
  body: string;
  points: string[];
}

export interface ArchiveFrameItem {
  id: string;
  frameCode: string;
  caption: string;
  sublabel: string;
  kind: 'dml-plate' | 'beacon-plate' | 'argos-plate' | 'rift-plate' | 'dsa-plate' | 'credentials-plate';
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'context', label: 'Context', href: '#context', index: '01' },
  { id: 'work', label: 'Work', href: '#work', index: '02' },
  { id: 'lab', label: 'Engineering Lab', href: '#lab', index: '03' },
  { id: 'expertise', label: 'Skills', href: '#expertise', index: '04' },
  { id: 'achievements', label: 'Achievements', href: '#achievements', index: '05' },
  { id: 'about', label: 'About', href: '#about', index: '06' },
  { id: 'contact', label: 'Contact', href: '#contact', index: '07' },
];

export const HERO_NAV_LINKS: NavLinkItem[] = [
  { id: 'work', label: 'Work', href: '#work', index: '02' },
  { id: 'about', label: 'About', href: '#about', index: '06' },
  { id: 'expertise', label: 'Expertise', href: '#expertise', index: '04' },
  { id: 'contact', label: 'Contact', href: '#contact', index: '07' },
];

export const DOCK_LINKS: NavLinkItem[] = [
  { id: 'work', label: 'Work', href: '#work', index: '02' },
  { id: 'expertise', label: 'Toolkit', href: '#expertise', index: '04' },
  { id: 'about', label: 'About', href: '#about', index: '06' },
  { id: 'contact', label: 'Contact', href: '#contact', index: '07' },
];

export const PERSONAL_INFO = {
  firstName: 'Shashwat',
  lastName: 'Shukla',
  name: 'Shashwat Shukla',
  initials: 'SS',
  tagline: 'ENGINEERING IDEAS INTO REALITY.',
  motto: 'INTELLIGENCE, APPLIED.',
  roleShort: 'AI/ML & FULL-STACK ENGINEER',
  roleLineOne: 'AI/ML Engineer',
  roleLineTwo: 'Full-Stack Developer',
  headline: 'AI/ML & Full-Stack Engineer',
  introHeadline: 'I build intelligent systems and turn complex ideas into real-world AI products.',
  introSubtextLineOne: 'Thoughtfully engineered. Built with purpose.',
  introSubtextLineTwo: '',
  location: 'NAVI MUMBAI, INDIA',
  locationDisplay: 'Navi Mumbai, India',
  focusAreas: ['Applied AI', 'Robotics', 'Full-Stack Systems', 'Computer Vision'],
  educationCompact: 'B.TECH · CSE (AI & ML) / ACPCE, MUMBAI UNIVERSITY · 2023–27',
  degreeLine: 'A. C. PATIL COLLEGE OF ENGINEERING / B.TECH CSE (AI & ML) · 2023–2027',
  bio: 'Final-year Computer Science Engineering student at A. C. Patil College of Engineering specializing in applied AI, computer vision, RAG pipelines, and full-stack software engineering. From polar maritime routing and multi-spectral crop forecasting to agentic LLM workflows, I ship end-to-end systems backed by measurable engineering rigor.',
  contextParagraph:
    'I focus on the intersection of applied AI, computer vision, retrieval-augmented generation (RAG), and full-stack systems engineering—translating research models into resilient APIs, geospatial engines, and high-craft interactive interfaces built for real-world constraints.',
  email: 'shashwatxiia1415@gmail.com',
  phone: '+91-7268078511',
  phoneHref: 'tel:+91-7268078511',
  githubUrl: 'https://github.com/shashwat230710',
  githubHandle: 'github.com/shashwat230710',
  linkedinUrl: 'https://www.linkedin.com/in/shashwat-shukla23/',
  linkedinHandle: 'linkedin.com/in/shashwat-shukla23',
  leetcodeUrl: 'https://leetcode.com/u/clove2307/',
  hackerrankUrl: 'https://www.hackerrank.com/profile/shashwatxiia1415',
  avatarUrl: '/assets/aistudio/1699796255944_aa121a6f.jpg',
  archivePhotoUrl: '/src/assets/images/editorial_archive_lab_1797764801855.jpg',
  resumePdfUrl: '/assets/aistudio/Shashwat_Shukla_-Resume__2__f6103787.pdf',
  resumeDownloadName: 'Shashwat_Shukla_Resume.pdf',
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '93.4%',
    label: 'Beacon-AI Multi-Domain Acc.',
    detail: '0.73 ms avg latency across Webis, ISOT, CoAID & LIAR',
  },
  {
    value: '0.965 F1',
    label: 'ARGOS SAR Iceberg Detector',
    detail: '1.41 s ONNX scene inference · 2.97× tile speedup',
  },
  {
    value: '500+',
    label: 'LeetCode DSA Problems',
    detail: '5-Star HackerRank in Problem Solving, C++ & Python',
  },
  {
    value: '7.4 / 10',
    label: 'B.Tech. CSE CGPA',
    detail: 'A. C. Patil College of Engineering, Univ. of Mumbai · 2027',
  },
];

/**
 * Sticky Stacking Project Deck (01 — 03)
 */
export const FEATURED_DECK_PROJECTS: ProjectItem[] = [
  {
    id: 'argos',
    index: '01',
    title: 'ARGOS.',
    subtitle: 'AI & Maritime Routing Decision-Support System',
    category: 'systems',
    categoryLabel: '01 / AI & MARITIME ROUTING',
    year: '2026',
    summary:
      'Antarctic maritime navigation decision-support system integrating 72-hour sea-ice concentration forecasting, dynamical iceberg drift modeling, and 4D spatiotemporal A* routing backed by ONNX Runtime acceleration.',
    highlights: [
      'Engineered a 5-member Attention U-Net + ConvGRU sea-ice forecaster (ONNX) achieving 3.54% 7-day MAE (+34.0% skill vs. climatology) and 90.3% conformal coverage.',
      'Built a Sentinel-1 SAR iceberg detector (ResNet-34 U-Net + LightGBM) reaching 0.965 F1 (>1 km open water) and 1.41 s full-scene inference (2.97× tile speedup).',
      'Implemented time-dependent Theta* + D* Lite ensemble routing (CVaR) achieving a 75% win rate, -13.4 h mean voyage time, 0 iceberg exposures, and 14 ms mid-day replans.',
    ],
    metrics: [
      { value: '3.54%', label: '7-Day Sea-Ice MAE' },
      { value: '0.965 F1', label: 'SAR Iceberg (>1 km)' },
      { value: '14 ms', label: 'Mid-Day Replan' },
    ],
    techStack: ['Python', 'PyTorch', 'ONNX Runtime', 'A* / Theta* Routing', 'REST API', 'Full-Stack'],
    tagsLine: 'PYTHON · A* ROUTING · FULL-STACK',
    githubUrl: 'https://github.com/shashwat230710/ARGOS',
    liveUrl: 'https://argos-polar.vercel.app/',
    visualType: 'argos',
    featuredSpan: 'wide',
  },
  {
    id: 'rag-document-qa',
    index: '02',
    title: 'RAG-Document-Q-A.',
    subtitle: 'End-to-End Retrieval-Augmented Generation Platform',
    category: 'ai-ml',
    categoryLabel: '02 / GENERATIVE AI',
    year: '2026',
    summary:
      'End-to-end document question-answering system powered by FastAPI, LangChain, Hugging Face embeddings, ChromaDB vector search, and OpenAI LLMs for grounded multi-document synthesis.',
    highlights: [
      'Built modular PDF/document ingestion, semantic chunking, and dense embedding pipelines using LangChain and Hugging Face Transformers.',
      'Indexed vector representations inside ChromaDB for low-latency semantic top-k retrieval paired with source-grounded LLM generation.',
      'Exposed clean FastAPI REST endpoints for document upload, vector indexing, and low-latency contextual question answering.',
    ],
    metrics: [
      { value: 'FastAPI', label: 'Async REST Layer' },
      { value: 'ChromaDB', label: 'Vector Retrieval' },
      { value: 'LangChain', label: 'RAG Orchestration' },
    ],
    techStack: ['FastAPI', 'LangChain', 'Hugging Face', 'ChromaDB', 'OpenAI LLMs', 'Python'],
    tagsLine: 'FASTAPI · LANGCHAIN · CHROMADB',
    githubUrl: 'https://github.com/shashwat230710',
    visualType: 'rag',
    featuredSpan: 'compact',
  },
  {
    id: 'terraspectra-econocausal',
    index: '03',
    title: 'TerraSpectra & EconoCausal.',
    subtitle: 'Hyperspectral Crop Forecasting & Causal Dynamic Pricing',
    category: 'ai-ml',
    categoryLabel: '03 / COMPUTER VISION & ANALYTICS',
    year: '2026',
    summary:
      'Hyperspectral crop disease forecasting and causal dynamic budget optimization engineered during the Data Science & ML internship at Infotact Solutions.',
    highlights: [
      'Engineered end-to-end machine learning pipelines across EconoCausal and TerraSpectra combining Double Machine Learning (DML) for causal dynamic pricing with multi-spectral modeling.',
      'Built early-stage crop disease forecasting models over multi-spectral bands to detect vegetative stress prior to visible field degradation.',
      'Standardized reproducible data preprocessing, feature engineering, and validation tracking workflows in Python and Scikit-learn.',
    ],
    metrics: [
      { value: 'DoubleML', label: 'Causal Elasticity' },
      { value: 'Spectral', label: 'Early Crop Stress' },
      { value: 'Infotact', label: 'Production ML Role' },
    ],
    techStack: ['PyTorch', 'DoubleML', 'Scikit-learn', 'React', 'Python', 'Multi-Spectral CV'],
    tagsLine: 'PYTORCH · REACT · CAUSAL ML',
    liveUrl: 'https://infotact.in/',
    visualType: 'terraspectra',
    featuredSpan: 'full',
  },
];

/**
 * Future Systems / Concepts ("Next in the lab.")
 */
export const FUTURE_CONCEPTS: FutureConceptItem[] = [
  {
    id: 'model-lifecycle-engine',
    eyebrow: '01 / MLOps / PIPELINE',
    title: 'Model Lifecycle Engine.',
    summary:
      'Automated tracking, drift monitoring, and CI/CD using MLflow, Evidently AI, Airflow, Prometheus & Grafana.',
    architecturePoints: [
      'Continuous feature & prediction drift detection via Evidently AI wired to automated Airflow retraining DAGs.',
      'Experiment lineage, model registry promotion gates, and reproducible artifact versioning in MLflow.',
      'Real-time inference latency, throughput, and SLA dashboards exposed through Prometheus and Grafana.',
    ],
    stack: ['MLflow', 'Evidently AI', 'Airflow', 'Prometheus', 'Grafana', 'Docker'],
  },
  {
    id: 'autonomous-perception',
    eyebrow: '02 / ROBOTICS / AUTONOMY',
    title: 'Autonomous Perception.',
    summary:
      'Real-time perception, path planning, and spatial intelligence for robotics systems.',
    architecturePoints: [
      'Multi-object detection and temporal identity tracking combining YOLOv8 and DeepSORT on live visual streams.',
      'Spatial occupancy representation fused with time-bounded kinematic trajectory planning for obstacle avoidance.',
      'Edge-optimized ONNX Runtime inference pipeline designed for low-latency onboard robotic compute.',
    ],
    stack: ['OpenCV', 'YOLOv8', 'DeepSORT', 'PyTorch', 'ONNX Runtime', 'C++ / Python'],
  },
  {
    id: 'riftmart',
    eyebrow: '03 / AGENTIC AI / COMMERCE',
    title: 'RiftMart.',
    summary:
      'AI-native e-commerce platform built for autonomous shopping agents with FastAPI and AgentOS terminal.',
    architecturePoints: [
      'Originated at Rift Hackathon (2026) pairing a distinctive retro Y2K storefront with a custom AI payment workflow.',
      'Evolving into an agent-native commerce layer exposing structured catalog discovery and autonomous checkout APIs via FastAPI.',
      'Interactive AgentOS terminal interface for verifiable autonomous intent execution and transaction handoffs.',
    ],
    stack: ['FastAPI', 'AgentOS Terminal', 'AI Payment Workflow', 'React', 'Retro Y2K UI'],
    githubUrl: 'https://github.com/shashwat230710/Rift-Mart',
  },
];

/**
 * Section 04 / The Toolkit — 3x2 Frameless Hairline Grid
 */
export const TOOLKIT_ITEMS: ToolkitRowItem[] = [
  {
    id: 'frontend',
    category: 'Frontend',
    description: 'React, Vite, Tailwind CSS, responsive interfaces and interactive dashboards.',
    skills: ['React.js', 'Vite', 'Tailwind CSS', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'backend',
    category: 'Backend',
    description: 'FastAPI, Flask, REST APIs, Python & C++ algorithmic problem-solving.',
    skills: ['FastAPI', 'Flask', 'REST APIs', 'Python', 'C++', 'Node.js'],
  },
  {
    id: 'databases',
    category: 'Databases',
    description: 'MySQL, SQLite, FAISS & ChromaDB vector stores.',
    skills: ['MySQL', 'SQLite', 'MongoDB', 'Firebase', 'FAISS', 'ChromaDB'],
  },
  {
    id: 'ai-ml',
    category: 'AI & machine learning',
    description: 'PyTorch, Scikit-Learn, OpenCV, YOLOv8, DeepSORT, time-series forecasting.',
    skills: ['PyTorch', 'TensorFlow', 'Scikit-learn', 'OpenCV', 'YOLOv8', 'DoubleML'],
  },
  {
    id: 'genai',
    category: 'Generative & agentic AI',
    description: 'LangChain, LangGraph, RAG pipelines, prompt & agent orchestration.',
    skills: ['LangChain', 'LangGraph', 'Hugging Face', 'RAG', 'LLMs', 'Vector Search'],
  },
  {
    id: 'tools-infra',
    category: 'Tools & infrastructure',
    description: 'Docker, Git/GitHub Actions, MLflow, Airflow, Prometheus, Grafana.',
    skills: ['Docker', 'Git', 'GitHub Actions', 'MLflow', 'Airflow', 'Prometheus'],
  },
];

/**
 * Beyond the Classroom — Hairline-divided Achievements & Internships
 */
export const CLASSROOM_ACHIEVEMENTS: ClassroomAchievementItem[] = [
  {
    id: 'sih',
    title: 'Smart India Hackathon',
    subtitle: 'Applied AI problem-statement engineering, rapid architectural prototyping, and national-level team pitch execution.',
    year: 'SIH',
    category: 'Hackathon',
  },
  {
    id: 'infotact-intern',
    title: 'Infotact Solutions — Data Science & ML Intern',
    subtitle: 'Engineered TerraSpectra multi-spectral crop disease forecasting and EconoCausal DoubleML dynamic pricing pipelines (Oct 2026 – Present · Remote).',
    year: '2026',
    category: 'Internship',
    url: 'https://infotact.in/',
  },
  {
    id: 'inamigos-intern',
    title: 'InAmigos Foundation — Artificial Intelligence Intern',
    subtitle: 'Evaluated 5+ GenAI platforms (ChatGPT, Perplexity, Gamma, Kling AI, Canva AI), standardized workflows, and proposed applied AI solutions (Aug – Sep 2026).',
    year: '2026',
    category: 'Internship',
    url: 'https://drive.google.com/file/d/1ITza0dbRCQq23ZlTjuEaw_jsAyXTCgwC/view?usp=drive_link',
  },
  {
    id: 'rift-2026',
    title: 'RIFT Hackathon 2026',
    subtitle: 'Shipped RiftMart — a retro Y2K storefront paired with a custom AI payment workflow under hackathon constraints.',
    year: '2026',
    category: 'Hackathon',
    url: 'https://github.com/shashwat230710/Rift-Mart',
  },
  {
    id: 'nptel-genai',
    title: 'NPTEL — Programming in Gen AI (2025)',
    subtitle: 'Verified certification paired with 500+ LeetCode DSA problems solved, HackerRank 5-Star badges (C++, Python, Problem Solving), and Krish Naik DS/ML/DL/GenAI credentials.',
    year: '2025',
    category: 'Certification',
    url: 'https://drive.google.com/file/d/10GMe1yWtKO5A500x5n2eR_zvSo1lgCES/view?usp=sharing',
  },
];

/**
 * Resume Projects array preserved for grounded utilities & unit tests
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'beacon-ai',
    index: '00',
    title: 'Beacon-AI',
    subtitle: '5-Modality Misinformation & Media Forensics Engine',
    category: 'ai-ml',
    categoryLabel: 'AI / ML · 5-Modality Forensics',
    year: '2026',
    summary:
      'Built a 5-modality misinformation & media forensics engine (Text, Image, Video, Audio, URL) pairing a 3-submodel TF-IDF/stylometric text ensemble with 5-signal CV forensics, Web Audio PCM DSP, 8-keyframe video analysis, and a live RSS newsroom pre-scanner grounded via Gemini Google Search.',
    highlights: [
      'Achieved 93.4% multi-domain holdout accuracy (81.4%–96.2% across Webis, ISOT, CoAID, LIAR) at 0.73 ms avg latency with a 3-submodel TF-IDF/stylometric text ensemble.',
      'Implemented 5-signal image forensics (ELA, PRNU, EXIF/C2PA, chromatic, 8×8 grid; 100% provenance accuracy in ~840 ms), Levenshtein URL typosquatting detection (100% separation, <1 ms), Web Audio PCM DSP, and 8-keyframe video analysis.',
      'Engineered a live RSS newsroom pre-scanner across 5 accredited feeds (0.0% false-Fake rate on 30 live dispatches, 2–5 ms/batch) with Gemini Google Search grounding and 10 automated unit tests (<1 s).',
    ],
    metrics: [
      { value: '93.4%', label: 'Multi-Domain Acc.' },
      { value: '0.73 ms', label: 'Avg Text Latency' },
      { value: '100%', label: 'Provenance & URL Sep.' },
      { value: '0.0%', label: 'RSS False-Fake Rate' },
    ],
    techStack: ['TypeScript', 'TF-IDF Ensemble', 'ELA / PRNU / C2PA', 'Web Audio DSP', 'Gemini API'],
    tagsLine: 'TYPESCRIPT · CV FORENSICS · GEMINI API',
    githubUrl: 'https://github.com/shashwat230710/beacon-ai',
    liveUrl: 'https://beacon-ai-phi.vercel.app/',
    visualType: 'beacon',
    featuredSpan: 'wide',
  },
  {
    id: 'argos',
    index: '01',
    title: 'ARGOS',
    subtitle: 'Sea-Ice Forecaster, SAR Iceberg Detector & Polar Route Engine',
    category: 'systems',
    categoryLabel: 'PyTorch · ONNX · Geospatial Routing',
    year: '2026',
    summary:
      'Engineered an ONNX-accelerated polar maritime intelligence stack uniting a 5-member Attention U-Net + ConvGRU sea-ice forecaster, a Sentinel-1 SAR iceberg detector with CFAR tile-gating, and time-dependent Theta* + D* Lite CVaR ensemble routing.',
    highlights: [
      'Engineered a 5-member Attention U-Net + ConvGRU sea-ice forecaster (ONNX) achieving 3.54% 7-day MAE (+34.0% skill vs. climatology) and 90.3% conformal coverage across a 2021–2025 held-out test split.',
      'Built a Sentinel-1 SAR iceberg detector (ResNet-34 U-Net + LightGBM) reaching 0.965 F1 (>1 km open water; 0.841 overall F1) and accelerated full-scene inference to 1.41 s (2.97× tile speedup, 71.3% latency reduction).',
      'Implemented time-dependent Theta* + D* Lite ensemble routing (CVaR) achieving a 75% win rate, -13.4 h mean voyage time, 0 iceberg exposures across 100 hindcast departures, and 14 ms mid-day replans.',
    ],
    metrics: [
      { value: '3.54%', label: '7-Day Sea-Ice MAE' },
      { value: '0.965 F1', label: 'SAR Iceberg (>1 km)' },
      { value: '75%', label: 'Win Rate (-13.4 h)' },
      { value: '14 ms', label: 'Mid-Day Replan' },
    ],
    techStack: ['PyTorch', 'ONNX Runtime', 'Attention U-Net', 'ConvGRU', 'Theta* / D* Lite'],
    tagsLine: 'PYTHON · A* ROUTING · FULL-STACK',
    githubUrl: 'https://github.com/shashwat230710/ARGOS',
    liveUrl: 'https://argos-polar.vercel.app/',
    visualType: 'argos',
    featuredSpan: 'compact',
  },
  {
    id: 'rift-mart',
    index: '03',
    title: 'Rift-Mart',
    subtitle: 'Rift Hackathon 2026 — Retro Y2K AI Payment Workflow',
    category: 'hackathon',
    categoryLabel: 'Hackathon · AI Workflow',
    year: '2026',
    summary:
      'Built for Rift Hackathon (2026) with a retro Y2K storefront interface paired with a custom AI payment workflow.',
    highlights: [
      'Designed and shipped a retro Y2K interactive shopping experience under hackathon time constraints.',
      'Integrated a custom AI payment workflow for conversational checkout and transaction flow.',
    ],
    metrics: [
      { value: '2026', label: 'Rift Hackathon' },
      { value: 'Y2K', label: 'Retro Interface' },
      { value: 'AI', label: 'Custom Payment Flow' },
    ],
    techStack: ['Retro Y2K UI', 'AI Payment Workflow', 'Full-Stack Web', 'GitHub'],
    tagsLine: 'FASTAPI · AGENTOS · Y2K UI',
    githubUrl: 'https://github.com/shashwat230710/Rift-Mart',
    visualType: 'rift',
    featuredSpan: 'full',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'infotact-solutions',
    role: 'Data Science & ML Intern',
    organization: 'Infotact Solutions',
    organizationUrl: 'https://infotact.in/',
    organizationLinkLabel: 'Visit Infotact Solutions',
    period: 'Oct 2026 – Present',
    location: 'Remote',
    bullets: [
      'Engineered end-to-end machine learning pipelines across EconoCausal and TerraSpectra, integrating Double Machine Learning (DML) for causal dynamic pricing and multi-spectral modeling for early-stage crop disease forecasting.',
      'Built reproducible data preprocessing, feature engineering, and model evaluation workflows in Python and Scikit-learn to track validation metrics across experiments.',
    ],
    tags: ['DoubleML', 'EconoCausal', 'TerraSpectra', 'Multi-Spectral Modeling', 'Python', 'Scikit-learn'],
  },
  {
    id: 'inamigos-foundation',
    role: 'Artificial Intelligence Intern',
    organization: 'InAmigos Foundation',
    organizationUrl: 'https://drive.google.com/file/d/1ITza0dbRCQq23ZlTjuEaw_jsAyXTCgwC/view?usp=drive_link',
    organizationLinkLabel: 'View Internship Certificate',
    period: 'Aug 2026 – Sep 2026',
    location: 'Navi Mumbai',
    bullets: [
      'Evaluated 5+ Generative AI platforms (ChatGPT, Perplexity, Gamma, Kling AI, Canva AI) and documented standardized workflows to accelerate research and content production.',
      'Proposed applied AI solutions for education, customer support, and urban traffic management, and designed an ethical AI awareness infographic for stakeholder outreach.',
    ],
    tags: ['ChatGPT', 'Perplexity', 'Gamma', 'Kling AI', 'Canva AI', 'Applied AI', 'Ethical AI'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-ml',
    index: '01',
    domain: 'AI / ML & GenAI',
    description: 'Deep learning, language models, causal inference, NLP pipelines, and retrieval systems.',
    skills: [
      'PyTorch',
      'TensorFlow',
      'Scikit-learn',
      'LangChain',
      'Hugging Face',
      'RAG',
      'LLMs',
      'NLP',
      'Vector Search',
      'DoubleML',
      'NLTK',
      'spaCy',
      'Pandas',
      'NumPy',
    ],
  },
  {
    id: 'languages',
    index: '02',
    domain: 'Languages',
    description: 'Core programming and query languages for ML pipelines, systems, and competitive algorithms.',
    skills: ['Python', 'C++', 'C', 'SQL', 'JavaScript', 'Java'],
  },
  {
    id: 'fullstack',
    index: '03',
    domain: 'Backend & Web',
    description: 'Low-latency REST APIs and interactive full-stack interfaces.',
    skills: ['FastAPI', 'Flask', 'REST APIs', 'React.js', 'Node.js'],
  },
  {
    id: 'databases-tools',
    index: '04',
    domain: 'Databases & Tools',
    description: 'Relational, NoSQL, vector stores, containerization, and version control.',
    skills: ['MySQL', 'MongoDB', 'Firebase', 'ChromaDB', 'Docker', 'Git', 'GitHub'],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Tech. Computer Science & Engineering (AI & ML)',
  institution: 'A. C. Patil College of Engineering, University of Mumbai',
  institutionUrl: 'https://mu.ac.in/',
  graduationYear: '2027',
  location: 'Navi Mumbai',
  cgpa: '7.4 / 10',
};

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'rift-hackathon',
    title: 'Rift Hackathon',
    year: '2026',
    description: 'Built with a retro Y2K interface and custom AI payment workflow.',
    projectLabel: 'Rift-Mart Repository',
    githubUrl: 'https://github.com/shashwat230710/Rift-Mart',
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'leetcode',
    category: 'Competitive Programming',
    title: '500+ DSA Problems Solved',
    issuerOrPlatform: 'LeetCode',
    detail: 'Solved 500+ DSA problems with active contest participation.',
    url: 'https://leetcode.com/u/clove2307/',
    linkLabel: 'View Profile',
  },
  {
    id: 'hackerrank',
    category: 'Competitive Programming',
    title: '5-Star Badges in Problem Solving, C++ & Python',
    issuerOrPlatform: 'HackerRank',
    detail: 'Secured 5-star badge in Problem Solving, C++, and Python.',
    url: 'https://www.hackerrank.com/profile/shashwatxiia1415',
    linkLabel: 'View Profile',
  },
  {
    id: 'nptel-genai',
    category: 'Certification',
    title: 'Programming in Gen AI',
    issuerOrPlatform: 'NPTEL Certification',
    detail: 'Verified certification covering Generative AI programming concepts and workflows.',
    year: '2025',
    url: 'https://drive.google.com/file/d/10GMe1yWtKO5A500x5n2eR_zvSo1lgCES/view?usp=sharing',
    linkLabel: 'View Certificate',
  },
  {
    id: 'krish-naik',
    category: 'Certification',
    title: 'Data Science, ML, DL, NLP & GenAI with LangChain',
    issuerOrPlatform: 'Krish Naik',
    detail: 'Completed certifications spanning Data Science, ML, DL, NLP, and GenAI with LangChain.',
    url: 'https://drive.google.com/drive/u/0/folders/1vDI0Nx1miyp3JK_EQAn0GzjrV2fOQIIa',
    linkLabel: 'View Folder',
  },
];

export const ABOUT_TABS: AboutTabItem[] = [
  {
    id: 'journey',
    number: '01',
    label: 'Journey',
    title: 'From Computer Science fundamentals to applied ML engineering.',
    body: 'Pursuing B.Tech. in Computer Science & Engineering at A. C. Patil College of Engineering, University of Mumbai (2023–2027, CGPA 7.4 / 10). Currently a Data Science & ML Intern at Infotact Solutions after completing an AI Internship at InAmigos Foundation.',
    points: [
      'Data Science & ML Intern at Infotact Solutions (Oct 2026 – Present): DoubleML dynamic pricing & TerraSpectra multi-spectral forecasting',
      'AI Intern at InAmigos Foundation (Aug – Sep 2026): Standardized 5+ GenAI workflows & proposed applied AI solutions',
      'B.Tech. CSE (AI & ML) at A. C. Patil College of Engineering, Mumbai University · 2023–2027 (7.4 / 10 CGPA)',
    ],
  },
  {
    id: 'craft',
    number: '02',
    label: 'Benchmarked Systems',
    title: 'Sub-millisecond forensics & ONNX-accelerated geospatial ML.',
    body: 'I engineer end-to-end AI systems backed by hard benchmarks—from 5-modality media forensics (Beacon-AI) and ChromaDB RAG pipelines to ONNX sea-ice forecasting, Sentinel-1 SAR iceberg detection, and 4D spatiotemporal routing (ARGOS).',
    points: [
      'Beacon-AI: 93.4% multi-domain accuracy at 0.73 ms latency, 100% image provenance & URL separation, 0.0% RSS false-Fake rate',
      'ARGOS: 3.54% 7-day sea-ice MAE (+34.0% vs. climatology), 0.965 SAR iceberg F1 in 1.41 s (2.97× speedup)',
      'Theta* + D* Lite routing: 75% win rate, -13.4 h voyage time, 0 iceberg exposures, 14 ms replans, p95 284 ms (0.0% errors)',
    ],
  },
  {
    id: 'milestones',
    number: '03',
    label: 'Credentials & Contests',
    title: 'Algorithmic rigor paired with verified GenAI credentials.',
    body: 'Strong DSA and graph-search mastery directly powers low-latency routing and inference engineering—validated across competitive programming platforms, hackathons, and certifications.',
    points: [
      'LeetCode: 500+ DSA problems solved with active contest participation',
      'HackerRank: 5-Star badges in Problem Solving, C++, and Python',
      'NPTEL Programming in Gen AI (2025), Krish Naik DS/ML/DL/NLP/LangChain & Rift Hackathon (2026)',
    ],
  },
];

export const ARCHIVE_FRAMES: ArchiveFrameItem[] = [
  {
    id: 'frame-01',
    frameCode: 'ARC 01',
    caption: 'Infotact Solutions · ML',
    sublabel: 'EconoCausal DML · TerraSpectra',
    kind: 'dml-plate',
  },
  {
    id: 'frame-02',
    frameCode: 'ARC 02',
    caption: 'Beacon-AI Forensics',
    sublabel: '93.4% Multi-Domain · 0.73 ms',
    kind: 'beacon-plate',
  },
  {
    id: 'frame-03',
    frameCode: 'ARC 03',
    caption: 'ARGOS ONNX Polar Stack',
    sublabel: '3.54% MAE · 0.965 SAR F1 · 14 ms',
    kind: 'argos-plate',
  },
  {
    id: 'frame-04',
    frameCode: 'ARC 04',
    caption: 'Rift Hackathon 2026',
    sublabel: 'Rift-Mart · Retro Y2K AI Flow',
    kind: 'rift-plate',
  },
  {
    id: 'frame-05',
    frameCode: 'ARC 05',
    caption: 'Algorithmic Practice',
    sublabel: '500+ LeetCode · 5-Star HackerRank',
    kind: 'dsa-plate',
  },
  {
    id: 'frame-06',
    frameCode: 'ARC 06',
    caption: 'B.Tech. CSE & GenAI Certs',
    sublabel: 'A. C. Patil College · NPTEL · LangChain',
    kind: 'credentials-plate',
  },
];
