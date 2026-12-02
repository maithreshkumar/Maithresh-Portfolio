import { Mail, ShieldCheck } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { GitHubIcon, LinkedInIcon } from '../visuals/BrandIcons';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#05070B]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
            <ShieldCheck className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span className="font-display">{PROFILE.formalName}</span>
          </div>
          <p className="text-xs text-slate-400">
            {PROFILE.education.degree} · {PROFILE.education.institution} ({PROFILE.education.period})
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            Architectural visuals are original illustrations of verified repository systems.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 px-3 py-1.5 transition hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 px-3 py-1.5 transition hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 px-3 py-1.5 transition hover:border-cyan-400/40 hover:text-cyan-300"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
