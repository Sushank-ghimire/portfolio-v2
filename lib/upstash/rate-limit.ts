import { createHash, randomUUID } from "crypto";
import { redis } from "./redis";

const COOLDOWN = 60 * 60;
const LOCK_TTL = 60;

function hashIp(ip: string) {
  return createHash("sha256").update(ip).digest("hex");
}

export function getClientIp(request: Request) {
  return (
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    null
  );
}

export async function acquireContactLock(ip: string) {
  const identifier = hashIp(ip);
  const lockKey = `contact:lock:${identifier}`;
  const cooldownKey = `contact:cooldown:${identifier}`;
  const token = randomUUID();

  const result = await redis.set(lockKey, token, {
    nx: true,
    ex: LOCK_TTL,
  });

  if (result !== "OK") {
    return { allowed: false as const, reason: "processing" as const };
  }

  try {
    const remaining = await redis.ttl(cooldownKey);

    if (remaining > 0) {
      await releaseContactLock(lockKey, token);

      return {
        allowed: false as const,
        reason: "cooldown" as const,
        retryAfter: remaining,
      };
    }

    return {
      allowed: true as const,
      identifier,
      lockKey,
      token,
    };
  } catch (error) {
    await releaseContactLock(lockKey, token).catch(() => {});
    throw error;
  }
}

export async function markContactSuccess(identifier: string) {
  await redis.set(`contact:cooldown:${identifier}`, "1", {
    ex: COOLDOWN,
  });
}

export async function releaseContactLock(lockKey: string, token: string) {
  await redis.eval(
    `if redis.call("GET", KEYS[1]) == ARGV[1] then
       return redis.call("DEL", KEYS[1])
     end
     return 0`,
    [lockKey],
    [token],
  );
}
