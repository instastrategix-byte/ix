/** Window event that opens the site assistant from anywhere on the page. */
export const OPEN_CHAT_EVENT = "ix:open-chat";

export function openChat(prefill?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prefill } }));
}
