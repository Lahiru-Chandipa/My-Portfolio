import { useCallback, useState } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { AmbientBackground } from './components/AmbientBackground';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Preloader, consumeLoaderMode, type LoaderMode } from './components/Preloader';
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
import { EASE_OUT_CUBIC } from './utils/motion';

export default function App() {
  const [loaderMode] = useState<LoaderMode>(consumeLoaderMode);
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const activeSection = useActiveSection(SECTION_IDS);
  useLenis();

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderVisible(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-canvas text-frost">
        <Preloader
          visible={preloaderVisible}
          mode={loaderMode}
          onComplete={handlePreloaderComplete}
        />
        <AmbientBackground />

        <div className="relative z-20">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-azure focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-canvas"
          >
            Skip to main content
          </a>

          <Navbar activeSection={activeSection} />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
            animate={
              prefersReducedMotion
                ? { opacity: 1 }
                : preloaderVisible
                  ? { opacity: 0, scale: 0.985 }
                  : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.55, ease: EASE_OUT_CUBIC }}
            className="origin-top"
          >
            <main id="main-content">
              <Hero ready={!preloaderVisible} />
              <About />
              <Skills />
              <Projects />
              <Education />
              <Experience />
              <Contact />
            </main>

            <Footer />
          </motion.div>

          <ScrollToTopButton />
        </div>
      </div>
    </MotionConfig>
  );
}
