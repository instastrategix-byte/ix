import { z } from "zod";
import { coreServiceSlugs } from "@/data/services";

export const budgets = ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+", "Not sure yet"] as const;

/** "not-sure" lets visitors ask for a recommendation instead of guessing a service. */
export const serviceInterestValues = [...coreServiceSlugs, "not-sure"] as const;

export const planIds = ["starter", "growth", "scale"] as const;

/** Shared by the contact form (client) and /api/contact (server). */
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(254),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  service: z.enum(serviceInterestValues, { errorMap: () => ({ message: "Choose what you need help with" }) }),
  budget: z.enum(budgets, { errorMap: () => ({ message: "Select a budget range" }) }),
  /** Set when the visitor arrives from a pricing plan (/contact?plan=growth). */
  plan: z.enum(planIds).optional(),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(5000),
  /** Honeypot: hidden from people, so it stays empty unless a bot fills it. */
  website: z.string().max(500).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
