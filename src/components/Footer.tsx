import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PROFILE_DATA } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './common/Icons';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (href: string) => {
    const targetId = href.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0a0a0a] border-t border-white/[0.08] py-12 px-6 md:px-10 text-neutral-400">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand */}
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-6 text-center sm:text-left">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="flex items-center gap-1 text-lg font-bold tracking-tight text-white"
          >
            <span className="font-serif tracking-wider text-xl">VISHAL</span>
            <span className="text-[#00a86b] text-2xl leading-none">.</span>
          </a>
          <span className="text-xs font-mono text-neutral-500">
            © 2026 {PROFILE_DATA.name}. All rights reserved.
          </span>
        </div>

        {/* Quick Nav Links */}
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

        {/* Socials & Back To Top */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE_DATA.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-white transition-colors"
            title="GitHub"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>

          <a
            href={PROFILE_DATA.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-400 hover:text-[#00a86b] transition-colors"
            title="LinkedIn"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 p-2 px-3 rounded-xl bg-white/[0.04] hover:bg-[#00a86b] text-neutral-300 hover:text-white border border-white/10 text-xs font-mono transition-all"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline">Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
