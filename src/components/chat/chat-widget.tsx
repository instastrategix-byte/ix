"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  LayoutGrid,
  Loader2,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  Tag,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { siteConfig } from "@/constants/site";
import { WELCOME, type ChatLink } from "@/lib/chat/knowledge";
import type { BotReply } from "@/lib/chat/engine";
import { chatLeadSchema, type TranscriptEntry } from "@/lib/chat/schema";
import { cn } from "@/lib/utils";
import { OPEN_CHAT_EVENT } from "./chat-events";

type Msg = {
  id: string;
  from: "visitor" | "bot";
  text: string;
  at: string;
  links?: ChatLink[];
  quickReplies?: string[];
};

type Mode = "chat" | "lead";
type LeadFields = { name: string; email: string; company: string; message: string; fax: string };
type LeadStatus = "idle" | "sending" | "error";

const SESSION_KEY = "ix-chat-session";
const LOG_KEY = "ix-chat-log";
const LEAD_TRIGGER = "Leave my details";

const uid = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);
const now = () => new Date().toISOString();

function welcome(): Msg {
  return { id: uid(), from: "bot", text: WELCOME.text, quickReplies: WELCOME.quickReplies, at: now() };
}

/** Welcome screen shortcuts: short label, the message it sends. */
const HOME_ACTIONS: { label: string; message: string; icon: LucideIcon }[] = [
  { label: "Our services", message: "What services do you offer?", icon: LayoutGrid },
  { label: "Book a call", message: "Book a call", icon: CalendarDays },
  { label: "Pricing", message: "Pricing", icon: Tag },
  { label: "Talk to a person", message: "Talk to a person", icon: UserRound },
];

const CHAT_FIELD =
  "h-9 w-full rounded-xl border border-black/[0.1] bg-[#F6F7F8] px-3 text-[13px] placeholder:text-subtle focus:border-btn-border focus:bg-white focus:outline-none aria-[invalid=true]:border-danger/70";

function LinkChip({ link }: { link: ChatLink }) {
  const cls =
    "inline-flex items-center gap-1 rounded-full border border-btn-border/60 bg-white px-2.5 py-1 text-[11.5px] font-medium text-foreground transition-colors hover:bg-tint";
  const external = /^(https?:|mailto:)/.test(link.href);
  return external ? (
    <a href={link.href} className={cls} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {link.label} <ArrowUpRight className="h-3 w-3" aria-hidden />
    </a>
  ) : (
    <Link href={link.href} className={cls}>
      {link.label} <ArrowUpRight className="h-3 w-3" aria-hidden />
    </Link>
  );
}

/**
 * Site assistant: floating launcher plus chat panel. Replies come from
 * /api/chat; details left in the chat go to /api/chat/lead. Both store data
 * through lib/chat/store.ts, which is where the CMS console is connected.
 */
