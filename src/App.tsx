import { MotionConfig } from 'framer-motion';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { personalInfo } from './data/personalInfo';
import { useActiveSection } from './hooks/useActiveSection';
import { useDownloadCV } from './hooks/useDownloadCV';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'experience',
  'contact',
] as const;

export default function App() {
  const activeSection = useActiveSection(SECTION_IDS);
  const { status: cvStatus, errorMessage: cvError, downloadCV } = useDownloadCV(
    personalInfo.cv.url,
    personalInfo.cv.fileName
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-canvas text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-sky-400 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          onDownloadCV={downloadCV}
          cvStatus={cvStatus}
          cvError={cvError}
        />

        <main id="main-content">
          <Hero onDownloadCV={downloadCV} cvStatus={cvStatus} />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Experience />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
