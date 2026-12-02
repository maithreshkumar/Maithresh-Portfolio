import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../../data/profile';

const PRINCIPLES = [
  {
    index: 'A',
    title: 'Build & Verify',
    detail: 'Security boundaries validated with negative tests, not assumptions.',
  },
  {
    index: 'B',
    title: 'Honest Scope',
    detail: 'Clear separation of implemented systems, foundations, and roadmap.',
  },
  {
    index: 'C',
    title: 'Policy to Code',
    detail: 'Bridging cryptographic engineering with privacy & GRC standards.',
  },
];

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="relative z-10 border-t border-slate-900/90 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="grid gap-12 lg:grid-cols-12 lg:items-start"
        >
          {/* Editorial Left Column */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              01 // Identity & Approach
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              Engineering security systems around verifiable trust boundaries.
            </h2>
            <div className="mt-6 border-l-2 border-sky-400/50 pl-4">
              <p className="font-mono text-xs text-slate-200">{PROFILE.education.degree}</p>
              <p className="mt-0.5 text-xs text-slate-400">
                {PROFILE.education.institution} · {PROFILE.education.period}
              </p>
            </div>
          </div>

          {/* Swiss Typographic Right Column */}
          <div className="space-y-8 lg:col-span-7">
            <p className="text-lg font-medium leading-relaxed text-slate-100 sm:text-xl">
              {PROFILE.aboutLead}
            </p>

            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {PROFILE.aboutBody.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="grid gap-6 border-t border-slate-800/80 pt-7 sm:grid-cols-3">
              {PRINCIPLES.map((item) => (
                <div key={item.index}>
                  <span className="font-mono text-[11px] font-semibold text-cyan-300">
                    [{item.index}]
                  </span>
                  <h3 className="mt-1.5 font-display text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