export function ChatWidget({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const [open, setOpen] = useState(false);
  useEffect(() => onOpenChange?.(open), [open, onOpenChange]);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [mode, setMode] = useState<Mode>("chat");
  const [lead, setLead] = useState<LeadFields>({ name: "", email: "", company: "", message: "", fax: "" });
  const [leadErrors, setLeadErrors] = useState<Partial<Record<keyof LeadFields, string>>>({});
  const [leadStatus, setLeadStatus] = useState<LeadStatus>("idle");
  const sessionRef = useRef<string>("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  // Restore this tab's conversation.
  useEffect(() => {
    try {
      sessionRef.current = sessionStorage.getItem(SESSION_KEY) || uid();
      sessionStorage.setItem(SESSION_KEY, sessionRef.current);
      const saved = JSON.parse(sessionStorage.getItem(LOG_KEY) || "[]") as Msg[];
      setMessages(saved.length ? saved : [welcome()]);
    } catch {
      sessionRef.current = uid();
      setMessages([welcome()]);
    }
  }, []);

  useEffect(() => {
    if (!messages.length) return;
    try {
      sessionStorage.setItem(LOG_KEY, JSON.stringify(messages.slice(-60)));
    } catch {
      /* storage full or blocked: the chat still works */
    }
  }, [messages]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, typing, mode, open, reduce]);

  /** Show the details form; `prefill` is an unanswered question worth carrying over. */
  const startLead = useCallback((prefill = "") => {
    setLead((l) => ({ ...l, message: l.message || prefill }));
    setLeadErrors({});
    setLeadStatus("idle");
    setMode("lead");
  }, []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || typing) return;
      setInput("");
      setMessages((m) => [...m, { id: uid(), from: "visitor", text, at: now() }]);

      if (text === LEAD_TRIGGER) {
        setMessages((m) => [...m, { id: uid(), from: "bot", text: "Sure. Leave your details below and we'll reply within one business day.", at: now() }]);
        startLead();
        return;
      }

      setTyping(true);
      const started = Date.now();
      let botMsg: Msg;
      let action: BotReply["action"];
      let intent = "";
      try {
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ sessionId: sessionRef.current, message: text.slice(0, 1000), page: pathname }),
        });
        const data = (await res.json().catch(() => ({}))) as { ok?: boolean; reply?: BotReply; error?: string };
        if (res.ok && data.reply) {
          botMsg = { id: uid(), from: "bot", text: data.reply.text, links: data.reply.links, quickReplies: data.reply.quickReplies, at: now() };
          action = data.reply.action;
          intent = data.reply.intent;
        } else if (res.status === 429) {
          botMsg = { id: uid(), from: "bot", text: "You're sending messages quickly. Give it a moment and try again.", at: now() };
        } else {
          throw new Error(data.error || "failed");
        }
      } catch {
        botMsg = {
          id: uid(),
          from: "bot",
          text: `Sorry, I couldn't connect just now. You can email us at ${siteConfig.email} and we'll reply within one business day.`,
          links: [{ label: `Email ${siteConfig.email}`, href: `mailto:${siteConfig.email}` }],
          at: now(),
        };
      }
      // A short, natural pause before the reply appears.
      const wait = Math.max(0, (reduce ? 0 : 450) - (Date.now() - started));
      await new Promise((r) => setTimeout(r, wait));
      setTyping(false);
      setMessages((m) => [...m, botMsg]);
      if (action === "lead") startLead(intent === "fallback" ? text : "");
    },
    [typing, pathname, reduce, startLead]
  );

  // Open from anywhere: window.dispatchEvent(new CustomEvent("ix:open-chat")).
  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const prefill = (e as CustomEvent<{ prefill?: string }>).detail?.prefill;
      if (prefill) setInput(prefill);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function restart() {
    setMessages([welcome()]);
    setMode("chat");
    setLeadStatus("idle");
    setTyping(false);
  }

  function transcript(): TranscriptEntry[] {
    return messages.slice(-60).map((m) => ({ from: m.from, text: m.text.slice(0, 2000), at: m.at }));
  }

  async function submitLead(e: FormEvent) {
    e.preventDefault();
    const payload = { sessionId: sessionRef.current, ...lead, page: pathname, transcript: transcript() };
    const parsed = chatLeadSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Partial<Record<keyof LeadFields, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof LeadFields;
        if (key in lead && !errs[key]) errs[key] = issue.message;
      }
      setLeadErrors(errs);
      return;
    }
    setLeadErrors({});
    setLeadStatus("sending");
    try {
      const res = await fetch("/api/chat/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setMessages((m) => [
          ...m,
          { id: uid(), from: "bot", text: `Thanks, ${lead.name.split(" ")[0]}. We've got your message and will reply to ${lead.email} within one business day.`, at: now() },
        ]);
        setLead({ name: "", email: "", company: "", message: "", fax: "" });
        setMode("chat");
        setLeadStatus("idle");
        return;
      }
      if (data.error === "not_configured") {
        const subject = encodeURIComponent(`Website chat: ${lead.name}${lead.company ? `, ${lead.company}` : ""}`);
        const body = encodeURIComponent(`${lead.message}\n\nName: ${lead.name}\nEmail: ${lead.email}${lead.company ? `\nCompany: ${lead.company}` : ""}`);
        setMessages((m) => [
          ...m,
          {
            id: uid(),
            from: "bot",
            text: "Our chat inbox isn't connected yet, so your details weren't sent. Please email them to us instead; we've prepared the message for you.",
            links: [{ label: `Email ${siteConfig.email}`, href: `mailto:${siteConfig.email}?subject=${subject}&body=${body}` }],
            at: now(),
          },
        ]);
        setMode("chat");
        setLeadStatus("idle");
        return;
      }
      setLeadStatus("error");
    } catch {
      setLeadStatus("error");
    }
  }


  const last = messages[messages.length - 1];
  const showQuick = mode === "chat" && !typing && last?.from === "bot" && (last.quickReplies?.length ?? 0) > 0;
  const isHome = mode === "chat" && messages.length === 1 && messages[0].from === "bot";

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat"
            id="ix-chat"
            role="dialog"
            aria-modal="false"
            aria-labelledby="ix-chat-title"
            initial={{ opacity: 0, y: reduce ? 0 : 12, scale: reduce ? 1 : 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduce ? 0 : 8, scale: reduce ? 1 : 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-3 bottom-[4.75rem] z-50 flex max-h-[min(70dvh,480px)] origin-bottom-right flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-white shadow-[0_20px_50px_-18px_rgb(15_23_42/0.35),0_2px_6px_-2px_rgb(15_23_42/0.08)] sm:inset-x-auto sm:bottom-[5.25rem] sm:right-6 sm:max-h-[min(480px,calc(100dvh-7.5rem))] sm:w-[340px]"
          >
            {/* Header */}
            <div className="flex items-center gap-2.5 border-b border-black/[0.05] bg-gradient-to-b from-[#F3FAFD] to-white px-3.5 py-2.5">
              <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#35B4DE] to-panel text-white">
                <Sparkles className="h-3.5 w-3.5" aria-hidden />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500" aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p id="ix-chat-title" className="truncate text-sm font-semibold leading-tight">
                  {siteConfig.name}
                </p>
                <p className="truncate text-[11px] text-muted-foreground">Assistant · replies instantly</p>
              </div>
              {!isHome && (
                <button type="button" onClick={restart} aria-label="Start over" title="Start over" className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-black/5 hover:text-foreground">
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden />
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  launcherRef.current?.focus();
                }}
                aria-label="Close chat"
                className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-black/5 hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden />
              </button>
            </div>

            {/* Messages */}
            <div ref={logRef} role="log" aria-live="polite" aria-label="Chat messages" className="min-h-0 flex-1 overflow-y-auto px-3.5 py-3.5" data-lenis-prevent>
              {isHome ? (
                <div>
                  <p className="font-display text-lg font-semibold leading-snug">
                    Hi there <span aria-hidden>👋</span>
                    <br />
                    <span className="text-muted-foreground">How can we help today?</span>
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {HOME_ACTIONS.map((a) => (
                      <button
                        key={a.label}
                        type="button"
                        onClick={() => send(a.message)}
                        className="group flex flex-col items-start gap-2 rounded-2xl border border-black/[0.06] bg-[#F8F9FA] p-3 text-left transition-colors hover:border-btn-border/60 hover:bg-white"
                      >
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-icon shadow-[0_1px_2px_rgb(15_23_42/0.08)] transition-colors group-hover:text-[#35B4DE]">
                          <a.icon className="h-3.5 w-3.5" aria-hidden />
                        </span>
                        <span className="text-[12.5px] font-medium leading-tight">{a.label}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-[11.5px] leading-relaxed text-muted-foreground">Or type your question below.</p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {messages.map((m) => (
                    <div key={m.id} className={cn("flex flex-col", m.from === "visitor" ? "items-end" : "items-start")}>
                      <p
                        className={cn(
                          "max-w-[85%] whitespace-pre-line px-3 py-2 text-[12.5px] leading-relaxed",
                          m.from === "visitor"
                            ? "rounded-[18px] rounded-br-md bg-panel text-white"
                            : "rounded-[18px] rounded-bl-md bg-[#F3F4F5] text-foreground"
                        )}
                      >
                        <span className="sr-only">{m.from === "visitor" ? "You: " : "Assistant: "}</span>
                        {m.text}
                      </p>
                      {m.links && m.links.length > 0 && (
                        <div className="mt-1.5 flex max-w-[90%] flex-wrap gap-1.5">
                          {m.links.map((l) => (
                            <LinkChip key={l.href + l.label} link={l} />
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {typing && (
                    <div className="flex w-fit items-center gap-1 rounded-[18px] rounded-bl-md bg-[#F3F4F5] px-3.5 py-3" aria-label="Assistant is typing">
                      {[0, 1, 2].map((i) => (
                        <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/50" style={{ animationDelay: `${i * 120}ms` }} />
                      ))}
                    </div>
                  )}

                  {mode === "lead" && (
                    <form onSubmit={submitLead} noValidate className="relative mt-1 rounded-2xl border border-black/[0.06] bg-white p-3.5 shadow-[0_6px_20px_-12px_rgb(15_23_42/0.25)]">
                      <p className="text-[13px] font-semibold">Leave your details</p>
                      <p className="text-[11px] text-muted-foreground">We reply within one business day.</p>
                      <div className="mt-3 space-y-2">
                        {(
                          [
                            { key: "name", label: "Name", type: "text", auto: "name" },
                            { key: "email", label: "Email", type: "email", auto: "email" },
                            { key: "company", label: "Company (optional)", type: "text", auto: "organization" },
                          ] as const
                        ).map((f) => (
                          <div key={f.key}>
                            <label htmlFor={`chat-${f.key}`} className="sr-only">
                              {f.label}
                            </label>
                            <input
                              id={`chat-${f.key}`}
                              type={f.type}
                              autoComplete={f.auto}
                              placeholder={f.label}
                              value={lead[f.key]}
                              onChange={(e) => setLead((l) => ({ ...l, [f.key]: e.target.value }))}
                              aria-invalid={!!leadErrors[f.key]}
                              aria-describedby={leadErrors[f.key] ? `chat-${f.key}-err` : undefined}
                              className={CHAT_FIELD}
                            />
                            {leadErrors[f.key] && (
                              <p id={`chat-${f.key}-err`} className="mt-1 text-[11px] text-danger">
                                {leadErrors[f.key]}
                              </p>
                            )}
                          </div>
                        ))}
                        <div>
                          <label htmlFor="chat-message" className="sr-only">
                            How can we help?
                          </label>
                          <textarea
                            id="chat-message"
                            rows={2}
                            placeholder="How can we help?"
                            value={lead.message}
                            onChange={(e) => setLead((l) => ({ ...l, message: e.target.value }))}
                            aria-invalid={!!leadErrors.message}
                            aria-describedby={leadErrors.message ? "chat-message-err" : undefined}
                            className={cn(CHAT_FIELD, "h-auto resize-none py-2")}
                          />
                          {leadErrors.message && (
                            <p id="chat-message-err" className="mt-1 text-[11px] text-danger">
                              {leadErrors.message}
                            </p>
                          )}
                        </div>
                        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                          <label htmlFor="chat-fax">Fax</label>
                          <input id="chat-fax" tabIndex={-1} autoComplete="off" value={lead.fax} onChange={(e) => setLead((l) => ({ ...l, fax: e.target.value }))} />
                        </div>
                      </div>
                      {leadStatus === "error" && <p className="mt-2 text-[11px] text-danger">Something went wrong. Please try again, or email {siteConfig.email}.</p>}
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <button type="button" onClick={() => setMode("chat")} className="text-[12px] font-medium text-muted-foreground hover:text-foreground">
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={leadStatus === "sending"}
                          className="inline-flex items-center gap-1.5 rounded-full bg-panel px-3.5 py-1.5 text-[12px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                        >
                          {leadStatus === "sending" ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden /> : <Send className="h-3.5 w-3.5" aria-hidden />}
                          Send
                        </button>
                      </div>
                      <p className="mt-2.5 text-[10.5px] leading-relaxed text-muted-foreground">
                        We use your details and this chat only to reply to you.{" "}
                        <Link href="/privacy" className="underline underline-offset-2">
                          Privacy
                        </Link>
                      </p>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Quick replies: one scrollable row above the composer */}
            {showQuick && !isHome && (
              <div className="flex shrink-0 gap-1.5 overflow-x-auto px-3.5 pb-2 [mask-image:linear-gradient(to_right,black_82%,transparent)] [scrollbar-width:none]" data-lenis-prevent>
                {last.quickReplies!.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => send(q)}
                    className="shrink-0 rounded-full border border-btn-border/60 bg-white px-2.5 py-1 text-[11.5px] font-medium text-foreground transition-colors hover:bg-tint"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="shrink-0 px-3 pb-1.5 pt-1"
            >
              <div className="flex items-center gap-1 rounded-full border border-black/[0.08] bg-[#F6F7F8] py-1 pl-4 pr-1 transition-colors focus-within:border-btn-border focus-within:bg-white">
                <label htmlFor="ix-chat-input" className="sr-only">
                  Type your message
                </label>
                <input
                  ref={inputRef}
                  id="ix-chat-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  maxLength={1000}
                  placeholder="Write a message…"
                  autoComplete="off"
                  className="h-8 min-w-0 flex-1 bg-transparent text-[13px] placeholder:text-subtle focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || typing}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-panel text-white transition-opacity hover:opacity-90 disabled:bg-black/10 disabled:text-muted-foreground"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </form>
            <p className="shrink-0 pb-2 text-center text-[10px] text-muted-foreground">
              Automated assistant ·{" "}
              <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
                Privacy
              </Link>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="ix-chat"
        aria-label={open ? "Close chat" : "Chat with us"}
        className="relative flex h-12 w-12 items-center justify-center rounded-full bg-panel text-white shadow-[0_12px_30px_-10px_rgb(15_23_42/0.55)] ring-1 ring-btn-border/60 transition-transform duration-200 hover:scale-105"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? "x" : "chat"}
            initial={{ opacity: 0, rotate: reduce ? 0 : -45, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: reduce ? 0 : 45, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            className="flex"
          >
            {open ? <ChevronDown className="h-5 w-5" aria-hidden /> : <MessageCircle className="h-5 w-5" aria-hidden />}
          </motion.span>
        </AnimatePresence>
      </button>
    </>
  );
}
