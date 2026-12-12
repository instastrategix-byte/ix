import { z } from "zod";
import { serviceInterestValues } from "@/lib/contact";

/*
 * Talk to Sales booking.
 *
 * Availability is a weekly window in the team's time zone. Slots are worked
 * out as exact UTC instants, then shown to each visitor in their own time
 * zone. CHANGE THESE to match the sales team's real calendar.
 */
export const BOOKING_CONFIG = {
  /** IANA time zone the window below is written in. */
  teamTimeZone: "Asia/Kolkata",
  /** Weekdays with availability: 1 = Monday … 5 = Friday. */
  days: [1, 2, 3, 4, 5],
  /** First and last slot start, team time, 24h "HH:MM". */
  firstSlot: "10:00",
  lastSlot: "20:00",
  /** Minutes between slot starts. */
  stepMinutes: 30,
  /** Earliest bookable slot, in hours from now. */
  minNoticeHours: 12,
  /** How many available days to offer. */
  daysAhead: 15,
} as const;

export const meetingTypes = [
  {
    id: "discovery",
    name: "Discovery call",
    minutes: 30,
    description: "Your goals, current channels and where we could help. The best place to start.",
  },
  {
    id: "proposal",
    name: "Pricing & scope review",
    minutes: 30,
    description: "Walk through plans, packages and what a scoped proposal would include.",
  },
  {
    id: "ai-automation",
    name: "AI automation consultation",
    minutes: 45,
    description: "Map one workflow you want to automate and what a safe first version looks like.",
  },
] as const;

export type MeetingTypeId = (typeof meetingTypes)[number]["id"];
export const meetingTypeIds = meetingTypes.map((m) => m.id) as [MeetingTypeId, ...MeetingTypeId[]];

/** Offset of `timeZone` from UTC at `date`, in minutes (e.g. +330 for India). */
const fullFormatters = new Map<string, Intl.DateTimeFormat>();
const dayFormatters = new Map<string, Intl.DateTimeFormat>();

function fullFormatter(timeZone: string) {
  let f = fullFormatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    fullFormatters.set(timeZone, f);
  }
  return f;
}

export function tzOffsetMinutes(date: Date, timeZone: string): number {
  const parts = fullFormatter(timeZone).formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"), get("second"));
  return Math.round((asUtc - date.getTime()) / 60000);
}

/** The UTC instant of a wall-clock time in `timeZone`. */
export function zonedToUtc(y: number, m: number, d: number, hh: number, mm: number, timeZone: string): Date {
  const guess = Date.UTC(y, m - 1, d, hh, mm);
  // Two passes settle the offset correctly across DST changes.
  let t = guess - tzOffsetMinutes(new Date(guess), timeZone) * 60000;
  t = guess - tzOffsetMinutes(new Date(t), timeZone) * 60000;
  return new Date(t);
}

/** Calendar date (y, m, d) of `date` in `timeZone`. */
function ymdIn(date: Date, timeZone: string) {
  let f = dayFormatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat("en-US", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" });
    dayFormatters.set(timeZone, f);
  }
  const parts = f.formatToParts(date);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  return { y: get("year"), m: get("month"), d: get("day") };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/**
 * Every bookable slot start (UTC) from `now`, across the next available
 * team days. Weekday and window are judged in the team time zone.
 */
export function generateSlots(now: Date = new Date(), cfg = BOOKING_CONFIG): Date[] {
  const earliest = now.getTime() + cfg.minNoticeHours * 3600000;
  const first = toMinutes(cfg.firstSlot);
  const last = toMinutes(cfg.lastSlot);
  const start = ymdIn(now, cfg.teamTimeZone);
  const out: Date[] = [];
  let daysWithSlots = 0;

  for (let i = 0; i < 60 && daysWithSlots < cfg.daysAhead; i++) {
    // Walk calendar days in the team zone using a UTC noon anchor (no DST edge issues).
    const anchor = new Date(Date.UTC(start.y, start.m - 1, start.d + i, 12));
    const y = anchor.getUTCFullYear();
    const m = anchor.getUTCMonth() + 1;
    const d = anchor.getUTCDate();
    const weekday = anchor.getUTCDay() === 0 ? 7 : anchor.getUTCDay();
    if (!(cfg.days as readonly number[]).includes(weekday)) continue;

    let any = false;
    for (let t = first; t <= last; t += cfg.stepMinutes) {
      const slot = zonedToUtc(y, m, d, Math.floor(t / 60), t % 60, cfg.teamTimeZone);
      if (slot.getTime() >= earliest) {
        out.push(slot);
        any = true;
      }
    }
    if (any) daysWithSlots++;
  }
  return out;
}

/** True when `iso` is exactly one of the slots offered from `now`. */
export function isOfferedSlot(iso: string, now: Date = new Date()): boolean {
  const t = Date.parse(iso);
  if (Number.isNaN(t)) return false;
  return generateSlots(now).some((s) => s.getTime() === t);
}

/** True for an IANA zone this runtime knows. */
export function isValidTimeZone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

/** Shared by the booking widget (client) and /api/booking (server). */
export const bookingSchema = z.object({
  meetingType: z.enum(meetingTypeIds),
  /** Slot start as an ISO string (UTC). The server checks it is a slot still on offer. */
  start: z.string().datetime({ message: "Choose a time" }),
  timeZone: z.string().trim().min(1).max(64).refine(isValidTimeZone, "Unknown time zone"),
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(254),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  service: z.enum(serviceInterestValues, { errorMap: () => ({ message: "Choose a topic" }) }),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
  /** Honeypot: hidden from people, so it stays empty unless a bot fills it. */
  fax: z.string().max(500).optional(),
});

export type BookingValues = z.infer<typeof bookingSchema>;
