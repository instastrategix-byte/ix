import { FALLBACK, INTENTS, type ChatAction, type ChatLink, type Intent } from "./knowledge";

export type BotReply = {
  intent: string;
  text: string;
  links: ChatLink[];
  quickReplies: string[];
  action?: ChatAction;
};

const normalise = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9+&\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

/** Phrases outweigh single words; whole-word matches only. */
function score(text: string, intent: Intent): number {
  let total = 0;
  for (const k of intent.keywords) {
    if (text.includes(` ${k} `)) total += k.includes(" ") ? 2 + k.split(" ").length : 3;
  }
  return intent.generic ? total / 2 : total;
}

/**
 * Rule-based reply. Pure and synchronous so it can run on the server today
 * and be swapped for a CMS- or model-driven responder later without changing
 * the widget or the API contract.
 */
export function reply(message: string): BotReply {
  const text = normalise(message);
  let best: Intent | undefined;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const s = score(text, intent);
    if (s > bestScore) {
      best = intent;
      bestScore = s;
    }
  }
  const chosen = best ?? { id: "fallback", keywords: [], ...FALLBACK };
  return {
    intent: chosen.id,
    text: chosen.text,
    links: chosen.links ?? [],
    quickReplies: chosen.quickReplies ?? [],
    action: chosen.action,
  };
}
