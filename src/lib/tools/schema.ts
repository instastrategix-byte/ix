/**
 * JSON-LD generator. Output contains only values the user typed — empty
 * fields are omitted, nothing is defaulted or invented.
 */

export type SchemaType = "Organization" | "LocalBusiness" | "Article" | "BlogPosting" | "Service" | "Product" | "FAQPage";

export type FieldKind = "text" | "textarea" | "url" | "email" | "tel" | "date" | "number" | "list" | "urlList" | "select" | "currency";

export type SchemaField = {
  key: string;
  label: string;
  kind: FieldKind;
  required?: boolean;
  recommended?: boolean;
  placeholder?: string;
  help?: string;
  options?: { value: string; label: string }[];
  group?: string;
};

export type FaqPair = { question: string; answer: string };
export type SchemaValues = Record<string, string>;

const address: SchemaField[] = [
  { key: "streetAddress", label: "Street address", kind: "text", group: "Address" },
  { key: "addressLocality", label: "City / locality", kind: "text", group: "Address" },
  { key: "addressRegion", label: "Region / state", kind: "text", group: "Address" },
  { key: "postalCode", label: "Postal code", kind: "text", group: "Address" },
  { key: "addressCountry", label: "Country (ISO code, e.g. US, GB, IN)", kind: "text", group: "Address", placeholder: "US" },
];

export const SCHEMA_FIELDS: Record<SchemaType, SchemaField[]> = {
  Organization: [
    { key: "name", label: "Organisation name", kind: "text", required: true },
    { key: "url", label: "Website URL", kind: "url", required: true, placeholder: "https://example.com" },
    { key: "logo", label: "Logo URL", kind: "url", recommended: true, help: "At least 112×112px, crawlable by Google." },
    { key: "description", label: "Description", kind: "textarea" },
    { key: "email", label: "Email", kind: "email" },
    { key: "telephone", label: "Telephone", kind: "tel", help: "Include the country code, e.g. +44 20 7946 0000." },
    { key: "sameAs", label: "Profile URLs (one per line)", kind: "urlList", help: "Official social or directory profiles." },
    ...address,
  ],
  LocalBusiness: [
    {
      key: "businessType",
      label: "Business type",
      kind: "select",
      required: true,
      options: ["LocalBusiness", "ProfessionalService", "Store", "Restaurant", "MedicalBusiness", "LegalService", "HomeAndConstructionBusiness", "AutomotiveBusiness", "FinancialService", "HealthAndBeautyBusiness", "RealEstateAgent"].map((v) => ({ value: v, label: v })),
      help: "Use the most specific schema.org type that fits.",
    },
    { key: "name", label: "Business name", kind: "text", required: true },
    { key: "url", label: "Website URL", kind: "url", recommended: true },
    { key: "telephone", label: "Telephone", kind: "tel", recommended: true },
    { key: "image", label: "Image URL", kind: "url", recommended: true },
    { key: "priceRange", label: "Price range", kind: "text", placeholder: "$$", help: "Fewer than 100 characters." },
    ...address.map((f) => (f.key === "streetAddress" || f.key === "addressLocality" ? { ...f, required: true } : f)),
    { key: "latitude", label: "Latitude", kind: "number", group: "Location", help: "Decimal degrees, at least 5 decimal places." },
    { key: "longitude", label: "Longitude", kind: "number", group: "Location" },
    { key: "openingHours", label: "Opening hours (one per line)", kind: "list", placeholder: "Mo-Fr 09:00-17:30", help: "Format: Mo-Fr 09:00-17:00. Days: Mo Tu We Th Fr Sa Su." },
    { key: "sameAs", label: "Profile URLs (one per line)", kind: "urlList" },
  ],
  Article: [],
  BlogPosting: [],
  Service: [
    { key: "name", label: "Service name", kind: "text", required: true },
    { key: "serviceType", label: "Service type", kind: "text", recommended: true, placeholder: "Search engine optimisation" },
    { key: "description", label: "Description", kind: "textarea", recommended: true },
    { key: "url", label: "Service page URL", kind: "url" },
    { key: "providerName", label: "Provider name", kind: "text", recommended: true, group: "Provider" },
    { key: "providerUrl", label: "Provider URL", kind: "url", group: "Provider" },
    { key: "areaServed", label: "Areas served (one per line)", kind: "list", placeholder: "London" },
  ],
  Product: [
    { key: "name", label: "Product name", kind: "text", required: true },
    { key: "description", label: "Description", kind: "textarea", recommended: true },
    { key: "image", label: "Image URLs (one per line)", kind: "urlList", recommended: true },
    { key: "brand", label: "Brand", kind: "text" },
    { key: "sku", label: "SKU", kind: "text" },
    { key: "gtin", label: "GTIN (8, 12, 13 or 14 digits)", kind: "text" },
    { key: "url", label: "Product page URL", kind: "url" },
    { key: "price", label: "Price", kind: "number", group: "Offer", placeholder: "49.99" },
    { key: "priceCurrency", label: "Currency (ISO 4217)", kind: "currency", group: "Offer", placeholder: "USD" },
    {
      key: "availability",
      label: "Availability",
      kind: "select",
      group: "Offer",
      options: [
        { value: "", label: "— not specified —" },
        { value: "InStock", label: "In stock" },
        { value: "OutOfStock", label: "Out of stock" },
        { value: "PreOrder", label: "Pre-order" },
        { value: "BackOrder", label: "Back order" },
        { value: "Discontinued", label: "Discontinued" },
        { value: "LimitedAvailability", label: "Limited availability" },
      ],
    },
  ],
  FAQPage: [],
};

