import { neon } from "@neondatabase/serverless";
import type { Db } from "./types";

/**
 * Neon Postgres over HTTP (works in Vercel serverless functions).
 *
 * Connection string: DATABASE_URL, which the Vercel → Storage → Neon
 * integration sets automatically. POSTGRES_URL is accepted as a fallback.
 * Returns null when no database is configured, so callers can degrade
 * gracefully instead of crashing.
 */
let cached: Db | null | undefined;

export function getDb(): Db | null {
  if (cached !== undefined) return cached;
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) return (cached = null);
  const sql = neon(url);
  cached = {
    async query<T>(text: string, params: unknown[] = []) {
      return (await sql.query(text, params)) as T[];
    },
  };
  return cached;
}
