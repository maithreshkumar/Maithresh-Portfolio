import { motion, useReducedMotion } from 'framer-motion';
import { Award, Code2, Compass, GraduationCap, Terminal } from 'lucide-react';
import { TIMELINE_ITEMS, type TimelineItem } from '../../data/profile';

const CATEGORY_ICON: Record<TimelineItem['category'], typeof GraduationCap> = {
  Education: GraduationCap,
  Certification: Award,
  'Security Lab': Terminal,
  Engineering: Code2,
  Learning: Compass,
};

const CATEGORY_BADGE: Record<TimelineItem['category'], string> = {
  Education: 'border-cyan-400/30 bg-cyan-950/35 text-cyan-300',
  Certification: 'border-emerald-400/30 bg-emerald-950/35 text-emerald-300',
  'Security Lab': 'border-sky-400/30 bg-sky-950/35 text-sky-300',
  Engineering: 'border-violet-400/30 bg-violet-950/35 text-violet-300',
  Learning: 'border-amber-400/30 bg-amber-950/35 text-amber-300',
};

export function ExperienceTimeline() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="experience"
      className="relative z-10 border-t border-slate-900/90 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
            05 // Experience & Learning Journey
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Verified credentials, practical labs, and ongoing progression.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            A transparent record of undergraduate education, certifications, hands-on security
            labs, engineering builds, and active learning areas.
          </p>
        </div>

        <div className="relative mt-12 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {TIMELINE_ITEMS.map((item, idx) => {
            const Icon = CATEGORY_ICON[item.category];
            return (
              <motion.div
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className="grid gap-4 py-7 md:grid-cols-12 md:gap-8"
              >
                <div className="flex items-start gap-3 md:col-span-4">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-[#080E19] text-cyan-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <span
                      className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${CATEGORY_BADGE[item.category]}`}
                    >
                      {item.category}
                    </span>
                    <p className="mt-1.5 font-mono text-xs text-slate-400">{item.period}</p>
                  </div>
                </div>

                <div className="md:col-span-8">
                  <h3 className="font-display text-lg font-semibold text-white sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-cyan-300/90">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.highlights.map((hl) => (
                      <span
                        key={hl}
                        className="rounded border border-slate-800 bg-[#090F1A] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {hl}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
