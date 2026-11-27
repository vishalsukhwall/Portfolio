import React from 'react';
import { User, Download, Sparkles, CheckCircle2 } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const handleDownloadCV = () => {
    const el = document.getElementById('resume');
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-20 sm:py-28 px-6 md:px-10 bg-[#090909] text-neutral-100">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Blank Portrait Photo Placeholder Frame (Blank Space Rule) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[360px] aspect-[4/5] rounded-3xl bg-[#141414] border-2 border-dashed border-white/15 p-4 flex flex-col items-center justify-center text-center group hover:border-[#00a86b]/40 transition-colors duration-300 shadow-2xl">
              <div className="w-full h-full rounded-2xl bg-[#1a1a1a]/50 border border-white/[0.04] flex flex-col items-center justify-center p-6 space-y-4">
                <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-neutral-500 group-hover:text-[#00a86b] transition-colors">
                  <User className="w-10 h-10 stroke-[1.25]" />
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-mono font-bold text-white tracking-wider uppercase">
                    Portrait Space
                  </p>
                  <p className="text-xs text-neutral-500 max-w-[200px] leading-relaxed">
                    Reserved for your profile or secondary portrait photo
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-neutral-400">
                  <Sparkles className="w-3 h-3 text-[#00a86b]" />
                  <span>Insert Your Photo Here</span>
                </div>
              </div>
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

            {/* 2x2 Metadata Grid */}
            <div className="pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6 py-6 border-y border-white/[0.08]">
                {PROFILE_DATA.aboutMeta.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <span className="text-xs font-mono text-neutral-500 uppercase tracking-wider block">
                      {item.label}:
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-white block">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Value Points */}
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

            {/* Emerald Download CV CTA Button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={handleDownloadCV}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(0,168,107,0.25)] hover:scale-105 active:scale-95"
              >
                <Download className="w-4 h-4" />
                <span>Download CV / Resume</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
