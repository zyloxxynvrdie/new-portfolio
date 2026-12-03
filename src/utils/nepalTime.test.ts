import test from 'node:test';
import assert from 'node:assert/strict';
import { formatNepalTime } from './nepalTime';

test('formatNepalTime formats UTC timestamp into NPT (UTC+05:45)', () => {
  // 2026-01-01 00:00 UTC == 05:45 AM NPT
  const sample = new Date('2026-01-01T00:00:00.000Z');
  assert.equal(formatNepalTime(sample), '05:45 AM NPT');
});
