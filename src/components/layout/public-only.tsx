"use client";

import { usePathname } from "next/navigation";

/** Private admin area: no public navigation, chat, cookie banner, ads or tag manager. */
export const PRIVATE_PREFIX = "/admin";

/** Renders its children everywhere except the private admin area. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === PRIVATE_PREFIX || pathname?.startsWith(`${PRIVATE_PREFIX}/`)) return null;
  return <>{children}</>;
}
