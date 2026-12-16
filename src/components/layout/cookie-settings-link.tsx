"use client";

import { OPEN_COOKIE_SETTINGS_EVENT } from "@/lib/ads";

/** Reopens the cookie banner so visitors can change or withdraw consent. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT))}
    >
      Cookie settings
    </button>
  );
}
