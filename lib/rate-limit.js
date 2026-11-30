import { Redis } from "@upstash/redis";
import { Ratelimit } from "@upstash/ratelimit";

const redis =
  process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
    ? Redis.fromEnv()
    : null;

const limiters = new Map();
const memory = new Map(); // fallback for local dev

export async function checkRateLimit(key, max = 5, windowSec = 3600) {
  const message = "Too many requests. Please try again after some time.";

  if (redis) {
    const id = `${max}:${windowSec}`;
    if (!limiters.has(id)) {
      limiters.set(
        id,
        new Ratelimit({
          redis,
          limiter: Ratelimit.slidingWindow(max, `${windowSec} s`),
          prefix: "jobsathi",
        })
      );
    }
    const { success } = await limiters.get(id).limit(key);
    if (!success) throw new Error(message);
    return;
  }

  const now = Date.now();
  const recent = (memory.get(key) || []).filter((t) => now - t < windowSec * 1000);
  if (recent.length >= max) throw new Error(message);
  recent.push(now);
  memory.set(key, recent);
}