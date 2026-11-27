import React, { useState } from 'react';
import {
  Mail,
  MapPin,
  Send,
  Phone,
  CheckCircle2,
  Clock,
  Sparkles
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './common/Icons';
import { PROFILE_DATA } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [subject, setSubject] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setIsSubmitting(true);

    // Simulate reliable dispatch & feedback
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');

      setTimeout(() => setIsSubmitted(false), 6000);
    }, 700);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
      {/* Background Ghost Watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
        <span className="ghost-watermark text-7xl sm:text-9xl lg:text-[12rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
          CONTACT
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-16">
        {/* Section Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
            Start a Conversation
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Get In Touch
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
            Have a project in mind, need technical leadership, or want to collaborate on AI/full-stack
            systems? Send a direct message or reach out via email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Info & Socials (#111111 Surface) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#111111] border border-white/[0.08] p-8 space-y-6 shadow-xl">
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">Contact Information</h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-normal">
                  Open to full-time engineering roles, technical advisory, and high-impact enterprise
                  consulting.
                </p>
              </div>

              <div className="space-y-4 pt-2">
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

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider block">
                      Phone / WhatsApp
                    </span>
                    <span className="text-sm font-medium text-white">
                      {PROFILE_DATA.phone}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider block">
                      Location
                    </span>
                    <span className="text-sm font-medium text-white">
                      {PROFILE_DATA.location}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b] flex-shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-neutral-500 uppercase tracking-wider block">
                      Response Time
                    </span>
                    <span className="text-sm font-medium text-neutral-300">
                      Within 24 Hours
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/[0.08] space-y-3">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-wider block">
                  Connect on Socials
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={PROFILE_DATA.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-neutral-300 hover:text-white transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PROFILE_DATA.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-neutral-300 hover:text-[#00a86b] transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Dark Contact Form (#111111 Surface) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#111111] border border-white/[0.08] p-8 sm:p-10 shadow-2xl relative">
              <div className="space-y-2 mb-6">
                <h3 className="text-xl font-bold text-white">Send a Message</h3>
                <p className="text-xs sm:text-sm text-neutral-400 font-normal">
                  Fill in your details below and I&apos;ll get back to you promptly.
                </p>
              </div>

              {isSubmitted && (
                <div className="mb-6 p-4 rounded-2xl bg-[#00a86b]/15 border border-[#00a86b]/30 text-white flex items-center gap-3 text-sm animate-in fade-in duration-300">
                  <CheckCircle2 className="w-5 h-5 text-[#00a86b] flex-shrink-0" />
                  <span>
                    Thank you! Your message has been received. I will reach out to you shortly.
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Connor"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#151515] border border-white/10 focus:border-[#00a86b]/60 focus:bg-[#181818] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider">
                      Your Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. sarah@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-[#151515] border border-white/10 focus:border-[#00a86b]/60 focus:bg-[#181818] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider">
                    Subject (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Project Inquiry / Advisory Role"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#151515] border border-white/10 focus:border-[#00a86b]/60 focus:bg-[#181818] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-neutral-300 uppercase tracking-wider">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project, goals, or role..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-[#151515] border border-white/10 focus:border-[#00a86b]/60 focus:bg-[#181818] text-sm text-white placeholder-neutral-500 outline-none transition-all resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-sm transition-all duration-200 shadow-[0_0_20px_rgba(0,168,107,0.25)] hover:scale-105 active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                  >
                    {isSubmitting ? (
                      <>
                        <Sparkles className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
