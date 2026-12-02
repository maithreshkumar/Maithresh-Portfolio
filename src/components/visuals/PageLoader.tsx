import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function PageLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !prefersReduced);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = window.setTimeout(() => setVisible(false), 680);
    return () => window.clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {visible && !prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05070B]"
        >
          <div className="relative flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0.4 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-950/20"
            >
              <span className="font-mono text-xs font-semibold tracking-widest text-cyan-300">
                MK
              </span>
            </motion.div>
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-slate-800/80">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className="h-full w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
              />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-slate-400">
              Initializing Security Topology
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
