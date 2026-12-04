import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createRateLimiter,
  validateContactInput,
} from './src/utils/contactValidation.ts';
import {
  buildContactEmailContent,
  resolveMailTransport,
} from './src/utils/mailConfig.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);
app.use(express.json({ limit: '16kb' }));

const checkContactRateLimit = createRateLimiter(8, 10 * 60 * 1000);

app.get('/api/contact/status', (_req, res) => {
  const mailConfig = resolveMailTransport(process.env);
  res.json({
    mailConfigured: mailConfig.isConfigured,
    provider: mailConfig.provider,
  });
});

app.post('/api/contact', async (req, res) => {
  const clientIp = req.ip || 'unknown';
  const rate = checkContactRateLimit(clientIp);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec));
    return res.status(429).json({
      ok: false,
      error: `Too many requests. Please try again in ${rate.retryAfterSec} seconds.`,
    });
  }

  const validation = validateContactInput(req.body);
  if (!validation.valid || !validation.sanitized) {
    return res.status(400).json({
      ok: false,
      errors: validation.errors,
      error: validation.errors.message || 'Please review the highlighted fields.',
    });
  }

  const { name, email, subject, message } = validation.sanitized;
  const mailConfig = resolveMailTransport(process.env);

  if (!mailConfig.isConfigured) {
    return res.status(200).json({
      ok: true,
      delivered: false,
      mode: 'unconfigured',
      message:
        'Your message passed validation. Instant server delivery is not enabled yet — use Compose in Gmail, Open Email App, or Copy Message below to send it directly.',
    });
  }

  const content = buildContactEmailContent({ name, email, subject, message });
  let emailDelivered = false;
  let webhookDelivered = false;
  let providerReason = '';

  if (mailConfig.resendApiKey) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${mailConfig.resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: mailConfig.fromEmail,
          to: [mailConfig.toEmail],
          reply_to: email,
          subject: content.subject,
          text: content.text,
          html: content.html,
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (response.ok) {
        emailDelivered = true;
      } else {
        const errBody = (await response.json().catch(() => ({}))) as {
          message?: string;
          name?: string;
        };
        providerReason = errBody.message || `HTTP ${response.status}`;
        console.error('[contact] Resend rejected delivery:', response.status, providerReason);
      }
    } catch (err) {
      providerReason = err instanceof Error ? err.message : 'Network timeout';
      console.error('[contact] Resend request failed:', providerReason);
    }
  }

  if (!emailDelivered && mailConfig.gmailUser && mailConfig.gmailAppPassword) {
    try {
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: mailConfig.gmailUser,
          pass: mailConfig.gmailAppPassword,
        },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000,
      });
      await transporter.sendMail({
        from: mailConfig.fromEmail,
        to: mailConfig.toEmail,
        replyTo: email,
        subject: content.subject,
        text: content.text,
        html: content.html,
      });
      emailDelivered = true;
    } catch (err) {
      providerReason = err instanceof Error ? err.message : 'Gmail SMTP error';
      console.error('[contact] Gmail SMTP failed:', providerReason);
    }
  }

  if (!emailDelivered && mailConfig.smtpHost && mailConfig.smtpUser && mailConfig.smtpPass) {
    try {
      const transporter = nodemailer.createTransport({
        host: mailConfig.smtpHost,
        port: mailConfig.smtpPort ?? 587,
        secure: Boolean(mailConfig.smtpSecure),
        auth: {
          user: mailConfig.smtpUser,
          pass: mailConfig.smtpPass,
        },
        connectionTimeout: 8000,
        greetingTimeout: 8000,
        socketTimeout: 8000,
      });
      await transporter.sendMail({
        from: mailConfig.fromEmail,
        to: mailConfig.toEmail,
        replyTo: email,
        subject: content.subject,
        text: content.text,
        html: content.html,
      });
      emailDelivered = true;
    } catch (err) {
      providerReason = err instanceof Error ? err.message : 'SMTP error';
      console.error('[contact] SMTP failed:', providerReason);
    }
  }

  if (mailConfig.discordWebhookUrl) {
    try {
      const webhookResponse = await fetch(mailConfig.discordWebhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          embeds: [
            {
              title: content.subject,
              description: message.slice(0, 1800),
              color: 0xa855f7,
              fields: [
                { name: 'From', value: `${name} (${email})`, inline: false },
              ],
            },
          ],
        }),
        signal: AbortSignal.timeout(6000),
      });
      webhookDelivered = webhookResponse.ok;
    } catch {
      webhookDelivered = false;
    }
  }

  if (!emailDelivered && !webhookDelivered) {
    return res.status(502).json({
      ok: false,
      delivered: false,
      error:
        'Unable to deliver through the configured mail relay right now. Use Compose in Gmail or Open Email App below to send directly.',
    });
  }

  return res.status(200).json({
    ok: true,
    delivered: true,
    mode: mailConfig.provider !== 'none' ? mailConfig.provider : 'webhook',
    message: 'Thanks! Your message has been sent directly to PixelAayush.',
  });
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`PixelAayush server listening on http://localhost:${PORT}`);
  });
}

startServer();
