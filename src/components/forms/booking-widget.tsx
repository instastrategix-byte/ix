"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Globe2,
  Loader2,
  Mail,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/constants/site";
import { services } from "@/data/services";
import { serviceInterestValues } from "@/lib/contact";
import { bookingSchema, generateSlots, meetingTypes, tzOffsetMinutes, type BookingValues, type MeetingTypeId } from "@/lib/booking";

type Status = "idle" | "loading" | "success" | "not_configured" | "error";

const COMMON_ZONES = [
  "Europe/London",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "America/Toronto",
  "America/Vancouver",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Australia/Sydney",
];

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const serviceTitle = new Map(services.map((s) => [s.slug, s.title]));
const serviceOptions = serviceInterestValues.map((v) => ({
  value: v,
  label: v === "not-sure" ? "Not sure yet, help me decide" : serviceTitle.get(v) ?? v,
}));

const inputClass = "field py-3";

function offsetLabel(tz: string) {
  const mins = tzOffsetMinutes(new Date(), tz);
  const sign = mins >= 0 ? "+" : "-";
  const h = Math.floor(Math.abs(mins) / 60);
  const m = Math.abs(mins) % 60;
  return `GMT${sign}${h}${m ? `:${String(m).padStart(2, "0")}` : ""}`;
}

const zoneName = (tz: string) => tz.split("/").pop()!.replace(/_/g, " ");

/** "2026-12-14" for `date` in `tz`. */
const dayKey = (date: Date, tz: string) => date.toLocaleDateString("en-CA", { timeZone: tz });

function formatTime(date: Date, tz: string) {
  return date.toLocaleTimeString("en-US", { timeZone: tz, hour: "numeric", minute: "2-digit" });
}

