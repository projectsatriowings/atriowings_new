interface RateLimitEntry {
  count: number;
  resetAt: number;
}

export interface RateLimitOptions {
  /**
   * When true and Upstash Redis is configured, Redis outages/timeouts/401s
   * fail closed (deny request) instead of falling back to per-instance memory.
   */
  failClosedOnRedisError?: boolean;
  /** Request timeout in ms for Upstash REST calls (default 2500ms). */
  timeoutMs?: number;
}

const memoryStore = new Map<string, RateLimitEntry>();
const MAX_STORE_ENTRIES = 5000;

export function clearMemoryRateLimitStore() {
  memoryStore.clear();
}

function checkMemoryRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number
): { allowed: boolean; retryAfterSeconds: number; mode: "memory" } {
  const now = Date.now();

  if (memoryStore.size > MAX_STORE_ENTRIES) {
    for (const [k, v] of memoryStore.entries()) {
      if (now > v.resetAt) memoryStore.delete(k);
    }
  }

  const existing = memoryStore.get(key);
  if (!existing || now > existing.resetAt) {
    memoryStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0, mode: "memory" };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
      mode: "memory",
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0, mode: "memory" };
}

/**
 * Distributed rate limiter using Upstash Redis REST API when configured
 * (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN), with explicit
 * fail-closed support for sensitive operations (e.g., admin login) or
 * bounded in-memory fallback for single-instance deployments.
 */
export async function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
  options: RateLimitOptions = {}
): Promise<{
  allowed: boolean;
  retryAfterSeconds: number;
  mode: "redis" | "memory" | "fail-closed";
}> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!redisUrl || !redisToken) {
    return checkMemoryRateLimit(key, maxRequests, windowMs);
  }

  const { failClosedOnRedisError = false, timeoutMs = 2500 } = options;

  try {
    const windowSeconds = Math.max(1, Math.ceil(windowMs / 1000));
    const redisKey = `ratelimit:${key}`;
    const res = await fetch(`${redisUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", redisKey],
        ["EXPIRE", redisKey, windowSeconds, "NX"],
        ["TTL", redisKey],
      ]),
      cache: "no-store",
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) {
      console.error(`[RateLimit] Redis REST returned HTTP ${res.status}`);
      if (failClosedOnRedisError) {
        return { allowed: false, retryAfterSeconds: 60, mode: "fail-closed" };
      }
      return checkMemoryRateLimit(key, maxRequests, windowMs);
    }

    const data = (await res.json()) as Array<{ result: number }>;
    const count = Number(data?.[0]?.result ?? 1);
    const ttl = Number(data?.[2]?.result ?? windowSeconds);

    if (count > maxRequests) {
      return {
        allowed: false,
        retryAfterSeconds: Math.max(1, ttl > 0 ? ttl : windowSeconds),
        mode: "redis",
      };
    }

    return { allowed: true, retryAfterSeconds: 0, mode: "redis" };
  } catch (err) {
    console.error("[RateLimit] Redis REST request failed:", (err as Error).message);
    if (failClosedOnRedisError) {
      return { allowed: false, retryAfterSeconds: 60, mode: "fail-closed" };
    }
    return checkMemoryRateLimit(key, maxRequests, windowMs);
  }
}
