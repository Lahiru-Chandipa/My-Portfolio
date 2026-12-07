import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbientBackground } from './components/AmbientBackground';
import { CursorSpotlight } from './components/CursorSpotlight';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/Preloader';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { SECTION_IDS } from './data/navigation';
import { useActiveSection } from './hooks/useActiveSection';
import { useLenis } from './hooks/useLenis';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

export default function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const activeSection = useActiveSection(SECTION_IDS);
  useLenis();

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderVisible(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-frost">
        <Preloader visible={preloaderVisible} onComplete={handlePreloaderComplete} />
        <AmbientBackground />
        <CursorSpotlight />

        <div className="relative z-20">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-azure focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-canvas"
          >
            Skip to main content
          </a>

          <Navbar activeSection={activeSection} />

          <main id="main-content">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Experience />
            <Contact />
          </main>

          <Footer />
          <ScrollToTopButton />
        </div>
      </div>
    </MotionConfig>
  );
}
