import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/personalInfo';
import { Button } from '../components/Button';
import { SectionHeading } from '../components/SectionHeading';

export function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [formFeedback, setFormFeedback] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const input = document.createElement('input');
      input.value = personalInfo.contact.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormFeedback(null);

    if (!name.trim() || !message.trim()) {
      setFormStatus('error');
      setFormFeedback('Please enter your name and message before sending.');
      return;
    }

    const resolvedSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`;

    if (personalInfo.contact.formActionUrl) {
      setFormStatus('submitting');
      try {
        const res = await fetch(personalInfo.contact.formActionUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            subject: resolvedSubject,
            message: message.trim(),
          }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setFormStatus('sent');
        setFormFeedback('Your message has been sent.');
        setName('');
        setSubject('');
        setMessage('');
      } catch {
        setFormStatus('error');
        setFormFeedback('Could not reach the form service. Please use the direct email link.');
      }
      return;
    }

    const bodyText = `Hi Lahiru,\n\n${message.trim()}\n\n— ${name.trim()}`;
    const mailtoHref = `mailto:${encodeURIComponent(
      personalInfo.contact.email
    )}?subject=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoHref;
    setFormStatus('sent');
    setFormFeedback('Your email client has been opened with your message.');
  };

  return (
    <section
      id="contact"
      className="bg-panel/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          description={personalInfo.contact.availabilityNote}
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Email + Social Profiles */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between gap-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="rounded-2xl border border-slate-800/80 bg-card p-6 transition-colors hover:border-slate-700">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-sky-400">
                Direct Email
              </span>

              <div className="mt-3 flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-sky-400" aria-hidden="true" />
                <a
                  href={`mailto:${personalInfo.contact.email}`}
                  className="truncate text-base font-semibold text-slate-100 hover:text-sky-400"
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
                  onClick={handleCopyEmail}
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
            </div>

            {/* Social Profile Cards */}
            <div className="flex flex-1 flex-col justify-between gap-4">
              {personalInfo.socials.map((social) => {
                const Icon = social.id === 'github' ? Github : Linkedin;
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-1 items-center justify-between rounded-2xl border border-slate-800/80 bg-card p-5 transition-colors hover:border-slate-700"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-sky-400/15 text-sky-400">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-base font-semibold text-slate-100">
                          {social.label}
                        </div>
                        <div className="text-sm text-slate-400">View profile</div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-slate-300 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-400"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Contact Form Box with Subject */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex h-full flex-col justify-between rounded-2xl border border-slate-800/80 bg-card p-6 sm:p-8"
            >
              <div className="flex flex-1 flex-col">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-slate-100">
                    Send a message
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Reach out directly for project inquiries, roles, or technical collaborations.
                  </p>
                </div>

                <div className="flex flex-1 flex-col space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-sm font-medium text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        required
                        className="w-full rounded-xl border border-slate-800 bg-panel px-4 py-2.5 text-base text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-1.5 block text-sm font-medium text-slate-300"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Project collaboration / Role"
                        className="w-full rounded-xl border border-slate-800 bg-panel px-4 py-2.5 text-base text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-medium text-slate-300"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      required
                      className="w-full flex-1 resize-y rounded-xl border border-slate-800 bg-panel px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                    />
                  </div>

                  {formFeedback && (
                    <div
                      role="status"
                      className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
                        formStatus === 'error'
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
      </div>
    </section>
  );
}
