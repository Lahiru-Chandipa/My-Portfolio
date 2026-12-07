import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '../components/Button';
import { DownloadCVButton } from '../components/DownloadCVButton';
import { SocialIconLinks } from '../components/SocialLinks';
import { personalInfo } from '../data/personalInfo';
import { useDownloadCV } from '../hooks/useDownloadCV';
import { DURATION, EASE_OUT_CUBIC } from '../utils/motion';

interface HeroProps {
  ready?: boolean;
}

export function Hero({ ready = true }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const { status: cvStatus, errorMessage: cvError, downloadCV } = useDownloadCV(
    personalInfo.cv.url,
    personalInfo.cv.fileName
  );

  const reveal = (delay: number, duration: number, y: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y },
          animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y },
          transition: { duration, delay, ease: EASE_OUT_CUBIC },
        };

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative z-20 flex min-h-screen items-center pt-20"
    >
      <div className="relative mx-auto w-full max-w-[1160px] px-5 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <motion.p
              {...reveal(0.05, 0.55, 14)}
              className="text-lg font-medium text-ice sm:text-xl"
            >
              Hi, I am
            </motion.p>

            <motion.h1
              {...reveal(0.12, DURATION.hero, 18)}
              className="mt-3 text-4xl font-bold tracking-tight text-frost sm:text-5xl lg:text-[4rem] lg:leading-[1.1]"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.h2
              {...reveal(0.22, 0.6, 16)}
              className="mt-4 text-xl font-bold tracking-tight text-azure sm:text-2xl lg:text-[2rem]"
            >
              {personalInfo.title}
            </motion.h2>

            <motion.p
              {...reveal(0.3, 0.6, 14)}
              className="mx-auto mt-5 max-w-xl text-sm leading-[1.75] text-ice sm:text-base lg:mx-0"
            >
              {personalInfo.heroSummary}
            </motion.p>

            <div className="mt-7">
              <SocialIconLinks
                variant="circle"
                stagger={ready}
                staggerDelay={0.36}
                className="justify-center lg:justify-start"
              />
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <motion.div {...reveal(0.42, 0.5, 14)}>
                <Button href="#projects" variant="primary" size="lg">
                  View Projects
                </Button>
              </motion.div>

              <motion.div {...reveal(0.5, 0.5, 14)}>
                <DownloadCVButton
                  status={cvStatus}
                  onDownload={downloadCV}
                  variant="secondary"
                  size="lg"
                />
              </motion.div>
            </div>

            {cvError && (
              <p role="status" className="mt-4 text-sm text-warning">
                {cvError}
              </p>
            )}
          </div>

          <motion.div
            {...reveal(0.18, DURATION.hero, 18)}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto flex h-72 w-72 select-none items-center justify-center sm:h-88 sm:w-88 lg:h-96 lg:w-96">
              <motion.div
                aria-hidden="true"
                animate={prefersReducedMotion ? undefined : { opacity: [0.65, 0.95, 0.65] }}
                transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                className="hidden sm:block absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(21,121,230,0.28)_0%,rgba(91,175,249,0.08)_50%,transparent_72%)]"
              />

              <div className="relative h-full w-full rounded-full bg-gradient-to-br from-azure via-cobalt to-ice p-[2px] shadow-2xl shadow-cobalt/35">
                <div className="h-full w-full overflow-hidden rounded-full bg-card">
                  <img
                    src={personalInfo.profileImage.src}
                    alt={personalInfo.profileImage.alt}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none h-full w-full select-none object-cover object-[50%_18%] [-webkit-touch-callout:none]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
