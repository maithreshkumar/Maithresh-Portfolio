import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Eye, FileDown, FileText, ExternalLink, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROFILE, RESUME_SUMMARY } from '../../data/profile';

export function ResumeSection() {
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  useEffect(() => {
    if (!showPdfPreview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowPdfPreview(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [showPdfPreview]);

  return (
    <section id="resume" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              07 // Resume & Credentials
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Structured for recruiters, technical leads, and ATS review.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Verified copy of my current resume paired with a clean, scannable web view and
              in-browser PDF preview.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPdfPreview(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0A111D]/90 px-4 py-2.5 text-xs font-semibold text-slate-100 transition hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <Eye className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              Preview Verified PDF
            </button>

            <a
              href={PROFILE.resumePdfPath}
              download="Maithresh-Kumar-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-2.5 text-xs font-semibold text-slate-950 shadow-[0_0_24px_-6px_rgba(34,211,238,0.55)] transition hover:bg-cyan-300"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download Resume (PDF)
            </a>
          </div>
        </div>

        {/* Clean, ATS-Readable Professional Resume Sheet */}
        <div className="mt-8 rounded-2xl border border-slate-800/90 bg-[#080D16]/95 p-6 shadow-2xl sm:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                {PROFILE.formalName}
              </h3>
              <p className="mt-1 text-sm font-medium text-cyan-300">
                Cybersecurity Undergraduate · {PROFILE.location}
              </p>
            </div>
            <div className="space-y-1 text-left font-mono text-xs text-slate-300 sm:text-right">
              <p>{PROFILE.email}</p>
              <p>github.com/{PROFILE.githubHandle}</p>
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  Education
                </h4>
                <div className="mt-2.5 rounded-xl border border-slate-800/80 bg-[#0B121F] p-4">
                  <p className="text-sm font-semibold text-white">{PROFILE.education.degree}</p>
                  <p className="mt-0.5 text-xs text-slate-300">{PROFILE.education.institution}</p>
                  <p className="mt-1 font-mono text-xs text-slate-400">
                    {PROFILE.education.period}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  Technical Skills
                </h4>
                <div className="mt-2.5 space-y-3">
                  {RESUME_SUMMARY.skills.map((group) => (
                    <div
                      key={group.group}
                      className="rounded-xl border border-slate-800/80 bg-[#0B121F] p-3.5"
                    >
                      <p className="text-xs font-semibold text-slate-200">{group.group}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">
                        {group.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                  Verified Certifications
                </h4>
                <ul className="mt-2.5 space-y-2 text-xs text-slate-300">
                  <li className="rounded-lg border border-slate-800/80 bg-[#0B121F] px-3.5 py-2.5">
                    Cisco Networking Academy — Introduction to Cybersecurity
                  </li>
                  <li className="rounded-lg border border-slate-800/80 bg-[#0B121F] px-3.5 py-2.5">
                    Cisco Networking Academy — Introduction to Packet Tracer
                  </li>
                  <li className="rounded-lg border border-slate-800/80 bg-[#0B121F] px-3.5 py-2.5">
                    FutureSkills Prime / NASSCOM — Exploratory Data Analysis (Gold, Sep 2026)
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-300">
                Resume Project Highlights
              </h4>
              <ul className="mt-3 divide-y divide-slate-800/75 rounded-xl border border-slate-800/80 bg-[#0B121F]">
                {RESUME_SUMMARY.resumeProjects.map((entry) => {
                  const [name, desc] = entry.split(' — ');
                  return (
                    <li key={name} className="p-3.5">
                      <p className="text-sm font-semibold text-slate-100">{name}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{desc}</p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Modal PDF Previewer rendered via Portal above fixed navbar */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {showPdfPreview && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Verified Resume PDF Preview"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowPdfPreview(false)}
                className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
              >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-cyan-400/25 bg-[#080E18] p-4 shadow-2xl"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Maithresh-Kumar-Resume.pdf (Verified Source)
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.resumePdfPath}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                  >
                    Open in tab
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.resumePdfPath}
                    download="Maithresh-Kumar-Resume.pdf"
                    className="inline-flex items-center gap-1 rounded-lg bg-cyan-400 px-3 py-1.5 font-mono text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
                  >
                    <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowPdfPreview(false)}
                    aria-label="Close PDF preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <iframe
                src={PROFILE.resumePdfPath}
                title="S. Maithresh Kumar Verified Resume PDF"
                className="min-h-0 flex-1 rounded-xl border border-slate-800 bg-white"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
