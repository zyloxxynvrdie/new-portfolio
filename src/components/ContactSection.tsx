import { useEffect, useRef, useState, type ComponentType, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Github,
  Mail,
  MapPin,
  Send,
  Youtube,
} from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolioData';
import {
  buildGmailComposeHref,
  buildMailtoHref,
  validateContactInput,
  type ContactFieldErrors,
} from '../utils/contactValidation';
import { formatNepalTime } from '../utils/nepalTime';
import { DiscordBrandIcon } from './Icons3D';

const CONTACT_CHANNEL_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  github: Github,
  discord: DiscordBrandIcon,
  youtube: Youtube,
};

interface ContactSectionProps {
  prefilledSubject?: string;
}

interface SubmissionFeedback {
  type: 'sent' | 'error';
  message: string;
}

export default function ContactSection({ prefilledSubject = '' }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(prefilledSubject);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [feedback, setFeedback] = useState<SubmissionFeedback | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [nepalTime, setNepalTime] = useState<string>(() => formatNepalTime());
  const gmailAnchorRef = useRef<HTMLAnchorElement>(null);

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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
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
    const targetUrl = buildGmailComposeHref(PERSONAL_INFO.contactEmail, check.sanitized);

    if (gmailAnchorRef.current) {
      gmailAnchorRef.current.href = targetUrl;
      gmailAnchorRef.current.click();
    }

    setFeedback({
      type: 'sent',
      message: `Opening Gmail to send your message directly to ${PERSONAL_INFO.contactEmail}.`,
    });
  };

  const copyToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below for restricted contexts
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const handleCopyDraft = async () => {
    const draft = `To: ${PERSONAL_INFO.contactEmail}\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;
    const ok = await copyToClipboard(draft);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleCopyEmailAddress = async () => {
    const ok = await copyToClipboard(PERSONAL_INFO.contactEmail);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const mailtoHref = buildMailtoHref(PERSONAL_INFO.contactEmail, {
    name,
    email,
    subject: subject || 'Portfolio Inquiry',
    message,
  });

  const gmailComposeHref = buildGmailComposeHref(PERSONAL_INFO.contactEmail, {
    name,
    email,
    subject: subject || 'Portfolio Inquiry',
    message,
  });

  return (
    <section
      id="contact"
      className="border-b border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#07090D] py-20 sm:py-24 transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Intro & Social Channels */}
          <div className="gsap-reveal flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                06 · Contact
              </p>
              <h2 className="mt-3 text-balance font-display text-3xl font-bold tracking-tight text-[#090D16] dark:text-[#F8FAFC] sm:text-4xl">
                Have a Project in Mind?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                Have an idea, project, or collaboration in mind? Let&apos;s connect
                and build something amazing.
              </p>

              <div className="mt-6 space-y-2 text-sm font-medium text-[#090D16] dark:text-slate-200">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span>Nepal · Web Development &amp; FlaggerHost</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-[#475569] dark:text-[#94A3B8]">
                  <Clock className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span className="font-mono tabular-nums" data-testid="nepal-local-time">
                    Local time: {nepalTime}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10141D] p-6">
              <h3 className="font-display text-sm font-semibold text-[#090D16] dark:text-[#F8FAFC]">
                Direct Email &amp; Channels
              </h3>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A3B8]">
                Email directly or connect on GitHub, Discord, or YouTube.
              </p>

              {/* Direct Email Row */}
              <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#151B26]/80 px-3.5 py-2.5">
                <a
                  href={`mailto:${PERSONAL_INFO.contactEmail}`}
                  className="flex min-w-0 items-center gap-2.5 text-sm font-medium text-[#090D16] dark:text-[#F8FAFC] transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                  <span className="truncate font-mono text-xs sm:text-sm">
                    {PERSONAL_INFO.contactEmail}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmailAddress}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-300 dark:border-white/15 bg-white dark:bg-[#07090D] px-2.5 py-1 text-[11px] font-medium text-[#090D16] dark:text-slate-200 transition-colors hover:border-[#1D4ED8] dark:hover:border-[#3B82F6]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <ul className="mt-3 divide-y divide-slate-200 dark:divide-white/10">
                {SOCIAL_LINKS.map((link) => {
                  const ChannelIcon = CONTACT_CHANNEL_ICONS[link.id] ?? Github;
                  return (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex min-h-[48px] items-center justify-between gap-3 py-2.5 text-sm text-[#090D16] dark:text-slate-200 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                      >
                        <div className="flex min-w-0 flex-1 items-center gap-3">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-[#F8FAFC] dark:bg-[#151B26] text-[#1D4ED8] dark:text-[#60A5FA] icon-3d-plate transition-colors group-hover:border-[#2563EB]/50 dark:group-hover:border-[#3B82F6]/50">
                            <ChannelIcon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0 flex-1">
                            <span className="block font-medium text-[#090D16] dark:text-[#F8FAFC] transition-colors group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]">
                              {link.label}
                            </span>
                            <span className="block truncate font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                              {link.handle}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#475569] dark:text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA]" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="gsap-reveal lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#10141D] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#090D16] dark:text-slate-200"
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
                    className="mt-2 w-full rounded-lg border border-slate-300 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#07090D] px-4 py-3 text-sm text-[#090D16] dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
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
                    className="block text-xs font-semibold text-[#090D16] dark:text-slate-200"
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
                    className="mt-2 w-full rounded-lg border border-slate-300 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#07090D] px-4 py-3 text-sm text-[#090D16] dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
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
                  className="block text-xs font-semibold text-[#090D16] dark:text-slate-200"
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
                  className="mt-2 w-full rounded-lg border border-slate-300 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#07090D] px-4 py-3 text-sm text-[#090D16] dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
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
                  className="block text-xs font-semibold text-[#090D16] dark:text-slate-200"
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
                  className="mt-2 w-full resize-y rounded-lg border border-slate-300 dark:border-white/15 bg-[#F8FAFC] dark:bg-[#07090D] px-4 py-3 text-sm text-[#090D16] dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-[#1D4ED8] dark:focus:border-[#3B82F6] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/30"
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

              {/* Hidden anchor triggered synchronously on valid form submit */}
              <a
                ref={gmailAnchorRef}
                href={gmailComposeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden"
                tabIndex={-1}
                aria-hidden="true"
              >
                Open Gmail Compose
              </a>

              {/* Submission Feedback Banner */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 rounded-xl border p-4 text-sm ${
                    feedback.type === 'sent'
                      ? 'border-emerald-600/30 dark:border-emerald-500/40 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-900 dark:text-emerald-200'
                      : 'border-rose-600/30 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-500/10 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {feedback.type === 'sent' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
                    )}
                    <div className="space-y-2.5">
                      <p className="leading-relaxed">{feedback.message}</p>
                      {feedback.type === 'sent' && (
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <a
                            href={gmailComposeHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md bg-[#1D4ED8] dark:bg-[#2563EB] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E40AF] dark:hover:bg-[#3B82F6]"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open in Gmail</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                          <a
                            href={mailtoHref}
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-white/15 bg-white dark:bg-[#07090D] px-3 py-1.5 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:border-[#1D4ED8] dark:hover:border-[#3B82F6]"
                          >
                            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Open Email App</span>
                          </a>
                          <button
                            type="button"
                            onClick={handleCopyDraft}
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 dark:border-white/15 bg-white dark:bg-[#07090D] px-3 py-1.5 text-xs font-medium text-[#090D16] dark:text-[#F8FAFC] hover:border-[#1D4ED8] dark:hover:border-[#3B82F6]"
                          >
                            <Copy className="h-3.5 w-3.5 text-[#1D4ED8] dark:text-[#60A5FA]" aria-hidden="true" />
                            <span>{copied ? 'Copied Draft' : 'Copy Message'}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Opens a pre-filled draft to {PERSONAL_INFO.contactEmail} in Gmail.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#1D4ED8] dark:bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E40AF] dark:hover:bg-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send via Gmail</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
