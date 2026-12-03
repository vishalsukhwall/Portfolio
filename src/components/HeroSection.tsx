import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, ArrowRight, User, Sparkles } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';

export const HeroSection: React.FC = () => {
  const [roleIndex, setRoleIndex] = useState<number>(0);
  const [displayedText, setDisplayedText] = useState<string>('');
  const [isDeleting, setIsDeleting] = useState<boolean>(false);

  // Typewriter rotating effect
  useEffect(() => {
    const currentFullRole = PROFILE_DATA.roles[roleIndex];
    let typingSpeed = isDeleting ? 40 : 90;

    if (!isDeleting && displayedText === currentFullRole) {
      const timeout = setTimeout(() => setIsDeleting(true), 1800);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % PROFILE_DATA.roles.length);
      return;
    }

    const timer = setTimeout(() => {
      setDisplayedText((prev) =>
        isDeleting
          ? currentFullRole.substring(0, prev.length - 1)
          : currentFullRole.substring(0, prev.length + 1)
      );
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-28 md:pt-36 pb-12 px-6 md:px-10">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Main Hero Card Container (#151515 Surface) */}
        <div className="relative rounded-3xl bg-[#151515] border border-white/[0.08] p-8 sm:p-12 lg:p-16 overflow-hidden shadow-2xl">
          {/* Subtle Ambient Emerald Accent Glow */}
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#00a86b]/[0.08] rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#00a86b]/[0.05] rounded-full blur-[140px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
            {/* Left Column: Greeting, Rotating Role, Tagline, CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-neutral-300">
                <span className="w-2 h-2 rounded-full bg-[#00a86b] animate-pulse flex-shrink-0" />
                <span>{PROFILE_DATA.status}</span>
              </div>

              <div className="space-y-4">
                <div className="inline-block">
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] font-black text-white tracking-tight flex items-center gap-2 sm:gap-3 flex-wrap">
                    <span className="text-neutral-200">Hi, myself</span>
                    <span className="text-[#00a86b] relative inline-block underline decoration-[#00a86b]/40 underline-offset-8 decoration-2">
                      Vishal
                    </span>
                  </h2>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-[1.2] min-h-[3.5rem] sm:min-h-[4.25rem] flex items-center flex-wrap">
                  <span>I am&nbsp;</span>
                  <span className="text-[#00a86b] relative inline-block">
                    {displayedText}
                    <span className="inline-block w-[3px] sm:w-[4px] h-[0.9em] bg-[#00a86b] ml-1.5 animate-pulse align-middle" />
                  </span>
                </h1>

                <p className="text-xl sm:text-2xl text-neutral-300 font-serif italic font-normal pt-1">
                  &ldquo;{PROFILE_DATA.tagline}&rdquo;
                </p>
              </div>

              <p className="text-neutral-400 text-sm sm:text-base leading-relaxed max-w-lg font-normal">
                {PROFILE_DATA.bio}
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-semibold text-sm transition-all duration-200 shadow-[0_0_25px_rgba(0,168,107,0.3)] hover:scale-105 active:scale-95"
                >
                  <span>Contact Me</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-mono text-xs font-semibold transition-all duration-200"
                >
                  <span>Explore Projects</span>
                </button>
              </div>
            </div>

            {/* Right Column: Clean Blank Photo Placeholder Frame (Blank Space Rule) */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] aspect-[4/5] rounded-3xl bg-[#141414] border-2 border-dashed border-white/15 p-4 flex flex-col items-center justify-center text-center group hover:border-[#00a86b]/40 transition-colors duration-300 shadow-xl">
                <div className="w-full h-full rounded-2xl bg-[#1a1a1a]/60 border border-white/[0.04] flex flex-col items-center justify-center p-6 space-y-4">
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-neutral-500 group-hover:text-[#00a86b] transition-colors">
                    <User className="w-10 h-10 stroke-[1.25]" />
                  </div>

                  <div className="space-y-1">
                    <p className="text-sm font-mono font-bold text-white tracking-wider uppercase">
                      Photo Space
                    </p>
                    <p className="text-xs text-neutral-500 max-w-[200px] leading-relaxed">
                      Reserved frame for your hero portrait photo (e.g. <code>/profile.jpg</code>)
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-neutral-400">
                    <Sparkles className="w-3 h-3 text-[#00a86b]" />
                    <span>Portrait Frame: 400 × 500 px</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Horizontal 3-Column Info Bar (#111111 Surface) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 rounded-2xl bg-[#111111] border border-white/[0.08] overflow-hidden divide-y md:divide-y-0 md:divide-x divide-white/[0.08] shadow-lg">
          {/* Email Info */}
          <div className="p-6 flex items-center gap-4 hover:bg-white/[0.01] transition-colors">
            <div className="w-11 h-11 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="truncate">
              <p className="text-[11px] font-mono font-medium text-neutral-500 uppercase tracking-wider">
                Email
              </p>
              <a
                href={`mailto:${PROFILE_DATA.email}`}
                className="text-sm font-medium text-white hover:text-[#00a86b] transition-colors truncate block"
              >
                {PROFILE_DATA.email}
              </a>
            </div>
          </div>

          {/* Phone Info */}
          <div className="p-6 flex items-center gap-4 hover:bg-white/[0.01] transition-colors">
            <div className="w-11 h-11 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0">
              <Phone className="w-5 h-5" />
            </div>
            <div className="truncate">
              <p className="text-[11px] font-mono font-medium text-neutral-500 uppercase tracking-wider">
                Phone
              </p>
              <p className="text-sm font-medium text-white truncate">
                {PROFILE_DATA.phone}
              </p>
            </div>
          </div>

          {/* Location Info */}
          <div className="p-6 flex items-center gap-4 hover:bg-white/[0.01] transition-colors">
            <div className="w-11 h-11 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div className="truncate">
              <p className="text-[11px] font-mono font-medium text-neutral-500 uppercase tracking-wider">
                Location
              </p>
              <p className="text-sm font-medium text-white truncate">
                {PROFILE_DATA.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
