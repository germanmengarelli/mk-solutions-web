import { Redis } from "@upstash/redis";

const redis = Redis.fromEnv();

export async function rateLimit(scope: string, ip: string, limit = 5, windowSec = 600) {
  const key = `rl:${scope}:${ip}`;

  const current = await redis.incr(key);
  if (current === 1) {
    await redis.expire(key, windowSec);
  }

  if (current > limit) {
    throw new Error("TOO_MANY_ATTEMPTS");
  }
}
