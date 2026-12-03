import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Copy,
  Info,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactInput,
  type ContactFieldErrors,
} from '../utils/contactValidation';
import { formatNepalTime } from '../utils/nepalTime';

interface ContactSectionProps {
  prefilledSubject?: string;
}

interface SubmissionFeedback {
  type: 'sent' | 'unconfigured' | 'error';
  message: string;
}

export default function ContactSection({ prefilledSubject = '' }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);
  const [copied, setCopied] = useState(false);
  const [nepalTime, setNepalTime] = useState<string>(() => formatNepalTime());

  useEffect(() => {
    if (prefilledSubject) {
      setSubject(prefilledSubject);
    }
  }, [prefilledSubject]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNepalTime(formatNepalTime());
    }, 30000);
    return () => window.clearInterval(intervalId);
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    const check = validateContactInput({ name, email, subject, message, website });
    if (!check.valid || !check.sanitized) {
      setFieldErrors(check.errors);
      setFeedback({
        type: 'error',
        message: check.errors.message || 'Please fix the highlighted form fields.',
      });
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: check.sanitized.name,
          email: check.sanitized.email,
          subject: check.sanitized.subject,
          message: check.sanitized.message,
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        delivered?: boolean;
        mode?: string;
        errors?: ContactFieldErrors;
        error?: string;
        message?: string;
      };

      if (!response.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setFeedback({
          type: 'error',
          message: data.error || 'Unable to process your submission.',
        });
        return;
      }

      if (data.delivered) {
        setFeedback({
          type: 'sent',
          message: data.message || 'Your message has been delivered.',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } else {
        setFeedback({
          type: 'unconfigured',
          message:
            data.message ||
            'No external mail service is configured on this server yet. Use the copy or email draft action below.',
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        message: 'Network error while validating your message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyDraft = async () => {
    const draft = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = buildMailtoHref(PERSONAL_INFO.contactEmailPlaceholder, {
    name,
    email,
    subject: subject || 'Portfolio Inquiry',
    message,
  });

  return (
    <section
      id="contact"
      className="border-b border-zinc-200 dark:border-white/10 bg-[#F7F6FB] dark:bg-[#0D0A14] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Intro & Social Channels */}
          <div className="gsap-reveal flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-pixel text-xs tracking-wider text-[#7E22CE] dark:text-[#C4A1FF]">
                CONTACT
              </p>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-[#09090D] dark:text-white sm:text-4xl">
                Have a Project in Mind?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Have an idea, project, or collaboration in mind? Let&apos;s connect
                and build something amazing.
              </p>

              <div className="mt-6 space-y-2 text-sm font-medium text-[#09090D] dark:text-[#E4E4E7]">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#7E22CE] dark:text-[#C4A1FF]" aria-hidden="true" />
                  <span>Nepal · Web Development &amp; FlaggerHost</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  <Clock className="h-3.5 w-3.5 text-[#7E22CE] dark:text-[#C4A1FF]" aria-hidden="true" />
                  <span className="font-mono tabular-nums" data-testid="nepal-local-time">
                    Local time: {nepalTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#120E1A] p-6">
              <h3 className="text-sm font-semibold text-[#09090D] dark:text-white">
                Social Channels
              </h3>
              <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                Connect directly on GitHub, Discord, or YouTube.
              </p>

              <ul className="mt-4 divide-y divide-zinc-200 dark:divide-white/10">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[44px] items-center justify-between gap-3 py-2.5 text-sm text-[#09090D] dark:text-[#E4E4E7] transition-colors hover:text-[#7E22CE] dark:hover:text-[#C4A1FF]"
                    >
                      <div>
                        <span className="font-medium text-[#09090D] dark:text-white">
                          {link.label}
                        </span>
                        <span className="block text-xs text-[#52525B] dark:text-[#A1A1AA]">
                          {link.handle}
                        </span>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA]" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="gsap-reveal lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white dark:bg-[#120E1A] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#09090D] dark:text-[#E4E4E7]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (fieldErrors.name) {
                        setFieldErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    className="mt-2 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-[#F7F6FB] dark:bg-[#09090D] px-4 py-3 text-sm text-[#09090D] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-white/35 focus:border-[#7E22CE] dark:focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                  />
                  {fieldErrors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#09090D] dark:text-[#E4E4E7]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (fieldErrors.email) {
                        setFieldErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    className="mt-2 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-[#F7F6FB] dark:bg-[#09090D] px-4 py-3 text-sm text-[#09090D] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-white/35 focus:border-[#7E22CE] dark:focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                  />
                  {fieldErrors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#09090D] dark:text-[#E4E4E7]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => {
                    setSubject(e.target.value);
                    if (fieldErrors.subject) {
                      setFieldErrors((prev) => ({ ...prev, subject: undefined }));
                    }
                  }}
                  placeholder="Website project, FlaggerHost inquiry, or collaboration"
                  aria-invalid={Boolean(fieldErrors.subject)}
                  aria-describedby={fieldErrors.subject ? 'contact-subject-error' : undefined}
                  className="mt-2 w-full rounded-lg border border-zinc-300 dark:border-white/15 bg-[#F7F6FB] dark:bg-[#09090D] px-4 py-3 text-sm text-[#09090D] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-white/35 focus:border-[#7E22CE] dark:focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                />
                {fieldErrors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#09090D] dark:text-[#E4E4E7]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (fieldErrors.message) {
                      setFieldErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Tell me about what you're building..."
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                  className="mt-2 w-full resize-y rounded-lg border border-zinc-300 dark:border-white/15 bg-[#F7F6FB] dark:bg-[#09090D] px-4 py-3 text-sm text-[#09090D] dark:text-white placeholder:text-zinc-400 dark:placeholder:text-white/35 focus:border-[#7E22CE] dark:focus:border-[#A855F7] focus:outline-none focus:ring-2 focus:ring-[#A855F7]/30"
                />
                {fieldErrors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              {/* Honeypot field hidden from assistive & visual users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {/* Honest Submission Feedback Banner */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-xl border p-4 text-sm ${
                    feedback.type === 'sent'
                      ? 'border-emerald-600/30 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                      : feedback.type === 'unconfigured'
                        ? 'border-[#7E22CE]/35 dark:border-[#A855F7]/50 bg-[#F3F0FA] dark:bg-[#171020] text-[#09090D] dark:text-[#E4E4E7]'
                        : 'border-rose-600/30 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-500/10 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {feedback.type === 'sent' && (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    )}
                    {feedback.type === 'unconfigured' && (
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#7E22CE] dark:text-[#C4A1FF]" aria-hidden="true" />
                    )}
                    {feedback.type === 'error' && (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                    )}
                    <div className="space-y-2">
                      <p className="leading-relaxed">{feedback.message}</p>
                      {feedback.type === 'unconfigured' && (
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <button
                            type="button"
                            onClick={handleCopyDraft}
                            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#09090D] px-3 py-1.5 text-xs font-medium text-[#09090D] dark:text-white hover:border-[#7E22CE] dark:hover:border-[#A855F7]"
                          >
                            <Copy className="h-3.5 w-3.5 text-[#7E22CE] dark:text-[#C4A1FF]" aria-hidden="true" />
                            <span>{copied ? 'Copied Draft' : 'Copy Message'}</span>
                          </button>
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1.5 rounded-md border border-zinc-300 dark:border-white/15 bg-white dark:bg-[#09090D] px-3 py-1.5 text-xs font-medium text-[#7E22CE] dark:text-[#C4A1FF] hover:border-[#7E22CE] dark:hover:border-[#A855F7]"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open Email Draft</span>
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  Validates securely on the server before delivery.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7E22CE] dark:bg-[#A855F7] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#6B21A8] dark:hover:bg-[#9333EA] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Validating...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
