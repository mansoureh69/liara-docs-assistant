import "server-only";

type Entry = { count: number; resetAt: number };
const entries = new Map<string, Entry>();
const WINDOW_MS = 60_000;
const LIMIT = 10;

/** In-memory development limiter. Use Redis/shared storage when deploying more than one instance. */
export function enforceRateLimit(identifier: string) {
  const now = Date.now();
  const current = entries.get(identifier);
  if (!current || current.resetAt <= now) {
    entries.set(identifier, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, remaining: LIMIT - 1, resetAt: now + WINDOW_MS };
  }
  current.count += 1;
  return { allowed: current.count <= LIMIT, remaining: Math.max(0, LIMIT - current.count), resetAt: current.resetAt };
}
