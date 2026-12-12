import { z } from "zod";

/** Anonymous per-tab conversation id generated in the browser. */
const sessionId = z.string().trim().min(8).max(64).regex(/^[A-Za-z0-9-]+$/);

/** POST /api/chat: one visitor message. */
export const chatMessageSchema = z.object({
  sessionId,
  message: z.string().trim().min(1).max(1000),
  /** Path the visitor was on, e.g. "/pricing". */
  page: z.string().trim().max(300).optional(),
});

export const transcriptEntry = z.object({
  from: z.enum(["visitor", "bot", "system"]),
  text: z.string().max(2000),
  at: z.string().datetime(),
});

/** POST /api/chat/lead: details left in the chat. */
export const chatLeadSchema = z.object({
  sessionId,
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(254),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  message: z.string().trim().min(2, "Tell us a little about what you need").max(2000),
  page: z.string().trim().max(300).optional(),
  transcript: z.array(transcriptEntry).max(60).default([]),
  /** Honeypot: real visitors never see or fill this. */
  fax: z.string().max(0).optional().or(z.literal("")),
});

export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type ChatLeadInput = z.infer<typeof chatLeadSchema>;
export type TranscriptEntry = z.infer<typeof transcriptEntry>;
