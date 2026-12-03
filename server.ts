import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  createRateLimiter,
  escapeHtml,
  validateContactInput,
} from './src/utils/contactValidation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

app.set('trust proxy', 1);
app.use(express.json({ limit: '16kb' }));

const checkContactRateLimit = createRateLimiter(8, 10 * 60 * 1000);

function isMailConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_TO_EMAIL?.trim(),
  );
}

app.get('/api/contact/status', (_req, res) => {
  res.json({
    mailConfigured: isMailConfigured(),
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

  if (!isMailConfigured()) {
    return res.status(200).json({
      ok: true,
      delivered: false,
      mode: 'unconfigured',
      message:
        'Your message passed validation, but no external email service is configured on this server yet. Please use the direct email draft option or reach out via Discord or GitHub.',
    });
  }

  const resendKey = process.env.RESEND_API_KEY!.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL!.trim();

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'PixelAayush Portfolio <onboarding@resend.dev>',
        to: [toEmail],
        reply_to: email,
        subject: `[PixelAayush Contact] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        html: `
          <h2>New Portfolio Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
          <hr />
          <p>${escapeHtml(message).replace(/\n/g, '<br />')}</p>
        `,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        delivered: false,
        error: 'The configured mail relay rejected the request. Please try again later.',
      });
    }

    return res.status(200).json({
      ok: true,
      delivered: true,
      mode: 'relay',
      message: 'Thanks! Your message has been sent successfully.',
    });
  } catch {
    return res.status(502).json({
      ok: false,
      delivered: false,
      error: 'Unable to reach the configured email service right now.',
    });
  }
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
