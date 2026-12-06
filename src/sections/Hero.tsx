import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '../components/Button';
import { DownloadCVButton } from '../components/DownloadCVButton';
import { SocialIconLinks } from '../components/SocialLinks';
import { personalInfo } from '../data/personalInfo';
import { useDownloadCV } from '../hooks/useDownloadCV';
import { entranceProps } from '../utils/motion';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { status: cvStatus, errorMessage: cvError, downloadCV } = useDownloadCV(
    personalInfo.cv.url,
    personalInfo.cv.fileName
  );

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden border-b border-slate-700/60"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/4 top-0 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <motion.p
              {...entranceProps(prefersReducedMotion, 0)}
              className="text-base font-medium text-slate-300 sm:text-lg"
            >
              Hi, I am
            </motion.p>

            <motion.h1
              {...entranceProps(prefersReducedMotion, 0.06)}
              className="mt-2 text-4xl font-extrabold tracking-tight text-slate-100 sm:text-[3.2rem] lg:text-[4rem] lg:leading-[1.1]"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              {...entranceProps(prefersReducedMotion, 0.12)}
              className="animate-gradient-text mt-3 bg-gradient-to-r from-sky-300 via-cyan-200 to-blue-400 bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-[2rem]"
            >
              {personalInfo.title}
            </motion.p>

            <motion.p
              {...entranceProps(prefersReducedMotion, 0.18)}
              className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base lg:mx-0"
            >
              {personalInfo.heroSummary}
            </motion.p>

            <motion.div
              {...entranceProps(prefersReducedMotion, 0.24)}
              className="mt-6"
            >
              <SocialIconLinks
                variant="circle"
                className="justify-center gap-3.5 lg:justify-start"
              />
            </motion.div>

            <motion.div
              {...entranceProps(prefersReducedMotion, 0.3)}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <Button href="#contact" variant="primary" size="lg">
                Contact Me
              </Button>

              <DownloadCVButton
                status={cvStatus}
                onDownload={downloadCV}
                variant="secondary"
                size="lg"
              />
            </motion.div>

            {cvError && (
              <p role="status" className="mt-3 text-sm text-amber-300">
                {cvError}
              </p>
            )}
          </div>

          <motion.div
            {...entranceProps(prefersReducedMotion, 0.18)}
            className="lg:col-span-5"
          >
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="group relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-sky-400/15 blur-2xl transition-all duration-300 group-hover:bg-sky-400/25"
              />

              {!prefersReducedMotion && (
                <motion.div
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                  className="absolute -inset-3 rounded-full border border-dashed border-sky-400/35"
                />
              )}

              <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-slate-600/80 bg-card shadow-2xl transition-colors duration-300 group-hover:border-sky-400/60">
                <img
                  src={personalInfo.profileImage.src}
                  alt={personalInfo.profileImage.alt}
                  loading="eager"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