const articleFields: SchemaField[] = [
  { key: "headline", label: "Headline", kind: "text", required: true, help: "Google truncates headlines over 110 characters in some features." },
  { key: "description", label: "Description", kind: "textarea" },
  { key: "url", label: "Article URL", kind: "url", recommended: true },
  { key: "image", label: "Image URLs (one per line)", kind: "urlList", recommended: true, help: "Ideally 16:9, 4:3 and 1:1 versions, each at least 50K pixels." },
  { key: "datePublished", label: "Date published", kind: "date", required: true },
  { key: "dateModified", label: "Date modified", kind: "date" },
  { key: "authorName", label: "Author name", kind: "text", recommended: true, group: "Author" },
  { key: "authorUrl", label: "Author profile URL", kind: "url", group: "Author" },
  { key: "publisherName", label: "Publisher name", kind: "text", group: "Publisher" },
  { key: "publisherLogo", label: "Publisher logo URL", kind: "url", group: "Publisher" },
];
SCHEMA_FIELDS.Article = articleFields;
SCHEMA_FIELDS.BlogPosting = articleFields;

export const SCHEMA_NOTES: Record<SchemaType, string> = {
  Organization: "Helps search engines understand your brand, logo and official profiles. Typically placed on the homepage.",
  LocalBusiness: "For businesses with a physical location customers visit or a defined service area. Details must match your Google Business Profile.",
  Article: "For news or editorial pages. Can make the page eligible for article enhancements in Google results.",
  BlogPosting: "A subtype of Article for blog posts. Uses the same properties.",
  Service: "Describes a service you provide. Google does not currently offer a rich result for Service, but the markup is valid and machine-readable.",
  Product: "For a page about a single product. Product snippets in Google also need an offer, review or aggregate rating — only add what is genuinely on the page.",
  FAQPage: "Since 2023 Google shows FAQ rich results only for well-known government and health websites. The markup stays valid, and the questions must be visible on the page.",
};

export function isUrl(v: string): boolean {
  try {
    const u = new URL(v);
    return /^https?:$/.test(u.protocol);
  } catch {
    return false;
  }
}

