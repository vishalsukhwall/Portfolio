import React, { useState, useEffect, useMemo } from 'react';
import {
  Award,
  ShieldCheck,
  ExternalLink,
  Lock,
  Unlock,
  Plus,
  Trash2,
  Copy,
  Check,
  Key,
  Building2,
  X,
  RotateCcw,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import {
  CERTIFICATES_DATA,
  type CertificateCategory,
  type CertificateItem
} from '../data/portfolioData';

const STORAGE_KEY = 'portfolio_certificates_v3';
const OWNER_SESSION_KEY = 'portfolio_owner_session_v3';
const DEFAULT_PASSKEY = 'owner2026';

const CATEGORIES: CertificateCategory[] = ['All', 'Data & AI', 'Other'];

export const CertificatesSection: React.FC = () => {
  // Persistence state
  const [certificates, setCertificates] = useState<CertificateItem[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback
    }
    return CERTIFICATES_DATA;
  });

  // Filter & Pagination states
  const [selectedCategory, setSelectedCategory] = useState<CertificateCategory>('All');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  // Owner authentication state
  const [isOwner, setIsOwner] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(OWNER_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // UI Modal / Form states
  const [showPasskeyModal, setShowPasskeyModal] = useState<boolean>(false);
  const [passkeyInput, setPasskeyInput] = useState<string>('');
  const [passkeyError, setPasskeyError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState<boolean>(false);
  const [copiedJson, setCopiedJson] = useState<boolean>(false);

  // Form inputs
  const [title, setTitle] = useState<string>('');
  const [issuer, setIssuer] = useState<string>('');
  const [issueDate, setIssueDate] = useState<string>('');
  const [category, setCategory] = useState<'Data & AI' | 'Other'>('Data & AI');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [credentialUrl, setCredentialUrl] = useState<string>('');
  const [skillsInput, setSkillsInput] = useState<string>('');
  const [formError, setFormError] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(certificates));
    } catch (err) {
      console.error('Failed to save certificates to localStorage:', err);
    }
  }, [certificates]);

  // Filter certificates
  const filteredCertificates = useMemo(() => {
    if (selectedCategory === 'All') return certificates;
    return certificates.filter((c) => c.category === selectedCategory);
  }, [certificates, selectedCategory]);

  const visibleCertificates = isExpanded
    ? filteredCertificates
    : filteredCertificates.slice(0, 6);

  const hasMoreThanSix = filteredCertificates.length > 6;

  // Handle Owner Unlock
  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const expectedPasskey = import.meta.env.VITE_OWNER_KEY || DEFAULT_PASSKEY;

    if (passkeyInput.trim() === expectedPasskey.trim()) {
      setIsOwner(true);
      try {
        sessionStorage.setItem(OWNER_SESSION_KEY, 'true');
      } catch {
        // Ignore
      }
      setPasskeyError(null);
      setPasskeyInput('');
      setShowPasskeyModal(false);
    } else {
      setPasskeyError('Invalid security passkey. Access denied.');
    }
  };

  // Handle Owner Lock
  const handleLock = () => {
    setIsOwner(false);
    setShowAddForm(false);
    try {
      sessionStorage.removeItem(OWNER_SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  // Delete certificate
  const handleDelete = (id: string, certTitle: string) => {
    const confirmed = window.confirm(`Permanently remove "${certTitle}"?`);
    if (confirmed) {
      setCertificates((prev) => prev.filter((cert) => cert.id !== id));
    }
  };

  // Reset to default certificates
  const handleResetDefaults = () => {
    const confirmed = window.confirm(
      'Reset certificate catalog back to default verified credentials?'
    );
    if (confirmed) {
      setCertificates(CERTIFICATES_DATA);
    }
  };

  // Add new certificate
  const handleAddCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !issuer.trim() || !issueDate.trim()) {
      setFormError('Please fill in Title, Issuer, and Issue Date.');
      return;
    }

    const skillsArray = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newCert: CertificateItem = {
      id: `cert-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: title.trim(),
      issuer: issuer.trim(),
      issueDate: issueDate.trim(),
      category,
      imageUrl: imageUrl.trim() || undefined,
      credentialUrl: credentialUrl.trim() || undefined,
      skills: skillsArray.length > 0 ? skillsArray : undefined,
    };

    setCertificates((prev) => [newCert, ...prev]);

    // Reset Form
    setTitle('');
    setIssuer('');
    setIssueDate('');
    setCategory('Data & AI');
    setImageUrl('');
    setCredentialUrl('');
    setSkillsInput('');
    setFormError(null);
    setShowAddForm(false);
  };

  // Export JSON
  const handleExportJson = async () => {
    try {
      const jsonString = JSON.stringify(certificates, null, 2);
      await navigator.clipboard.writeText(jsonString);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2400);
    } catch (err) {
      console.error('Failed to copy JSON:', err);
    }
  };

  return (
    <section id="certificates" className="relative py-24 sm:py-32 px-6 md:px-10 bg-[#090909] overflow-hidden">
      {/* Background Ghost Watermark */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 select-none pointer-events-none z-0">
        <span className="ghost-watermark text-6xl sm:text-8xl lg:text-[11rem] font-black tracking-widest uppercase opacity-80 whitespace-nowrap">
          CERTIFICATES
        </span>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-12 sm:space-y-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.08]">
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#00a86b] uppercase tracking-widest block">
              Verified Qualifications
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Certificates &amp; Achievements
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base max-w-xl font-normal leading-relaxed">
              Verified credentials in Data Analytics, Generative AI, and Database Architecture from
              Google Cloud, Deloitte, Simplilearn, and Oracle.
            </p>
          </div>

          {/* Action Row: Subtle Owner Access vs Owner Toolbar */}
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
                  onClick={() => setShowAddForm((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#00a86b] text-white hover:bg-[#00925d] font-sans text-xs font-semibold transition-all shadow-sm"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{showAddForm ? 'Close Form' : 'Add Certificate'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-neutral-200 border border-white/10 text-xs font-mono transition-all"
                  title="Copy JSON array of all certificates to clipboard"
                >
                  {copiedJson ? (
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
                  onClick={handleResetDefaults}
                  className="p-1.5 rounded-xl text-neutral-400 hover:text-white hover:bg-white/[0.08] transition-colors"
                  title="Reset to default certificates"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleLock}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-neutral-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors text-xs font-mono"
                  title="Lock Owner Mode"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Lock</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Category Filter Pills (All / Data & AI / Other) */}
        <div className="flex items-center gap-2 p-1.5 w-fit rounded-2xl bg-[#111111] border border-white/[0.08]">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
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

        {/* Owner-Only: Add Certificate Collapsible Drawer */}
        {isOwner && showAddForm && (
          <div className="relative p-6 sm:p-8 rounded-3xl bg-[#151515] border border-[#00a86b]/40 shadow-2xl transition-all duration-300">
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Add New Credential</h3>
                  <p className="text-xs text-neutral-400 font-mono">
                    Changes persist in localStorage automatically.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formError && (
              <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-mono">
                {formError}
              </div>
            )}

            <form onSubmit={handleAddCertificate} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-medium text-neutral-300 uppercase tracking-wider">
                    Certificate Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Generative AI Literacy"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-medium text-neutral-300 uppercase tracking-wider">
                    Issuing Organization *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Google Cloud Skills Boost / Deloitte"
                    value={issuer}
                    onChange={(e) => setIssuer(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-medium text-neutral-300 uppercase tracking-wider">
                    Issue Date / Year *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sep 2026 or 2026"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-medium text-neutral-300 uppercase tracking-wider">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as 'Data & AI' | 'Other')}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#111111] border border-white/10 focus:border-[#00a86b]/60 text-sm text-white outline-none transition-all"
                  >
                    <option value="Data & AI">Data &amp; AI</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-medium text-neutral-300 uppercase tracking-wider">
                    Preview Image URL (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="Leave blank for clean placeholder frame"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono font-medium text-neutral-300 uppercase tracking-wider">
                    Credential / Verification URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://simplilearn.com/... or https://coursera.org/..."
                    value={credentialUrl}
                    onChange={(e) => setCredentialUrl(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-neutral-300 uppercase tracking-wider">
                  Skill Tags (Comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Data Analytics, Tableau, Generative AI"
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 rounded-xl text-xs font-medium text-neutral-400 hover:text-white bg-transparent hover:bg-white/[0.05] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-xs tracking-wide transition-all shadow-[0_0_20px_rgba(0,168,107,0.25)]"
                >
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Certificates Grid (#111111 Surface with Blank Space Placeholder frames) */}
        {filteredCertificates.length === 0 ? (
          <div className="text-center py-20 px-4 rounded-3xl bg-[#111111] border border-white/5 space-y-4">
            <Award className="w-10 h-10 mx-auto text-neutral-600" />
            <h3 className="text-lg font-bold text-neutral-400">
              No Certificates in &quot;{selectedCategory}&quot;
            </h3>
            <p className="text-sm text-neutral-500 max-w-sm mx-auto">
              {isOwner
                ? 'Your credentials list for this category is empty. Click "Add Certificate" or restore defaults.'
                : 'Verified certifications are being updated. Please check back shortly.'}
            </p>
            {isOwner && (
              <button
                type="button"
                onClick={handleResetDefaults}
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
                    <div className="w-full h-full rounded-2xl border border-dashed border-white/10 bg-[#191919] flex flex-col items-center justify-center p-4 text-center group-hover:border-[#00a86b]/30 transition-colors">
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

                  {/* Category Pill on top left */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-mono uppercase tracking-wider text-neutral-300 font-semibold">
                      {cert.category}
                    </span>
                  </div>

                  {/* Owner-Only: Delete button on top right */}
                  {isOwner && (
                    <div className="absolute top-4 right-4 z-10">
                      <button
                        type="button"
                        onClick={() => handleDelete(cert.id, cert.title)}
                        className="p-2 rounded-xl bg-black/80 backdrop-blur-md border border-rose-500/30 text-rose-400 hover:text-white hover:bg-rose-500/30 transition-all shadow-md"
                        title="Delete certificate"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Content Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                      <div className="flex items-center gap-1.5 truncate">
                        <Building2 className="w-3.5 h-3.5 text-[#00a86b] flex-shrink-0" />
                        <span className="truncate">{cert.issuer}</span>
                      </div>
                      <span className="text-[11px] text-neutral-500 flex-shrink-0">
                        {cert.issueDate}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-white transition-colors leading-snug line-clamp-2">
                      {cert.title}
                    </h3>

                    {cert.description && (
                      <p className="text-neutral-400 text-xs leading-relaxed line-clamp-2 font-normal">
                        {cert.description}
                      </p>
                    )}

                    {/* Skill tags */}
                    {cert.skills && cert.skills.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.skills.slice(0, 3).map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-0.5 rounded-md text-[10px] font-mono text-neutral-300 bg-white/[0.03] border border-white/[0.06]"
                          >
                            {skill}
                          </span>
                        ))}
                        {cert.skills.length > 3 && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-mono text-neutral-400 bg-white/[0.02]">
                            +{cert.skills.length - 3}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Card Footer: Verified Status + View Certificate Link */}
                  <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified</span>
                    </div>

                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-[#00a86b] hover:text-white border border-white/[0.08] text-xs font-mono font-medium text-neutral-300 transition-all group/link"
                      >
                        <span>View Certificate</span>
                        <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    ) : (
                      <span className="text-[11px] font-mono text-neutral-500">Record on file</span>
                    )}
                  </div>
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
                  ? 'Show Less Certificates'
                  : `See More Certificates (${filteredCertificates.length - 6} more)`}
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

      {/* Subtle Passkey Dialog (Owner Login) */}
      {showPasskeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setShowPasskeyModal(false)}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />

          <div className="relative w-full max-w-sm rounded-3xl bg-[#111111] border border-white/10 p-6 sm:p-7 shadow-2xl space-y-5 z-10">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#00a86b]/10 border border-[#00a86b]/20 flex items-center justify-center text-[#00a86b]">
                  <Lock className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Owner Access</h3>
                  <p className="text-xs text-neutral-400 font-mono">Authenticate to manage credentials</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowPasskeyModal(false)}
                className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {passkeyError && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-mono">
                {passkeyError}
              </div>
            )}

            <form onSubmit={handleUnlock} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-mono font-medium text-neutral-400 uppercase tracking-wider">
                  Security Passkey
                </label>
                <input
                  type="password"
                  autoFocus
                  required
                  placeholder="Enter passkey (default: owner2026)"
                  value={passkeyInput}
                  onChange={(e) => setPasskeyInput(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 focus:border-[#00a86b]/60 focus:bg-white/[0.06] text-sm text-white placeholder-neutral-500 outline-none transition-all font-mono"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setShowPasskeyModal(false)}
                  className="px-3.5 py-2 rounded-xl text-xs font-medium text-neutral-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#00a86b] hover:bg-[#00925d] text-white font-bold text-xs tracking-wide transition-all shadow-md"
                >
                  Unlock Access
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

export default CertificatesSection;
