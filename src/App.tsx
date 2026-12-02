import { lazy, Suspense, useEffect, useState } from 'react';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AISecuritySection } from './components/sections/AISecuritySection';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceTimeline } from './components/sections/ExperienceTimeline';
import { ExpertiseSection } from './components/sections/ExpertiseSection';
import { GRCSection } from './components/sections/GRCSection';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ResearchSection } from './components/sections/ResearchSection';
import { ResumeSection } from './components/sections/ResumeSection';
import { PageLoader } from './components/visuals/PageLoader';

const DigitalNetwork = lazy(() =>
  import('./components/visuals/DigitalNetwork').then((m) => ({ default: m.DigitalNetwork })),
);

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
        setScrollProgress(progress);
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05070B] text-slate-100">
      <PageLoader />

      <Suspense fallback={null}>
        <DigitalNetwork scrollProgress={scrollProgress} />
      </Suspense>

      <Navbar />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <AboutSection />
        <ExpertiseSection />
        <ProjectsSection />

        {/* Dedicated AI Security & GRC Spotlight */}
        <section id="ai-grc" className="relative z-10 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                04 // AI Security & GRC Spotlight
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Guardrails for intelligent systems, aligned with privacy and risk governance.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Connecting practical AI defense mechanisms with regulatory accountability and
                structured security governance.
              </p>
            </div>

            <div className="mt-10 space-y-6">
              <AISecuritySection />
              <GRCSection />
            </div>
          </div>
        </section>

        <ExperienceTimeline />
        <ResearchSection />
        <ResumeSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
