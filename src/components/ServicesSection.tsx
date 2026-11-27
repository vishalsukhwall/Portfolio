import React from 'react';
import {
  Code2,
  Brain,
  BarChart3,
  Cloud,
  Layers,
  Wrench,
  ArrowRight
} from 'lucide-react';
import { SERVICES_DATA, type ServiceItem } from '../data/portfolioData';

const iconMap: Record<ServiceItem['icon'], React.ReactNode> = {
  code: <Code2 className="w-6 h-6 stroke-[1.75]" />,
  brain: <Brain className="w-6 h-6 stroke-[1.75]" />,
  barChart: <BarChart3 className="w-6 h-6 stroke-[1.75]" />,
  cloud: <Cloud className="w-6 h-6 stroke-[1.75]" />,
  layers: <Layers className="w-6 h-6 stroke-[1.75]" />,
  wrench: <Wrench className="w-6 h-6 stroke-[1.75]" />
};

export const ServicesSection: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
      {/* Background Ghost Watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
        <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
          SERVICES
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-16">
        {/* Section Header */}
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

        {/* 3-Column Responsive Grid of Service Cards (#111111 Surface) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="group relative rounded-3xl bg-[#111111] hover:bg-[#151515] border border-white/[0.08] hover:border-[#00a86b]/40 p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]"
            >
              {/* Subtle top emerald hairline accent */}
              <div className="absolute top-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-[#00a86b]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="space-y-5">
                {/* Emerald Outline Icon Box */}
                <div className="w-14 h-14 rounded-2xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] group-hover:scale-110 group-hover:bg-[#00a86b] group-hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(0,168,107,0.15)]">
                  {iconMap[service.icon]}
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xl font-bold text-white group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed font-normal">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Bottom Subtle Link Indicator */}
              <div className="pt-6 mt-6 border-t border-white/[0.06] flex items-center justify-between">
                <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider">
                  Enterprise Ready
                </span>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-1 text-xs font-mono font-medium text-neutral-400 group-hover:text-[#00a86b] transition-colors"
                >
                  <span>Discuss</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
