export interface NavLinkItem {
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

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI / ML' | 'Data & Analytics';

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full-Stack' | 'AI / ML' | 'Data & Analytics';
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

export interface ResumeExperience {
  role: string;
  organization: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  period: string;
  details: string;
  coursework?: string;
  score?: string;
}

export interface ResumeProjectHighlight {
  title: string;
  tag: string;
  description: string;
}

export interface ResumeAchievement {
  title: string;
  description: string;
}

export interface ResumeData {
  summary: string;
  experiences: ResumeExperience[];
  education: ResumeEducation[];
  projectHighlights: ResumeProjectHighlight[];
  achievements: ResumeAchievement[];
  skillsMatrix: {
    languages: string[];
    frontendFullStack: string[];
    dataBi: string[];
    aiMlGenAi: string[];
    toolsWorkflow: string[];
  };
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const PROFILE_DATA = {
  name: 'Vishal Sukhwal',
  headline: 'Full-Stack Developer & AI / Data Builder',
  roles: [
    'AI & ML Engineer',
    'Data Scientist',
    'Data Analyst',
  ],
  tagline: 'I make the complex simple.',
  bio: 'I am a Full-Stack Developer and AI/Data Builder passionate about crafting scalable web architectures, production machine learning pipelines, and insightful data analytics dashboards. With experience developing full-stack platforms at Kvanta Labs and building intelligent developer tools like CodeLens AI, I combine clean software design with practical AI workflows to solve real-world problems.',
  email: 'vishalsukhwal33@gmail.com',
  phone: '8302816683',
  phoneDisplay: '+91 83028 16683',
  location: 'Udaipur, Rajasthan, India',
  status: 'Available for AI/ML, Data Science & Data Analyst Roles',
  aboutMeta: [
    { label: 'Name', value: 'Vishal Sukhwal' },
    { label: 'From', value: 'Udaipur, Rajasthan, India' },
    { label: 'Phone', value: '+91 83028 16683' },
    { label: 'Email', value: 'vishalsukhwal33@gmail.com' },
    { label: 'LeetCode', value: '200+ Solved' },
    { label: 'Focus', value: 'Full-Stack & AI/Data Builder' },
  ],
  socials: {
    github: 'https://github.com/vishalsukhwall',
    leetcode: 'https://leetcode.com/u/vishalsukhwall',
    linkedin: 'https://www.linkedin.com/in/vishal-sukhwal-89a574378',
    email: 'mailto:vishalsukhwal33@gmail.com',
    phone: 'tel:8302816683',
  },
};

export const SKILL_GROUPS: SkillGroup[] = [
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

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Applications',
    description:
      'Responsive, high-performance web applications built with React, Next.js, TypeScript, Node.js, and Tailwind CSS with clean modular architecture.',
    icon: 'code',
  },
  {
    id: 'ai-llm-solutions',
    title: 'AI / ML & LLM Solutions',
    description:
      'Predictive machine learning models, RAG document workflows, Gemini/OpenAI API integrations, and computer vision pipelines.',
    icon: 'brain',
  },
  {
    id: 'data-analytics-bi',
    title: 'Data Analysis & Visualization',
    description:
      'Automated ETL workflows, exploratory statistical analysis with Pandas/Seaborn, and interactive executive dashboards in Microsoft Power BI.',
    icon: 'barChart',
  },
  {
    id: 'backend-apis',
    title: 'Backend & REST APIs',
    description:
      'Robust server architectures, RESTful APIs using Express, Flask, and Node.js, paired with secure SQL and NoSQL database schemas.',
    icon: 'cloud',
  },
  {
    id: 'ui-engineering',
    title: 'Interactive UI Engineering',
    description:
      'Pixel-perfect dark-mode editorial interfaces, accessible micro-interactions, responsive design systems, and sub-second page performance.',
    icon: 'layers',
  },
  {
    id: 'problem-solving-automation',
    title: 'Problem Solving & Automation',
    description:
      'Algorithmic problem solving, automated web scrapers (BeautifulSoup), code refactoring strategies, and workflow automation.',
    icon: 'wrench',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'aarambh',
    title: 'AARAMBHH',
    category: 'Full-Stack',
    description:
      'Comprehensive full-stack enterprise platform developed during my internship at Kvanta Labs. Built with React, TypeScript, Node.js, and MongoDB featuring modular state management and responsive client workflows.',
    skills: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Tailwind CSS', 'REST API'],
    githubUrl: 'https://github.com/vishalsukhwall/AARAMBHH',
    liveUrl: 'https://aarambhh.vercel.app',
    featured: true,
    highlightTag: 'Kvanta Labs Internship',
  },
  {
    id: 'wealthy-names',
    title: 'Wealthy Names',
    category: 'Full-Stack',
    description:
      'Curated branding and domain discovery platform built with React, TypeScript, and Tailwind CSS. Fully optimized for edge delivery and instant search on Vercel networks.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel Edge', 'Web Performance'],
    githubUrl: 'https://github.com/vishalsukhwall/wealthnames',
    liveUrl: 'https://wealthynames.vercel.app/',
    featured: true,
  },
  {
    id: 'fitpulse-ai',
    title: 'FitPulse AI',
    category: 'Full-Stack',
    description:
      'Cyberpunk-inspired health intelligence SaaS featuring dynamic nutritional macro calculations, interactive portion multipliers, and simulated biometric health indicators.',
    skills: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Lucide Icons'],
    githubUrl: 'https://github.com/vishalsukhwall/fitpulse-ai',
    liveUrl: 'https://fitpulse-elite.vercel.app',
    featured: true,
  },
  {
    id: 'codelens-ai',
    title: 'CodeLens AI (IDE V2.5)',
    category: 'AI / ML',
    description:
      'Enterprise AI copilot and architecture auditor that transforms undocumented legacy codebases into interactive dependency blueprints. Powered by Google Gemini 2.5 Flash and static AST indexing to simulate cross-file "Blast Radius" change impacts and generate characterization unit tests.',
    skills: ['Next.js', 'TypeScript', 'Gemini 2.5 Flash', 'AST Parsing', 'Tailwind CSS', 'Radix UI'],
    githubUrl: 'https://github.com/vishalsukhwall/CodeLens_AI',
    liveUrl: 'https://code-lens-ai-cyan-rho.vercel.app/',
    featured: true,
    highlightTag: 'Gemini 2.5 + AST',
  },
  {
    id: 'ai-career-mentor',
    title: 'AI Career Mentor (NEO-NEXUS)',
    category: 'AI / ML',
    description:
      'Intelligent career advisory and roadmap generator leveraging open-source LLMs through Hugging Face inference APIs and an interactive Streamlit user interface.',
    skills: ['Python', 'Streamlit', 'Hugging Face API', 'LLM', 'NLP', 'Prompt Engineering'],
    githubUrl: 'https://github.com/vishalsukhwall/ai-career-mentor',
    liveUrl: 'https://ai-career-mentor-nanf.onrender.com/',
  },
  {
    id: 'sms-spam-house-price',
    title: 'SMS Spam Detection & House Price Prediction',
    category: 'AI / ML',
    description:
      'Dual machine learning suite featuring NLP text classification for spam detection via Naive Bayes and multivariate regression modeling for real estate valuation with Flask serving.',
    skills: ['Python', 'Scikit-learn', 'Flask', 'NLP', 'Multivariate Regression'],
    githubUrl: 'https://github.com/vishalsukhwall/sms-spam-detection',
    liveUrl: 'https://sms-spam-detection-1-b9nj.onrender.com/',
  },
  {
    id: 'pawscan',
    title: 'PawScan (Dog vs Cat Vision AI)',
    category: 'AI / ML',
    description:
      'Deep learning computer vision application classifying pet breeds in real time using MobileNetV2 and VGG16 transfer learning, deployed with an optimized Flask inference endpoint under strict memory constraints.',
    skills: ['Python', 'TensorFlow', 'VGG16', 'MobileNetV2', 'Flask', 'Render'],
    githubUrl: 'https://github.com/vishalsukhwall/dog-vs-cat-classifier',
    liveUrl: 'https://dog-vs-cat-classifier-v58n.onrender.com',
  },
  {
    id: 'sales-revenue-bi',
    title: 'Sales & Revenue Intelligence Dashboard',
    category: 'Data & Analytics',
    description:
      'Comprehensive commercial analytics solution analyzing multi-region revenue trends, customer acquisition costs, and seasonal churn using automated SQL pipelines and Power BI executive dashboards.',
    skills: ['Power BI', 'SQL', 'Python', 'DAX', 'Data Modeling', 'Excel'],
    githubUrl: 'https://github.com/vishalsukhwall/sales-analytics-bi',
    driveUrl: 'https://drive.google.com/drive/folders/sample-analytics-deck',
  },
];

