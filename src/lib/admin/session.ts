import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Admin session tokens: "<expiresAtMs>.<hmac-sha256(expiresAtMs)>", signed with
 * ADMIN_SESSION_SECRET. Stateless, so nothing to store; rotate the secret to
 * sign everyone out.
 */

export const SESSION_COOKIE = "ix_admin";
export const SESSION_TTL_MS = 12 * 60 * 60 * 1000; // 12 hours
export const MIN_SECRET_LENGTH = 32;

function sign(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function createSessionToken(secret: string, now = Date.now(), ttl = SESSION_TTL_MS): string {
  const exp = String(now + ttl);
  return `${exp}.${sign(exp, secret)}`;
}

export function verifySessionToken(token: string | undefined, secret: string, now = Date.now()): boolean {
  if (!token || secret.length < MIN_SECRET_LENGTH) return false;
  const dot = token.indexOf(".");
  if (dot <= 0) return false;
  const exp = token.slice(0, dot);
  const mac = token.slice(dot + 1);
  if (!/^\d+$/.test(exp) || Number(exp) <= now) return false;
  return safeEqual(mac, sign(exp, secret));
}

/** Constant-time password check (compares HMACs so lengths never leak). */
export function passwordMatches(given: string, expected: string, secret: string): boolean {
  if (!expected) return false;
  return safeEqual(sign(given, secret), sign(expected, secret));
}

export type AdminConfig = { password: string; secret: string } | null;

/** Both env vars are required; a short secret disables admin rather than weakening it. */
export function adminConfig(env: Record<string, string | undefined> = process.env): AdminConfig {
  const password = env.ADMIN_PASSWORD ?? "";
  const secret = env.ADMIN_SESSION_SECRET ?? "";
  if (password.length < 8 || secret.length < MIN_SECRET_LENGTH) return null;
  return { password, secret };
}
