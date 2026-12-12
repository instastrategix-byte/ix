import { z } from "zod";

export const partnerTypeValues = ["referral", "agency", "technology", "other"] as const;
export type PartnerType = (typeof partnerTypeValues)[number];

export const partnerTypeLabels: Record<PartnerType, string> = {
  referral: "Referral partner",
  agency: "Agency or freelancer",
  technology: "Technology or platform",
  other: "Something else",
};

export const partnerRegions = ["United Kingdom", "United States", "India", "Canada", "UAE", "Other"] as const;

/** Shared by the partner application form (client) and /api/partners (server). */
export const partnerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  email: z.string().trim().email("Enter a valid email").max(254),
  company: z.string().trim().min(2, "Enter your company or trading name").max(160),
  website: z.string().trim().max(300).optional().or(z.literal("")),
  type: z.enum(partnerTypeValues, { errorMap: () => ({ message: "Choose a partnership type" }) }),
  region: z.enum(partnerRegions, { errorMap: () => ({ message: "Choose where you work" }) }),
  message: z.string().trim().min(20, "Tell us a little more (20+ characters)").max(5000),
  /** Honeypot: hidden from people, so it stays empty unless a bot fills it. */
  url: z.string().max(500).optional(),
});

export type PartnerValues = z.infer<typeof partnerSchema>;
