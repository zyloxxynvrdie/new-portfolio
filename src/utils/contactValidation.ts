export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ContactFieldErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: ContactFieldErrors;
  sanitized?: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
}

const CONTROL_CHARS_RE = /[\r\n\0\x08\x0B\x0C\x0E-\x1F\x7F]/g;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeSingleLine(value: string): string {
  return value.replace(CONTROL_CHARS_RE, ' ').replace(/\s+/g, ' ').trim();
}

export function sanitizeMultiline(value: string): string {
  return value.replace(/\r\n/g, '\n').replace(/[\0\x08\x0B\x0C\x0E-\x1F\x7F]/g, '').trim();
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function validateContactInput(raw: unknown): ContactValidationResult {
  if (!raw || typeof raw !== 'object') {
    return {
      valid: false,
      errors: { message: 'Invalid submission payload.' },
    };
  }

  const record = raw as Record<string, unknown>;
  const honeypot = typeof record.website === 'string' ? record.website.trim() : '';
  if (honeypot.length > 0) {
    return {
      valid: false,
      errors: { message: 'Submission rejected.' },
    };
  }

  const name = sanitizeSingleLine(typeof record.name === 'string' ? record.name : '');
  const email = sanitizeSingleLine(typeof record.email === 'string' ? record.email : '');
  const subject = sanitizeSingleLine(typeof record.subject === 'string' ? record.subject : '');
  const message = sanitizeMultiline(typeof record.message === 'string' ? record.message : '');

  const errors: ContactFieldErrors = {};

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  } else if (name.length > 80) {
    errors.name = 'Name must be 80 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > 120 || !EMAIL_RE.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please enter a subject (at least 3 characters).';
  } else if (subject.length > 120) {
    errors.subject = 'Subject must be 120 characters or fewer.';
  }

  if (message.length < 10) {
    errors.message = 'Please write a message (at least 10 characters).';
  } else if (message.length > 2000) {
    errors.message = 'Message must be 2000 characters or fewer.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    sanitized: { name, email, subject, message },
  };
}

export function buildMailtoHref(
  recipientEmail: string,
  payload: { name: string; email: string; subject: string; message: string },
): string {
  const safeRecipient = sanitizeSingleLine(recipientEmail);
  const subjectText = `[Portfolio] ${sanitizeSingleLine(payload.subject)}`;
  const bodyText = `From: ${sanitizeSingleLine(payload.name)} (${sanitizeSingleLine(payload.email)})\n\n${sanitizeMultiline(payload.message)}`;
  return `mailto:${encodeURIComponent(safeRecipient)}?subject=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
}

export function buildGmailComposeHref(
  recipientEmail: string,
  payload: { name: string; email: string; subject: string; message: string },
): string {
  const safeRecipient = sanitizeSingleLine(recipientEmail);
  const subjectText = `[Portfolio] ${sanitizeSingleLine(payload.subject)}`;
  const bodyText = `From: ${sanitizeSingleLine(payload.name)} (${sanitizeSingleLine(payload.email)})\n\n${sanitizeMultiline(payload.message)}`;
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(safeRecipient)}&su=${encodeURIComponent(subjectText)}&body=${encodeURIComponent(bodyText)}`;
}

export interface RateLimitEntry {
  count: number;
  resetAt: number;
}

export function createRateLimiter(maxRequests: number, windowMs: number) {
  const store = new Map<string, RateLimitEntry>();

  return function checkRateLimit(key: string, now = Date.now()): { allowed: boolean; retryAfterSec: number } {
    const existing = store.get(key);
    if (!existing || now >= existing.resetAt) {
      store.set(key, { count: 1, resetAt: now + windowMs });
      return { allowed: true, retryAfterSec: 0 };
    }

    if (existing.count >= maxRequests) {
      return {
        allowed: false,
        retryAfterSec: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      };
    }

    existing.count += 1;
    return { allowed: true, retryAfterSec: 0 };
  };
}
