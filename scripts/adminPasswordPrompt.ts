import { stdin, stdout } from 'node:process';
import { StringDecoder } from 'node:string_decoder';

const COMMON_PASSWORD_PATTERNS = [
  'password',
  'admin',
  'qwerty',
  'letmein',
  'welcome',
  'changeme',
  'iloveyou',
  'starry',
  'luxeora',
  'default',
  'abc123',
  'qazwsx',
];

const SEQUENCES = [
  '0123456789',
  'abcdefghijklmnopqrstuvwxyz',
  'qwertyuiop',
  'asdfghjkl',
  'zxcvbnm',
];

export function validateAdminPasswordStrength(password: string): void {
  if (Array.from(password).length < 12) {
    throw new Error('Password must be at least 12 characters.');
  }
  if (
    !/\p{L}/u.test(password) ||
    !/\p{N}/u.test(password) ||
    !/[^\p{L}\p{N}\s]/u.test(password)
  ) {
    throw new Error('Password must contain letters, numbers, and a symbol.');
  }
  if (Buffer.byteLength(password, 'utf8') > 72) {
    throw new Error('Password must be no more than 72 UTF-8 bytes.');
  }

  const lowered = password.toLowerCase();
  const compact = lowered.replace(/[^a-z0-9]/g, '');
  const normalized = lowered
    .replace(/[4@]/g, 'a')
    .replace(/3/g, 'e')
    .replace(/[!1|]/g, 'i')
    .replace(/0/g, 'o')
    .replace(/[$5]/g, 's')
    .replace(/7/g, 't')
    .replace(/[^a-z0-9]/g, '');
  const hasCommonPattern = COMMON_PASSWORD_PATTERNS.some((pattern) =>
    compact.includes(pattern) || normalized.includes(pattern)
  );
  const hasSequence = SEQUENCES.some((sequence) => {
    for (let index = 0; index <= sequence.length - 6; index += 1) {
      const fragment = sequence.slice(index, index + 6);
      if (compact.includes(fragment) || compact.includes([...fragment].reverse().join(''))) {
        return true;
      }
    }
    return false;
  });

  if (hasCommonPattern || hasSequence || /(.)\1{5,}/u.test(password)) {
    throw new Error('Choose a less common password without repeated or sequential patterns.');
  }
}

function readHidden(prompt: string): Promise<string> {
  if (!stdin.isTTY || !stdout.isTTY || typeof stdin.setRawMode !== 'function') {
    return Promise.reject(new Error('Run this command in an interactive terminal.'));
  }

  const wasRaw = stdin.isRaw ?? false;
  const decoder = new StringDecoder('utf8');
  stdout.write(prompt);
  stdin.setRawMode(true);
  stdin.resume();

  return new Promise((resolve, reject) => {
    let value = '';
    let settled = false;

    const finish = (error?: Error) => {
      if (settled) return;
      settled = true;
      stdin.removeListener('data', onData);
      stdin.removeListener('end', onEnd);
      stdin.setRawMode(wasRaw);
      stdin.pause();
      stdout.write('\n');
      if (error) reject(error);
      else resolve(value);
    };

    const onData = (chunk: Buffer | string) => {
      for (const character of decoder.write(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))) {
        if (character === '\u0003' || character === '\u0004') {
          finish(new Error('Password entry cancelled.'));
          return;
        }
        if (character === '\r' || character === '\n') {
          finish();
          return;
        }
        if (character === '\u0008' || character === '\u007f') {
          value = Array.from(value).slice(0, -1).join('');
        } else if (character >= ' ') {
          value += character;
        }
      }
    };
    const onEnd = () => finish(new Error('Password entry cancelled.'));

    stdin.on('data', onData);
    stdin.once('end', onEnd);
  });
}

export async function promptForStrongAdminPassword(): Promise<string> {
  const password = await readHidden('New admin password: ');
  const confirmation = await readHidden('Confirm new admin password: ');
  if (password !== confirmation) {
    throw new Error('Passwords do not match.');
  }
  validateAdminPasswordStrength(password);
  return password;
}
