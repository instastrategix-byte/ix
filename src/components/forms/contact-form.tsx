"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle, Mail, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/constants/site";
import { services } from "@/data/services";
import { pricingPlans } from "@/data/pricing";
import { budgets, contactSchema, planIds, serviceInterestValues, type ContactValues } from "@/lib/contact";

type Status = "idle" | "loading" | "success" | "not_configured" | "error";

const serviceTitle = new Map(services.map((s) => [s.slug, s.title]));
const serviceOptions = serviceInterestValues.map((v) => ({
  value: v,
  label: v === "not-sure" ? "Not sure yet, recommend a starting point" : serviceTitle.get(v) ?? v,
}));

const inputClass = "field py-3";

function mailtoFor(v: ContactValues) {
  const service = serviceOptions.find((o) => o.value === v.service)?.label ?? "";
  const subject = `Enquiry: ${service}${v.company ? ` (${v.company})` : ""}`;
  const plan = pricingPlans.find((p) => p.id === v.plan);
  const fields = [
    `Name: ${v.name}`,
    ...(v.company ? [`Company: ${v.company}`] : []),
    `Interested in: ${service}`,
    ...(plan ? [`Plan: ${plan.name}`] : []),
    `Budget: ${v.budget}`,
  ];
  const body = `${fields.join("\n")}\n\n${v.message}`;
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [lastValues, setLastValues] = useState<ContactValues | null>(null);
  const [plan, setPlan] = useState<ContactValues["plan"]>(undefined);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), defaultValues: { website: "" } });

  // Service pages link here as /contact?service=<slug>, pricing plans as /contact?plan=<id>.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("service");
    if (slug && (serviceInterestValues as readonly string[]).includes(slug)) {
      setValue("service", slug as ContactValues["service"]);
    }
    const planId = params.get("plan");
    if (planId && (planIds as readonly string[]).includes(planId)) {
      setPlan(planId as ContactValues["plan"]);
    }
  }, [setValue]);

  function clearPlan() {
    setPlan(undefined);
  }

  const chosenPlan = pricingPlans.find((p) => p.id === plan);

  async function onSubmit(fields: ContactValues) {
    const values = { ...fields, plan };
    setStatus("loading");
    setLastValues(values);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("success");
        reset();
        clearPlan();
        return;
      }
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      setStatus(data?.error === "not_configured" ? "not_configured" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="glass-card flex flex-col items-center p-10 text-center" role="status">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl icon-tile text-icon">
          <CheckCircle2 className="h-7 w-7" aria-hidden />
        </span>
        <h3 className="mt-5 text-xl font-semibold">Thanks, your message is with us</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          We&apos;ll reply within one business day, either with a few questions or a time to talk.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-card space-y-5 p-6 sm:p-8" noValidate>
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight">Tell us about your project</h2>
        <p className="mt-1 text-sm text-muted-foreground">Takes about two minutes. Fields marked optional can be skipped.</p>
      </div>

      {chosenPlan && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-tint px-4 py-3 text-sm">
          <span>
            Plan: <strong className="font-semibold">{chosenPlan.name}</strong>
            <span className="text-muted-foreground">
              {" "}
              · {chosenPlan.price}
              {chosenPlan.cadence}
            </span>
          </span>
          <button type="button" onClick={clearPlan} className="rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" aria-label="Remove plan">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input className={inputClass} autoComplete="name" placeholder="Jane Doe" {...register("name")} />
        </Field>
        <Field label="Work email" error={errors.email?.message}>
          <input className={inputClass} type="email" autoComplete="email" placeholder="jane@company.com" {...register("email")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company (optional)" error={errors.company?.message}>
          <input className={inputClass} autoComplete="organization" placeholder="Company Inc." {...register("company")} />
        </Field>
        <Field label="What do you need help with?" error={errors.service?.message}>
          <select className={inputClass} defaultValue="" {...register("service")}>
            <option value="" disabled>
              Choose a service
            </option>
            {serviceOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2 block text-sm font-medium">Monthly budget</legend>
        <div className="flex flex-wrap gap-2">
          {budgets.map((b) => (
            <label key={b} className="cursor-pointer">
              <input type="radio" value={b} className="peer sr-only" {...register("budget")} />
              <span className="inline-flex rounded-full border border-border bg-background/60 px-4 py-2 text-sm transition-colors hover:border-steel/50 peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">
                {b}
              </span>
            </label>
          ))}
        </div>
        {errors.budget?.message && <span className="mt-1.5 block text-xs text-danger">{errors.budget.message}</span>}
      </fieldset>

      <Field label="Where are you now, and where do you want to be?" error={errors.message?.message}>
        <textarea
          rows={5}
          className={cn(inputClass, "resize-none")}
          placeholder="Your goals, current channels, what's working and what isn't, and any deadlines."
          {...register("message")}
        />
      </Field>

      {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" {...register("website")} />
        </label>
      </div>

      {status === "not_configured" && lastValues && (
        <div className="rounded-2xl border border-border bg-muted/40 p-4 text-sm" role="alert">
          <p className="font-medium">The online form isn&apos;t connected yet, so this message hasn&apos;t been sent.</p>
          <p className="mt-1 text-muted-foreground">Your details are still here. Send them by email in one click instead:</p>
          <a
            href={mailtoFor(lastValues)}
            className="mt-3 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline"
          >
            <Mail className="h-4 w-4 text-icon" aria-hidden /> Email {siteConfig.email}
          </a>
        </div>
      )}

      {status === "error" && (
        <p className="flex items-start gap-2 text-sm text-danger" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>
            Something went wrong and your message wasn&apos;t sent. Please try again, or email{" "}
            <a href={`mailto:${siteConfig.email}`} className="underline">
              {siteConfig.email}
            </a>
            .
          </span>
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending...
          </>
        ) : (
          <>
            Send message <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        We use your details only to reply to this enquiry. See our{" "}
        <a href="/privacy" className="underline underline-offset-2">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-danger">{error}</span>}
    </label>
  );
}