export const CERTIFICATES_DATA: CertificateItem[] = [
  {
    id: 'cert-simplilearn-data-analytics',
    title: 'Introduction to Data Analytics',
    issuer: 'Simplilearn SkillUp',
    issueDate: 'Sep 2026',
    category: 'Data & AI',
    credentialUrl: 'https://www.simplilearn.com/skillup-certificate',
    skills: ['Data Analytics', 'Statistical Analysis', 'Data Cleaning', 'Visualization'],
    description: 'Foundations of exploratory data analysis, data lifecycle pipelines, and quantitative decision-making frameworks.',
  },
  {
    id: 'cert-forage-deloitte',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (via Forage)',
    issueDate: 'Sep 2026',
    category: 'Data & AI',
    credentialUrl: 'https://www.theforage.com/simulations/deloitte',
    skills: ['Business Analytics', 'Forecasting', 'Executive Storytelling', 'Tableau'],
    description: 'Practical simulation analyzing forensic data sets, modeling client telemetry, and synthesizing executive BI dashboards.',
  },
  {
    id: 'cert-gcp-genai',
    title: 'Introduction to Generative AI',
    issuer: 'Google Cloud Skills Boost',
    issueDate: 'Aug 2026',
    category: 'Data & AI',
    credentialUrl: 'https://www.cloudskillsboost.google',
    skills: ['Generative AI', 'Large Language Models (LLMs)', 'Attention Mechanisms', 'Prompt Design'],
    description: 'Theoretical and applied foundations of generative models, LLM architectures, and Responsible AI principles.',
  },
  // {
  //   id: 'cert-ai-agent-mastery',
  //   title: 'From Prompts to Actions: AI Agent Mastery',
  //   issuer: 'AI Agent Certification Lab',
  //   issueDate: 'Apr 2026',
  //   category: 'Data & AI',
  //   credentialUrl: 'https://www.coursera.org',
  //   skills: ['Autonomous Agents', 'LangChain', 'Tool Calling', 'RAG Architectures'],
  //   description: 'Hands-on architectural certification covering multi-agent orchestration, tool routing, and memory persistence in LLMs.',
  // },
  // {
  //   id: 'cert-oracle-course',
  //   title: 'Oracle Database & Cloud Foundations',
  //   issuer: 'Oracle University',
  //   issueDate: '2026',
  //   category: 'Other',
  //   credentialUrl: 'https://education.oracle.com',
  //   skills: ['SQL Fundamentals', 'Relational Database Design', 'Cloud Infrastructure', 'PL/SQL'],
  //   description: 'Comprehensive curriculum evaluating relational database design, query optimization, and enterprise database administration.',
  // },
  {
    id: 'cert-aws-cloud',
    title: 'AWS Cloud Solutions Architecture Foundations',
    issuer: 'Amazon Web Services (AWS)',
    issueDate: '2025',
    category: 'Other',
    credentialUrl: 'https://aws.amazon.com/verification',
    skills: ['Cloud Architecture', 'IAM & Security', 'VPC Networking', 'Serverless'],
    description: 'Comprehensive evaluation of secure, scalable, and resilient distributed systems architecture on AWS.',
  },
];

