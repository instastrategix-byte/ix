/** Campaign URL (UTM) builder. */

export type UtmInput = {
  url: string;
  source: string;
  medium: string;
  campaign: string;
  term?: string;
  content?: string;
  id?: string;
};

export type UtmOptions = {
  lowercase?: boolean;
  /** How to treat spaces inside values. "encode" produces %20. */
  spaces?: "encode" | "dash" | "underscore";
};

export type UtmResult =
  | { ok: true; url: string; warnings: string[] }
  | { ok: false; errors: Partial<Record<keyof UtmInput, string>>; warnings: string[] };

export const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "utm_id"] as const;

/** Mediums recognised by GA4's default channel grouping (not exhaustive). */
export const COMMON_MEDIUMS = [
  "cpc", "ppc", "paid", "paidsearch", "display", "banner", "cpm", "email", "e-mail", "e_mail", "social",
  "paid-social", "paidsocial", "organic", "referral", "affiliate", "video", "audio", "sms", "push", "qr",
];

function clean(value: string | undefined, opts: UtmOptions): string {
  let v = (value ?? "").trim().replace(/\s+/g, " ");
  if (opts.lowercase) v = v.toLowerCase();
  if (opts.spaces === "dash") v = v.replace(/ /g, "-");
  if (opts.spaces === "underscore") v = v.replace(/ /g, "_");
  return v;
}

export function buildUtmUrl(input: UtmInput, opts: UtmOptions = {}): UtmResult {
  const errors: Partial<Record<keyof UtmInput, string>> = {};
  const warnings: string[] = [];
  const raw = input.url.trim();
  let base: URL | null = null;

  if (!raw) errors.url = "Enter the landing page URL.";
  else {
    try {
      base = new URL(raw);
      if (!/^https?:$/.test(base.protocol)) {
        errors.url = "Use an http or https URL.";
        base = null;
      }
    } catch {
      errors.url = /^[\w-]+(\.[\w-]+)+/.test(raw)
        ? `Add the protocol: https://${raw}`
        : "Not a valid URL. Include https://.";
    }
  }

  const values = {
    utm_source: clean(input.source, opts),
    utm_medium: clean(input.medium, opts),
    utm_campaign: clean(input.campaign, opts),
    utm_term: clean(input.term, opts),
    utm_content: clean(input.content, opts),
    utm_id: clean(input.id, opts),
  };
  if (!values.utm_source) errors.source = "Source is required (e.g. google, newsletter).";
  if (!values.utm_medium) errors.medium = "Medium is required (e.g. cpc, email).";
  if (!values.utm_campaign) errors.campaign = "Campaign name is required (e.g. spring_sale).";

  if (values.utm_medium && !COMMON_MEDIUMS.includes(values.utm_medium.toLowerCase())) {
    warnings.push(`“${values.utm_medium}” is not a standard medium. GA4 may file this traffic under “Unassigned” in default channel reports.`);
  }
  const all = Object.values(values).join("");
  if (!opts.lowercase && /[A-Z]/.test(all)) {
    warnings.push("Values contain capitals. UTM values are case-sensitive, so “Email” and “email” are reported separately.");
  }
  if (base && Array.from(base.searchParams.keys()).some((k) => k.toLowerCase().startsWith("utm_"))) {
    warnings.push("The URL already had UTM parameters; they have been replaced.");
  }
  if (base && (base.hostname === "localhost" || base.hostname === "127.0.0.1")) {
    warnings.push("This is a localhost URL — it will only work on your machine.");
  }

  if (!base || Object.keys(errors).length) return { ok: false, errors, warnings };

  // Drop existing utm_* params, keep everything else (including the #fragment).
  const kept: string[] = [];
  base.searchParams.forEach((v, k) => {
    if (!k.toLowerCase().startsWith("utm_")) kept.push(`${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
  });
  const utm = (Object.entries(values) as [string, string][])
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${encodeURIComponent(v)}`);
  const query = [...kept, ...utm].join("&");
  const url = `${base.origin}${base.pathname}?${query}${base.hash}`;
  return { ok: true, url, warnings };
}
