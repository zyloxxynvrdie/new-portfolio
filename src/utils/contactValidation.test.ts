import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMailtoHref,
  createRateLimiter,
  escapeHtml,
  validateContactInput,
} from './contactValidation';

test('validateContactInput rejects missing or invalid fields', () => {
  const result = validateContactInput({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactInput rejects filled honeypot field', () => {
  const result = validateContactInput({
    name: 'Aayush',
    email: 'aayush@example.com',
    subject: 'Valid Subject',
    message: 'This is a valid test message.',
    website: 'https://spam.invalid',
  });

  assert.equal(result.valid, false);
});

test('validateContactInput sanitizes control characters and accepts valid payloads', () => {
  const result = validateContactInput({
    name: '  Aayush\r\nTester  ',
    email: ' aayush@example.com ',
    subject: 'Project\nCollaboration',
    message: '  Hello PixelAayush, let us collaborate on a web app.  ',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.sanitized, {
    name: 'Aayush Tester',
    email: 'aayush@example.com',
    subject: 'Project Collaboration',
    message: 'Hello PixelAayush, let us collaborate on a web app.',
  });
});

test('escapeHtml encodes special characters safely', () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script>'),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;',
  );
});

test('buildMailtoHref encodes recipient, subject, and body cleanly', () => {
  const href = buildMailtoHref('hello@example.com', {
    name: 'Sam',
    email: 'sam@example.com',
    subject: 'Hosting',
    message: 'Need Minecraft hosting info.',
  });

  assert.ok(href.startsWith('mailto:hello%40example.com?subject='));
  assert.ok(href.includes('Need%20Minecraft%20hosting%20info.'));
});

test('createRateLimiter blocks requests exceeding window threshold and resets after window', () => {
  const check = createRateLimiter(2, 1000);
  assert.equal(check('1.2.3.4', 100).allowed, true);
  assert.equal(check('1.2.3.4', 200).allowed, true);
  const blocked = check('1.2.3.4', 300);
  assert.equal(blocked.allowed, false);
  assert.equal(blocked.retryAfterSec, 1);

  assert.equal(check('1.2.3.4', 1200).allowed, true);
});
