import { StringColorProps } from 'types/password';

const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIGITS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{};:,.<>/?';

const MIN_GOOD_LENGTH = 8;

const LEVELS: StringColorProps[] = [
  { label: 'Poor', color: 'error.main' },
  { label: 'Weak', color: 'warning.main' },
  { label: 'Normal', color: 'warning.dark' },
  { label: 'Good', color: 'success.main' },
  { label: 'Strong', color: 'success.dark' }
];

/**
 * Scores a password from 0 to 4, one point for each of:
 * enough length, a digit, a symbol, and both lower- and upper-case letters.
 */
export function strengthIndicator(password: string): number {
  const checks = [
    password.length >= MIN_GOOD_LENGTH,
    /\d/.test(password),
    /[^A-Za-z0-9\s]/.test(password),
    /[a-z]/.test(password) && /[A-Z]/.test(password)
  ];
  return checks.filter(Boolean).length;
}

/** Label and palette color for a strength score. */
export function strengthColor(score: number): StringColorProps | undefined {
  return LEVELS[Math.max(0, Math.min(score, LEVELS.length - 1))];
}

function randomIndex(max: number): number {
  const buffer = new Uint32Array(1);
  crypto.getRandomValues(buffer);
  return buffer[0] % max;
}

const pick = (chars: string) => chars[randomIndex(chars.length)];

/** Random password of a length within the bounds, containing every character class. */
export function generateValidPassword(minLength = 8, maxLength = 30): string {
  const length = minLength + randomIndex(Math.max(1, maxLength - minLength + 1));
  const all = LOWER + UPPER + DIGITS + SYMBOLS;
  const chars = [pick(LOWER), pick(UPPER), pick(DIGITS), pick(SYMBOLS)];
  while (chars.length < length) chars.push(pick(all));

  // Fisher–Yates shuffle so the guaranteed classes are not always first.
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomIndex(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}
