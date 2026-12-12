"use client";

import { useState } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "success" | "unavailable" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Digital Pulse newsletter form. Posts to /api/digital-pulse/subscribe. */
export function NewsletterSignup({ variant = "panel", className }: { variant?: "panel" | "inline"; className?: string }) {
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    setStatus("loading");
    try {
      const res = await fetch("/api/digital-pulse/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: email.trim(), company }),
      });
      if (res.ok) {
        setStatus("success");
        setEmail("");
      } else if (res.status === 503) setStatus("unavailable");
      else if (res.status === 422) {
        setStatus("idle");
        setError("Enter a valid email address.");
      } else setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  const dark = variant === "panel";

  return (
    <div className={cn(dark ? "dark relative overflow-hidden rounded-5xl bg-panel p-8 text-snow md:p-12" : "rounded-4xl border border-border p-6 md:p-8", className)}>
      {dark && <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />}
      {dark && <div aria-hidden className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/10" />}
      <div className={cn("relative grid gap-8", dark && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center")}>
        <div>
          <p className={cn("inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]", dark ? "text-white/60" : "text-muted-foreground")}>
            <Mail className="h-3.5 w-3.5" aria-hidden /> The Digital Pulse briefing
          </p>
          <h2 className={cn("mt-3 text-balance font-display font-semibold tracking-tight", dark ? "text-3xl md:text-4xl" : "text-2xl")}>
            What changed, why it matters, what to do next.
          </h2>
          <p className={cn("mt-3 max-w-md text-sm leading-relaxed", dark ? "text-white/60" : "text-muted-foreground")}>
            New stories from the desk in your inbox: AI, search, marketing, web and commerce, each with sources. No spam; unsubscribe any time.
          </p>
        </div>

        {status === "success" ? (
          <div role="status" className="flex items-start gap-3">
            <CheckCircle2 className="h-6 w-6 shrink-0" />
            <div>
              <p className="font-semibold">You&apos;re on the list.</p>
              <p className={cn("mt-1 text-sm", dark ? "text-white/60" : "text-muted-foreground")}>Check your inbox to confirm your subscription.</p>
            </div>
          </div>
        ) : status === "unavailable" ? (
          <div role="status" className="flex items-start gap-3">
            <Mail className="h-6 w-6 shrink-0" />
            <div>
              <p className="font-semibold">Email sign-up opens soon.</p>
              <p className={cn("mt-1 text-sm", dark ? "text-white/60" : "text-muted-foreground")}>
                Want the first issue? Email{" "}
                <a className="underline underline-offset-4" href={`mailto:${siteConfig.email}?subject=Digital%20Pulse%20briefing`}>{siteConfig.email}</a> and we&apos;ll add you.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="w-full">
            <label htmlFor={`pulse-email-${variant}`} className="sr-only">Email address</label>
            <div className={cn("flex flex-col gap-2 rounded-3xl p-1.5 sm:flex-row sm:rounded-full", dark ? "bg-white/10 ring-1 ring-white/15" : "bg-muted ring-1 ring-input", "transition-shadow focus-within:ring-2 focus-within:ring-ring")}>
              <input
                id={`pulse-email-${variant}`}
                type="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                aria-invalid={!!error}
                aria-describedby={error ? `pulse-email-error-${variant}` : undefined}
                className={cn("min-w-0 flex-1 bg-transparent px-4 py-3 text-sm outline-none", dark ? "placeholder:text-white/50" : "placeholder:text-subtle")}
              />
              {/* Honeypot */}
              <input type="text" tabIndex={-1} autoComplete="off" value={company} onChange={(e) => setCompany(e.target.value)} className="hidden" aria-hidden />
              <button
                type="submit"
                disabled={status === "loading"}
                className={cn(
                  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-opacity disabled:opacity-60",
                  dark ? "bg-snow text-ink hover:bg-white" : "bg-foreground text-background hover:opacity-90", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-transparent"
                )}
              >
                {status === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <>Subscribe <ArrowRight className="h-4 w-4" /></>}
              </button>
            </div>
            {error && <p id={`pulse-email-error-${variant}`} className="mt-2 flex items-center gap-1.5 text-sm text-danger"><AlertCircle className="h-4 w-4" /> {error}</p>}
            {status === "error" && <p className="mt-2 flex items-center gap-1.5 text-sm text-danger"><AlertCircle className="h-4 w-4" /> Something went wrong. Please try again.</p>}
          </form>
        )}
      </div>
    </div>
  );
}
