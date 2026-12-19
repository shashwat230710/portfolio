export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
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

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  highlights: string[];
  metrics: ProjectMetric[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  visualType: 'beacon' | 'argos';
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

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const PERSONAL_INFO = {
  name: 'Shashwat Shukla',
  initials: 'SS',
  headline: 'Aspiring AI/ML Engineer | GenAI & LLM Applications',
  location: 'Navi Mumbai',
  bio: 'Final-year Computer Science Engineering student specializing in AI/ML and Generative AI, building end-to-end applications with Python, FastAPI, LangChain, TensorFlow/PyTorch, and Hugging Face. Experienced in RAG, LLMs, NLP, embeddings, vector search, and REST APIs—seeking AI/ML, GenAI/LLM, and Machine Learning Engineer roles.',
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
  resumePdfUrl: '/assets/aistudio/Shashwat_Shukla_FlowCV_Resume_2026-12-14_082ab826.pdf',
  resumeDownloadName: 'Shashwat_Shukla_Resume.pdf',
};

export const HERO_METRICS: HeroMetric[] = [
  {
    value: '100%',
    label: 'Beacon-AI Holdout Accuracy',
    detail: '1.00 weighted F1 across 135 test samples',
  },
  {
    value: '500+',
    label: 'LeetCode DSA Problems',
    detail: 'Active contest participation',
  },
  {
    value: '5-Star',
    label: 'HackerRank Badges',
    detail: 'Problem Solving, C++, and Python',
  },
  {
    value: '7.5 / 10',
    label: 'B.Tech. CSE CGPA',
    detail: 'University of Mumbai · Class of 2027',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'beacon-ai',
    title: 'Beacon-AI',
    subtitle: 'Full-Stack Multimodal Misinformation-Detection Platform',
    summary:
      'Engineered an end-to-end multimodal misinformation-detection system combining classical NLP classification (TF-IDF + LinearSVC) with Error Level Analysis (ELA) and noise-based image forensics, packaged for Dockerized deployment.',
    highlights: [
      'Achieved 100% holdout accuracy and 1.00 weighted F1 score on 135 test samples using TF-IDF and LinearSVC.',
      'Implemented ELA and noise-based image forensics alongside text analysis for multimodal verification.',
      'Built 14 REST endpoints backed by 40 automated tests and containerized the stack with Docker.',
    ],
    metrics: [
      { value: '100%', label: 'Holdout Accuracy' },
      { value: '1.00', label: 'Weighted F1 (135 samples)' },
      { value: '14', label: 'REST Endpoints' },
      { value: '40', label: 'Automated Tests' },
    ],
    techStack: ['Flask', 'Vanilla JS', 'TF-IDF', 'LinearSVC', 'ELA Forensics', 'REST API', 'Docker'],
    githubUrl: 'https://github.com/shashwat230710/beacon-ai',
    liveUrl: 'https://beacon-ai-phi.vercel.app/',
    visualType: 'beacon',
  },
  {
    id: 'argos',
    title: 'ARGOS',
    subtitle: 'Time-Dependent Polar Route Planner & 2D/3D Risk Console',
    summary:
      'Built a time-dependent A* maritime routing engine and interactive 2D/3D geospatial risk console operating on an adaptive H3 hexagonal grid, evaluating dynamic sea-ice forecasts against observed ice conditions.',
    highlights: [
      'Implemented a time-dependent A* route planner incorporating forecast sea-ice concentration, validation-derived uncertainty, vessel ice class, and iceberg drift hazards.',
      'Benchmarked dynamic time-dependent routing against a static baseline route using observed ice conditions.',
      'Developed an interactive 2D/3D console with a multi-factor risk layer (ice, iceberg, weather, ocean) on an adaptive H3 hex grid, backed by a 15-endpoint REST API.',
    ],
    metrics: [
      { value: 'A*', label: 'Time-Dependent Planner' },
      { value: '2D / 3D', label: 'Interactive Console' },
      { value: '4-Factor', label: 'Ice · Berg · Weather · Ocean' },
      { value: '15', label: 'REST Endpoints' },
    ],
    techStack: ['Time-Dependent A*', 'Adaptive H3 Grid', '2D/3D Console', 'REST API', 'Geospatial Risk'],
    githubUrl: 'https://github.com/shashwat230710/ARGOS',
    liveUrl: 'https://argos-polar.vercel.app/',
    visualType: 'argos',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'infotact-solution',
    role: 'Data Science & ML Developer',
    organization: 'Infotact Solution',
    organizationUrl: 'https://infotact.in/',
    organizationLinkLabel: 'Visit Infotact Solution',
    period: '11/2026',
    location: 'Remote',
    bullets: [
      'Applied ML & Forecasting: Engineered end-to-end machine learning pipelines across EconoCausal and TerraSpectra, combining Double Machine Learning (DML) for causal dynamic pricing with multi-spectral modeling for early-stage crop disease forecasting.',
    ],
    tags: ['Double Machine Learning', 'EconoCausal', 'TerraSpectra', 'Multi-Spectral Modeling', 'ML Pipelines'],
  },
  {
    id: 'inamigos-foundation',
    role: 'Artificial Intelligence Intern',
    organization: 'InAmigos Foundation',
    organizationUrl: 'https://drive.google.com/file/d/1ITza0dbRCQq23ZlTjuEaw_jsAyXTCgwC/view?usp=drive_link',
    organizationLinkLabel: 'View Internship Certificate',
    period: '08/2026 – 09/2026',
    location: 'Nerul, Navi Mumbai',
    bullets: [
      'Evaluated and documented practical applications for 5+ generative AI platforms (ChatGPT, Perplexity, Gamma, Kling AI, Canva) to optimize research, productivity, and content creation workflows.',
    ],
    tags: ['ChatGPT', 'Perplexity', 'Gamma', 'Kling AI', 'Canva', 'Workflow Optimization'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'ai-ml',
    domain: 'AI / ML & GenAI',
    description: 'Deep learning, language models, NLP pipelines, and retrieval workflows.',
    skills: [
      'TensorFlow / PyTorch',
      'Scikit-learn',
      'LangChain',
      'Hugging Face',
      'RAG & LLMs',
      'Embeddings & Vector Search',
      'NLTK / spaCy',
      'Pandas',
      'NumPy',
    ],
  },
  {
    id: 'languages',
    domain: 'Languages',
    description: 'Core programming and query languages for systems, ML, and algorithms.',
    skills: ['Python', 'C++', 'C', 'Java', 'JavaScript', 'SQL'],
  },
  {
    id: 'fullstack',
    domain: 'Full-Stack & Frameworks',
    description: 'Web interfaces and production REST API services.',
    skills: ['FastAPI', 'Flask', 'React.js', 'Node.js', 'REST APIs'],
  },
  {
    id: 'databases-tools',
    domain: 'Databases, Tools & Platforms',
    description: 'Data persistence, containerization, and developer tooling.',
    skills: ['MySQL', 'MongoDB', 'Firebase', 'Docker', 'Git', 'GitHub', 'VS Code', 'PyCharm'],
  },
];

export const EDUCATION: EducationItem = {
  degree: 'B.Tech. Computer Science & Engineering',
  institution: 'University of Mumbai',
  institutionUrl: 'https://mu.ac.in/',
  graduationYear: '2027',
  location: 'Navi Mumbai',
  cgpa: '7.5 / 10',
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
    detail: 'Consistent algorithmic problem solving with active contest participation.',
    url: 'https://leetcode.com/u/clove2307/',
    linkLabel: 'View Profile',
  },
  {
    id: 'hackerrank',
    category: 'Competitive Programming',
    title: '5-Star Badges in Problem Solving, C++ & Python',
    issuerOrPlatform: 'HackerRank',
    detail: 'Secured 5-star proficiency badges across core algorithmic and language tracks.',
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
    title: 'DS, ML, DL, NLP & GenAI with LangChain',
    issuerOrPlatform: 'Krish Naik',
    detail: 'Completed learning certificates spanning Data Science, Machine Learning, Deep Learning, NLP, and GenAI with LangChain.',
    url: 'https://drive.google.com/drive/u/0/folders/1vDI0Nx1miyp3JK_EQAn0GzjrV2fOQIIa',
    linkLabel: 'View Folder',
  },
];