function formatLong(date: Date, tz: string) {
  return date.toLocaleDateString("en-US", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function mailtoFor(v: BookingValues, when: string) {
  const type = meetingTypes.find((m) => m.id === v.meetingType)!;
  const service = serviceOptions.find((o) => o.value === v.service)?.label ?? "";
  const subject = `Meeting request: ${type.name}${v.company ? ` (${v.company})` : ""}`;
  const body = [
    `Meeting: ${type.name} (${type.minutes} min)`,
    `Preferred time: ${when} (${v.timeZone})`,
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    ...(v.company ? [`Company: ${v.company}`] : []),
    `Topic: ${service}`,
    ...(v.notes ? ["", v.notes] : []),
  ].join("\n");
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Talk to Sales booking: meeting type, then a date and time shown in the
 * visitor's own time zone, then contact details. Slots come from
 * BOOKING_CONFIG (lib/booking.ts); the server re-checks the slot on submit.
 */
export function BookingWidget() {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  const [tz, setTz] = useState("Europe/London");
  const [type, setType] = useState<MeetingTypeId>("discovery");
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState<string | null>(null);
  const [lastValues, setLastValues] = useState<BookingValues | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BookingValues>({ resolver: zodResolver(bookingSchema), defaultValues: { fax: "", notes: "" } });

  // Slots depend on the clock and the visitor's zone, so they are worked out after mount.
  useEffect(() => {
    setNow(new Date());
    const local = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (local) setTz(local);
    const params = new URLSearchParams(window.location.search);
    const t = params.get("type");
    if (t && meetingTypes.some((m) => m.id === t)) setType(t as MeetingTypeId);
    const s = params.get("service");
    if (s && (serviceInterestValues as readonly string[]).includes(s)) setValue("service", s as BookingValues["service"]);
    setMounted(true);
  }, [setValue]);

  const slots = useMemo(() => (now ? generateSlots(now) : []), [now]);

  /** Slots grouped by local date in the chosen zone. */
  const byDay = useMemo(() => {
    const map = new Map<string, Date[]>();
    for (const s of slots) {
      const k = dayKey(s, tz);
      if (!map.has(k)) map.set(k, []);
      map.get(k)!.push(s);
    }
    return map;
  }, [slots, tz]);

  // Keep a valid day selected when the zone or slots change.
  useEffect(() => {
    if (!byDay.size) return;
    if (!day || !byDay.has(day)) setDay(byDay.keys().next().value ?? null);
  }, [byDay, day]);

  // Drop a chosen time that no longer falls on the selected day.
  useEffect(() => {
    if (slot && day && !byDay.get(day)?.some((s) => s.toISOString() === slot)) setSlot(null);
  }, [byDay, day, slot]);

  /** Calendar weeks (Mon–Sun) covering the available days. */
  const weeks = useMemo(() => {
    const keys = [...byDay.keys()];
    if (!keys.length) return [];
    const toUTC = (k: string) => {
      const [y, m, d] = k.split("-").map(Number);
      return new Date(Date.UTC(y, m - 1, d));
    };
    const first = toUTC(keys[0]);
    const last = toUTC(keys[keys.length - 1]);
    const mondayOffset = (first.getUTCDay() + 6) % 7;
    const cursor = new Date(first);
    cursor.setUTCDate(cursor.getUTCDate() - mondayOffset);
    const rows: { key: string; date: number; month: string }[][] = [];
    while (cursor <= last) {
      const row = [];
      for (let i = 0; i < 7; i++) {
        row.push({
          key: cursor.toISOString().slice(0, 10),
          date: cursor.getUTCDate(),
          month: cursor.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }),
        });
        cursor.setUTCDate(cursor.getUTCDate() + 1);
      }
      rows.push(row);
    }
    return rows;
  }, [byDay]);

  const zones = useMemo(() => (COMMON_ZONES.includes(tz) ? COMMON_ZONES : [tz, ...COMMON_ZONES]), [tz]);
  const meeting = meetingTypes.find((m) => m.id === type)!;
  const slotDate = slot ? new Date(slot) : null;
  const whenText = slotDate ? `${formatLong(slotDate, tz)}, ${formatTime(slotDate, tz)}` : "";

  const toDetails = () => {
    if (!slot) return;
    setValue("meetingType", type);
    setValue("start", slot);
    setValue("timeZone", tz);
    setNotice(null);
    setStep(2);
  };

  const refreshSlots = useCallback(() => {
    setNow(new Date());
    setSlot(null);
    setStep(1);
  }, []);

  async function onSubmit(values: BookingValues) {
    setStatus("loading");
    setLastValues(values);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (res.ok && data?.ok) return setStatus("success");
      if (data?.error === "slot_unavailable") {
        setStatus("idle");
        setNotice("That time is no longer available. Please pick another.");
        return refreshSlots();
      }
      setStatus(data?.error === "not_configured" ? "not_configured" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="silver-frame grid overflow-hidden rounded-[2rem] bg-card shadow-soft lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
      {/* ---------- Summary ---------- */}
      <aside className="order-last border-t border-border bg-muted/40 p-6 md:p-7 lg:order-first lg:border-r lg:border-t-0">
        <p className="text-xs font-semibold uppercase tracking-wider text-icon">{siteConfig.name}</p>
        <h2 className="mt-2 font-display text-xl font-semibold tracking-tight">{meeting.name}</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{meeting.description}</p>

        <ul className="mt-6 space-y-3 text-sm">
          <li className="flex items-center gap-3">
            <Clock className="h-4 w-4 shrink-0 text-icon" aria-hidden /> {meeting.minutes} minutes
          </li>
          <li className="flex items-center gap-3">
            <Video className="h-4 w-4 shrink-0 text-icon" aria-hidden /> Video call, link in your invite
          </li>
          <li className="flex items-start gap-3">
            <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-icon" aria-hidden />
            <span className={cn(!slotDate && "text-muted-foreground")}>
              {slotDate ? (
                <>
                  <span className="font-medium">{formatTime(slotDate, tz)}</span>, {formatLong(slotDate, tz)}
                </>
              ) : (
                "Choose a date and time"
              )}
            </span>
          </li>
          <li className="flex items-center gap-3">
            <Globe2 className="h-4 w-4 shrink-0 text-icon" aria-hidden />
            <span>
              {zoneName(tz)} <span className="text-muted-foreground">({mounted ? offsetLabel(tz) : "…"})</span>
            </span>
          </li>
        </ul>

        <div className="mt-7 rounded-2xl border border-border bg-background/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-icon">After you book</p>
          <ol className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>1. We email a calendar invite with the video link.</li>
            <li>2. A strategist reviews your notes before the call.</li>
            <li>3. You leave with clear next steps, in writing.</li>
          </ol>
        </div>
      </aside>

      {/* ---------- Steps ---------- */}
      <div className="p-6 md:p-8">
        {status === "success" && lastValues ? (
          <div className="flex min-h-[26rem] flex-col items-center justify-center text-center" role="status">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl icon-tile text-icon">
              <CheckCircle2 className="h-7 w-7" aria-hidden />
            </span>
            <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">Your call is requested</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              {meeting.name} on <strong className="font-semibold text-foreground">{whenText}</strong> ({zoneName(tz)}). We&apos;ll send the
              calendar invite and video link to <strong className="font-semibold text-foreground">{lastValues.email}</strong>.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              Need to change something? Reply to the invite or email{" "}
              <a href={`mailto:${siteConfig.email}`} className="underline underline-offset-4">
                {siteConfig.email}
              </a>
              .
            </p>
          </div>
        ) : step === 1 ? (
          <div>
            <StepHeader n={1} title="Choose a meeting and time" />

            {/* Meeting type */}
            <fieldset className="mt-5">
              <legend className="sr-only">Meeting type</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {meetingTypes.map((m) => (
                  <label
                    key={m.id}
                    className={cn(
                      "cursor-pointer rounded-2xl border px-4 py-3 transition-[border-color,background-color]",
                      type === m.id ? "border-btn-border bg-tint" : "border-border hover:border-steel/50 hover:bg-muted/60"
                    )}
                  >
                    <input type="radio" name="meeting-type" value={m.id} checked={type === m.id} onChange={() => setType(m.id)} className="sr-only" />
                    <span className="block text-sm font-semibold">{m.name}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{m.minutes} min · video call</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {notice && (
              <p className="mt-4 flex items-center gap-2 rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm" role="alert">
                <AlertCircle className="h-4 w-4 shrink-0 text-icon" aria-hidden /> {notice}
              </p>
            )}

            <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,13rem)]">
              {/* Calendar */}
              <div>
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold">Date</p>
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Globe2 className="h-3.5 w-3.5 text-icon" aria-hidden />
                    <span className="sr-only">Time zone</span>
                    <select
                      value={tz}
                      onChange={(e) => setTz(e.target.value)}
                      className="max-w-[12rem] rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground"
                    >
                      {zones.map((z) => (
                        <option key={z} value={z}>
                          {zoneName(z)} ({mounted ? offsetLabel(z) : ""})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {!mounted ? (
                  <div className="mt-4 h-56 animate-pulse rounded-2xl bg-muted" />
                ) : (
                  <div className="mt-4" role="grid" aria-label="Available dates">
                    <div className="grid grid-cols-7 gap-1.5 text-center text-[11px] font-medium uppercase tracking-wider text-muted-foreground" role="row">
                      {WEEKDAYS.map((w) => (
                        <span key={w} role="columnheader">
                          {w}
                        </span>
                      ))}
                    </div>
                    <div className="mt-2 space-y-1.5">
                      {weeks.map((row, i) => (
                        <div key={i} className="grid grid-cols-7 gap-1.5" role="row">
                          {row.map((c) => {
                            const available = byDay.has(c.key);
                            const on = day === c.key;
                            return (
                              <button
                                key={c.key}
                                type="button"
                                role="gridcell"
                                disabled={!available}
                                aria-selected={on}
                                aria-label={`${c.month} ${c.date}${available ? "" : ", unavailable"}`}
                                onClick={() => {
                                  setDay(c.key);
                                  setSlot(null);
                                }}
                                className={cn(
                                  "flex aspect-square flex-col items-center justify-center rounded-xl text-sm transition-colors",
                                  on
                                    ? "bg-foreground font-semibold text-background"
                                    : available
                                      ? "border border-btn-border/40 bg-tint/60 font-medium hover:border-btn-border hover:bg-tint"
                                      : "cursor-not-allowed text-muted-foreground/40"
                                )}
                              >
                                <span>{c.date}</span>
                                {(c.date === 1 || (i === 0 && row[0].key === c.key)) && (
                                  <span className={cn("text-[9px] leading-none", on ? "text-background/70" : "text-muted-foreground")}>{c.month}</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Times */}
              <div>
                <p className="text-sm font-semibold">{day && mounted ? formatLong(byDay.get(day)?.[0] ?? new Date(), tz).replace(/, \d{4}$/, "") : "Time"}</p>
                <div className="mt-4 grid max-h-[18rem] grid-cols-2 gap-2 overflow-y-auto pr-1 md:grid-cols-1" data-lenis-prevent>
                  {mounted &&
                    day &&
                    byDay.get(day)?.map((s) => {
                      const iso = s.toISOString();
                      const on = slot === iso;
                      return (
                        <button
                          key={iso}
                          type="button"
                          onClick={() => setSlot(iso)}
                          aria-pressed={on}
                          className={cn(
                            "rounded-xl border px-3 py-2.5 text-sm font-medium transition-colors",
                            on ? "border-foreground bg-foreground text-background" : "border-border hover:border-btn-border hover:bg-tint"
                          )}
                        >
                          {formatTime(s, tz)}
                        </button>
                      );
                    })}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              <p className="text-xs text-muted-foreground">Times are shown in your selected time zone.</p>
              <Button type="button" onClick={toDetails} disabled={!slot}>
                Continue <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative">
            <div className="flex items-center justify-between gap-3">
              <StepHeader n={2} title="Your details" />
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden /> Change time
              </button>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name?.message}>
                <input className={inputClass} autoComplete="name" placeholder="Jane Doe" {...register("name")} />
              </Field>
              <Field label="Work email" error={errors.email?.message}>
                <input className={inputClass} type="email" autoComplete="email" placeholder="jane@company.com" {...register("email")} />
              </Field>
              <Field label="Company (optional)" error={errors.company?.message}>
                <input className={inputClass} autoComplete="organization" placeholder="Company Inc." {...register("company")} />
              </Field>
              <Field label="What would you like to discuss?" error={errors.service?.message}>
                <select className={inputClass} defaultValue="" {...register("service")}>
                  <option value="" disabled>
                    Choose a topic
                  </option>
                  {serviceOptions.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="mt-5">
              <Field label="Anything we should know before the call? (optional)" error={errors.notes?.message}>
                <textarea
                  rows={4}
                  className={cn(inputClass, "resize-none")}
                  placeholder="Your goals, current channels, website, and any deadlines."
                  {...register("notes")}
                />
              </Field>
            </div>

            {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Fax
                <input tabIndex={-1} autoComplete="off" {...register("fax")} />
              </label>
            </div>

            {status === "not_configured" && lastValues && (
              <div className="mt-5 rounded-2xl border border-border bg-muted/40 p-4 text-sm" role="alert">
                <p className="font-medium">Online booking isn&apos;t connected yet, so this request hasn&apos;t been sent.</p>
                <p className="mt-1 text-muted-foreground">Your chosen time and details are ready to send by email in one click:</p>
                <a href={mailtoFor(lastValues, whenText)} className="mt-3 inline-flex items-center gap-2 font-medium underline-offset-4 hover:underline">
                  <Mail className="h-4 w-4 text-icon" aria-hidden /> Email {siteConfig.email}
                </a>
              </div>
            )}

            {status === "error" && (
              <p className="mt-5 flex items-start gap-2 text-sm text-danger" role="alert">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <span>
                  Something went wrong and the booking wasn&apos;t sent. Please try again, or email{" "}
                  <a href={`mailto:${siteConfig.email}`} className="underline">
                    {siteConfig.email}
                  </a>
                  .
                </span>
              </p>
            )}

            <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm">
                <span className="text-muted-foreground">{meeting.name} · </span>
                <span className="font-medium">{whenText}</span>
              </p>
              <Button type="submit" disabled={status === "loading"}>
                {status === "loading" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Booking...
                  </>
                ) : (
                  <>
                    Confirm booking <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              We use your details only to arrange this call. See our{" "}
              <a href="/privacy" className="underline underline-offset-4">
                privacy policy
              </a>
              .
            </p>
          </form>
        )}
      </div>
    </div>
  );
}

function StepHeader({ n, title }: { n: number; title: string }) {
  return (
    <h3 className="flex items-center gap-2.5 text-base font-semibold">
      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-foreground text-[11px] text-background">{n}</span>
      {title}
    </h3>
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
