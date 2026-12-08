const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 8;

interface AttemptRecord {
  count: number;
  resetAt: number;
}

const attemptsByKey = new Map<string, AttemptRecord>();

export function checkLoginRateLimit(key: string): { allowed: boolean; retryAfterMinutes: number } {
  const now = Date.now();
  const existing = attemptsByKey.get(key);

  if (!existing || existing.resetAt <= now) {
    return { allowed: true, retryAfterMinutes: 0 };
  }

  if (existing.count >= MAX_ATTEMPTS) {
    const retryAfterMinutes = Math.max(1, Math.ceil((existing.resetAt - now) / 60000));
    return { allowed: false, retryAfterMinutes };
  }

  return { allowed: true, retryAfterMinutes: 0 };
}

export function recordFailedLoginAttempt(key: string): void {
  const now = Date.now();
  const existing = attemptsByKey.get(key);

  if (!existing || existing.resetAt <= now) {
    attemptsByKey.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return;
  }

  attemptsByKey.set(key, { count: existing.count + 1, resetAt: existing.resetAt });
}

export function clearLoginAttempts(key: string): void {
  attemptsByKey.delete(key);
}
