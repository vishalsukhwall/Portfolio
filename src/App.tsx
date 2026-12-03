import React, { useState, useEffect, useMemo } from 'react';
import {
  Mail,
  MapPin,
  ExternalLink,
  Download,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Award,
  Lock,
  Unlock,
  Key,
  Plus,
  Trash2,
  Copy,
  Check,
  RotateCcw,
  Search,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  X,
  Code2,
  Layers,
  BarChart3,
  Brain,
  Wrench,
  Sparkles,
  Eye,
  Printer,
  FileText,
  Briefcase,
  GraduationCap,
  Cpu,
  HardDrive,
  Send,
  Menu,
  ShieldCheck,
  Cloud,
  Terminal,
  FileCode2,
  Braces,
  Binary,
  Coffee,
  Atom,
  Layout,
  Palette,
  Globe,
  Activity,
  Server,
  Zap,
  FlaskConical,
  Database,
  Table,
  LineChart,
  PieChart,
  TrendingUp,
  FileSpreadsheet,
  GitBranch,
  Monitor,
  Bot,
  Link2,
  Workflow,
  Flame,
  Box,
  Compass,
  Phone
} from 'lucide-react';

/* ── Crisp Inline SVG Brand Icons ────────────────────────────────────────── */
const GitHubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
);

const LinkedInIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

const LeetCodeIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 4.818 3.864c.354.047.706.07 1.056.07a5.868 5.868 0 0 0 2.227-.438l4.474-2.128c.422-.2.868-.303 1.32-.303.882 0 1.716.398 2.28 1.089.475.582.723 1.312.7 2.057a3.02 3.02 0 0 1-1.023 2.104 3.044 3.044 0 0 1-2.072.766H6.185a1.375 1.375 0 1 0 0 2.75h9.014c1.558 0 3.047-.643 4.108-1.771a5.772 5.772 0 0 0 1.637-4.148 5.736 5.736 0 0 0-1.327-3.957 5.79 5.79 0 0 0-4.088-2.022 5.82 5.82 0 0 0-2.434.425l-4.473 2.128a3.12 3.12 0 0 1-1.186.233 3.18 3.18 0 0 1-2.584-2.07 2.784 2.784 0 0 1-.188-.545 2.785 2.785 0 0 1-.033-1.264 2.82 2.82 0 0 1 .647-1.127l3.854-4.126 5.406-5.788A1.375 1.375 0 0 0 13.483 0zm-2.88 7.283a1.374 1.374 0 0 0-.972.402l-2.613 2.613a1.375 1.375 0 1 0 1.944 1.945l2.613-2.613a1.375 1.375 0 0 0-.972-2.347z" />
  </svg>
);

/* ── Type Definitions ────────────────────────────────────────────────────── */
export interface NavItem {
  label: string;
  href: string;
}

export type SkillCategory =
  | 'All'
  | 'AI & Automation / ML'
  | 'CS Core & Languages'
  | 'Frontend Ecosystem'
  | 'Backend & Data / BI'
  | 'Developer & Cloud Tools';

export interface SkillItem {
  name: string;
  level?: string;
  highlight?: boolean;
}

export interface SkillGroup {
  id: string;
  category:
    | 'AI & Automation / ML'
    | 'CS Core & Languages'
    | 'Frontend Ecosystem'
    | 'Backend & Data / BI'
    | 'Developer & Cloud Tools';
  title: string;
  subtitle: string;
  icon: 'brain' | 'code' | 'layers' | 'database' | 'wrench';
  skills: SkillItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: 'code' | 'brain' | 'barChart' | 'cloud' | 'layers' | 'wrench';
}

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI / ML' | 'Data Analytics';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full-Stack' | 'AI / ML' | 'Data Analytics';
  description: string;
  skills: string[];
  githubUrl?: string;
  liveUrl?: string;
  driveUrl?: string;
  featured?: boolean;
  highlightTag?: string;
}

export type CertificateCategory = 'All' | 'Data & AI' | 'Other';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  category: 'Data & AI' | 'Other';
  imageUrl?: string;
  credentialUrl?: string;
  skills?: string[];
  description?: string;
}

/* ── Profile & Portfolio Data Constants ───────────────────────────────────── */
const PROFILE_DATA = {
  name: 'Vishal Sukhwal',
  greeting: 'Hi, myself Vishal',
  roles: [
    'Full-Stack Developer',
    'AI & ML Builder',
    'Data Analytics Enthusiast',
    'Software Engineer'
  ],
  tagline: 'I make the complex simple.',
  bio: 'Full-Stack Developer and AI / Data Builder passionate about crafting responsive, scalable web applications, machine learning architectures, and executive Power BI analytics dashboards. Hands-on internship experience at Kvanta Labs developing enterprise full-stack solutions.',
  phone: '8302816683',
  phoneDisplay: '+91 83028 16683',
  email: 'vishalsukhwal33@gmail.com',
  location: 'Udaipur, Rajasthan, India',
  educationSummary: 'MCA (2027 Batch, GITS) & B.Sc. in Computer Science & Engineering (MSU)',
  github: 'https://github.com/vishalsukhwall',
  githubUsername: 'vishalsukhwall',
  leetcode: 'https://leetcode.com/u/vishalsukhwall',
  leetcodeUsername: 'vishalsukhwall',
  linkedin: 'https://www.linkedin.com/in/vishal-sukhwal-89a574378',
};

const NAV_LINKS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'grp-ai-ml',
    category: 'AI & Automation / ML',
    title: 'AI & Automation / ML',
    subtitle: 'Agentic Workflows, LLMs & Models',
    icon: 'brain',
    skills: [
      { name: 'Python', highlight: true, level: 'Core Language' },
      { name: 'Scikit-learn', highlight: true, level: 'Machine Learning' },
      { name: 'PyTorch', highlight: true, level: 'Deep Learning' },
      { name: 'TensorFlow', level: 'Neural Networks' },
      { name: 'LangChain', highlight: true, level: 'LLM Orchestration' },
      { name: 'Hugging Face', highlight: true, level: 'Transformers & Models' },
      { name: 'BeautifulSoup', level: 'Web Scraping & ETL' },
      { name: 'RAG & LLM Workflows', highlight: true, level: 'Agentic Architectures' },
    ],
  },
  {
    id: 'grp-cs-languages',
    category: 'CS Core & Languages',
    title: 'CS Core & Languages',
    subtitle: 'Foundations & Problem Solving',
    icon: 'code',
    skills: [
      { name: 'C++', highlight: true, level: 'Advanced / OOP' },
      { name: 'C', level: 'Low-Level & Memory' },
      { name: 'Java', level: 'OOP & Enterprise' },
      { name: 'Python', highlight: true, level: 'Advanced Scripting' },
      { name: 'JavaScript', highlight: true, level: 'ES6+ & Async' },
      { name: 'TypeScript', highlight: true, level: 'Type Systems' },
      { name: 'DSA & Problem Solving', highlight: true, level: '200+ LeetCode' },
    ],
  },
  {
    id: 'grp-frontend',
    category: 'Frontend Ecosystem',
    title: 'Frontend Ecosystem',
    subtitle: 'UI & Web Interfaces',
    icon: 'layers',
    skills: [
      { name: 'React', highlight: true, level: 'Component Architecture' },
      { name: 'Next.js', highlight: true, level: 'SSR & Full-Stack' },
      { name: 'TypeScript', highlight: true, level: 'Typed UI Systems' },
      { name: 'JavaScript', level: 'Modern DOM' },
      { name: 'Tailwind CSS', highlight: true, level: 'Responsive Styling' },
      { name: 'HTML5 & CSS', level: 'Semantic Layouts' },
      { name: 'Streamlit', level: 'Interactive ML Apps' },
    ],
  },
  {
    id: 'grp-backend-data',
    category: 'Backend & Data / BI',
    title: 'Backend & Data / BI',
    subtitle: 'APIs, Databases & Analytics',
    icon: 'database',
    skills: [
      { name: 'Node.js', highlight: true, level: 'Event-Driven Runtime' },
      { name: 'Express', level: 'REST APIs & Middleware' },
      { name: 'Flask', level: 'Python Microservices' },
      { name: 'MongoDB', highlight: true, level: 'NoSQL & Aggregations' },
      { name: 'SQL (MySQL, PostgreSQL, SQLite)', highlight: true, level: 'Relational Queries' },
      { name: 'Pandas', highlight: true, level: 'Data Wrangling' },
      { name: 'NumPy', level: 'Vectorized Computing' },
      { name: 'Matplotlib', level: 'Data Visualization' },
      { name: 'Seaborn', level: 'Statistical Graphics' },
      { name: 'Plotly', level: 'Interactive Dashboards' },
      { name: 'Tableau', highlight: true, level: 'Enterprise BI & Visuals' },
      { name: 'Microsoft Power BI', highlight: true, level: 'Advanced DAX & Modeling' },
      { name: 'Microsoft Excel', level: 'Formulas & Pivot Tables' },
    ],
  },
  {
    id: 'grp-tools',
    category: 'Developer & Cloud Tools',
    title: 'Developer & Cloud Tools',
    subtitle: 'Version Control & Deployment',
    icon: 'wrench',
    skills: [
      { name: 'Git', highlight: true, level: 'Branching & Merging' },
      { name: 'GitHub', highlight: true, level: 'Actions, PRs & CI/CD' },
      { name: 'VS Code', level: 'Advanced Dev Environment' },
      { name: 'Google Colab', level: 'Cloud GPU Notebooks' },
      { name: 'Vercel', highlight: true, level: 'Edge Deployments' },
    ],
  },
];

