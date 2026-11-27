import React, { useState, useMemo } from 'react';
import {
  Code2,
  Layers,
  Database,
  Brain,
  Wrench,
  Sparkles,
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
  Table,
  LineChart,
  PieChart,
  BarChart3,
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
  Cloud,
  Cpu
} from 'lucide-react';
import {
  SKILL_GROUPS,
  type SkillCategory,
  type SkillGroup
} from '../data/portfolioData';

const CATEGORIES: SkillCategory[] = [
  'All',
  'AI & Automation / ML',
  'CS Core & Languages',
  'Frontend Ecosystem',
  'Backend & Data / BI',
  'Developer & Cloud Tools',
];

const GitHubIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
);

const getSkillIcon = (skillName: string): React.ReactNode => {
  switch (skillName) {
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

const iconMap: Record<SkillGroup['icon'], React.ReactNode> = {
  brain: <Brain className="w-5 h-5 stroke-[1.75]" />,
  code: <Code2 className="w-5 h-5 stroke-[1.75]" />,
  layers: <Layers className="w-5 h-5 stroke-[1.75]" />,
  database: <Database className="w-5 h-5 stroke-[1.75]" />,
  wrench: <Wrench className="w-5 h-5 stroke-[1.75]" />,
};

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All');

  const filteredGroups = useMemo(() => {
    if (selectedCategory === 'All') return SKILL_GROUPS;
    return SKILL_GROUPS.filter((group) => group.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="skills" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
      {/* Background Ghost Watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
        <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
          SKILLS
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
              Technical Competencies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Technical Skills
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
              Curated across full-stack engineering, agentic AI/LLM architectures, core computer science, and enterprise data analytics.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#00a86b]/10 border border-[#00a86b]/20 text-xs font-mono text-[#00a86b]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>200+ LeetCode DSA · Full-Stack · MLOps &amp; GenAI</span>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 p-1.5 w-fit max-w-full overflow-x-auto rounded-2xl bg-[#111111] border border-white/[0.08] scrollbar-none">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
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

        {/* Structured Skill Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {filteredGroups.map((group) => {
            const isWideCard =
              selectedCategory === 'All' &&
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
                        {iconMap[group.icon]}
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
                  <span>{group.skills.length} technologies curated</span>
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
  );
};

export default SkillsSection;
