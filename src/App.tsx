import { useState } from 'react';
import { About } from './components/About';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { CvModal } from './components/CvModal';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { TimelineSection } from './components/TimelineSection';
import { portfolioData } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#f7f8fc] text-slate-900 dark:bg-[#08020f] dark:text-slate-100 transition-colors duration-200">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-grid-pattern [mask-image:linear-gradient(to_bottom,#000_0%,rgba(0,0,0,0.45)_28%,transparent_62%)]"
      />
      {/* Top ambient purple-to-rose glow in dark mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[480px] dark-top-ambient"
      />

      <div className="relative z-10">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero />
          <About onPreviewCv={() => setCvModalOpen(true)} />
          <Skills />
          <Projects />
          <TimelineSection
            id="experience"
            heading="Experience"
            items={portfolioData.experience}
          />
          <TimelineSection
            id="education"
            heading="Education"
            items={portfolioData.education}
          />
          <Certificates />
          <Contact />
        </main>

        <Footer />
      </div>

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
