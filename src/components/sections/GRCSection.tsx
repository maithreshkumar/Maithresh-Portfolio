import { motion, useReducedMotion } from 'framer-motion';
import { Scale } from 'lucide-react';
import { GRC_FRAMEWORKS } from '../../data/profile';

export function GRCSection() {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.08 }}
      className="rounded-2xl border border-slate-800/90 bg-[#070B13]/90 p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
            <Scale className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300">
              Pillar B // Governance, Risk & Compliance
            </p>
            <h3 className="font-display text-2xl font-bold text-white">
              Swiss Control-Mapping Matrix
            </h3>
          </div>
        </div>
        <span className="font-mono text-xs text-slate-400">
          Study & Engineering Control Alignment
        </span>
      </div>

      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300">
        Translating privacy mandates and governance standards into technical controls—session TTL
        eviction, metadata redaction, tamper-evident audit trails, and deterministic cryptographic
        risk scoring. Presented strictly as study and software alignment, not paid audit delivery.
      </p>

      {/* Swiss Ledger / Matrix Table */}
      <div className="mt-6 divide-y divide-slate-800/80 border-y border-slate-800/80">
        {GRC_FRAMEWORKS.map((fw) => (
          <div
            key={fw.name}
            className="grid gap-3 py-4 md:grid-cols-12 md:items-baseline md:gap-6"
          >
            <div className="md:col-span-3">
              <h4 className="font-display text-base font-semibold text-white">{fw.name}</h4>
            </div>
            <div className="md:col-span-3">
              <span className="font-mono text-xs text-emerald-300">{fw.scope}</span>
            </div>
            <div className="md:col-span-6">
              <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                {fw.alignment}
              </p>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