const lines = (v: string | undefined) => (v ?? "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
const val = (v: string | undefined) => (v ?? "").trim();

export type SchemaValidation = { errors: Record<string, string>; warnings: string[] };

export function validateSchemaInput(type: SchemaType, values: SchemaValues, faqs: FaqPair[] = []): SchemaValidation {
  const errors: Record<string, string> = {};
  const warnings: string[] = [];

  if (type === "FAQPage") {
    const filled = faqs.filter((f) => f.question.trim() || f.answer.trim());
    if (filled.length === 0) errors.faqs = "Add at least one question and answer.";
    filled.forEach((f, i) => {
      if (!f.question.trim()) errors[`faq-${i}-q`] = "Question is required.";
      if (!f.answer.trim()) errors[`faq-${i}-a`] = "Answer is required.";
    });
    const qs = filled.map((f) => f.question.trim().toLowerCase());
    if (new Set(qs).size !== qs.length) warnings.push("Two or more questions are identical.");
    return { errors, warnings };
  }

  for (const field of SCHEMA_FIELDS[type]) {
    const v = val(values[field.key]);
    if (field.required && !v) {
      errors[field.key] = `${field.label} is required.`;
      continue;
    }
    if (!v) {
      if (field.recommended) warnings.push(`“${field.label}” is recommended.`);
      continue;
    }
    switch (field.kind) {
      case "url":
        if (!isUrl(v)) errors[field.key] = "Enter an absolute URL starting with https://.";
        break;
      case "urlList": {
        const bad = lines(v).filter((l) => !isUrl(l));
        if (bad.length) errors[field.key] = `Not a valid URL: ${bad[0]}`;
        break;
      }
      case "email":
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[field.key] = "Enter a valid email address.";
        break;
      case "tel":
        if (!/^\+?[\d\s().-]{6,}$/.test(v)) errors[field.key] = "Use digits, spaces and an optional leading +.";
        break;
      case "date":
        if (!/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?([+-]\d{2}:\d{2}|Z)?)?$/.test(v) || Number.isNaN(Date.parse(v))) {
          errors[field.key] = "Use ISO 8601, e.g. 2026-03-14.";
        }
        break;
      case "number":
        if (Number.isNaN(Number(v))) errors[field.key] = "Must be a number.";
        break;
      case "currency":
        if (!/^[A-Z]{3}$/.test(v)) errors[field.key] = "Use a three-letter ISO 4217 code, e.g. USD.";
        break;
    }
  }

  if (type === "Article" || type === "BlogPosting") {
    if (val(values.headline).length > 110) warnings.push("Headline is over 110 characters.");
    const pub = Date.parse(val(values.datePublished));
    const mod = Date.parse(val(values.dateModified));
    if (!Number.isNaN(pub) && !Number.isNaN(mod) && mod < pub) errors.dateModified = "Date modified is earlier than date published.";
  }
  if (type === "LocalBusiness") {
    const lat = val(values.latitude);
    const lng = val(values.longitude);
    if (lat && (Number(lat) < -90 || Number(lat) > 90)) errors.latitude = "Latitude must be between -90 and 90.";
    if (lng && (Number(lng) < -180 || Number(lng) > 180)) errors.longitude = "Longitude must be between -180 and 180.";
    if (!!lat !== !!lng) warnings.push("Provide both latitude and longitude, or neither.");
    const badHours = lines(values.openingHours).filter((h) => !/^(Mo|Tu|We|Th|Fr|Sa|Su)([-,](Mo|Tu|We|Th|Fr|Sa|Su))*( \d{2}:\d{2}-\d{2}:\d{2})?$/.test(h));
    if (badHours.length) errors.openingHours = `Unrecognised format: “${badHours[0]}”. Example: Mo-Fr 09:00-17:00`;
  }
  if (type === "Product") {
    const price = val(values.price);
    const currency = val(values.priceCurrency);
    if (price && !currency) errors.priceCurrency = "Currency is required when a price is given.";
    if (currency && !price) errors.price = "Price is required when a currency is given.";
    if (price && Number(price) < 0) errors.price = "Price cannot be negative.";
    const gtin = val(values.gtin);
    if (gtin && !/^(\d{8}|\d{12,14})$/.test(gtin)) errors.gtin = "GTIN must be 8, 12, 13 or 14 digits.";
    if (!price) warnings.push("Without an offer (price + currency), review or rating, Google will not show a product rich result.");
  }
  return { errors, warnings };
}

function postalAddress(values: SchemaValues) {
  const keys = ["streetAddress", "addressLocality", "addressRegion", "postalCode", "addressCountry"];
  const a: Record<string, string> = {};
  for (const k of keys) if (val(values[k])) a[k] = val(values[k]);
  return Object.keys(a).length ? { "@type": "PostalAddress", ...a } : undefined;
}

function prune<T extends Record<string, unknown>>(obj: T): T {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === "" || (Array.isArray(v) && v.length === 0)) continue;
    out[k] = v;
  }
  return out as T;
}

const one = (arr: string[]) => (arr.length === 0 ? undefined : arr.length === 1 ? arr[0] : arr);

