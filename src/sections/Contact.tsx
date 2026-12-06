import { useState, type ChangeEvent, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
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
import { cardHoverProps, scrollRevealProps } from '../utils/motion';

interface ContactFormState {
  name: string;
  subject: string;
  message: string;
}

type FormStatus = 'idle' | 'submitting' | 'sent' | 'error';

const INITIAL_FORM: ContactFormState = { name: '', subject: '', message: '' };

const INPUT_CLASSES =
  'w-full rounded-xl border border-slate-600/80 bg-panel px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-400 transition-colors focus:border-sky-400 focus:outline-none';

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const { copied, copy } = useCopyFeedback();

  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormFeedback(null);

    const trimmedName = form.name.trim();
    const trimmedMessage = form.message.trim();
    if (!trimmedName || !trimmedMessage) {
      setFormStatus('error');
      setFormFeedback('Please enter your name and message before sending.');
      return;
    }

    const resolvedSubject = form.subject.trim() || `Portfolio Inquiry from ${trimmedName}`;

    if (personalInfo.contact.formActionUrl) {
      setFormStatus('submitting');
      try {
        const res = await fetch(personalInfo.contact.formActionUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            subject: resolvedSubject,
            message: trimmedMessage,
          }),
        });
        if (!res.ok) throw new Error('Submission failed');

        setFormStatus('sent');
        setFormFeedback('Your message has been sent.');
        setForm(INITIAL_FORM);
      } catch {
        setFormStatus('error');
        setFormFeedback('Could not reach the form service. Please use the direct email link.');
      }
      return;
    }

    const bodyText = `Hi Lahiru,\n\n${trimmedMessage}\n\n— ${trimmedName}`;
    window.location.href = `mailto:${encodeURIComponent(
      personalInfo.contact.email
    )}?subject=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(bodyText)}`;
    setFormStatus('sent');
    setFormFeedback('Your email client has been opened with your message.');
  };

  return (
    <SectionShell id="contact" surface="tinted" bordered={false}>
      <SectionHeading
        title="Contact Me"
        description={personalInfo.contact.availabilityNote}
      />

      <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
        <motion.div
          {...scrollRevealProps(prefersReducedMotion, { margin: '-50px' })}
          className="flex flex-col justify-between gap-4 lg:col-span-5"
        >
          <motion.div
            {...cardHoverProps(prefersReducedMotion, -3)}
            className="rounded-2xl border border-slate-700/70 bg-card p-6 transition-colors duration-200 hover:border-sky-400/45 hover:shadow-lg hover:shadow-sky-500/5"
          >
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
              Direct Email
            </span>

            <div className="mt-3 flex items-center gap-3">
              <Mail className="h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
              <a
                href={`mailto:${personalInfo.contact.email}`}
                className="truncate text-sm sm:text-base font-semibold text-slate-100 hover:text-sky-400"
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
                    <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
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

          <div className="flex flex-1 flex-col justify-between gap-4">
            {personalInfo.socials.map(({ id, label, url }) => {
              const Icon = SOCIAL_ICONS[id];
              return (
                <motion.a
                  key={id}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...cardHoverProps(prefersReducedMotion, -3)}
                  className="group flex flex-1 items-center justify-between rounded-2xl border border-slate-700/70 bg-card p-5 transition-colors duration-200 hover:border-sky-400/45 hover:shadow-lg hover:shadow-sky-500/5"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-400/15 text-sky-400 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm sm:text-base font-semibold text-slate-100">
                        {label}
                      </div>
                      <div className="text-xs text-slate-300">View profile</div>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-slate-200 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-400"
                    aria-hidden="true"
                  />
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          {...scrollRevealProps(prefersReducedMotion, { delay: 0.08, margin: '-50px' })}
          className="lg:col-span-7"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-700/70 bg-card p-6 sm:p-8"
          >
            <div className="flex flex-1 flex-col">
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-semibold text-slate-100">Send a message</h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-300">
                  Reach out directly for project inquiries, roles, or technical collaborations.
                </p>
              </div>

              <div className="flex flex-1 flex-col space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs sm:text-sm font-medium text-slate-200"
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
                      className="mb-1.5 block text-xs sm:text-sm font-medium text-slate-200"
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
                </div>

                <div className="flex flex-1 flex-col">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs sm:text-sm font-medium text-slate-200"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleFieldChange}
                    placeholder="Write your message here..."
                    required
                    className={`${INPUT_CLASSES} flex-1 resize-y`}
                  />
                </div>

                {formFeedback && (
                  <div
                    role="status"
                    className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs sm:text-sm ${formStatus === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-400'
                      : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                      }`}
                  >
                    {formStatus === 'error' ? (
                      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{formFeedback}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button
                type="submit"
                variant="primary"
                size="md"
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
