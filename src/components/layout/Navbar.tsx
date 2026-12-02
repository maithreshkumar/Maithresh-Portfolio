import { useEffect, useState } from 'react';
import { Menu, Shield, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'ai-grc', label: 'AI Security & GRC' },
  { id: 'experience', label: 'Journey' },
  { id: 'research', label: 'Research' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let frameId = 0;

    const updateNavState = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      // If at the bottom of the page, highlight Contact cleanly
      if (docHeight > 0 && y + window.innerHeight >= document.documentElement.scrollHeight - 28) {
        setActiveId('contact');
        return;
      }

      // If still in the Hero above About, clear section highlight
      const aboutEl = document.getElementById('about');
      if (aboutEl && aboutEl.getBoundingClientRect().top > window.innerHeight * 0.45) {
        setActiveId('');
        return;
      }

      const threshold = window.innerHeight * 0.36;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      if (current) {
        setActiveId(current);
      }
    };

    const onScroll = () => {
      if (frameId) return;
      frameId = requestAnimationFrame(() => {
        updateNavState();
        frameId = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateNavState();

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-sky-400/15 bg-[#05070B]/85 backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#hero"
            onClick={() => setActiveId('')}
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-950/30 text-cyan-300 transition-colors group-hover:border-cyan-300/60 group-hover:bg-cyan-900/40">
              <Shield className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="font-display tracking-wide">MAITHRESH KUMAR</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveId(item.id)}
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-sky-100'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute inset-0 -z-10 rounded-lg border border-sky-400/45 bg-gradient-to-r from-sky-500/25 via-cyan-500/20 to-blue-600/25 shadow-[0_0_18px_-4px_rgba(56,189,248,0.45)]"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => setActiveId('contact')}
              className="hidden rounded-lg border border-sky-400/30 bg-sky-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-sky-200 transition hover:border-sky-300/60 hover:bg-sky-500/20 sm:inline-flex"
            >
              Get in Touch
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/70 text-slate-200 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <div className="h-[1px] w-full bg-slate-900/60">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 transition-[width] duration-75"
            style={{ width: `${Math.round(progress * 100)}%` }}
          />
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-b border-sky-400/15 bg-[#070B12]/95 backdrop-blur-xl lg:hidden"
            >
              <div className="mx-auto grid max-w-6xl gap-1 px-4 py-4 sm:px-6">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => {
                      setActiveId(item.id);
                      setMobileOpen(false);
                    }}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                      activeId === item.id
                        ? 'border border-sky-400/35 bg-sky-500/20 text-sky-200'
                        : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
