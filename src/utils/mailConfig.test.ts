import test from 'node:test';
import assert from 'node:assert/strict';
import { buildGmailComposeHref } from './contactValidation.ts';
import {
  buildContactEmailContent,
  DEFAULT_CONTACT_RECIPIENT,
  resolveMailTransport,
  sanitizeDiscordWebhookUrl,
} from './mailConfig.ts';

test('resolveMailTransport prioritizes Resend, then Gmail SMTP, then Custom SMTP', () => {
  const unconfigured = resolveMailTransport({});
  assert.equal(unconfigured.provider, 'none');
  assert.equal(unconfigured.toEmail, DEFAULT_CONTACT_RECIPIENT);
  assert.equal(unconfigured.isConfigured, false);

  const gmail = resolveMailTransport({
    GMAIL_USER: 'owner@gmail.com',
    GMAIL_APP_PASSWORD: 'app-password-secret',
  });
  assert.equal(gmail.provider, 'gmail');
  assert.equal(gmail.toEmail, 'owner@gmail.com');
  assert.equal(gmail.isConfigured, true);

  const smtp = resolveMailTransport({
    SMTP_HOST: 'smtp.example.org',
    SMTP_PORT: '465',
    SMTP_USER: 'mailer@example.org',
    SMTP_PASS: 'smtp-secret',
    CONTACT_TO_EMAIL: 'inbox@example.org',
  });
  assert.equal(smtp.provider, 'smtp');
  assert.equal(smtp.smtpPort, 465);
  assert.equal(smtp.smtpSecure, true);
  assert.equal(smtp.toEmail, 'inbox@example.org');

  const resend = resolveMailTransport({
    RESEND_API_KEY: 're_test_key',
    GMAIL_USER: 'owner@gmail.com',
  });
  assert.equal(resend.provider, 'resend');
  assert.equal(resend.toEmail, 'owner@gmail.com');

  const malformedTo = resolveMailTransport({
    RESEND_API_KEY: '"re_test_key"',
    CONTACT_TO_EMAIL: 'not-an-email-address',
  });
  assert.equal(malformedTo.provider, 'resend');
  assert.equal(malformedTo.resendApiKey, 're_test_key');
  assert.equal(malformedTo.toEmail, DEFAULT_CONTACT_RECIPIENT);
});

test('sanitizeDiscordWebhookUrl allows only official HTTPS Discord webhook URLs', () => {
  assert.equal(
    sanitizeDiscordWebhookUrl('https://discord.com/api/webhooks/12345/abcdef'),
    'https://discord.com/api/webhooks/12345/abcdef',
  );
  assert.equal(
    sanitizeDiscordWebhookUrl('http://127.0.0.1:8080/api/webhooks/12345/abcdef'),
    undefined,
  );
  assert.equal(
    sanitizeDiscordWebhookUrl('https://evil.example.com/api/webhooks/12345/abcdef'),
    undefined,
  );
});

test('buildContactEmailContent escapes HTML safely and preserves line breaks', () => {
  const email = buildContactEmailContent({
    name: 'Aayush <dev>',
    email: 'sender@example.com',
    subject: 'Web App',
    message: 'Line 1\n<script>xss()</script>',
  });

  assert.equal(email.subject, '[PixelAayush Contact] Web App');
  assert.ok(email.html.includes('Aayush &lt;dev&gt;'));
  assert.ok(email.html.includes('Line 1<br />&lt;script&gt;xss()&lt;/script&gt;'));
  assert.ok(!email.html.includes('<script>'));
});

test('buildGmailComposeHref encodes recipient, subject, and body into Gmail compose URL', () => {
  const href = buildGmailComposeHref('pixelaayush@gmail.com', {
    name: 'Sam',
    email: 'sam@example.com',
    subject: 'FlaggerHost Plan',
    message: 'Interested in hosting.',
  });

  assert.ok(href.startsWith('https://mail.google.com/mail/?view=cm&fs=1&to=pixelaayush%40gmail.com'));
  assert.ok(href.includes('FlaggerHost%20Plan'));
  assert.ok(href.includes('Interested%20in%20hosting.'));
});