export function buildSchema(type: SchemaType, values: SchemaValues, faqs: FaqPair[] = []): Record<string, unknown> {
  const v = (k: string) => val(values[k]) || undefined;
  const base = { "@context": "https://schema.org" };

  switch (type) {
    case "Organization":
      return prune({
        ...base,
        "@type": "Organization",
        name: v("name"),
        url: v("url"),
        logo: v("logo"),
        description: v("description"),
        email: v("email"),
        telephone: v("telephone"),
        address: postalAddress(values),
        sameAs: lines(values.sameAs),
      });
    case "LocalBusiness": {
      const lat = v("latitude");
      const lng = v("longitude");
      return prune({
        ...base,
        "@type": v("businessType") ?? "LocalBusiness",
        name: v("name"),
        url: v("url"),
        telephone: v("telephone"),
        image: v("image"),
        priceRange: v("priceRange"),
        address: postalAddress(values),
        geo: lat && lng ? { "@type": "GeoCoordinates", latitude: Number(lat), longitude: Number(lng) } : undefined,
        openingHours: one(lines(values.openingHours)),
        sameAs: lines(values.sameAs),
      });
    }
    case "Article":
    case "BlogPosting":
      return prune({
        ...base,
        "@type": type,
        headline: v("headline"),
        description: v("description"),
        mainEntityOfPage: v("url") ? { "@type": "WebPage", "@id": v("url") } : undefined,
        image: one(lines(values.image)),
        datePublished: v("datePublished"),
        dateModified: v("dateModified"),
        author: v("authorName") ? prune({ "@type": "Person", name: v("authorName"), url: v("authorUrl") }) : undefined,
        publisher: v("publisherName")
          ? prune({
              "@type": "Organization",
              name: v("publisherName"),
              logo: v("publisherLogo") ? { "@type": "ImageObject", url: v("publisherLogo") } : undefined,
            })
          : undefined,
      });
    case "Service":
      return prune({
        ...base,
        "@type": "Service",
        name: v("name"),
        serviceType: v("serviceType"),
        description: v("description"),
        url: v("url"),
        provider: v("providerName") ? prune({ "@type": "Organization", name: v("providerName"), url: v("providerUrl") }) : undefined,
        areaServed: one(lines(values.areaServed)),
      });
    case "Product":
      return prune({
        ...base,
        "@type": "Product",
        name: v("name"),
        description: v("description"),
        image: one(lines(values.image)),
        brand: v("brand") ? { "@type": "Brand", name: v("brand") } : undefined,
        sku: v("sku"),
        gtin: v("gtin"),
        url: v("url"),
        offers:
          v("price") && v("priceCurrency")
            ? prune({
                "@type": "Offer",
                price: v("price"),
                priceCurrency: v("priceCurrency"),
                availability: v("availability") ? `https://schema.org/${v("availability")}` : undefined,
                url: v("url"),
              })
            : undefined,
      });
    case "FAQPage":
      return {
        ...base,
        "@type": "FAQPage",
        mainEntity: faqs
          .filter((f) => f.question.trim() && f.answer.trim())
          .map((f) => ({
            "@type": "Question",
            name: f.question.trim(),
            acceptedAnswer: { "@type": "Answer", text: f.answer.trim() },
          })),
      };
  }
}

/** Escape so JSON can be embedded safely inside a <script> element. */
export function toScriptTag(schema: unknown): string {
  const json = JSON.stringify(schema, null, 2).replace(/</g, "\\u003c");
  return `<script type="application/ld+json">\n${json}\n</script>`;
}

export type JsonCheck =
  | { ok: true; types: string[]; warnings: string[] }
  | { ok: false; error: string; line?: number; column?: number };

/** Validate pasted JSON-LD: JSON syntax, then basic JSON-LD shape. */
export function validateJsonLd(input: string): JsonCheck {
  let text = input.trim();
  if (!text) return { ok: false, error: "Paste some JSON-LD to validate." };
  const scriptMatch = text.match(/^<script[^>]*>([\s\S]*)<\/script>$/i);
  if (scriptMatch) text = scriptMatch[1].trim();
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    const posMatch = msg.match(/position (\d+)/);
    let line: number | undefined;
    let column: number | undefined;
    if (posMatch) {
      const pos = Number(posMatch[1]);
      const before = text.slice(0, pos);
      line = before.split("\n").length;
      column = pos - before.lastIndexOf("\n");
    } else {
      const lc = msg.match(/line (\d+) column (\d+)/);
      if (lc) {
        line = Number(lc[1]);
        column = Number(lc[2]);
      }
    }
    return { ok: false, error: `Invalid JSON: ${msg}`, line, column };
  }
  const warnings: string[] = [];
  const nodes: unknown[] = Array.isArray(data) ? data : [data];
  const types: string[] = [];
  for (const node of nodes) {
    if (!node || typeof node !== "object" || Array.isArray(node)) {
      return { ok: false, error: "JSON-LD must be an object (or an array of objects)." };
    }
    const obj = node as Record<string, unknown>;
    const ctx = obj["@context"];
    const ctxStr = typeof ctx === "string" ? ctx : JSON.stringify(ctx ?? "");
    if (!ctx) warnings.push("Missing \"@context\". Use \"https://schema.org\".");
    else if (!/schema\.org/.test(ctxStr)) warnings.push(`"@context" is ${ctxStr}; expected https://schema.org.`);
    const graph = obj["@graph"];
    const items = Array.isArray(graph) ? (graph as Record<string, unknown>[]) : [obj];
    for (const item of items) {
      const t = item?.["@type"];
      if (!t) warnings.push("An object is missing \"@type\".");
      else types.push(...(Array.isArray(t) ? t.map(String) : [String(t)]));
    }
  }
  return { ok: true, types, warnings };
}
