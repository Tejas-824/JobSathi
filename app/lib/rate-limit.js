// Simple in-memory limit. Resets on server restart. We'll move it to Upstash later.
const hits = new Map();

export function checkRateLimit(key, max = 5, windowMs = 60 * 60 * 1000) {
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((t) => now - t < windowMs);
  if (recent.length >= max) {
    throw new Error("Too many checks. Please try again after some time.");
  }
  recent.push(now);
  hits.set(key, recent);
}