export const RESUME_DATA: ResumeData = {
  summary:
    'Full-Stack Developer and AI / Data Builder with practical experience engineering responsive React/Next.js web platforms, Python machine learning pipelines, and executive Power BI dashboards. MCA candidate (2027) with a B.Sc. in Computer Science and hands-on internship experience at Kvanta Labs developing enterprise full-stack solutions.',
  experiences: [
    {
      role: 'Full-Stack Developer Intern',
      organization: 'Kvanta Labs, Udaipur',
      period: 'May 2026 – July 2026',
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
  projectHighlights: [
    {
      title: 'AARAMBHH',
      tag: 'Kvanta Labs Internship',
      description:
        'Full-stack enterprise application built with React, TypeScript, Node.js, and MongoDB featuring modular workflows.',
    },
    {
      title: 'CodeLens AI (IDE V2.5)',
      tag: 'AI Copilot & AST',
      description:
        'Static AST indexer and real-time Blast Radius risk simulator powered by Google Gemini 2.5 Flash.',
    },
    {
      title: 'FitPulse AI',
      tag: 'SaaS Platform',
      description:
        'Dynamic nutritional macro intelligence engine with portion scaling and responsive dark cyberpunk aesthetics.',
    },
    {
      title: 'AI Career Mentor (NEO-NEXUS)',
      tag: 'LLM & Streamlit',
      description:
        'Automated engineering resume critique and career roadmap generator leveraging Hugging Face LLM models.',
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
      title: 'Open Source Web & AI Project Contributor',
      description: 'Actively authoring and contributing to open-source developer toolkits, AST parsers, and machine learning utilities on GitHub.',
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
