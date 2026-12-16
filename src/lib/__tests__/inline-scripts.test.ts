import { describe, expect, it } from "vitest";
import { consentBootstrap } from "@/lib/ads";
import { gtmSnippet } from "@/lib/gtm";

/** The inline <head> scripts are strings: make sure they are valid JavaScript and skip /admin. */
function run(code: string, pathname: string) {
  const appended: string[] = [];
  const script = () => ({ async: false, src: "", crossOrigin: "" });
  const head = { appendChild: (el: { src: string }) => appended.push(el.src) };
  const first = { parentNode: { insertBefore: (el: { src: string }) => appended.push(el.src) } };
  const document = { createElement: script, head, getElementsByTagName: () => [first] };
  const window: Record<string, unknown> = { location: { pathname } };
  const localStorage = { getItem: () => null };
  new Function("window", "document", "location", "localStorage", `with (window) { ${code} }`)(window, document, window.location, localStorage);
  return appended;
}

describe("inline head scripts", () => {
  it("parse as valid JavaScript", () => {
    expect(() => new Function(consentBootstrap)).not.toThrow();
    expect(() => new Function(gtmSnippet)).not.toThrow();
  });

  it("load AdSense and GTM on public pages", () => {
    expect(run(consentBootstrap, "/contact").some((s) => s.includes("adsbygoogle.js"))).toBe(true);
    expect(run(gtmSnippet, "/").some((s) => s.includes("googletagmanager.com/gtm.js"))).toBe(true);
    expect(run(consentBootstrap, "/administration-guide").length).toBe(1); // only /admin and /admin/*
  });

  it("load nothing on the private /admin area", () => {
    for (const p of ["/admin", "/admin/leads"]) {
      expect(run(consentBootstrap, p)).toEqual([]);
      expect(run(gtmSnippet, p)).toEqual([]);
    }
  });
});