/* ── Individual Skill Icon Badge Resolver ─────────────────────────────────── */
const getSkillIcon = (skillName: string): React.ReactNode => {
  switch (skillName) {
    // AI & Automation / ML
    case 'Python':
      return <Terminal className="w-3.5 h-3.5 text-[#00a86b]" />;
    case 'Scikit-learn':
      return <Cpu className="w-3.5 h-3.5 text-emerald-400" />;
    case 'PyTorch':
      return <Flame className="w-3.5 h-3.5 text-amber-400" />;
    case 'TensorFlow':
      return <Box className="w-3.5 h-3.5 text-amber-500" />;
    case 'LangChain':
      return <Link2 className="w-3.5 h-3.5 text-teal-400" />;
    case 'Hugging Face':
      return <Bot className="w-3.5 h-3.5 text-yellow-400" />;
    case 'BeautifulSoup':
      return <Compass className="w-3.5 h-3.5 text-emerald-300" />;
    case 'RAG & LLM Workflows':
      return <Workflow className="w-3.5 h-3.5 text-[#00a86b]" />;

    // CS Core & Languages
    case 'C++':
      return <Binary className="w-3.5 h-3.5 text-blue-400" />;
    case 'C':
      return <Code2 className="w-3.5 h-3.5 text-blue-300" />;
    case 'Java':
      return <Coffee className="w-3.5 h-3.5 text-amber-500" />;
    case 'JavaScript':
      return <Braces className="w-3.5 h-3.5 text-yellow-400" />;
    case 'TypeScript':
      return <FileCode2 className="w-3.5 h-3.5 text-blue-400" />;
    case 'DSA & Problem Solving':
      return <Zap className="w-3.5 h-3.5 text-[#00a86b]" />;

    // Frontend Ecosystem
    case 'React':
      return <Atom className="w-3.5 h-3.5 text-cyan-400" />;
    case 'Next.js':
      return <Globe className="w-3.5 h-3.5 text-white" />;
    case 'Tailwind CSS':
      return <Palette className="w-3.5 h-3.5 text-cyan-300" />;
    case 'HTML5 & CSS':
      return <Layout className="w-3.5 h-3.5 text-orange-400" />;
    case 'Streamlit':
      return <Activity className="w-3.5 h-3.5 text-red-400" />;

    // Backend & Data / BI
    case 'Node.js':
      return <Server className="w-3.5 h-3.5 text-emerald-400" />;
    case 'Express':
      return <Zap className="w-3.5 h-3.5 text-neutral-300" />;
    case 'Flask':
      return <FlaskConical className="w-3.5 h-3.5 text-emerald-300" />;
    case 'MongoDB':
      return <Database className="w-3.5 h-3.5 text-emerald-500" />;
    case 'SQL (MySQL, PostgreSQL, SQLite)':
      return <Database className="w-3.5 h-3.5 text-blue-400" />;
    case 'Pandas':
      return <Table className="w-3.5 h-3.5 text-indigo-400" />;
    case 'NumPy':
      return <Binary className="w-3.5 h-3.5 text-cyan-400" />;
    case 'Matplotlib':
      return <LineChart className="w-3.5 h-3.5 text-teal-400" />;
    case 'Seaborn':
      return <Activity className="w-3.5 h-3.5 text-sky-400" />;
    case 'Plotly':
      return <BarChart3 className="w-3.5 h-3.5 text-rose-400" />;
    case 'Tableau':
      return <PieChart className="w-3.5 h-3.5 text-blue-400" />;
    case 'Microsoft Power BI':
      return <TrendingUp className="w-3.5 h-3.5 text-amber-400" />;
    case 'Microsoft Excel':
      return <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />;

    // Developer & Cloud Tools
    case 'Git':
      return <GitBranch className="w-3.5 h-3.5 text-orange-400" />;
    case 'GitHub':
      return <GitHubIcon className="w-3.5 h-3.5 text-white" />;
    case 'VS Code':
      return <Monitor className="w-3.5 h-3.5 text-blue-400" />;
    case 'Google Colab':
      return <Sparkles className="w-3.5 h-3.5 text-amber-400" />;
    case 'Vercel':
      return <Cloud className="w-3.5 h-3.5 text-white" />;

    default:
      return <Code2 className="w-3.5 h-3.5 text-[#00a86b]" />;
  }
};

const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Full-Stack Web Engineering',
    description:
      'Designing end-to-end responsive web platforms using React, Next.js, TypeScript, and Node.js with optimized client state management and seamless REST microservices.',
    icon: 'layers',
  },
  {
    id: 'srv-2',
    title: 'AI/ML Systems & LLM Workflows',
    description:
      'Architecting intelligent agent pipelines, RAG systems, and custom NLP/computer vision models leveraging LangChain, Hugging Face, Scikit-learn, and Gemini APIs.',
    icon: 'brain',
  },
  {
    id: 'srv-3',
    title: 'Data Analytics & BI Dashboards',
    description:
      'Transforming raw transactional datasets into executive Power BI and Tableau dashboards with star-schema modeling, automated SQL pipelines, and deep DAX analytics.',
    icon: 'barChart',
  },
    {
      id: 'srv-4',
      title: 'Cloud & Microservices Architecture',
      description:
        'Deploying resilient full-stack systems with Docker, serverless edge functions, CI/CD pipelines, MongoDB databases, and zero-downtime deployments on Vercel and AWS.',
      icon: 'cloud',
    },
    {
      id: 'srv-5',
      title: 'Database Engineering & Optimization',
      description:
        'Designing normalized relational schemas (PostgreSQL, MySQL) and scalable document stores (MongoDB) with automated indexing, query profiling, and transaction guarantees.',
      icon: 'code',
    },
    {
      id: 'srv-6',
      title: 'Technical Architecture & Code Auditing',
      description:
        'Refactoring legacy codebases, conducting AST dependency analysis, simulating architectural blast radius, and delivering enterprise-standard developer documentation.',
      icon: 'wrench',
    },
];

