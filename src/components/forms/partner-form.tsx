"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle, Mail, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/constants/site";
import { partnerRegions, partnerSchema, partnerTypeLabels, partnerTypeValues, type PartnerValues } from "@/lib/partner";

type Status = "idle" | "loading" | "success" | "not_configured" | "error";

const inputClass = "field py-3";

function mailtoFor(v: PartnerValues) {
  const subject = `Partner application: ${partnerTypeLabels[v.type]} (${v.company})`;
  const fields = [
    `Name: ${v.name}`,
    `Company: ${v.company}`,
    ...(v.website ? [`Website: ${v.website}`] : []),
    `Partnership type: ${partnerTypeLabels[v.type]}`,
    `Region: ${v.region}`,
  ];
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${fields.join("\n")}\n\n${v.message}`)}`;
}

export function PartnerForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [lastValues, setLastValues] = useState<PartnerValues | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<PartnerValues>({ resolver: zodResolver(partnerSchema), defaultValues: { url: "" } });

  // The partners page links here as /partners/apply?type=<type>: preselect it.
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (type && (partnerTypeValues as readonly string[]).includes(type)) setValue("type", type as PartnerValues["type"]);
  }, [setValue]);

  async function onSubmit(values: PartnerValues) {
    setStatus("loading");
    setLastValues(values);
    try {
      const res = await fetch("/api/partners", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.ok) {
        setStatus("success");
        reset();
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
        <h2 className="mt-5 text-xl font-semibold">Thanks, your application is with us</h2>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          We review every application and will get back to you, either with questions or a time to talk.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass-card space-y-5 p-6 sm:p-8" noValidate>
      <div>
        <h2 className="font-display text-xl font-semibold tracking-tight">Apply to partner with us</h2>
        <p className="mt-1 text-sm text-muted-foreground">Takes about three minutes. We read every application.</p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message}>
          <input className={inputClass} autoComplete="name" placeholder="Jane Doe" {...register("name")} />
        </Field>
        <Field label="Work email" error={errors.email?.message}>
          <input className={inputClass} type="email" autoComplete="email" placeholder="jane@company.com" {...register("email")} />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company" error={errors.company?.message}>
          <input className={inputClass} autoComplete="organization" placeholder="Company Inc." {...register("company")} />
        </Field>
        <Field label="Website (optional)" error={errors.website?.message}>
          <input className={inputClass} type="url" autoComplete="url" placeholder="https://" {...register("website")} />
        </Field>
      </div>

      <fieldset>
        <legend className="mb-2 block text-sm font-medium">Partnership type</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {partnerTypeValues.map((t) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" value={t} className="peer sr-only" {...register("type")} />
              <span className="flex rounded-2xl border border-border bg-background/60 px-4 py-3 text-sm font-medium transition-colors hover:border-steel/50 peer-checked:border-foreground peer-checked:bg-foreground peer-checked:text-background peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">
                {partnerTypeLabels[t]}
              </span>
            </label>
          ))}
        </div>
        {errors.type?.message && <span className="mt-1.5 block text-xs text-danger">{errors.type.message}</span>}
      </fieldset>

      <Field label="Where do you mainly work?" error={errors.region?.message}>
        <select className={inputClass} defaultValue="" {...register("region")}>
          <option value="" disabled>
            Choose a region
          </option>
          {partnerRegions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Who do you work with, and how would we work together?" error={errors.message?.message}>
        <textarea
          rows={5}
          className={cn(inputClass, "resize-none")}
          placeholder="Your clients or users, the services you offer, and the kind of partnership you have in mind."
          {...register("message")}
        />
      </Field>

      {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          URL
          <input tabIndex={-1} autoComplete="off" {...register("url")} />
        </label>
      </div>

      {status === "not_configured" && lastValues && (
        <div className="rounded-2xl border border-border bg-muted/40 p-4 text-sm" role="alert">
          <p className="font-medium">The online form isn&apos;t connected yet, so this application hasn&apos;t been sent.</p>
          <p className="mt-1 text-muted-foreground">Your details are still here. Send them by email in one click instead:</p>
          <a href={mailtoFor(lastValues)} className="mt-3 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline">
            <Mail className="h-4 w-4 text-icon" aria-hidden /> Email {siteConfig.email}
          </a>
        </div>
      )}

      {status === "error" && (
        <p className="flex items-start gap-2 text-sm text-danger" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <span>
            Something went wrong and your application wasn&apos;t sent. Please try again, or email{" "}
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
            Submit application <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        We use your details only to review this application. See our{" "}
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
