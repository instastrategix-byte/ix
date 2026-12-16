"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, SESSION_TTL_MS, adminConfig, createSessionToken, passwordMatches } from "@/lib/admin/session";
import { requireAdmin } from "@/lib/admin/auth";
import { allow } from "@/lib/chat/rate-limit";
import { getDb } from "@/lib/db/client";
import { LEAD_STATUSES, setSubmissionStatus, type LeadStatus } from "@/lib/leads/repo";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const cfg = adminConfig();
  if (!cfg) return { error: "Admin is not set up. Add ADMIN_PASSWORD and ADMIN_SESSION_SECRET to the environment." };

  const ip = headers().get("x-forwarded-for")?.split(",")[0]?.trim() || "anonymous";
  if (!allow(`admin-login:${ip}`, 5, 15 * 60_000)) return { error: "Too many attempts. Try again in 15 minutes." };

  const password = String(form.get("password") ?? "");
  if (!passwordMatches(password, cfg.password, cfg.secret)) return { error: "Incorrect password." };

  cookies().set(SESSION_COOKIE, createSessionToken(cfg.secret), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1000),
  });
  redirect("/admin/leads");
}

export async function logout(): Promise<void> {
  cookies().delete(SESSION_COOKIE);
  redirect("/admin");
}

export async function updateStatus(form: FormData): Promise<void> {
  requireAdmin();
  const db = getDb();
  const id = Number(form.get("id"));
  const status = String(form.get("status")) as LeadStatus;
  if (!db || !Number.isInteger(id) || id <= 0 || !LEAD_STATUSES.includes(status)) return;
  await setSubmissionStatus(db, id, status);
  revalidatePath("/admin/leads");
}
