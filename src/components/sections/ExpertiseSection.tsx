import { motion, useReducedMotion } from 'framer-motion';
import { Atom, Bot, Code2, Scale, ShieldAlert } from 'lucide-react';
import { EXPERTISE_AREAS, type ExpertiseArea } from '../../data/profile';

const ICON_MAP = {
  'cybersecurity-engineering': ShieldAlert,
  'ai-security': Bot,
  'software-engineering': Code2,
  'cybersecurity-research': Atom,
  grc: Scale,
} as const;

const ACCENT_STYLES: Record<
  ExpertiseArea['accent'],
  { tag: string; border: string; icon: string; chip: string }
> = {
  cyan: {
    tag: 'text-cyan-300',
    border: 'hover:border-cyan-400/45',
    icon: 'text-cyan-300 bg-cyan-400/10 border-cyan-400/25',
    chip: 'border-slate-800 bg-[#0B121E] text-cyan-200',
  },
  blue: {
    tag: 'text-sky-300',
    border: 'hover:border-sky-400/45',
    icon: 'text-sky-300 bg-sky-400/10 border-sky-400/25',
    chip: 'border-slate-800 bg-[#0B121E] text-sky-200',
  },
  violet: {
    tag: 'text-violet-300',
    border: 'hover:border-violet-400/45',
    icon: 'text-violet-300 bg-violet-400/10 border-violet-400/25',
    chip: 'border-slate-800 bg-[#0B121E] text-violet-200',
  },
  emerald: {
    tag: 'text-emerald-300',
    border: 'hover:border-emerald-400/45',
    icon: 'text-emerald-300 bg-emerald-400/10 border-emerald-400/25',
    chip: 'border-slate-800 bg-[#0B121E] text-emerald-200',
  },
};

// Asymmetric 12-column Bento layout spans
const BENTO_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-4',
  'lg:col-span-4',
  'lg:col-span-4',
];

export function ExpertiseSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="expertise" className="relative z-10 border-t border-slate-900/90 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              02 // Areas of Expertise
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Five interconnected domains across security, AI, engineering, and governance.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-slate-400 sm:text-sm">
            Every area reflects verified project work, technical study, or laboratory practice—never
            unverified claims.
          </p>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {EXPERTISE_AREAS.map((area, index) => {
            const Icon = ICON_MAP[area.id as keyof typeof ICON_MAP] ?? ShieldAlert;
            const style = ACCENT_STYLES[area.accent];
            const spanClass = BENTO_SPANS[index] ?? 'lg:col-span-4';

            return (
              <motion.article
                key={area.id}
                initial={prefersReduced ? false : { opacity: 0, y: 16 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#080D16]/90 p-6 transition-colors duration-200 ${style.border} ${spanClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border ${style.icon}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className={`font-mono text-[11px] uppercase tracking-widest ${style.tag}`}>
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {area.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-slate-400">{area.tagline}</p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    {area.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {area.concepts.map((concept) => (
                      <span
                        key={concept}
                        className={`rounded-md border px-2 py-0.5 font-mono text-[11px] ${style.chip}`}
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="mt-6 border-t border-slate-800/80 pt-3.5 text-xs text-slate-400">
                  {area.evidenceNote}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
