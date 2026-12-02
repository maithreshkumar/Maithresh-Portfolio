import { useRef, useState, type MouseEvent } from 'react';
import { ArrowDownRight, ArrowRight, FileDown } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { PROFILE } from '../../data/profile';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });

  const handleMagnetMove = (e: MouseEvent<HTMLAnchorElement>) => {
    if (prefersReduced || !ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setMagnet({ x: dx, y: dy });
  };

  const resetMagnet = () => setMagnet({ x: 0, y: 0 });

  const fadeUp = (delay: number) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center pt-24 pb-16 sm:pt-28 sm:pb-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-8">
          {/* Status / Identity Eyebrow */}
          <motion.div
            {...fadeUp(0.05)}
            className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl border border-cyan-400/25 bg-[#0A111D]/80 px-3.5 py-1.5 backdrop-blur-md sm:rounded-full"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-subtle-pulse absolute inline-flex h-full w-full rounded-full bg-cyan-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-300">
              {PROFILE.name}
            </span>
            <span className="text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] text-slate-300">{PROFILE.location}</span>
          </motion.div>

          {/* Editorial Oversized Headline */}
          <motion.div {...fadeUp(0.14)} className="space-y-4">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-[4.35rem] lg:leading-[1.04]">
              Securing the Future.{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">
                Engineering What Comes Next.
              </span>
            </h1>

            <p className="font-mono text-xs uppercase tracking-[0.18em] text-sky-300/90 sm:text-sm">
              {PROFILE.supportingIdentity.join('  |  ')}
            </p>
          </motion.div>

          {/* Concise Value Statement */}
          <motion.p
            {...fadeUp(0.22)}
            className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            Building verifiable cybersecurity systems across teleportation-based quantum
            signatures, permissioned blockchain asset governance, case-isolated forensic AI,
            and deterministic post-quantum cryptographic agility.
          </motion.p>

          {/* Primary Actions (Magnetic CTA used sparingly) */}
          <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-3.5 pt-1">
            <a
              ref={ctaRef}
              href="#projects"
              onMouseMove={handleMagnetMove}
              onMouseLeave={resetMagnet}
              style={{
                transform: `translate3d(${magnet.x}px, ${magnet.y}px, 0)`,
              }}
              className="group inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_32px_-8px_rgba(34,211,238,0.65)] transition-transform duration-150 hover:bg-cyan-300"
            >
              Explore My Work
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-[#0B121E]/80 px-5 py-3 text-sm font-medium text-slate-100 backdrop-blur-md transition hover:border-sky-400/50 hover:text-sky-200"
            >
              Get in Touch
              <ArrowDownRight className="h-4 w-4 text-sky-300" aria-hidden="true" />
            </a>

            <a
              href={PROFILE.resumePdfPath}
              download="Maithresh-Kumar-Resume.pdf"
              className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/25 bg-cyan-950/20 px-4 py-3 text-sm font-medium text-cyan-200 backdrop-blur-md transition hover:border-cyan-300/55 hover:bg-cyan-950/40"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </motion.div>

          {/* Swiss Hairline Architectural Anchors (Minimalist, non-boxed) */}
          <motion.div
            {...fadeUp(0.38)}
            className="grid gap-6 border-t border-slate-800/80 pt-7 sm:grid-cols-3"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-300">
                01 / Cryptography & QDS
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                CUDA-Q teleportation QDS lab, Besu QBFT anchoring & NIST PQC agility analysis.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-300">
                02 / AI Security & DFIR
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Case-isolated RAG, claim grounding, audio deepfake & deterministic guardrails.
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300">
                03 / GRC Alignment
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                Studying DPDP Act, COPPA, FERPA, ISO/IEC 27001 & NIST SP 800-53 controls.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
