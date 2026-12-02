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
      // Fallback selection copy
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

    // If a third-party endpoint is configured in personalInfo.ts, post directly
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

    // Frontend-only default: open pre-filled mailto client
    const bodyText = `Hi Lahiru,\n\n${message.trim()}\n\n— ${name.trim()}`;
    const mailtoHref = `mailto:${encodeURIComponent(
      personalInfo.contact.email
    )}?subject=${encodeURIComponent(resolvedSubject)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = mailtoHref;
    setFormStatus('sent');
    setFormFeedback('Opened your default email client with your message pre-filled.');
  };

  return (
    <section
      id="contact"
      className="bg-[var(--bg-secondary)]/45 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          description={personalInfo.contact.availabilityNote}
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Details & Profiles */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="surface-card rounded-2xl p-6">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-primary)]">
                  Direct Email
                </span>
                {personalInfo.contact.isEmailPlaceholder && (
                  <span className="rounded-md border border-dashed border-[var(--border-strong)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                    Placeholder
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" aria-hidden="true" />
                <a
                  href={`mailto:${personalInfo.contact.email}`}
                  className="truncate text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent-primary)] sm:text-base"
                >
                  {personalInfo.contact.email}
                </a>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Button href={`mailto:${personalInfo.contact.email}`} variant="primary" size="sm">
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Email Me</span>
                </Button>

                <Button type="button" variant="secondary" size="sm" onClick={handleCopyEmail}>
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Social Profile Cards */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {personalInfo.socials.map((social) => {
                const Icon = social.id === 'github' ? Github : Linkedin;
                const hasUrl = Boolean(social.url);

                return hasUrl ? (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="surface-card group flex items-center justify-between rounded-2xl p-5"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {social.label}
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">View profile</div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <div
                    key={social.id}
                    className="surface-card flex items-center justify-between rounded-2xl border-dashed p-5"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--bg-secondary)] text-[var(--text-muted)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[var(--text-primary)]">
                          {social.label}
                        </div>
                        <div className="font-mono text-xs text-[var(--text-muted)]">
                          {social.placeholderText}
                        </div>
                      </div>
                    </div>
                    <span className="rounded-md border border-dashed border-[var(--border-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                      Placeholder
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Frontend Message Composer */}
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
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                  Send a message
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {personalInfo.contact.formActionUrl
                    ? 'Submit your note directly using the form below.'
                    : 'Compose your message below to open a pre-filled draft in your email app.'}
                </p>
              </div>

              <div className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      required
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project collaboration / Internship"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief overview of what you would like to discuss..."
                    required
                    className="w-full resize-y rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
                  />
                </div>

                {formFeedback && (
                  <div
                    role="status"
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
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

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    No backend · Direct mailto workflow
                  </span>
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
                        <span>
                          {personalInfo.contact.formActionUrl
                            ? 'Send Message'
                            : 'Open Email Draft'}
                        </span>
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
