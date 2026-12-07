import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '../components/Button';
import { DownloadCVButton } from '../components/DownloadCVButton';
import { SocialIconLinks } from '../components/SocialLinks';
import { personalInfo } from '../data/personalInfo';
import { useDownloadCV } from '../hooks/useDownloadCV';
import { EASE_OUT_CUBIC, entranceProps } from '../utils/motion';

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
      className="relative z-20 flex min-h-screen items-center pt-20"
    >
      <div className="relative mx-auto w-full max-w-[1160px] px-5 py-16 sm:px-6 md:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="flex flex-col items-center text-center lg:col-span-7 lg:items-start lg:text-left">
            <motion.p
              {...entranceProps(prefersReducedMotion, 0, 0.55)}
              className="text-lg font-medium text-ice sm:text-xl"
            >
              Hi, I am
            </motion.p>

            <motion.h1
              {...entranceProps(prefersReducedMotion, 0.08, 0.7)}
              className="mt-3 text-4xl font-bold tracking-tight text-frost sm:text-5xl lg:text-[4rem] lg:leading-[1.1]"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.h2
              {...entranceProps(prefersReducedMotion, 0.16, 0.6)}
              className="mt-4 text-xl font-bold tracking-tight text-azure sm:text-2xl lg:text-[2rem]"
            >
              {personalInfo.title}
            </motion.h2>

            <motion.p
              {...entranceProps(prefersReducedMotion, 0.24, 0.6)}
              className="mx-auto mt-5 max-w-xl text-sm leading-[1.75] text-ice sm:text-base lg:mx-0"
            >
              {personalInfo.heroSummary}
            </motion.p>

            <motion.div
              {...entranceProps(prefersReducedMotion, 0.3, 0.5)}
              className="mt-7"
            >
              <SocialIconLinks
                variant="circle"
                className="justify-center lg:justify-start"
              />
            </motion.div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <motion.div {...entranceProps(prefersReducedMotion, 0.36, 0.5)}>
                <Button href="#projects" variant="primary" size="lg">
                  View Projects
                </Button>
              </motion.div>

              <motion.div {...entranceProps(prefersReducedMotion, 0.44, 0.5)}>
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
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: EASE_OUT_CUBIC }}
            className="lg:col-span-5"
          >
            <div className="group relative mx-auto flex h-72 w-72 items-center justify-center sm:h-88 sm:w-88 lg:h-96 lg:w-96">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(21,121,230,0.28)_0%,rgba(91,175,249,0.08)_50%,transparent_72%)] transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative h-full w-full rounded-full bg-gradient-to-br from-azure via-cobalt to-ice p-[2px] shadow-2xl shadow-cobalt/35">
                <div className="h-full w-full overflow-hidden rounded-full bg-card">
                  <img
                    src={personalInfo.profileImage.src}
                    alt={personalInfo.profileImage.alt}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_18%] transition-transform duration-300 ease-out group-hover:scale-[1.03]"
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