const PROJECTS_DATA: ProjectItem[] = [
  
  {
    id: 'codelens-ai',
    title: 'CodeLens AI (IDE V2.5)',
    category: 'Full-Stack',
    description:
      'Enterprise AI copilot and automated code architecture auditor. Powered by AST indexing and Google Gemini 2.5 Flash to simulate cross-file "Blast Radius" changes and isolate dead code.',
    skills: ['React', 'TypeScript', 'Gemini 2.5 Flash', 'AST Parser', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/vishalsukhwall/CodeLens_AI',
    liveUrl: 'https://code-lens-ai-cyan-rho.vercel.app/',
    featured: true,
    highlightTag: 'AI Copilot & AST',
  },
  {
    id: 'wealthy-names',
    title: 'Wealthy Names',
    category: 'Full-Stack',
    description:
      'Production SaaS brand intelligence engine generating high-converting business names with live domain availability checking, trademark heuristics, and modern dark aesthetics.',
    skills: ['React', 'TypeScript', 'Node.js', 'Express', 'Domain API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/vishalsukhwall/wealthynames',
    // liveUrl: 'https://wealthynames.vercel.app/',
    featured: true,
    highlightTag: 'SaaS Platform',
  },
  {
    id: 'fitpulse-ai',
    title: 'FitPulse AI',
    category: 'Full-Stack',
    description:
      'Cyberpunk-inspired health intelligence SaaS featuring real-time macro telemetry, computer vision food plate scanning, and adaptive metabolic burn projections.',
    skills: ['React', 'TypeScript', 'OpenCV / FastAPI', 'Tailwind CSS', 'Lucide Icons'],
    githubUrl: 'https://github.com/vishalsukhwall/FitPulse_AI',
    // liveUrl: 'https://fitpulse-ai.vercel.app',
    featured: true,
    highlightTag: 'Computer Vision AI',
  },
  {
    id: 'ai-career-mentor',
    title: 'AI Career Mentor (NEO-NEXUS)',
    category: 'AI / ML',
    description:
      'Automated engineering resume auditor and career trajectory simulator powered by open-source Hugging Face LLMs and interactive Streamlit interfaces.',
    skills: ['Python', 'Streamlit', 'Hugging Face LLMs', 'LangChain', 'PyPDF2'],
    githubUrl: 'https://github.com/vishalsukhwall/AI-Career-Mentor',
    // liveUrl: 'https://ai-career-mentor.streamlit.app',
    highlightTag: 'LLM & LangChain',
  },
  {
    id: 'incidentpulse-metricguard',
    title: 'IncidentPulse AI, CodeLens AI & MetricGuard AI',
    category: 'AI / ML',
    description:
      'Real-time microservices observability and automated anomaly detection platform correlating distributed server logs, CPU spikes, and auto-generating incident root-cause reports.',
    skills: ['Python', 'FastAPI', 'Prometheus', 'PyTorch', 'Docker', 'Grafana'],
    githubUrl: 'https://github.com/vishalsukhwall/IncidentPulse-AI',
    // liveUrl: 'https://incidentpulse-ai.vercel.app',
    highlightTag: 'AIOps Observability',
  },
  {
    id: 'sms-spam-pawscan',
    title: 'SMS Spam Detection, House Price & PawScan',
    category: 'AI / ML',
    description:
      'Multi-model ML deployment covering NLP text classification (TF-IDF + Naive Bayes), gradient boosting real-estate valuation, and CNN transfer learning (MobileNetV2) pet breed detection.',
    skills: ['Python', 'Scikit-learn', 'TensorFlow', 'MobileNetV2', 'Flask', 'Render'],
    githubUrl: 'https://github.com/vishalsukhwall/dog-vs-cat-classifier',
    liveUrl: 'https://dog-vs-cat-classifier-v58n.onrender.com',
    highlightTag: 'NLP & Computer Vision',
  },
  
];

const DEFAULT_CERTIFICATES: CertificateItem[] = [
  {
    id: 'cert-simplilearn-data-analytics',
    title: 'Introduction to Data Analytics',
    issuer: 'Simplilearn SkillUp',
    issueDate: 'Sep 2026',
    category: 'Data & AI',
    credentialUrl: 'https://drive.google.com/file/d/1DEvqnRSxnXlaHfr6DwFD-wDvFI4PKnE6/view?usp=drive_link',
    skills: ['Data Analytics', 'Statistical Analysis', 'Data Cleaning', 'Visualization'],
    description:
      'Foundations of exploratory data analysis, data lifecycle pipelines, and quantitative decision-making frameworks.',
  },
  {
    id: 'cert-deloitte-forage',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (via Forage)',
    issueDate: 'Sep 2026',
    category: 'Data & AI',
    credentialUrl: 'https://drive.google.com/file/d/14mI2_3jnD9f3HsqoCpCHgdhvnF45vfD5/view?usp=drive_link',
    skills: ['Business Analytics', 'Forecasting', 'Executive Storytelling', 'Tableau'],
    description:
      'Practical simulation analyzing forensic data sets, modeling client telemetry, and synthesizing executive BI dashboards.',
  },
  {
    id: 'cert-google-genai',
    title: 'Generative AI Literacy',
    issuer: 'Google Cloud Skills Boost',
    issueDate: 'Aug 2026',
    category: 'Data & AI',
    credentialUrl: 'https://drive.google.com/file/d/18nCcuJmPZrsdv5HS3Q10wpS8qgVQwtLx/view?usp=drive_link',
    skills: ['Generative AI', 'Large Language Models (LLMs)', 'Attention Mechanisms', 'Prompt Design'],
    description:
      'Theoretical and applied foundations of generative models, LLM architectures, and Responsible AI principles.',
  },
  {
    id: 'cert-ai-agent-mastery',
    title: 'From Prompts to Actions: AI Agent Mastery',
    issuer: 'AI Agent Certification Lab',
    issueDate: 'Apr 2026',
    category: 'Data & AI',
    credentialUrl: 'https://www.coursera.org',
    skills: ['Autonomous Agents', 'LangChain', 'Tool Calling', 'RAG Architectures'],
    description:
      'Hands-on architectural certification covering multi-agent orchestration, tool routing, and memory persistence in LLMs.',
  },
  {
    id: 'cert-oracle-course',
    title: 'Oracle Certification Course',
    issuer: 'Oracle University',
    issueDate: '2026',
    category: 'Other',
    credentialUrl: 'https://education.oracle.com',
    skills: ['SQL Fundamentals', 'Relational Database Design', 'Cloud Infrastructure', 'PL/SQL'],
    description:
      'Comprehensive curriculum evaluating relational database design, query optimization, and enterprise database administration.',
  },
];

const RESUME_DATA = {
  summary:
    'Full-Stack Developer and AI / Data Builder with practical experience engineering responsive React/Next.js web platforms, Python machine learning pipelines, and executive Power BI dashboards. MCA candidate (2027) with a B.Sc. in Computer Science and hands-on internship experience at Kvanta Labs developing enterprise full-stack solutions.',
  experiences: [
    {
      role: 'Full-Stack Developer Intern',
      organization: 'Kvanta Labs, Udaipur',
      period: 'May 2026 – Jul 2026',
      location: 'Udaipur, Rajasthan, India',
      bullets: [
        'Developed core full-stack features for AARAMBHH, architecting modular React and TypeScript frontends backed by Node.js and MongoDB.',
        'Engineered responsive UI components and optimized client bundle delivery, cutting initial load times by over 30%.',
        'Collaborated on RESTful API design, database schema indexing, and state management across cross-functional engineering sprints.',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Geetanjali Institute of Technical Studies (GITS), Udaipur',
      period: '2025 – 2027 (Expected)',
      score: '2027 Batch',
      details: 'Specialization in Advanced Computer Applications, Distributed Computing & AI Systems',
      coursework: 'Distributed Systems, Advanced Algorithms, Enterprise Web Technologies, Neural Networks',
    },
    {
      degree: 'Bachelor of Science (B.Sc.) in Computer Science & Engineering',
      institution: 'Mohanlal Sukhadia University (MSU), Udaipur',
      period: '2022 – 2025',
      score: 'First Class Honours',
      details: 'Graduated with First Class Honours in Computer Science & Mathematics',
      coursework: 'Data Structures & Algorithms, Object-Oriented Programming, Database Management, Linear Algebra',
    },
  ],
  achievements: [
    {
      title: '200+ LeetCode Problems Solved & 100+ Day Coding Streak',
      description: 'Consistent daily problem solver focusing on Data Structures, Algorithms, Dynamic Programming, and Graph theory.',
    },
    {
      title: 'National AI & Web Innovation Hackathon Finalist',
      description: 'Collaboratively engineered multimodal assistance and accessibility tools under strict hackathon deadlines.',
    },
    {
      title: 'Verified Data & AI Industry Credentials',
      description: 'Certified in Generative AI (Google Cloud), Data Analytics (Simplilearn & Deloitte Forage), and Oracle Foundations.',
    },
    {
      title: 'Shipped High-Impact Production Full-Stack & ML Projects',
      description: 'Engineered and deployed CodeLens AI (AST auditor), AARAMBHH (Kvanta Labs), FitPulse AI, and executive Power BI analytics suites.',
    },
  ],
  skillsMatrix: {
    languages: ['C++', 'C', 'Java', 'Python', 'JavaScript', 'TypeScript', 'SQL (MySQL, PostgreSQL, SQLite)'],
    frontendFullStack: ['React', 'Next.js', 'HTML5', 'CSS', 'Tailwind CSS', 'Node.js', 'Express', 'Flask', 'Streamlit', 'MongoDB'],
    dataBi: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly', 'Tableau', 'Microsoft Power BI', 'Microsoft Excel'],
    aiMlGenAi: ['Scikit-learn', 'PyTorch', 'TensorFlow', 'LangChain', 'Hugging Face', 'BeautifulSoup', 'RAG & LLM Workflows'],
    toolsWorkflow: ['Git', 'GitHub', 'VS Code', 'Google Colab', 'Vercel'],
  },
};

const CERT_STORAGE_KEY = 'portfolio_certificates_v5';
const OWNER_PASSKEY_DEFAULT = 'owner2026';

/* ── Main App Component ──────────────────────────────────────────────────── */
export const App: React.FC = () => {
  // Navigation & Scrollspy
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [navAvatarFailed, setNavAvatarFailed] = useState<boolean>(false);

  // Hero Typewriter state
  const [roleIndex, setRoleIndex] = useState<number>(0);
  const [displayedRole, setDisplayedRole] = useState<string>('');
  const [isDeletingRole, setIsDeletingRole] = useState<boolean>(false);

  // Skills filter state
  const [selectedSkillCategory, setSelectedSkillCategory] = useState<SkillCategory>('All');

  // Projects filter state
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('All');
  const [projectSkillQuery, setProjectSkillQuery] = useState<string>('');
  const [isProjectsExpanded, setIsProjectsExpanded] = useState<boolean>(false);

  // Certificates state & persistence
  const [certificates, setCertificates] = useState<CertificateItem[]>(() => {
    try {
      const stored = localStorage.getItem(CERT_STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore
    }
    return DEFAULT_CERTIFICATES;
  });
  const [certCategory, setCertCategory] = useState<CertificateCategory>('All');
  const [isCertsExpanded, setIsCertsExpanded] = useState<boolean>(false);

  // Owner authentication state
  const [isOwner, setIsOwner] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('portfolio_owner_unlocked_v5') === 'true';
    } catch {
      return false;
    }
  });
  const [showPasskeyModal, setShowPasskeyModal] = useState<boolean>(false);
  const [passkeyInput, setPasskeyInput] = useState<string>('');
  const [passkeyError, setPasskeyError] = useState<string | null>(null);

  // Owner Add Certificate Form Modal
  const [showAddCertModal, setShowAddCertModal] = useState<boolean>(false);
  const [newCertTitle, setNewCertTitle] = useState<string>('');
  const [newCertIssuer, setNewCertIssuer] = useState<string>('');
  const [newCertDate, setNewCertDate] = useState<string>('');
  const [newCertCategory, setNewCertCategory] = useState<'Data & AI' | 'Other'>('Data & AI');
  const [newCertUrl, setNewCertUrl] = useState<string>('');
  const [newCertSkills, setNewCertSkills] = useState<string>('');
  const [addCertError, setAddCertError] = useState<string | null>(null);
  const [copiedJsonSuccess, setCopiedJsonSuccess] = useState<boolean>(false);

  // Resume Modal & Download states
  const [showResumeModal, setShowResumeModal] = useState<boolean>(false);
  const [resumeDownloadSuccess, setResumeDownloadSuccess] = useState<boolean>(false);

  // Contact form state
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactSubject, setContactSubject] = useState<string>('');
  const [contactMessage, setContactMessage] = useState<string>('');
  const [isSubmittingContact, setIsSubmittingContact] = useState<boolean>(false);
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);

  // Typewriter effect
  useEffect(() => {
    const currentFullRole = PROFILE_DATA.roles[roleIndex];
    const speed = isDeletingRole ? 40 : 80;

    if (!isDeletingRole && displayedRole === currentFullRole) {
      const timer = setTimeout(() => setIsDeletingRole(true), 1800);
      return () => clearTimeout(timer);
    }

    if (isDeletingRole && displayedRole === '') {
      setIsDeletingRole(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE_DATA.roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedRole((prev) =>
        isDeletingRole
          ? currentFullRole.substring(0, prev.length - 1)
          : currentFullRole.substring(0, prev.length + 1)
      );
    }, speed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeletingRole, roleIndex]);

  // Persist certificates
  useEffect(() => {
    try {
      localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify(certificates));
    } catch {
      // Ignore
    }
  }, [certificates]);

  // Scrollspy active section detection
  useEffect(() => {
    const handleScroll = () => {
      const sectionIds = ['home', 'about', 'skills', 'services', 'projects', 'certificates', 'resume', 'contact'];
      const scrollY = window.pageYOffset;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop - 120;
          if (scrollY >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll handler
  const scrollTo = (hash: string) => {
    setMobileMenuOpen(false);
    const targetId = hash.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const yOffset = -72;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  // Filtered skills
  const filteredSkillGroups = useMemo(() => {
    if (selectedSkillCategory === 'All') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((g) => g.category === selectedSkillCategory);
  }, [selectedSkillCategory]);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((p) => {
      const matchesCategory =
        projectCategory === 'All' || p.category === projectCategory;
      if (!matchesCategory) return false;

      if (!projectSkillQuery.trim()) return true;
      const q = projectSkillQuery.toLowerCase().trim();
      const inSkills = p.skills.some((s) => s.toLowerCase().includes(q));
      const inTitle = p.title.toLowerCase().includes(q);
      const inDesc = p.description.toLowerCase().includes(q);
      return inSkills || inTitle || inDesc;
    });
  }, [projectCategory, projectSkillQuery]);

  const visibleProjects = isProjectsExpanded
    ? filteredProjects
    : filteredProjects.slice(0, 6);

  // Filtered certificates
  const filteredCertificates = useMemo(() => {
    if (certCategory === 'All') return certificates;
    return certificates.filter((c) => c.category === certCategory);
  }, [certificates, certCategory]);

  const visibleCertificates = isCertsExpanded
    ? filteredCertificates
    : filteredCertificates.slice(0, 6);

  // Owner Authentication
  const handleUnlockOwner = (e: React.FormEvent) => {
    e.preventDefault();
    const correctKey = import.meta.env.VITE_OWNER_KEY || OWNER_PASSKEY_DEFAULT;
    if (passkeyInput.trim() === correctKey.trim()) {
      setIsOwner(true);
      try {
        sessionStorage.setItem('portfolio_owner_unlocked_v5', 'true');
      } catch {
        // Ignore
      }
      setPasskeyError(null);
      setPasskeyInput('');
      setShowPasskeyModal(false);
    } else {
      setPasskeyError('Invalid passkey. Access denied.');
    }
  };

  const handleLockOwner = () => {
    setIsOwner(false);
    try {
      sessionStorage.removeItem('portfolio_owner_unlocked_v5');
    } catch {
      // Ignore
    }
    setShowAddCertModal(false);
  };

  // Owner Delete Certificate
  const handleDeleteCertificate = (id: string) => {
    if (window.confirm('Delete this certificate from your verified catalog?')) {
      setCertificates((prev) => prev.filter((c) => c.id !== id));
    }
  };

  // Owner Add Certificate
  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCertTitle.trim() || !newCertIssuer.trim() || !newCertDate.trim()) {
      setAddCertError('Title, Issuer, and Issue Date are required.');
      return;
    }

    const skillsArray = newCertSkills
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newCert: CertificateItem = {
      id: `cert-${Date.now()}`,
      title: newCertTitle.trim(),
      issuer: newCertIssuer.trim(),
      issueDate: newCertDate.trim(),
      category: newCertCategory,
      credentialUrl: newCertUrl.trim() || undefined,
      skills: skillsArray.length > 0 ? skillsArray : undefined,
    };

    setCertificates((prev) => [newCert, ...prev]);
    setNewCertTitle('');
    setNewCertIssuer('');
    setNewCertDate('');
    setNewCertUrl('');
    setNewCertSkills('');
    setAddCertError(null);
    setShowAddCertModal(false);
  };

  // Owner Export JSON
  const handleExportJson = () => {
    const jsonStr = JSON.stringify(certificates, null, 2);
    navigator.clipboard.writeText(jsonStr);
    setCopiedJsonSuccess(true);
    setTimeout(() => setCopiedJsonSuccess(false), 2500);
  };

  // Owner Restore Defaults
  const handleRestoreDefaults = () => {
    if (window.confirm('Reset certificates catalog to verified default list?')) {
      setCertificates(DEFAULT_CERTIFICATES);
    }
  };

  // Resume Download Handler
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Vishal_Sukhwal_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setResumeDownloadSuccess(true);
    setTimeout(() => setResumeDownloadSuccess(false), 3000);
  };

  // Contact Form Dispatch
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) return;

    setIsSubmittingContact(true);
    setTimeout(() => {
      setIsSubmittingContact(false);
      setContactSubmitted(true);
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
      setTimeout(() => setContactSubmitted(false), 6000);
    }, 800);
  };

  return (
    <div className="min-h-screen w-full bg-[#090909] text-neutral-100 flex flex-col font-sans selection:bg-[#00a86b]/30 selection:text-emerald-200 antialiased overflow-x-hidden">
      {/* ── 1. Top Navigation Bar ─────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#090909]/85 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
          {/* Brand Identity Lockup: Avatar + Name + Subtitle */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#home');
            }}
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Vishal Sukhwal Portfolio Home"
          >
            {/* Circular Avatar Frame with Active Status Dot */}
            <div className="relative w-10 h-10 rounded-full p-0.5 bg-gradient-to-br from-white/20 via-white/5 to-[#00a86b]/50 border border-white/10 ring-1 ring-[#00a86b]/30 group-hover:border-[#00a86b]/60 transition-all duration-300 flex-shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#181818] flex items-center justify-center">
                {!navAvatarFailed ? (
                  <img
                    src="/images/hero-photo.jpg"
                    alt="Vishal Sukhwal"
                    className="w-full h-full object-cover object-[50%_15%] scale-125 group-hover:scale-130 transition-transform duration-300"
                    onError={() => setNavAvatarFailed(true)}
                  />
                ) : (
                  <span className="text-xs font-bold font-mono text-[#00a86b]">VS</span>
                )}
              </div>
              <span
                className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#00a86b] ring-2 ring-[#090909]"
                title="Available for Opportunities"
              />
            </div>

            {/* Name & Subtitle Lockup */}
            <div className="flex flex-col text-left leading-tight">
              <span className="text-sm sm:text-base font-bold text-white tracking-tight group-hover:text-neutral-100 transition-colors flex items-center gap-0.5">
                <span>Vishal Sukhwal</span>
                <span className="text-[#00a86b] text-base font-black leading-none"></span>
              </span>
              {/* <span className="text-[10px] sm:text-[11px] font-mono text-neutral-400 tracking-normal font-normal">
                Full-Stack & AI Builder
              </span> */}
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => {
              const targetId = link.href.replace('#', '');
              const isActive = activeSection === targetId;
              return (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all ${
                    isActive
                      ? 'text-white bg-white/[0.06] border border-white/10 shadow-sm'
                      : 'text-neutral-400 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action CTA & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white text-xs font-bold transition-all shadow-[0_0_20px_rgba(0,168,107,0.25)] hover:scale-105 active:scale-95"
            >
              <span>Hire / Connect</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/[0.06] border border-white/10 md:hidden transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-b border-white/[0.08] bg-[#0c0c0c]/95 backdrop-blur-xl px-6 py-5 space-y-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-mono text-neutral-300 hover:text-white hover:bg-white/[0.06] transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollTo('#contact')}
                className="w-full py-2.5 rounded-xl bg-[#00a86b] text-white font-bold text-xs font-mono uppercase tracking-wider"
              >
                Hire / Connect
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ── Main Content Stream ────────────────────────────────────────────── */}
      <main className="flex-1 w-full pt-20">
        {/* ── 2. Hero Section (#home) ────────────────────────────────────────── */}
        <section id="home" className="pt-10 sm:pt-14 pb-14 px-6 md:px-10">
          <div className="max-w-6xl mx-auto space-y-4">
            {/* Elevated Hero Card Container (#151515 Surface) */}
            <div className="relative rounded-3xl bg-[#151515] border border-white/[0.08] p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
              {/* Ambient Emerald Glow Accent */}
              <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#00a86b]/10 rounded-full blur-[120px] pointer-events-none" />
              <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#00a86b]/[0.06] rounded-full blur-[140px] pointer-events-none" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
                {/* Left Column: Greeting, Rotating Role, Tagline, CTAs */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-neutral-300">
                    <span className="w-2 h-2 rounded-full bg-[#00a86b] animate-pulse" />
                    <span>Available for Full-Stack &amp; AI Engineering Roles</span>
                  </div>

                  <div className="space-y-4">
                    {/* Highlighted Prominent Greeting */}
                    <div className="inline-block">
                      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-black text-white tracking-tight flex items-center gap-2 sm:gap-3 flex-wrap">
                        <span className="text-neutral-200">Hi, myself</span>
                        <span className="text-[#00a86b] relative inline-block underline decoration-[#00a86b]/40 underline-offset-8 decoration-2">
                          Vishal
                        </span>
                        <span className="inline-block hover:rotate-12 transition-transform cursor-default"></span>
                      </h2>
                    </div>

                    {/* Rotating Role Headline with dedicated min-height so it never shifts or feels cramped */}
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] min-h-[4rem] sm:min-h-[4.8rem] flex items-center flex-wrap">
                      <span>I am&nbsp;</span>
                      <span className="text-[#00a86b] relative inline-block break-words">
                        {displayedRole}
                        <span className="inline-block w-[3px] sm:w-[4px] h-[0.9em] bg-[#00a86b] ml-1.5 animate-pulse align-middle" />
                      </span>
                    </h1>

                    <p className="text-lg sm:text-xl md:text-2xl text-neutral-300 font-serif italic font-normal pt-1">
                      &ldquo;{PROFILE_DATA.tagline}&rdquo;
                    </p>
                  </div>

                  <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-lg font-normal">
                    {PROFILE_DATA.bio}
                  </p>

                  {/* Primary CTAs */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => scrollTo('#contact')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_25px_rgba(0,168,107,0.3)] hover:scale-105 active:scale-95"
                    >
                      <span>Contact Me</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollTo('#projects')}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-mono text-xs font-semibold transition-all duration-200"
                    >
                      <span>View Projects</span>
                    </button>
                  </div>
                </div>

                {/* Right Column: Hero Photo Frame */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end">
                  <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] rounded-3xl bg-[#141414] border-2 border-white/15 p-3 flex flex-col items-center justify-center overflow-hidden shadow-2xl group hover:border-[#00a86b]/40 transition-colors">
                    <img
                      src="/images/hero-photo.jpg"
                      alt={PROFILE_DATA.name}
                      className="w-full h-full object-cover object-top rounded-2xl group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 4-Column Info Strip (#111111 Surface) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 rounded-2xl bg-[#111111] border border-white/[0.08] overflow-hidden divide-y sm:divide-y-0 sm:divide-x divide-white/[0.08] shadow-lg">
              {/* Phone */}
              <div className="p-5 flex items-center gap-3.5 hover:bg-white/[0.01] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
                    Phone
                  </span>
                  <a
                    href={`tel:${PROFILE_DATA.phone}`}
                    className="text-xs sm:text-sm font-semibold text-white hover:text-[#00a86b] transition-colors truncate block"
                  >
                    {PROFILE_DATA.phoneDisplay}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 flex items-center gap-3.5 hover:bg-white/[0.01] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
                    Email
                  </span>
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="text-xs sm:text-sm font-semibold text-white hover:text-[#00a86b] transition-colors truncate block"
                  >
                    {PROFILE_DATA.email}
                  </a>
                </div>
              </div>

              {/* GitHub */}
              <div className="p-5 flex items-center gap-3.5 hover:bg-white/[0.01] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0">
                  <GitHubIcon className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
                    GitHub
                  </span>
                  <a
                    href={PROFILE_DATA.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs sm:text-sm font-semibold text-white hover:text-[#00a86b] transition-colors truncate block"
                  >
                    github/{PROFILE_DATA.githubUsername}
                  </a>
                </div>
              </div>

              {/* LeetCode & LinkedIn */}
              <div className="p-5 flex items-center gap-3.5 hover:bg-white/[0.01] transition-colors">
                <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0">
                  <LeetCodeIcon className="w-4 h-4" />
                </div>
                <div className="truncate min-w-0 flex-1">
                  <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-wider block">
                    Coding &amp; Network
                  </span>
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
                    <a
                      href={PROFILE_DATA.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#00a86b] transition-colors"
                      title="LeetCode Profile (200+ Solved)"
                    >
                      LeetCode
                    </a>
                    <span className="text-neutral-600">·</span>
                    <a
                      href={PROFILE_DATA.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white hover:text-[#00a86b] transition-colors"
                      title="LinkedIn Profile"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 3. "Who am I?" / About Section (#about) ────────────────────────── */}
        <section id="about" className="py-20 sm:py-28 px-6 md:px-10 bg-[#090909]">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: About Photo */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-3xl bg-[#141414] border-2 border-white/15 p-3 flex flex-col items-center justify-center overflow-hidden shadow-2xl group hover:border-[#00a86b]/40 transition-colors">
                  <img
                    src="/images/about-photo.jpg"
                    alt={PROFILE_DATA.name}
                    className="w-full h-full object-cover object-top rounded-2xl group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Right Column: "Who am I?" Content */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
                    Who am I?
                  </span>
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                    Full-Stack Developer, AI Builder &amp; Problem Solver based in Udaipur.
                  </h2>
                </div>

                <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-normal">
                  {PROFILE_DATA.bio}
                </p>

                {/* 3x2 Metadata Grid */}
                <div className="pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-6 py-6 border-y border-white/[0.08]">
                    <div className="space-y-1">
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider block">
                        Name:
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-white block">
                        {PROFILE_DATA.name}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider block">
                        From:
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-white block">
                        {PROFILE_DATA.location}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider block">
                        Education:
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-white block">
                        MCA (2027) &amp; B.Sc. CSE
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider block">
                        Phone:
                      </span>
                      <a
                        href={`tel:${PROFILE_DATA.phone}`}
                        className="text-sm sm:text-base font-semibold text-white hover:text-[#00a86b] transition-colors block"
                      >
                        {PROFILE_DATA.phoneDisplay}
                      </a>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider block">
                        Email:
                      </span>
                      <a
                        href={`mailto:${PROFILE_DATA.email}`}
                        className="text-sm sm:text-base font-semibold text-white hover:text-[#00a86b] transition-colors block truncate"
                      >
                        {PROFILE_DATA.email}
                      </a>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider block">
                        LeetCode:
                      </span>
                      <a
                        href={PROFILE_DATA.leetcode}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm sm:text-base font-semibold text-white hover:text-[#00a86b] transition-colors block"
                      >
                        200+ Solved
                      </a>
                    </div>
                  </div>
                </div>

                {/* Achievement Highlights */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="flex items-center gap-2.5 text-xs font-mono text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-[#00a86b] flex-shrink-0" />
                    <span>Kvanta Labs Internship Experience</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-mono text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-[#00a86b] flex-shrink-0" />
                    <span>200+ LeetCode DSA Solutions</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-mono text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-[#00a86b] flex-shrink-0" />
                    <span>React, Next.js &amp; TypeScript</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-xs font-mono text-neutral-300">
                    <CheckCircle2 className="w-4 h-4 text-[#00a86b] flex-shrink-0" />
                    <span>Data Analytics &amp; Power BI</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => scrollTo('#resume')}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(0,168,107,0.25)] hover:scale-105 active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download CV</span>
                  </button>

                  <a
                    href={PROFILE_DATA.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-mono text-xs font-semibold transition-all"
                    title="GitHub"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PROFILE_DATA.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-mono text-xs font-semibold transition-all"
                    title="LeetCode"
                  >
                    <LeetCodeIcon className="w-4 h-4" />
                    <span>LeetCode</span>
                  </a>

                  <a
                    href={PROFILE_DATA.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-mono text-xs font-semibold transition-all"
                    title="LinkedIn"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4. Skills Section (#skills) ────────────────────────────────────── */}
        <section id="skills" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
          {/* Ghost Watermark */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
            <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
              SKILLS
            </span>
          </div>

          <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-14">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
                  Technical Competencies
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  Technical Skills
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                  Structured across core computer science, modern full-stack development, data analytics,
                  and generative AI engineering.
                </p>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00a86b]/10 border border-[#00a86b]/20 text-xs font-mono text-[#00a86b]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>200+ LeetCode DSA · Full-Stack · MLOps</span>
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-2 p-1.5 w-fit max-w-full overflow-x-auto rounded-2xl bg-[#111111] border border-white/[0.08] scrollbar-none">
              {(
                [
                  'All',
                  'AI & Automation / ML',
                  'CS Core & Languages',
                  'Frontend Ecosystem',
                  'Backend & Data / BI',
                  'Developer & Cloud Tools',
                ] as SkillCategory[]
              ).map((cat) => {
                const isActive = selectedSkillCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedSkillCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? 'bg-[#00a86b] text-white shadow-[0_0_15px_rgba(0,168,107,0.3)] font-semibold'
                        : 'text-neutral-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Structured Skill Cards Grid (#111111 Surface) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {filteredSkillGroups.map((group) => {
                const getIcon = () => {
                  switch (group.icon) {
                    case 'brain':
                      return <Brain className="w-5 h-5 stroke-[1.75]" />;
                    case 'code':
                      return <Code2 className="w-5 h-5 stroke-[1.75]" />;
                    case 'layers':
                      return <Layers className="w-5 h-5 stroke-[1.75]" />;
                    case 'database':
                      return <Database className="w-5 h-5 stroke-[1.75]" />;
                    default:
                      return <Wrench className="w-5 h-5 stroke-[1.75]" />;
                  }
                };

                const isWideCard =
                  selectedSkillCategory === 'All' &&
                  group.category === 'Backend & Data / BI';

                return (
                  <div
                    key={group.id}
                    className={`group relative rounded-3xl bg-[#111111] hover:bg-[#141414] border border-white/[0.08] hover:border-[#00a86b]/40 p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] ${
                      isWideCard ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div className="space-y-6">
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/[0.06]">
                        <div className="flex items-start gap-3.5">
                          <div className="w-11 h-11 rounded-2xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0 group-hover:scale-105 transition-transform">
                            {getIcon()}
                          </div>
                          <div>
                            <h3 className="text-lg font-bold text-white tracking-tight">
                              {group.title}
                            </h3>
                            <p className="text-xs text-[#00a86b] font-mono mt-0.5">
                              {group.subtitle}
                            </p>
                          </div>
                        </div>

                        <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-neutral-400 flex-shrink-0">
                          {group.skills.length} skills
                        </span>
                      </div>

                      {/* Skills Inner Tiles with Icon / Symbol Badges — Full Names with Zero Truncation */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {group.skills.map((skill) => (
                          <div
                            key={skill.name}
                            className={`group/skill relative flex items-start gap-3 p-3 rounded-2xl border transition-all duration-200 ${
                              skill.highlight
                                ? 'bg-[#151515] border-white/10 hover:border-[#00a86b]/40 hover:bg-[#181818]'
                                : 'bg-[#131313] border-white/[0.06] hover:border-white/20 hover:bg-[#161616]'
                            }`}
                          >
                            <div className="w-8 h-8 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center flex-shrink-0 group-hover/skill:border-[#00a86b]/40 group-hover/skill:bg-[#00a86b]/10 transition-colors mt-0.5">
                              {getSkillIcon(skill.name)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="text-xs sm:text-sm font-semibold text-neutral-100 group-hover/skill:text-white block leading-snug break-words">
                                {skill.name}
                              </span>
                              {skill.level && (
                                <span className="text-[10px] font-mono text-neutral-400 group-hover/skill:text-[#00a86b] transition-colors block mt-0.5 leading-tight">
                                  {skill.level}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="pt-5 mt-6 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-neutral-500">
                      <span>{group.skills.length} core technologies</span>
                      <span className="flex items-center gap-1.5 text-[#00a86b]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00a86b] animate-pulse" />
                        Verified Stack
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 5. Services Section (#services) ────────────────────────────────── */}
        <section id="services" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
          {/* Ghost Watermark */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
            <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
              SERVICES
            </span>
          </div>

          <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-16">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
                What I Offer
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                My Services
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Delivering robust end-to-end technical capabilities from initial architecture design to
                production deployment and automated intelligence.
              </p>
            </div>

            {/* 3-Column Grid (#111111 Surface) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {SERVICES_DATA.map((service) => {
                const getServiceIcon = () => {
                  switch (service.icon) {
                    case 'layers':
                      return <Layers className="w-6 h-6 stroke-[1.75]" />;
                    case 'brain':
                      return <Brain className="w-6 h-6 stroke-[1.75]" />;
                    case 'barChart':
                      return <BarChart3 className="w-6 h-6 stroke-[1.75]" />;
                    case 'cloud':
                      return <Cloud className="w-6 h-6 stroke-[1.75]" />;
                    case 'code':
                      return <Code2 className="w-6 h-6 stroke-[1.75]" />;
                    default:
                      return <Wrench className="w-6 h-6 stroke-[1.75]" />;
                  }
                };

                return (
                  <div
                    key={service.id}
                    className="group relative rounded-3xl bg-[#111111] hover:bg-[#151515] border border-white/[0.08] hover:border-[#00a86b]/40 p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                  >
                    <div className="space-y-5">
                      <div className="w-14 h-14 rounded-2xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] group-hover:scale-110 group-hover:bg-[#00a86b] group-hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(0,168,107,0.15)]">
                        {getServiceIcon()}
                      </div>
                      <div className="space-y-2.5">
                        <h3 className="text-xl font-bold text-white transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-normal">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between">
                      <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                        Enterprise Ready
                      </span>
                      <button
                        type="button"
                        onClick={() => scrollTo('#contact')}
                        className="inline-flex items-center gap-1 text-xs font-mono font-medium text-neutral-400 group-hover:text-[#00a86b] transition-colors"
                      >
                        <span>Discuss</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── 6. Projects Section (#projects) ────────────────────────────────── */}
        <section id="projects" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
          {/* Ghost Watermark */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
            <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
              PROJECTS
            </span>
          </div>

          <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-14">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
                  Portfolio Work
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  Selected Projects
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                  Full-stack platforms, AI copilot systems, deep learning classifiers, and commercial data
                  analytics dashboards.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-neutral-400">
                <SlidersHorizontal className="w-4 h-4 text-[#00a86b]" />
                <span>
                  Showing <strong className="text-white">{visibleProjects.length}</strong> of{' '}
                  <strong className="text-white">{filteredProjects.length}</strong> projects
                </span>
              </div>
            </div>

            {/* Filter Controls: Category Tabs & Search */}
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-2 rounded-2xl bg-[#111111] border border-white/[0.08]">
              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
                {(['All', 'Full-Stack', 'AI / ML', 'Data Analytics'] as ProjectCategory[]).map((category) => {
                  const isActive = projectCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setProjectCategory(category)}
                      className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                        isActive
                          ? 'bg-[#00a86b] text-white shadow-[0_0_15px_rgba(0,168,107,0.3)] font-semibold'
                          : 'text-neutral-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Skill / Keyword Search Input */}
              <div className="relative flex-1 lg:max-w-xs">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Filter by skill (e.g. React, SQL, Python...)"
                  value={projectSkillQuery}
                  onChange={(e) => setProjectSkillQuery(e.target.value)}
                  className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-xs sm:text-sm text-white placeholder-neutral-500 outline-none transition-all font-sans"
                />
                {projectSkillQuery && (
                  <button
                    type="button"
                    onClick={() => setProjectSkillQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-white"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Project Cards Grid (#111111 Surface) */}
            {filteredProjects.length === 0 ? (
              <div className="text-center py-20 px-4 rounded-3xl bg-[#111111] border border-white/5 space-y-3">
                <Code2 className="w-10 h-10 mx-auto text-neutral-600" />
                <h3 className="text-lg font-bold text-neutral-300">No matching projects found</h3>
                <p className="text-sm text-neutral-500 max-w-sm mx-auto">
                  No projects match your current filters. Try resetting the search or category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setProjectCategory('All');
                    setProjectSkillQuery('');
                  }}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00a86b]/15 text-[#00a86b] border border-[#00a86b]/30 text-xs font-mono font-semibold hover:bg-[#00a86b]/25 transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {visibleProjects.map((project) => (
                  <div
                    key={project.id}
                    className="group relative rounded-3xl bg-[#111111] hover:bg-[#151515] border border-white/[0.08] hover:border-[#00a86b]/40 p-7 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                  >
                    <div className="space-y-4">
                      {/* Top Badges */}
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono uppercase tracking-wider text-neutral-300 font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00a86b] animate-pulse" />
                          {project.category}
                        </span>

                        {project.highlightTag && (
                          <span className="text-[10px] font-mono text-[#00a86b] uppercase font-semibold">
                            ★ {project.highlightTag}
                          </span>
                        )}
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-2">
                        <h3 className="text-xl font-bold text-white transition-colors leading-snug">
                          {project.title}
                        </h3>
                        <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed line-clamp-3 font-normal">
                          {project.description}
                        </p>
                      </div>

                      {/* Skills Badges */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {project.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg text-[11px] font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.06] group-hover:border-[#00a86b]/20 group-hover:text-white transition-colors"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons: Conditional Rendering */}
                    <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-end gap-2.5 flex-wrap">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-white/20 text-neutral-300 hover:text-white text-xs font-mono font-medium transition-all"
                          title="View GitHub Repository"
                        >
                          <GitHubIcon className="w-3.5 h-3.5" />
                          <span>Source Code</span>
                        </a>
                      )}

                      {project.driveUrl && (
                        <a
                          href={project.driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400/10 hover:bg-amber-400/20 border border-amber-400/30 text-amber-300 hover:text-amber-200 text-xs font-mono font-medium transition-all"
                          title="Open Drive Assets"
                        >
                          <HardDrive className="w-3.5 h-3.5" />
                          <span>Drive Link</span>
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white text-xs font-semibold shadow-[0_0_15px_rgba(0,168,107,0.25)] transition-all hover:scale-105 active:scale-95"
                          title="Launch Live Application"
                        >
                          <span>Live</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* See More / Show Less Toggle */}
            {filteredProjects.length > 6 && (
              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  onClick={() => setIsProjectsExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#111111] hover:bg-[#151515] border border-white/10 hover:border-[#00a86b]/40 text-neutral-200 hover:text-white font-mono text-xs font-semibold transition-all duration-300 shadow-md group"
                >
                  <span>
                    {isProjectsExpanded
                      ? 'Show Less Projects'
                      : `See More Projects (${filteredProjects.length - 6} more)`}
                  </span>
                  {isProjectsExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#00a86b] transition-transform group-hover:-translate-y-0.5" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#00a86b] transition-transform group-hover:translate-y-0.5" />
                  )}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ── 7. Certificates Section (#certificates — OWNER-ONLY ADD/DELETE) ─ */}
        <section id="certificates" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
          {/* Ghost Watermark */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
            <span className="ghost-watermark text-6xl sm:text-8xl lg:text-[11rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
              CERTIFICATES
            </span>
          </div>

          <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-14">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
                  Verified Qualifications
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  Certificates
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                  Verified credentials in Data Analytics, Generative AI, and Database Architecture from
                  Google Cloud, Deloitte, Simplilearn, and Oracle.
                </p>
              </div>

              {/* Owner Access Controls Toolbar */}
              <div className="flex items-center gap-3">
                {!isOwner ? (
                  <button
                    type="button"
                    onClick={() => {
                      setPasskeyError(null);
                      setPasskeyInput('');
                      setShowPasskeyModal(true);
                    }}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono text-neutral-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] hover:border-[#00a86b]/40 transition-all duration-200"
                    title="Manage credentials catalog (Owner only)"
                  >
                    <Key className="w-3.5 h-3.5 text-[#00a86b]" />
                    <span>Owner Access</span>
                  </button>
                ) : (
                  <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#111111] border border-[#00a86b]/40 shadow-[0_0_25px_rgba(0,168,107,0.15)]">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#00a86b]/15 text-[#00a86b] font-mono text-xs font-bold border border-[#00a86b]/30">
                      <Unlock className="w-3.5 h-3.5" />
                      <span>Owner Mode</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setShowAddCertModal(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#00a86b] text-white hover:bg-[#00925d] font-sans text-xs font-semibold transition-all shadow-sm"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Add Certificate</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleExportJson}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-neutral-200 border border-white/10 text-xs font-mono transition-all"
                      title="Copy JSON to clipboard"
                    >
                      {copiedJsonSuccess ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400 font-bold">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-neutral-400" />
                          <span>Export JSON</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleRestoreDefaults}
                      className="p-1.5 rounded-xl text-neutral-400 hover:text-white hover:bg-white/[0.08] transition-colors"
                      title="Restore Default Credentials"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleLockOwner}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-xs font-mono transition-colors"
                      title="Lock owner mode"
                    >
                      <Lock className="w-3 h-3" />
                      <span>Lock</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1.5 w-fit rounded-2xl bg-[#111111] border border-white/[0.08]">
              {(['All', 'Data & AI', 'Other'] as CertificateCategory[]).map((category) => {
                const isActive = certCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setCertCategory(category)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                      isActive
                        ? 'bg-[#00a86b] text-white shadow-[0_0_15px_rgba(0,168,107,0.3)] font-semibold'
                        : 'text-neutral-400 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Certificates Grid (#111111 Surface with Blank Space Placeholder frames) */}
            {filteredCertificates.length === 0 ? (
              <div className="text-center py-20 px-4 rounded-3xl bg-[#111111] border border-white/5 space-y-4">
                <Award className="w-10 h-10 mx-auto text-neutral-600" />
                <h3 className="text-lg font-bold text-neutral-400">
                  No Certificates in &quot;{certCategory}&quot;
                </h3>
                <p className="text-sm text-neutral-500 max-w-sm mx-auto">
                  {isOwner
                    ? 'Your credentials list for this category is empty. Click "Add Certificate" or restore defaults.'
                    : 'Verified certifications are being updated. Please check back shortly.'}
                </p>
                {isOwner && (
                  <button
                    type="button"
                    onClick={handleRestoreDefaults}
                    className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#00a86b]/15 text-[#00a86b] border border-[#00a86b]/30 text-xs font-mono font-semibold hover:bg-[#00a86b]/25 transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Restore Default Credentials</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {visibleCertificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="group relative rounded-3xl bg-[#111111] hover:bg-[#151515] border border-white/[0.08] hover:border-[#00a86b]/40 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
                  >
                    {/* Certificate Blank Placeholder Frame (Blank Space Rule) */}
                    <div className="relative w-full h-44 sm:h-48 overflow-hidden bg-[#141414] border-b border-white/[0.06] flex items-center justify-center p-4">
                      {cert.imageUrl ? (
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 rounded-xl"
                        />
                      ) : (
                        <div className="w-full h-full rounded-2xl border border-dashed border-white/10 bg-[#161616] flex flex-col items-center justify-center p-4 text-center group-hover:border-[#00a86b]/30 transition-colors">
                          <div className="w-11 h-11 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] mb-2 group-hover:scale-110 transition-transform">
                            <Award className="w-5 h-5 stroke-[1.5]" />
                          </div>
                          <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 font-semibold block">
                            Certificate Preview Space
                          </span>
                          <span className="text-[10px] font-mono text-neutral-600 block mt-0.5 truncate max-w-[200px]">
                            {cert.issuer}
                          </span>
                        </div>
                      )}

                      {/* Category Pill */}
                      <div className="absolute top-4 left-4 z-10">
                        <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-wider text-neutral-300 font-semibold">
                          {cert.category}
                        </span>
                      </div>

                      {/* Owner Delete Button (Strictly Owner-Only) */}
                      {isOwner && (
                        <button
                          type="button"
                          onClick={() => handleDeleteCertificate(cert.id)}
                          className="absolute top-4 right-4 z-10 p-2 rounded-xl bg-red-500/80 hover:bg-red-600 text-white shadow-lg transition-transform hover:scale-110"
                          title="Delete Certificate (Owner Mode)"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* Certificate Details */}
                    <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-xs font-mono text-[#00a86b] font-semibold">
                            {cert.issuer}
                          </span>
                          <span className="text-[11px] font-mono text-neutral-500">
                            {cert.issueDate}
                          </span>
                        </div>

                        <h3 className="text-lg font-bold text-white transition-colors leading-snug">
                          {cert.title}
                        </h3>

                        {cert.description && (
                          <p className="text-xs text-neutral-400 leading-relaxed font-normal line-clamp-2">
                            {cert.description}
                          </p>
                        )}
                      </div>

                      {/* Skills Covered Tags */}
                      {cert.skills && cert.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {cert.skills.map((s) => (
                            <span
                              key={s}
                              className="px-2 py-0.5 rounded-md text-[10px] font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.06]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Card Footer */}
                      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#00a86b]" />
                          <span>Verified</span>
                        </div>

                        {cert.credentialUrl ? (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-mono font-medium text-neutral-300 hover:text-[#00a86b] transition-colors"
                          >
                            <span>Verify Credential</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="text-[11px] font-mono text-neutral-600">
                            Credential on file
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* See More / Show Less Button */}
            {filteredCertificates.length > 6 && (
              <div className="flex justify-center pt-4">
                <button
                  type="button"
                  onClick={() => setIsCertsExpanded((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#111111] hover:bg-[#151515] border border-white/10 hover:border-[#00a86b]/40 text-neutral-200 hover:text-white font-mono text-xs font-semibold transition-all duration-300 shadow-md group"
                >
                  <span>
                    {isCertsExpanded
                      ? 'Show Less Certificates'
                      : `See More Certificates (${filteredCertificates.length - 6} more)`}
                  </span>
                  {isCertsExpanded ? (
                    <ChevronUp className="w-4 h-4 text-[#00a86b] transition-transform group-hover:-translate-y-0.5" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#00a86b] transition-transform group-hover:translate-y-0.5" />
                  )}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* ── 8. Resume Section (#resume) ────────────────────────────────────── */}
        <section id="resume" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
          {/* Ghost Watermark */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
            <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
              RESUME
            </span>
          </div>

          <div className="max-w-5xl mx-auto relative z-10 space-y-12 sm:space-y-14">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
                  Curriculum Vitae
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                  Resume Overview
                </h2>
                <p className="text-neutral-400 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
                  Complete professional record covering full-stack software development, AI systems
                  architecture, engineering milestones, and education.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowResumeModal(true)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-medium text-neutral-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 transition-all shadow-sm"
                >
                  <Eye className="w-3.5 h-3.5 text-[#00a86b]" />
                  <span>View Resume</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-sans text-xs font-bold transition-all shadow-[0_0_20px_rgba(0,168,107,0.25)] hover:scale-105 active:scale-95"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{resumeDownloadSuccess ? 'Downloaded!' : 'Download Resume (PDF)'}</span>
                </button>
              </div>
            </div>

            {/* Structured Dark Editorial Resume Sheet (#111111 Surface) */}
            <div className="relative rounded-3xl bg-[#111111] border border-white/[0.08] p-8 sm:p-12 lg:p-14 shadow-2xl space-y-12">
              {/* Top Hairline Gradient Accent */}
              <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-[#00a86b]/40 to-transparent" />

              {/* Profile Block */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-10 border-b border-white/[0.08]">
                <div className="lg:col-span-7 space-y-3.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00a86b]/10 border border-[#00a86b]/20 text-[#00a86b] text-xs font-mono font-medium">
                    <span className="w-2 h-2 rounded-full bg-[#00a86b] animate-pulse" />
                    <span>Available for Full-Time &amp; Enterprise Contracts</span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                    {PROFILE_DATA.name}
                  </h3>

                  <p className="text-base font-medium text-neutral-300 font-sans">
                    Full-Stack Developer &amp; AI / Data Builder
                  </p>

                  <div className="flex flex-wrap items-center gap-y-2 gap-x-5 pt-1 text-xs font-mono text-neutral-400">
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-neutral-500" />
                      <a href={`tel:${PROFILE_DATA.phone}`} className="hover:text-[#00a86b] transition-colors">
                        {PROFILE_DATA.phoneDisplay}
                      </a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-neutral-500" />
                      <a href={`mailto:${PROFILE_DATA.email}`} className="hover:text-[#00a86b] transition-colors">
                        {PROFILE_DATA.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                      <span>{PROFILE_DATA.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <GitHubIcon className="w-3.5 h-3.5 text-neutral-500" />
                      <a href={PROFILE_DATA.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#00a86b] transition-colors">
                        github/{PROFILE_DATA.githubUsername}
                      </a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <LeetCodeIcon className="w-3.5 h-3.5 text-neutral-500" />
                      <a href={PROFILE_DATA.leetcode} target="_blank" rel="noopener noreferrer" className="hover:text-[#00a86b] transition-colors">
                        leetcode (200+)
                      </a>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 rounded-2xl bg-[#151515] border border-white/[0.08] space-y-2 shadow-inner">
                  <div className="flex items-center gap-2 text-[#00a86b] font-mono text-[11px] uppercase tracking-wider font-bold">
                    <FileText className="w-3.5 h-3.5" />
                    <span>Professional Summary</span>
                  </div>
                  <p className="text-neutral-300 text-xs sm:text-sm leading-relaxed font-normal">
                    {RESUME_DATA.summary}
                  </p>
                </div>
              </div>

              {/* Work Experience */}
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-wide">Work Experience</h4>
                </div>

                <div className="space-y-8 pl-4 border-l border-white/[0.08]">
                  {RESUME_DATA.experiences.map((exp, index) => (
                    <div key={exp.role} className="relative pl-6 space-y-2.5">
                      <div
                        className={`absolute -left-[21px] top-1.5 w-3 h-3 rounded-full border-4 border-[#111111] ${
                          index === 0 ? 'bg-[#00a86b]' : 'bg-neutral-600'
                        }`}
                      />
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                        <div>
                          <h5 className="text-base sm:text-lg font-bold text-white">{exp.role}</h5>
                          <p className="text-xs sm:text-sm text-[#00a86b] font-medium">
                            {exp.organization}
                          </p>
                        </div>
                        <span className="text-xs font-mono text-neutral-400 sm:text-right">
                          {exp.period}
                        </span>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-neutral-400 list-disc list-outside pl-4 leading-relaxed">
                        {exp.bullets.map((bullet, idx) => (
                          <li key={idx}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="space-y-6 pt-4 border-t border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-wide">Education</h4>
                </div>

                <div className="space-y-4">
                  {RESUME_DATA.education.map((edu) => (
                    <div
                      key={edu.degree}
                      className="p-6 rounded-2xl bg-[#151515] border border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <h5 className="text-base font-bold text-white">{edu.degree}</h5>
                        <p className="text-xs sm:text-sm text-neutral-400">{edu.institution}</p>
                        <p className="text-xs font-mono text-[#00a86b] pt-1">{edu.coursework}</p>
                      </div>

                      <div className="text-left sm:text-right flex-shrink-0">
                        <span className="inline-block px-3 py-1 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 text-[#00a86b] font-mono text-xs font-bold">
                          {edu.score}
                        </span>
                        <p className="text-xs font-mono text-neutral-500 mt-1">{edu.period}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Highlights & Achievements */}
              <div className="space-y-6 pt-4 border-t border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                    <Award className="w-4 h-4" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-wide">
                    Highlights &amp; Achievements
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {RESUME_DATA.achievements.map((ach) => (
                    <div
                      key={ach.title}
                      className="p-5 rounded-2xl bg-[#151515] border border-white/[0.06] flex items-start gap-3.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#00a86b] flex-shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <h6 className="text-xs sm:text-sm font-bold text-white">{ach.title}</h6>
                        <p className="text-xs text-neutral-400 font-normal">{ach.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Skills Matrix */}
              <div className="space-y-6 pt-4 border-t border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <h4 className="text-xl font-bold text-white tracking-wide">
                    Technical Skills Matrix
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  <div className="p-5 rounded-2xl bg-[#151515] border border-white/[0.06] space-y-2.5">
                    <span className="text-[11px] font-mono font-bold text-[#00a86b] uppercase tracking-wider block">
                      Languages &amp; CS
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {RESUME_DATA.skillsMatrix.languages.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.06]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#151515] border border-white/[0.06] space-y-2.5">
                    <span className="text-[11px] font-mono font-bold text-[#00a86b] uppercase tracking-wider block">
                      Full-Stack &amp; Web
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {RESUME_DATA.skillsMatrix.frontendFullStack.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.06]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#151515] border border-white/[0.06] space-y-2.5">
                    <span className="text-[11px] font-mono font-bold text-[#00a86b] uppercase tracking-wider block">
                      Data &amp; BI
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {RESUME_DATA.skillsMatrix.dataBi.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.06]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#151515] border border-white/[0.06] space-y-2.5">
                    <span className="text-[11px] font-mono font-bold text-[#00a86b] uppercase tracking-wider block">
                      AI / ML &amp; GenAI
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {RESUME_DATA.skillsMatrix.aiMlGenAi.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.06]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#151515] border border-white/[0.06] space-y-2.5">
                    <span className="text-[11px] font-mono font-bold text-[#00a86b] uppercase tracking-wider block">
                      Tools &amp; Platforms
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {RESUME_DATA.skillsMatrix.toolsWorkflow.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.06]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Buttons */}
              <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-xs tracking-wide transition-all shadow-[0_0_20px_rgba(0,168,107,0.25)] hover:scale-105 active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    <span>{resumeDownloadSuccess ? 'Downloaded!' : 'Download Resume (PDF)'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowResumeModal(true)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white text-xs font-mono font-semibold transition-all"
                  >
                    <Eye className="w-4 h-4 text-[#00a86b]" />
                    <span>View Resume</span>
                  </button>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={`tel:${PROFILE_DATA.phone}`}
                    className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-[#00a86b] transition-colors"
                    title={`Call: ${PROFILE_DATA.phoneDisplay}`}
                  >
                    <Phone className="w-4 h-4" />
                  </a>

                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-[#00a86b] transition-colors"
                    title="Send Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>

                  <a
                    href={PROFILE_DATA.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-white transition-colors"
                    title="GitHub Profile"
                  >
                    <GitHubIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={PROFILE_DATA.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-white transition-colors"
                    title="LeetCode Profile (200+ Solved)"
                  >
                    <LeetCodeIcon className="w-4 h-4" />
                  </a>

                  <a
                    href={PROFILE_DATA.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-[#00a86b] transition-colors"
                    title="LinkedIn Profile"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 9. Contact Section (#contact) ──────────────────────────────────── */}
        <section id="contact" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
          {/* Ghost Watermark */}
          <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
            <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
              CONTACT
            </span>
          </div>

          <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-16">
            <div className="text-center space-y-3 max-w-2xl mx-auto">
              <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
                Start a Conversation
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
                Get In Touch
              </h2>
              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
                Have an enterprise project, full-stack opening, or want to collaborate on AI/data
                architectures? Send a direct message or connect via email.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Direct Info (#111111 Surface) */}
              <div className="lg:col-span-5 space-y-6">
                <div className="rounded-3xl bg-[#111111] border border-white/[0.08] p-8 space-y-6 shadow-xl">
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">Contact Information</h3>
                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-normal">
                      Open to full-time engineering roles, high-impact enterprise consulting, and technical advisory.
                    </p>
                  </div>

                  <div className="space-y-4 pt-2">
                    {/* Phone */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0 mt-0.5">
                        <Phone className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider block">
                          Phone / WhatsApp
                        </span>
                        <a
                          href={`tel:${PROFILE_DATA.phone}`}
                          className="text-sm font-medium text-white hover:text-[#00a86b] transition-colors"
                        >
                          {PROFILE_DATA.phoneDisplay}
                        </a>
                      </div>
                    </div>

                    {/* Email */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0 mt-0.5">
                        <Mail className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider block">
                          Email
                        </span>
                        <a
                          href={`mailto:${PROFILE_DATA.email}`}
                          className="text-sm font-medium text-white hover:text-[#00a86b] transition-colors"
                        >
                          {PROFILE_DATA.email}
                        </a>
                      </div>
                    </div>

                    {/* Location */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0 mt-0.5">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider block">
                          Location
                        </span>
                        <span className="text-sm font-medium text-white block">
                          {PROFILE_DATA.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Social Profile Buttons */}
                  <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-2.5">
                    <a
                      href={PROFILE_DATA.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white text-xs font-mono transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={PROFILE_DATA.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white text-xs font-mono transition-colors"
                    >
                      <LeetCodeIcon className="w-4 h-4" />
                      <span>LeetCode</span>
                    </a>

                    <a
                      href={PROFILE_DATA.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white text-xs font-mono transition-colors"
                    >
                      <LinkedInIcon className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Working Contact Form (#111111 Surface) */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="rounded-3xl bg-[#111111] border border-white/[0.08] p-8 sm:p-10 space-y-5 shadow-xl"
                >
                  <h3 className="text-xl font-bold text-white">Send a Message</h3>

                  {contactSubmitted && (
                    <div className="p-4 rounded-2xl bg-[#00a86b]/15 border border-[#00a86b]/30 text-neutral-100 flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#00a86b] flex-shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm">
                        <p className="font-bold text-white">Message sent successfully!</p>
                        <p className="text-neutral-300">
                          Thank you for reaching out. I will respond to your inquiry promptly.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Harry"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider">
                        Your Email *
                      </label>
                      <input
                       
                       type="email"
                        required
                        placeholder="name@example.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      type="text"
                      placeholder="Project Inquiry / Job Opportunity"
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Describe your project, timeline, or requirements..."
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmittingContact}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-xs uppercase tracking-wider transition-all duration-200 shadow-[0_0_20px_rgba(0,168,107,0.25)] hover:scale-105 active:scale-95 disabled:opacity-50"
                  >
                    {isSubmittingContact ? (
                      <span>Dispatching...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── 10. Minimalist Footer ─────────────────────────────────────────── */}
      <footer className="bg-[#0a0a0a] border-t border-white/[0.08] py-12 px-6 md:px-10 text-neutral-400">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-center sm:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#home');
              }}
              className="flex items-center gap-0.5 text-lg font-bold tracking-tight text-white"
            >
              <span className="font-serif tracking-normal text-xl text-white">Vishal</span>
              <span className="text-[#00a86b] text-2xl font-black leading-none">.</span>
            </a>
            <span className="text-xs font-mono text-neutral-500">
              © 2026 {PROFILE_DATA.name}. All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-mono">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollTo(link.href)}
                className="text-neutral-400 hover:text-white transition-colors"
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={`tel:${PROFILE_DATA.phone}`}
              className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-[#00a86b] transition-colors"
              title={`Call: ${PROFILE_DATA.phoneDisplay}`}
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-[#00a86b] transition-colors"
              title="Send Email"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={PROFILE_DATA.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-white transition-colors"
              title="GitHub"
            >
              <GitHubIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE_DATA.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-white transition-colors"
              title="LeetCode (200+ Solved)"
            >
              <LeetCodeIcon className="w-4 h-4" />
            </a>

            <a
              href={PROFILE_DATA.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-[#00a86b] transition-colors"
              title="LinkedIn"
            >
              <LinkedInIcon className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => scrollTo('#home')}
              className="inline-flex items-center gap-1.5 p-2 px-3 rounded-xl bg-white/[0.04] hover:bg-[#00a86b] text-neutral-300 hover:text-white border border-white/10 text-xs font-mono transition-all"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="hidden sm:inline">Top</span>
            </button>
          </div>
        </div>
      </footer>

      {/* ── MODAL 1: Passkey Authentication Modal (Owner Only) ─────────────── */}
      {showPasskeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowPasskeyModal(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-md rounded-3xl bg-[#111111] border border-white/15 p-7 shadow-2xl z-10 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                  <Key className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-white">Owner Security Authentication</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPasskeyModal(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed">
              Enter your master passkey to unlock owner-only management controls (Add / Delete
              credentials, Export JSON, and sync).
            </p>

            <form onSubmit={handleUnlockOwner} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-300">
                  Security Passkey
                </label>
                <input
                  type="password"
                  autoFocus
                  required
                  placeholder="Enter passkey (default: owner2026)"
                  value={passkeyInput}
                  onChange={(e) => {
                    setPasskeyInput(e.target.value);
                    setPasskeyError(null);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/15 focus:border-[#00a86b]/70 text-sm text-white placeholder-neutral-500 outline-none"
                />
                {passkeyError && (
                  <p className="text-xs text-red-400 font-mono mt-1">{passkeyError}</p>
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasskeyModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-xs tracking-wide shadow-md"
                >
                  Unlock Mode
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL 2: Add Certificate Form Modal (Owner Only) ──────────────── */}
      {showAddCertModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowAddCertModal(false)}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-[#111111] border border-white/15 p-7 shadow-2xl z-10 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                </div>
                <h3 className="text-base font-bold text-white">Add Verified Certificate</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddCertModal(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {addCertError && (
              <p className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono">
                {addCertError}
              </p>
            )}

            <form onSubmit={handleAddCertificate} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-300">
                  Certificate Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. AWS Certified Solutions Architect"
                  value={newCertTitle}
                  onChange={(e) => setNewCertTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#00a86b]/70 text-sm text-white placeholder-neutral-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-300">
                    Issuer Organization *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Amazon Web Services"
                    value={newCertIssuer}
                    onChange={(e) => setNewCertIssuer(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#00a86b]/70 text-sm text-white placeholder-neutral-500 outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-300">
                    Issue Date *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Oct 2026"
                    value={newCertDate}
                    onChange={(e) => setNewCertDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#00a86b]/70 text-sm text-white placeholder-neutral-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-300">
                    Category *
                  </label>
                  <select
                    value={newCertCategory}
                    onChange={(e) =>
                      setNewCertCategory(e.target.value as 'Data & AI' | 'Other')
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#181818] border border-white/10 focus:border-[#00a86b]/70 text-sm text-white outline-none"
                  >
                    <option value="Data & AI">Data &amp; AI</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono uppercase tracking-wider text-neutral-300">
                    Credential Link (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://..."
                    value={newCertUrl}
                    onChange={(e) => setNewCertUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#00a86b]/70 text-sm text-white placeholder-neutral-500 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono uppercase tracking-wider text-neutral-300">
                  Skills (Comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Cloud Architecture, IAM, VPC, S3"
                  value={newCertSkills}
                  onChange={(e) => setNewCertSkills(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#00a86b]/70 text-sm text-white placeholder-neutral-500 outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddCertModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-neutral-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-xs tracking-wide shadow-md"
                >
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ── MODAL 3: Fullscreen Interactive Resume Preview ─────────────────── */}
      {showResumeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <div
            onClick={() => setShowResumeModal(false)}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#111111] border border-white/15 p-6 sm:p-10 shadow-2xl z-10 space-y-6 text-neutral-100">
            {/* Modal Controls Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#00a86b]" />
                <h3 className="text-lg font-bold text-white">
                  {PROFILE_DATA.name} — Curriculum Vitae Document
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                  title="Print Document"
                >
                  <Printer className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadResume}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowResumeModal(false)}
                  className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                  title="Close Preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Embedded Resume Preview */}
            <div className="space-y-6 text-sm text-neutral-300 font-sans leading-relaxed">
              <div className="space-y-1">
                <h2 className="text-2xl font-bold text-white">{PROFILE_DATA.name}</h2>
                <p className="text-xs font-mono text-[#00a86b]">
                  Full-Stack Developer &amp; AI / Data Builder · {PROFILE_DATA.phoneDisplay} · {PROFILE_DATA.email} ·{' '}
                  {PROFILE_DATA.location}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 border-b border-white/10 pb-1">
                  Professional Experience
                </h4>
                <div className="space-y-4">
                  {RESUME_DATA.experiences.map((exp) => (
                    <div key={exp.role} className="space-y-1">
                      <div className="flex justify-between font-bold text-white text-sm">
                        <span>
                          {exp.role} – {exp.organization}
                        </span>
                        <span className="font-mono text-xs text-neutral-400">{exp.period}</span>
                      </div>
                      <ul className="text-xs text-neutral-400 space-y-1 list-disc pl-4">
                        {exp.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 border-b border-white/10 pb-1">
                  Education &amp; Credentials
                </h4>
                {RESUME_DATA.education.map((edu) => (
                  <p key={edu.degree} className="text-xs text-neutral-300">
                    <strong className="text-white">{edu.degree}</strong> · {edu.score} · {edu.period}
                    <br />
                    <span className="text-neutral-400">{edu.institution}</span>
                  </p>
                ))}
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 border-b border-white/10 pb-1">
                  Core Skills Matrix
                </h4>
                <p className="text-xs font-mono text-[#00a86b]">
                  {RESUME_DATA.skillsMatrix.languages.join(' · ')} ·{' '}
                  {RESUME_DATA.skillsMatrix.frontendFullStack.join(' · ')} ·{' '}
                  {RESUME_DATA.skillsMatrix.aiMlGenAi.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
