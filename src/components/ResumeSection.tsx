import React, { useState } from 'react';
import {
  FileText,
  Download,
  Briefcase,
  GraduationCap,
  Award,
  Cpu,
  FolderGit2,
  Mail,
  MapPin,
  Eye,
  Printer,
  X,
  CheckCircle2
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './common/Icons';
import { RESUME_DATA, PROFILE_DATA } from '../data/portfolioData';

export const ResumeSection: React.FC = () => {
  const [showPreviewModal, setShowPreviewModal] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Vishal_Sukhwal_Resume.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="resume" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
      {/* Background Ghost Watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
        <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
          RESUME
        </span>
      </div>

      <div className="max-w-5xl mx-auto relative z-10 space-y-12 sm:space-y-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
              Curriculum Vitae
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Interactive Resume
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
              Complete professional record covering full-stack software development, AI systems
              architecture, engineering milestones, and education.
            </p>
          </div>

          {/* Quick Header Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPreviewModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-medium text-neutral-300 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 transition-all shadow-sm"
            >
              <Eye className="w-3.5 h-3.5 text-[#00a86b]" />
              <span>View Fullscreen</span>
            </button>

            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-sans text-xs font-bold transition-all shadow-[0_0_20px_rgba(0,168,107,0.25)] hover:scale-105 active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloadSuccess ? 'Downloaded!' : 'Download Resume (PDF)'}</span>
            </button>
          </div>
        </div>

        {/* ── Structured Dark Editorial Resume Sheet (#111111 Surface) ── */}
        <div className="relative rounded-3xl bg-[#111111] border border-white/[0.08] p-8 sm:p-12 lg:p-14 shadow-2xl space-y-12">
          {/* Top Emerald Hairline Gradient Accent */}
          <div className="absolute top-0 left-12 right-12 h-[1px] bg-gradient-to-r from-transparent via-[#00a86b]/40 to-transparent" />

          {/* 1. Header & Profile Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pb-10 border-b border-white/[0.08]">
            {/* Left Column: Personal info */}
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
                  <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                  <span>{PROFILE_DATA.location}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-neutral-500" />
                  <a
                    href={`mailto:${PROFILE_DATA.email}`}
                    className="hover:text-[#00a86b] transition-colors"
                  >
                    {PROFILE_DATA.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Professional Summary Box (#151515 Surface) */}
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

          {/* 2. Experience Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                <Briefcase className="w-4 h-4" />
              </div>
              <h4 className="text-xl font-bold text-white tracking-wide">
                Work Experience
              </h4>
            </div>

            <div className="space-y-8 pl-4 border-l border-white/[0.08]">
              {RESUME_DATA.experiences.map((exp, index) => (
                <div key={exp.role} className="relative pl-6 space-y-2.5">
                  {/* Timeline Node Dot */}
                  <div
                    className={`absolute -left-[21px] top-1.5 w-3 h-3 rounded-full border-4 border-[#111111] ${
                      index === 0 ? 'bg-[#00a86b]' : 'bg-neutral-600'
                    }`}
                  />
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <div>
                      <h5 className="text-base sm:text-lg font-bold text-white">
                        {exp.role}
                      </h5>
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

          {/* 3. Education Section */}
          <div className="space-y-6 pt-4 border-t border-white/[0.08]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                <GraduationCap className="w-4 h-4" />
              </div>
              <h4 className="text-xl font-bold text-white tracking-wide">
                Education
              </h4>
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
                    <p className="text-xs font-mono text-[#00a86b] pt-1">
                      {edu.coursework}
                    </p>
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

          {/* 4. Highlighted Projects Section */}
          <div className="space-y-6 pt-4 border-t border-white/[0.08]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                <FolderGit2 className="w-4 h-4" />
              </div>
              <h4 className="text-xl font-bold text-white tracking-wide">
                Key Project Highlights
              </h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {RESUME_DATA.projectHighlights.map((proj) => (
                <div
                  key={proj.title}
                  className="p-5 rounded-2xl bg-[#151515] border border-white/[0.06] space-y-2"
                >
                  <span className="text-[10px] font-mono font-bold text-[#00a86b] uppercase tracking-wider block">
                    {proj.tag}
                  </span>
                  <h5 className="text-sm font-bold text-white">{proj.title}</h5>
                  <p className="text-xs text-neutral-400 leading-relaxed font-normal">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 5. Key Achievements & Honors */}
          <div className="space-y-6 pt-4 border-t border-white/[0.08]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                <Award className="w-4 h-4" />
              </div>
              <h4 className="text-xl font-bold text-white tracking-wide">
                Honors &amp; Milestones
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

          {/* 6. Technical Skills Matrix */}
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

          {/* 7. Bottom Action Buttons Bar */}
          <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-xs tracking-wide transition-all shadow-[0_0_20px_rgba(0,168,107,0.25)] hover:scale-105 active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>{downloadSuccess ? 'Downloaded!' : 'Download Resume (PDF)'}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowPreviewModal(true)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white text-xs font-mono font-semibold transition-all"
              >
                <Eye className="w-4 h-4 text-[#00a86b]" />
                <span>View Resume</span>
              </button>
            </div>

            {/* Profile Quick Links */}
            <div className="flex items-center gap-3">
              <a
                href={PROFILE_DATA.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-white transition-colors"
                title="GitHub Profile"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>

              <a
                href={PROFILE_DATA.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-white transition-colors"
                title="LinkedIn Profile"
              >
                <LinkedInIcon className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-[#00a86b] transition-colors"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Interactive Resume Preview Modal */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6">
          <div
            onClick={() => setShowPreviewModal(false)}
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
                  onClick={handlePrint}
                  className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                  title="Print Document"
                >
                  <Printer className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleDownload}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowPreviewModal(false)}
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
                  Full-Stack Developer &amp; AI / Data Builder · {PROFILE_DATA.email} · {PROFILE_DATA.location}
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
                        <span>{exp.role} – {exp.organization}</span>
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
                  {RESUME_DATA.skillsMatrix.languages.join(' · ')} · {RESUME_DATA.skillsMatrix.frontendFullStack.join(' · ')} · {RESUME_DATA.skillsMatrix.aiMlGenAi.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ResumeSection;
