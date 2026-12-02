import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lock,
  Shield,
  Wrench,
  X,
} from 'lucide-react';
import type { FeaturedProject, StatusItem } from '../../data/projects';
import { GitHubIcon } from '../visuals/BrandIcons';
import { ProjectDiagram } from '../visuals/ProjectDiagrams';

interface ProjectCaseStudyProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

const STATUS_BADGE: Record<StatusItem['status'], string> = {
  Implemented: 'border-emerald-400/35 bg-emerald-950/40 text-emerald-300',
  Foundation: 'border-sky-400/35 bg-sky-950/40 text-sky-300',
  Planned: 'border-amber-400/35 bg-amber-950/40 text-amber-300',
};

export function ProjectCaseStudy({ project, onClose }: ProjectCaseStudyProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-cyan-400/25 bg-[#070C14] p-5 shadow-2xl sm:p-8"
          >
            {/* Sticky Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800/90 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md border border-cyan-400/30 bg-cyan-950/40 px-2 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                    {project.code}
                  </span>
                  <span className="font-mono text-xs text-slate-400">{project.domain}</span>
                </div>
                <h3
                  id="case-study-title"
                  className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-slate-300">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-300 transition hover:border-cyan-400/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-7">
              {/* Illustrative Diagram */}
              <ProjectDiagram kind={project.diagram} />

              {/* Overview, Problem, Solution */}
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800/80 bg-[#0A111D]/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                    01 // Overview
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {project.overview}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-[#0A111D]/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                    02 // Problem Statement
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {project.problem}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-[#0A111D]/70 p-4">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-emerald-300">
                    03 // Proposed Solution
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Architecture & Implementation */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-300">
                    <Layers className="h-4 w-4" aria-hidden="true" />
                    Architecture Flow
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {project.architectureSummary.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-sky-300">
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                    Implementation Details
                  </div>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {project.implementationDetails.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Technologies & Cryptographic Primitives
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-700/80 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Security Considerations & Verified Outcomes */}
              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-xl border border-amber-400/20 bg-amber-950/10 p-5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-amber-300">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    Security Considerations & Boundaries
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {project.securityConsiderations.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <AlertTriangle
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-amber-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-emerald-400/20 bg-emerald-950/10 p-5">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-300">
                    <Shield className="h-4 w-4" aria-hidden="true" />
                    Verified Outcomes
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-300">
                    {project.verifiedOutcomes.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Implementation Status Matrix */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Verified Capability Status Matrix
                </p>
                <div className="mt-3 divide-y divide-slate-800/80 overflow-hidden rounded-xl border border-slate-800/80 bg-[#0A111D]/70">
                  {project.statusMatrix.map((row) => (
                    <div
                      key={row.capability}
                      className="flex flex-col justify-between gap-2 p-3.5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-sm font-medium text-slate-100">{row.capability}</p>
                        <p className="text-xs text-slate-400">{row.detail}</p>
                      </div>
                      <span
                        className={`w-fit shrink-0 rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${STATUS_BADGE[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Repository / Demo Footer */}
              <div className="flex flex-col justify-between gap-3 border-t border-slate-800/90 pt-5 sm:flex-row sm:items-center">
                <p className="font-mono text-xs text-slate-400">{project.repoStatusNote}</p>
                <div className="flex flex-wrap items-center gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/35 bg-cyan-400/10 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      Inspect Verified Repository
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-cyan-300"
                    >
                      Live Demo
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
