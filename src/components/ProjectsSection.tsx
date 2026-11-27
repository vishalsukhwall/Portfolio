import React, { useState, useMemo } from 'react';
import {
  ExternalLink,
  HardDrive,
  Search,
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  X,
  Code2
} from 'lucide-react';
import { GitHubIcon } from './common/Icons';
import {
  PROJECTS_DATA,
  type ProjectCategory,
  type ProjectItem
} from '../data/portfolioData';

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'AI / ML', 'Data & Analytics'];

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [skillSearch, setSkillSearch] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Filter projects based on category and skill query
  const filteredProjects = useMemo(() => {
    return PROJECTS_DATA.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!skillSearch.trim()) return true;

      const query = skillSearch.toLowerCase().trim();
      const inSkills = project.skills.some((skill) =>
        skill.toLowerCase().includes(query)
      );
      const inTitle = project.title.toLowerCase().includes(query);
      const inDesc = project.description.toLowerCase().includes(query);

      return inSkills || inTitle || inDesc;
    });
  }, [selectedCategory, skillSearch]);

  const visibleProjects = isExpanded
    ? filteredProjects
    : filteredProjects.slice(0, 6);

  const hasMoreThanSix = filteredProjects.length > 6;

  return (
    <section id="projects" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
      {/* Background Ghost Watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
        <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
          PROJECTS
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
              Portfolio Work
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Featured Projects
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

        {/* Filter Controls: Category Pills & Search Input */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-2 rounded-2xl bg-[#111111] border border-white/[0.08]">
          {/* Category Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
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

          {/* Search by Skill Input */}
          <div className="relative flex-1 lg:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Filter by skill (e.g. React, SQL, Python...)"
              value={skillSearch}
              onChange={(e) => setSkillSearch(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-xs sm:text-sm text-white placeholder-neutral-500 outline-none transition-all font-sans"
            />
            {skillSearch && (
              <button
                type="button"
                onClick={() => setSkillSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-white"
                title="Clear filter"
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
            <h3 className="text-lg font-bold text-neutral-300">
              No matching projects found
            </h3>
            <p className="text-sm text-neutral-500 max-w-sm mx-auto">
              No projects match the search &quot;{skillSearch}&quot; under &quot;{selectedCategory}&quot;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSkillSearch('');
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
                {/* Subtle top emerald hairline accent */}
                <div className="absolute top-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-[#00a86b]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="space-y-4">
                  {/* Category Pill Tag & Highlight */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono uppercase tracking-wider text-neutral-300 font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00a86b] animate-pulse" />
                      {project.category}
                    </span>

                    {project.highlightTag ? (
                      <span className="text-[10px] font-mono text-[#00a86b] uppercase font-semibold">
                        ★ {project.highlightTag}
                      </span>
                    ) : project.featured ? (
                      <span className="text-[10px] font-mono text-[#00a86b] uppercase font-semibold">
                        ★ Featured
                      </span>
                    ) : null}
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-white transition-colors leading-snug">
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

                {/* Card Action Buttons: Conditional Rendering */}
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
                      <span>GitHub</span>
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

        {/* See More / Show Less Button */}
        {hasMoreThanSix && (
          <div className="flex justify-center pt-4">
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#111111] hover:bg-[#151515] border border-white/10 hover:border-[#00a86b]/40 text-neutral-200 hover:text-white font-mono text-xs font-semibold transition-all duration-300 shadow-md group"
            >
              <span>
                {isExpanded
                  ? 'Show Less Projects'
                  : `See More Projects (${filteredProjects.length - 6} more)`}
              </span>
              {isExpanded ? (
                <ChevronUp className="w-4 h-4 text-[#00a86b] transition-transform group-hover:-translate-y-0.5" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#00a86b] transition-transform group-hover:translate-y-0.5" />
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
