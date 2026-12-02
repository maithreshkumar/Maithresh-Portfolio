import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BookOpenCheck, ChevronDown, ExternalLink } from 'lucide-react';
import {
  ADDITIONAL_PROJECTS,
  FEATURED_PROJECTS,
  type FeaturedProject,
} from '../../data/projects';
import { GitHubIcon } from '../visuals/BrandIcons';
import { ProjectDiagram } from '../visuals/ProjectDiagrams';
import { ProjectCaseStudy } from './ProjectCaseStudy';

export function ProjectsSection() {
  const prefersReduced = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="projects" className="relative z-10 border-t border-slate-900/90 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              03 // Featured Case Studies
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Engineered security systems with explicit architecture and verified boundaries.
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs text-slate-400">
            Select any system to expand technical notes inline or open its complete case study.
            All visuals are original architectural diagrams.
          </p>
        </div>

        {/* Alternating Asymmetric Editorial Case-Study Rows */}
        <div className="mt-14 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {FEATURED_PROJECTS.map((project, index) => {
            const reversed = index % 2 === 1;
            const isExpanded = expandedId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="grid gap-8 py-12 lg:grid-cols-12 lg:items-center lg:gap-10"
              >
                {/* Diagram Column */}
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <ProjectDiagram kind={project.diagram} />
                </div>

                {/* Narrative Column */}
                <div className={`space-y-4 lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-cyan-300">
                      0{index + 1} / {project.code}
                    </span>
                    <span className="text-slate-700" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-xs text-slate-400">{project.domain}</span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>
                  <p className="text-sm font-medium text-sky-200/90">{project.subtitle}</p>
                  <p className="text-sm leading-relaxed text-slate-300">{project.overview}</p>

                  {/* Progressive Disclosure Inline Architecture Preview */}
                  <div className="border-l-2 border-cyan-400/40 pl-3.5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                      Verified Outcome
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {project.verifiedOutcomes[0]}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-slate-800 bg-[#090F1A] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {isExpanded && (
                    <div className="space-y-2.5 rounded-xl border border-slate-800 bg-[#070B13] p-4 text-xs text-slate-300">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-amber-300">
                        Key Security Boundary
                      </p>
                      <p className="leading-relaxed">{project.securityConsiderations[0]}</p>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300 pt-1">
                        Core Implementation Detail
                      </p>
                      <p className="leading-relaxed">{project.implementationDetails[0]}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-2 rounded-lg bg-cyan-400/12 px-4 py-2 text-xs font-semibold text-cyan-200 ring-1 ring-cyan-400/30 transition hover:bg-cyan-400 hover:text-slate-950"
                    >
                      <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                      Inspect Full Case Study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : project.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-800 px-3 py-2 font-mono text-xs text-slate-300 transition hover:border-slate-600 hover:text-white"
                    >
                      {isExpanded ? 'Hide Summary' : 'Quick Specs'}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 transition hover:text-cyan-300"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        GitHub
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-[11px] text-slate-500">
                        Local Workspace Prototype
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Swiss Compact Typographic Index for Additional Verified Repositories */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <h3 className="font-display text-xl font-semibold text-white">
              Additional Verified Security & AI Systems
            </h3>
            <span className="font-mono text-xs text-slate-400">
              GitHub Repositories & Prototypes
            </span>
          </div>

          <div className="divide-y divide-slate-800/80">
            {ADDITIONAL_PROJECTS.map((item) => (
              <div
                key={item.id}
                className="grid gap-4 py-5 transition-colors hover:bg-slate-900/25 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                    {item.category}
                  </span>
                  <h4 className="mt-1 font-display text-base font-semibold text-white">
                    {item.title}
                  </h4>
                </div>
                <div className="lg:col-span-6">
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {item.summary}
                  </p>
                  <p className="mt-1.5 font-mono text-[11px] text-emerald-300/90">
                    {item.verifiedDetail}
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-2 lg:justify-end">
                  {item.githubUrl ? (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${item.title} on GitHub`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-1.5 font-mono text-xs text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      Repo
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[11px] text-slate-500">Local Prototype</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProjectCaseStudy project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
