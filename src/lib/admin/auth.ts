import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, adminConfig, verifySessionToken } from "./session";

/** True when the request carries a valid admin session cookie. */
export function isAdmin(): boolean {
  const cfg = adminConfig();
  if (!cfg) return false;
  return verifySessionToken(cookies().get(SESSION_COOKIE)?.value, cfg.secret);
}

/** Use at the top of every admin page, action and route. */
export function requireAdmin(): void {
  if (!isAdmin()) redirect("/admin");
}
