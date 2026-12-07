import { useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';
import { SectionShell } from '../components/SectionShell';
import { SOCIAL_ICONS } from '../components/SocialLinks';
import { personalInfo } from '../data/personalInfo';
import { useCopyFeedback } from '../hooks/useCopyFeedback';
import { useFinePointer } from '../hooks/useFinePointer';
import { DURATION, EASE_OUT_CUBIC, cardHoverProps, scrollRevealProps } from '../utils/motion';

interface ContactFormState {
  name: string;
  subject: string;
  message: string;
}

type FormStatus = 'idle' | 'submitting' | 'sent' | 'error';

const INITIAL_FORM: ContactFormState = { name: '', subject: '', message: '' };

const INPUT_CLASSES =
  'w-full rounded-xl border border-cobalt/50 bg-surface px-4 py-2.5 text-sm text-frost placeholder:text-ice/60 transition-[border-color,box-shadow] duration-200 focus:border-azure focus:outline-none focus:ring-2 focus:ring-azure/25 focus:shadow-[0_0_24px_rgba(91,175,249,0.22)]';

function buildMailtoHref(name: string, subject: string, message: string): string {
  const body = `Hi Lahiru,\n\n${message}\n\n— ${name}`;
  return `mailto:${encodeURIComponent(
    personalInfo.contact.email
  )}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const finePointer = useFinePointer();
  const { copied, copy } = useCopyFeedback();

  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const handleFieldChange = ({
    target: { name, value },
  }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormFeedback(null);

    const name = form.name.trim();
    const message = form.message.trim();
    if (!name || !message) {
      setFormStatus('error');
      setFormFeedback('Please enter your name and message before sending.');
      return;
    }

    const subject = form.subject.trim() || `Portfolio Inquiry from ${name}`;
    const { formActionUrl } = personalInfo.contact;

    if (!formActionUrl) {
      window.location.href = buildMailtoHref(name, subject, message);
      setFormStatus('sent');
      setFormFeedback('Your email client has been opened with your message.');
      return;
    }

    setFormStatus('submitting');
    try {
      const res = await fetch(formActionUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, subject, message }),
      });
      if (!res.ok) throw new Error('Submission failed');

      setFormStatus('sent');
      setFormFeedback('Your message has been sent.');
      setForm(INITIAL_FORM);
    } catch {
      setFormStatus('error');
      setFormFeedback('Could not reach the form service. Please use the direct email link.');
    }
  };

  return (
    <SectionShell id="contact">
      <SectionHeading
        title="Contact Me"
        description={personalInfo.contact.availabilityNote}
      />

      <div className="grid gap-6 md:gap-7 lg:grid-cols-12 lg:items-start lg:gap-8">
        <motion.div
          {...scrollRevealProps(prefersReducedMotion)}
          className="flex flex-col gap-5 lg:col-span-5"
        >
          <motion.div
            {...cardHoverProps(prefersReducedMotion, -4, finePointer)}
            className="rounded-2xl border border-cobalt/40 bg-card p-5 sm:p-6 lg:p-7 transition-[border-color,box-shadow] duration-300 ease-out hover:border-azure/70 hover:shadow-lg hover:shadow-cobalt/20"
          >
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-azure">
              Direct Email
            </span>

            <div className="mt-3 flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-azure" aria-hidden="true" />
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="truncate text-sm font-semibold text-frost transition-colors hover:text-azure sm:text-base"
              >
                {personalInfo.contact.email}
              </a>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Button href={`mailto:${personalInfo.contact.email}`} variant="primary" size="sm">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Me</span>
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => copy(personalInfo.contact.email)}
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-success" aria-hidden="true" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </Button>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-3.5">
            {personalInfo.socials.map(({ id, label, url }) => {
              const Icon = SOCIAL_ICONS[id];
              return (
                <motion.a
                  key={id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...cardHoverProps(prefersReducedMotion, -3, finePointer)}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="group flex items-center justify-between rounded-xl border border-cobalt/40 bg-card px-4 py-3 transition-[border-color,box-shadow] duration-250 hover:border-azure/70 hover:shadow-md hover:shadow-cobalt/20"
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-5 w-5 shrink-0 text-white transition-colors duration-200 group-hover:text-azure" />
                    <span className="text-sm font-semibold text-frost">{label}</span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-ice transition-transform duration-200 [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:translate-x-0.5 group-hover:text-azure"
                    aria-hidden="true"
                  />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          {...scrollRevealProps(prefersReducedMotion, { delay: DURATION.stagger })}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col rounded-2xl border border-cobalt/40 bg-card p-5 sm:p-6 lg:p-8"
          >
            <div className="flex flex-1 flex-col">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-frost sm:text-xl">Send a message</h3>
                <p className="mt-1.5 text-xs leading-[1.65] text-ice sm:text-sm">
                  Reach out directly for project inquiries, roles, or technical collaborations.
                </p>
              </div>

              <div className="flex flex-1 flex-col space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-frost sm:text-sm"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleFieldChange}
                    placeholder="Your name"
                    required
                    className={INPUT_CLASSES}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-xs font-medium text-frost sm:text-sm"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleFieldChange}
                    placeholder="Project collaboration / Role"
                    className={INPUT_CLASSES}
                  />
                </div>

                <div className="flex flex-1 flex-col">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-frost sm:text-sm"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleFieldChange}
                    placeholder="Write your message here..."
                    required
                    className={`${INPUT_CLASSES} flex-1 resize-y`}
                  />
                </div>

                <AnimatePresence mode="wait">
                  {formFeedback && (
                    <motion.div
                      key={`${formStatus}-${formFeedback}`}
                      role="status"
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.25, ease: EASE_OUT_CUBIC }}
                      className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                        formStatus === 'error'
                          ? 'border-error/30 bg-error/10 text-error'
                          : 'border-success/30 bg-success/10 text-success'
                      }`}
                    >
                      {formStatus === 'error' ? (
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <motion.span
                          initial={prefersReducedMotion ? false : { scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        </motion.span>
                      )}
                      <span>{formFeedback}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-6">
              <Button
                type="submit"
                variant="primary"
                size="md"
                className="w-full justify-center py-3"
                disabled={formStatus === 'submitting'}
              >
                {formStatus === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </SectionShell>
  );
}
