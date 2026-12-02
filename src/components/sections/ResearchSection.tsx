import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Microscope } from 'lucide-react';
import { RESEARCH_TOPICS, type ResearchTopic } from '../../data/profile';

type FilterStatus = 'All' | ResearchTopic['status'];

const STATUS_STYLE: Record<ResearchTopic['status'], string> = {
  'Completed / Implemented': 'border-emerald-400/30 bg-emerald-950/35 text-emerald-300',
  'Ongoing Exploration': 'border-cyan-400/30 bg-cyan-950/35 text-cyan-300',
  'Future Interest': 'border-violet-400/30 bg-violet-950/35 text-violet-300',
};

export function ResearchSection() {
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<FilterStatus>('All');
  const [openId, setOpenId] = useState<string | null>(RESEARCH_TOPICS[0]?.id ?? null);

  const filters: FilterStatus[] = [
    'All',
    'Completed / Implemented',
    'Ongoing Exploration',
    'Future Interest',
  ];

  const items =
    filter === 'All'
      ? RESEARCH_TOPICS
      : RESEARCH_TOPICS.filter((t) => t.status === filter);

  return (
    <section
      id="research"
      className="relative z-10 border-t border-slate-900/90 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              06 // Research & Technical Explorations
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From completed empirical prototypes to next-horizon security questions.
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter research topics by maturity"
            className="flex flex-wrap gap-1.5"
          >
            {filters.map((f) => {
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition ${
                    active
                      ? 'border-sky-400/50 bg-sky-500/20 text-sky-200'
                      : 'border-slate-800 bg-[#0A111D]/70 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  {f}
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Accordion / Progressive Disclosure Index */}
        <div className="mt-10 divide-y divide-slate-800/80 border-y border-slate-800/80">
          {items.map((topic, i) => {
            const isOpen = openId === topic.id;
            return (
              <motion.div
                key={topic.id}
                layout={!prefersReduced}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                className="py-4"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : topic.id)}
                  aria-expanded={isOpen}
                  className="flex w-full flex-col justify-between gap-3 text-left sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3 sm:items-center">
                    <Microscope
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400 sm:mt-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-[11px] text-slate-400">
                        {topic.domain}
                      </span>
                      <h3 className="font-display text-base font-semibold text-white sm:text-lg">
                        {topic.title}
                      </h3>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span
                      className={`rounded-md border px-2.5 py-0.5 font-mono text-[10px] ${STATUS_STYLE[topic.status]}`}
                    >
                      {topic.status}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-slate-400 transition-transform ${
                        isOpen ? 'rotate-180 text-cyan-300' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="mt-3 pl-7">
                    <p className="max-w-3xl text-sm leading-relaxed text-slate-300">
                      {topic.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {topic.anchors.map((anchor) => (
                        <span
                          key={anchor}
                          className="rounded border border-slate-800 bg-[#090F1A] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {anchor}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
