import assert from 'node:assert/strict';
import test from 'node:test';
import { validateAdminPasswordStrength } from './adminPasswordPrompt';

test('accepts a long password containing letters, numbers, and symbols', () => {
  assert.doesNotThrow(() => validateAdminPasswordStrength('Pineapple-Horizon9!'));
});

test('rejects passwords that are too short or miss a required character class', () => {
  assert.throws(() => validateAdminPasswordStrength('Abc123!'));
  assert.throws(() => validateAdminPasswordStrength('longpasswordonly'));
  assert.throws(() => validateAdminPasswordStrength('Longpassword123'));
});

test('rejects common, leetspeak, and sequential password patterns', () => {
  assert.throws(() => validateAdminPasswordStrength('P@ssw0rd-Long!'));
  assert.throws(() => validateAdminPasswordStrength('Atlas-123456!'));
});
