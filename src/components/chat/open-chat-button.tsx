"use client";

import type { ReactNode } from "react";
import { openChat } from "./chat-events";

/** Opens the site assistant. Usable from server components. */
export function OpenChatButton({ className, children, prefill }: { className?: string; children: ReactNode; prefill?: string }) {
  return (
    <button type="button" className={className} onClick={() => openChat(prefill)}>
      {children}
    </button>
  );
}
