import { describe, expect, it } from "vitest";
import { BOOKING_CONFIG, bookingSchema, generateSlots, isOfferedSlot, tzOffsetMinutes, zonedToUtc } from "@/lib/booking";

describe("time zone helpers", () => {
  it("knows India is UTC+5:30 with no DST", () => {
    expect(tzOffsetMinutes(new Date("2026-01-15T00:00:00Z"), "Asia/Kolkata")).toBe(330);
    expect(tzOffsetMinutes(new Date("2026-07-15T00:00:00Z"), "Asia/Kolkata")).toBe(330);
  });

  it("handles DST zones", () => {
    expect(tzOffsetMinutes(new Date("2026-01-15T12:00:00Z"), "Europe/London")).toBe(0);
    expect(tzOffsetMinutes(new Date("2026-07-15T12:00:00Z"), "Europe/London")).toBe(60);
    expect(tzOffsetMinutes(new Date("2026-07-15T12:00:00Z"), "America/New_York")).toBe(-240);
  });

  it("converts team wall time to UTC", () => {
    expect(zonedToUtc(2026, 12, 14, 10, 0, "Asia/Kolkata").toISOString()).toBe("2026-12-14T04:30:00.000Z");
    expect(zonedToUtc(2026, 7, 1, 9, 0, "Europe/London").toISOString()).toBe("2026-07-01T08:00:00.000Z");
  });
});

describe("generateSlots", () => {
  // Wednesday 9 Dec 2026, 06:00 UTC = 11:30 IST.
  const now = new Date("2026-12-09T06:00:00Z");
  const slots = generateSlots(now);

  it("respects minimum notice", () => {
    expect(slots[0].getTime()).toBeGreaterThanOrEqual(now.getTime() + BOOKING_CONFIG.minNoticeHours * 3600000);
  });

  it("only offers configured weekdays and hours in the team zone", () => {
    for (const s of slots) {
      const parts = new Intl.DateTimeFormat("en-GB", { timeZone: BOOKING_CONFIG.teamTimeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(s);
      const wd = parts.find((p) => p.type === "weekday")!.value;
      const hhmm = `${parts.find((p) => p.type === "hour")!.value}:${parts.find((p) => p.type === "minute")!.value}`;
      expect(["Sat", "Sun"]).not.toContain(wd);
      expect(hhmm >= BOOKING_CONFIG.firstSlot && hhmm <= BOOKING_CONFIG.lastSlot).toBe(true);
    }
  });

  it("covers the configured number of days, sorted", () => {
    const days = new Set(slots.map((s) => s.toLocaleDateString("en-CA", { timeZone: BOOKING_CONFIG.teamTimeZone })));
    expect(days.size).toBe(BOOKING_CONFIG.daysAhead);
    expect([...slots].sort((a, b) => +a - +b)).toEqual(slots);
  });

  it("accepts offered slots and rejects others", () => {
    expect(isOfferedSlot(slots[3].toISOString(), now)).toBe(true);
    expect(isOfferedSlot(new Date(slots[3].getTime() + 60000).toISOString(), now)).toBe(false);
    expect(isOfferedSlot("not a date", now)).toBe(false);
  });
});

describe("bookingSchema", () => {
  const base = {
    meetingType: "discovery",
    start: "2026-12-14T04:30:00.000Z",
    timeZone: "Europe/London",
    name: "Jane Doe",
    email: "jane@example.com",
    service: "seo",
  };
  it("accepts a complete booking", () => expect(bookingSchema.safeParse(base).success).toBe(true));
  it("rejects unknown time zones", () => expect(bookingSchema.safeParse({ ...base, timeZone: "Mars/Olympus" }).success).toBe(false));
  it("rejects a bad email", () => expect(bookingSchema.safeParse({ ...base, email: "nope" }).success).toBe(false));
});
