import { escapeHtml } from './contactValidation.ts';

export const DEFAULT_CONTACT_RECIPIENT = 'pixelaayush@gmail.com';

export type MailProviderType = 'resend' | 'gmail' | 'smtp' | 'none';

export interface ResolvedMailConfig {
  provider: MailProviderType;
  toEmail: string;
  fromEmail: string;
  resendApiKey?: string;
  gmailUser?: string;
  gmailAppPassword?: string;
  smtpHost?: string;
  smtpPort?: number;
  smtpSecure?: boolean;
  smtpUser?: string;
  smtpPass?: string;
  discordWebhookUrl?: string;
  isConfigured: boolean;
}

const ALLOWED_DISCORD_WEBHOOK_HOSTS = new Set([
  'discord.com',
  'discordapp.com',
]);

export function sanitizeDiscordWebhookUrl(rawUrl?: string): string | undefined {
  const trimmed = rawUrl?.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (
      parsed.protocol === 'https:' &&
      ALLOWED_DISCORD_WEBHOOK_HOSTS.has(parsed.hostname.toLowerCase()) &&
      parsed.pathname.startsWith('/api/webhooks/')
    ) {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

const EMAIL_FORMAT_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanEnv(value?: string): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().replace(/^["']|["']$/g, '').trim();
  if (!trimmed) return undefined;
  if (/^(MY_|your_|REPLACE_|TODO)/i.test(trimmed)) return undefined;
  return trimmed;
}

function cleanEmailEnv(value?: string): string | undefined {
  const cleaned = cleanEnv(value);
  if (!cleaned || !EMAIL_FORMAT_RE.test(cleaned)) return undefined;
  return cleaned;
}

export function resolveMailTransport(
  env: Record<string, string | undefined>,
): ResolvedMailConfig {
  const resendApiKey = cleanEnv(env.RESEND_API_KEY);
  const gmailUser = cleanEmailEnv(env.GMAIL_USER);
  const gmailAppPassword = cleanEnv(env.GMAIL_APP_PASSWORD);
  const smtpHost = cleanEnv(env.SMTP_HOST);
  const smtpUser = cleanEnv(env.SMTP_USER);
  const smtpPass = cleanEnv(env.SMTP_PASS);
  const parsedPort = Number(cleanEnv(env.SMTP_PORT));
  const smtpPort =
    Number.isInteger(parsedPort) && parsedPort > 0 && parsedPort <= 65535
      ? parsedPort
      : 587;
  const smtpSecureEnv = cleanEnv(env.SMTP_SECURE);
  const smtpSecure =
    smtpSecureEnv !== undefined
      ? smtpSecureEnv.toLowerCase() === 'true'
      : smtpPort === 465;

  const toEmail =
    cleanEmailEnv(env.CONTACT_TO_EMAIL) ||
    gmailUser ||
    cleanEmailEnv(smtpUser) ||
    DEFAULT_CONTACT_RECIPIENT;

  const discordWebhookUrl = sanitizeDiscordWebhookUrl(cleanEnv(env.DISCORD_WEBHOOK_URL));

  const sharedFallbacks = {
    gmailUser,
    gmailAppPassword,
    smtpHost,
    smtpPort,
    smtpSecure,
    smtpUser,
    smtpPass,
    discordWebhookUrl,
  };

  if (resendApiKey) {
    return {
      ...sharedFallbacks,
      provider: 'resend',
      toEmail,
      fromEmail:
        cleanEnv(env.CONTACT_FROM_EMAIL) ||
        'PixelAayush Portfolio <onboarding@resend.dev>',
      resendApiKey,
      isConfigured: true,
    };
  }

  if (gmailUser && gmailAppPassword) {
    return {
      ...sharedFallbacks,
      provider: 'gmail',
      toEmail,
      fromEmail: `PixelAayush Portfolio <${gmailUser}>`,
      isConfigured: true,
    };
  }

  if (smtpHost && smtpUser && smtpPass) {
    return {
      ...sharedFallbacks,
      provider: 'smtp',
      toEmail,
      fromEmail:
        cleanEnv(env.CONTACT_FROM_EMAIL) ||
        `PixelAayush Portfolio <${smtpUser}>`,
      isConfigured: true,
    };
  }

  return {
    ...sharedFallbacks,
    provider: 'none',
    toEmail,
    fromEmail: '',
    isConfigured: Boolean(discordWebhookUrl),
  };
}

export function buildContactEmailContent(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): { subject: string; text: string; html: string } {
  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessageHtml = escapeHtml(payload.message).replace(/\n/g, '<br />');

  return {
    subject: `[PixelAayush Contact] ${payload.subject}`,
    text: `Name: ${payload.name}\nEmail: ${payload.email}\nSubject: ${payload.subject}\n\n${payload.message}`,
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e4e4e7; border-radius: 12px;">
        <h2 style="margin: 0 0 16px; color: #7e22ce;">New Portfolio Inquiry</h2>
        <p style="margin: 6px 0;"><strong>Name:</strong> ${safeName}</p>
        <p style="margin: 6px 0;"><strong>Email:</strong> ${safeEmail}</p>
        <p style="margin: 6px 0;"><strong>Subject:</strong> ${safeSubject}</p>
        <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
        <p style="margin: 0; line-height: 1.6; color: #18181b;">${safeMessageHtml}</p>
      </div>
    `,
  };
}
