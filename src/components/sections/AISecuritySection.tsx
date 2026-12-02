import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Bot, ChevronRight, ShieldCheck } from 'lucide-react';
import { AI_SECURITY_PILLARS } from '../../data/profile';

export function AISecuritySection() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const selected = AI_SECURITY_PILLARS[activeIndex] ?? AI_SECURITY_PILLARS[0];

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-slate-800/90 bg-[#070B13]/90 p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/10 text-sky-300">
            <Bot className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-300">
              Pillar A // AI Security Architecture
            </p>
            <h3 className="font-display text-2xl font-bold text-white">
              Deterministic Guardrails Around Probabilistic AI
            </h3>
          </div>
        </div>
        <span className="font-mono text-xs text-slate-400">
          Interactive Control Inspector
        </span>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Left Selector Rail */}
        <div className="space-y-2 lg:col-span-5" role="tablist" aria-label="AI security focus areas">
          {AI_SECURITY_PILLARS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.title}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition ${
                  isActive
                    ? 'border-sky-400/45 bg-sky-500/12 text-white'
                    : 'border-slate-800/80 bg-[#0A101B] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-sky-300">
                    {item.project}
                  </p>
                  <p className="mt-0.5 text-sm font-medium">{item.title}</p>
                </div>
                <ChevronRight
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isActive ? 'translate-x-0.5 text-sky-300' : 'text-slate-600'
                  }`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Right Detail Surface */}
        <div
          role="tabpanel"
          className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0A101B] p-6 lg:col-span-7"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-sky-300">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{selected.project}</span>
            </div>
            <h4 className="mt-3 font-display text-xl font-semibold text-white">
              {selected.title}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {selected.detail}
            </p>
          </div>

          <p className="mt-6 border-t border-slate-800/80 pt-4 font-mono text-[11px] text-slate-400">
            Focus: isolating model outputs from authority, enforcing provenance, and failing closed
            on ungrounded claims or spoofing signals.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
