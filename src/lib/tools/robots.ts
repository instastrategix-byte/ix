/**
 * robots.txt parser, linter and URL tester following RFC 9309 (Robots
 * Exclusion Protocol) and Google's documented precedence rules:
 *  - a crawler obeys the single most specific group that matches its
 *    user-agent token (groups with the same token are merged), else `*`;
 *  - the matching rule with the longest path pattern wins;
 *  - when an allow and a disallow rule are equally long, allow wins;
 *  - `*` matches any sequence of characters and `$` anchors the end.
 */

export type IssueLevel = "error" | "warning" | "info";
export type RobotsIssue = { line: number; level: IssueLevel; message: string };
export type RobotsRule = { type: "allow" | "disallow"; path: string; line: number };
export type RobotsGroup = { userAgents: string[]; rules: RobotsRule[]; line: number; crawlDelay?: number };

export type RobotsParseResult = {
  groups: RobotsGroup[];
  sitemaps: { url: string; line: number }[];
  issues: RobotsIssue[];
  lineCount: number;
  byteSize: number;
};

const KNOWN = new Set(["user-agent", "allow", "disallow", "sitemap", "crawl-delay", "host", "clean-param", "noindex", "nofollow", "request-rate", "visit-time"]);

const TYPO_MAP: Record<string, string> = {
  "useragent": "user-agent",
  "user agent": "user-agent",
  "user-agents": "user-agent",
  "dissallow": "disallow",
  "disalow": "disallow",
  "dissalow": "disallow",
  "disallows": "disallow",
  "allows": "allow",
  "site-map": "sitemap",
  "sitemaps": "sitemap",
};

export const GOOGLE_MAX_BYTES = 500 * 1024;

export function parseRobots(content: string): RobotsParseResult {
  const issues: RobotsIssue[] = [];
  const groups: RobotsGroup[] = [];
  const sitemaps: { url: string; line: number }[] = [];
  const byteSize = new TextEncoder().encode(content).length;
  const lines = content.replace(/^﻿/, "").split(/\r\n|\r|\n/);

  let current: RobotsGroup | null = null;
  let lastWasAgent = false;

  lines.forEach((rawLine, i) => {
    const lineNo = i + 1;
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) return;

    const colon = line.indexOf(":");
    if (colon === -1) {
      issues.push({ line: lineNo, level: "error", message: `Missing “:” — expected “directive: value”, got “${truncate(line)}”.` });
      return;
    }
    let key = line.slice(0, colon).trim().toLowerCase();
    const value = line.slice(colon + 1).trim();

    if (!KNOWN.has(key)) {
      const fix = TYPO_MAP[key];
      if (fix) {
        issues.push({ line: lineNo, level: "error", message: `Unknown directive “${line.slice(0, colon).trim()}”. Did you mean “${fix}”? Treated as written, crawlers ignore it.` });
      } else {
        issues.push({ line: lineNo, level: "warning", message: `Unknown directive “${line.slice(0, colon).trim()}” — it will be ignored by crawlers.` });
      }
      return;
    }

    switch (key) {
      case "user-agent": {
        if (!value) {
          issues.push({ line: lineNo, level: "error", message: "Empty user-agent value." });
          return;
        }
        if (!/^[A-Za-z_\-*]+$/.test(value) && value !== "*") {
          issues.push({ line: lineNo, level: "warning", message: `User-agent “${value}” contains characters outside the product-token format (letters, “_” and “-”). Use the crawler token only, e.g. “Googlebot”, not a full user-agent string.` });
        }
        if (!lastWasAgent || !current) {
          current = { userAgents: [], rules: [], line: lineNo };
          groups.push(current);
        }
        current.userAgents.push(value.toLowerCase());
        lastWasAgent = true;
        return;
      }
      case "allow":
      case "disallow": {
        lastWasAgent = false;
        if (!current) {
          issues.push({ line: lineNo, level: "error", message: `“${key}” appears before any user-agent line, so it belongs to no group and is ignored.` });
          return;
        }
        if (!value) {
          if (key === "disallow") {
            issues.push({ line: lineNo, level: "info", message: "Empty “Disallow:” — allows everything for this group." });
          } else {
            issues.push({ line: lineNo, level: "warning", message: "Empty “Allow:” has no effect." });
          }
          return;
        }
        if (!value.startsWith("/") && !value.startsWith("*")) {
          issues.push({ line: lineNo, level: "warning", message: `Path “${value}” should start with “/” (or “*”). Full URLs are not valid here.` });
        }
        if (/\s/.test(value)) {
          issues.push({ line: lineNo, level: "warning", message: "Path contains whitespace; encode spaces as %20." });
        }
        if (value.includes("$") && !value.endsWith("$")) {
          issues.push({ line: lineNo, level: "warning", message: "“$” only has special meaning at the end of a path." });
        }
        current.rules.push({ type: key, path: value, line: lineNo });
        return;
      }
      case "sitemap": {
        try {
          const u = new URL(value);
          if (!/^https?:$/.test(u.protocol)) throw new Error();
          sitemaps.push({ url: value, line: lineNo });
        } catch {
          issues.push({ line: lineNo, level: "error", message: `Sitemap must be an absolute http(s) URL; got “${truncate(value)}”.` });
        }
        return; // sitemap lines do not end a group
      }
      case "crawl-delay": {
        lastWasAgent = false;
        const n = Number(value);
        if (!value || Number.isNaN(n) || n < 0) {
          issues.push({ line: lineNo, level: "error", message: `Crawl-delay must be a non-negative number; got “${value}”.` });
        } else {
          if (current) current.crawlDelay = n;
          issues.push({ line: lineNo, level: "info", message: "Crawl-delay is not part of RFC 9309. Google ignores it; some other crawlers (e.g. Bing) honour it." });
        }
        return;
      }
      case "noindex":
      case "nofollow":
        lastWasAgent = false;
        issues.push({ line: lineNo, level: "warning", message: `“${key}” in robots.txt is not supported (Google stopped honouring it in 2019). Use a meta robots tag or X-Robots-Tag header instead.` });
        return;
      default:
        lastWasAgent = false;
        key = key.charAt(0).toUpperCase() + key.slice(1);
        issues.push({ line: lineNo, level: "info", message: `“${key}” is a non-standard directive that Google ignores.` });
    }
  });

  if (byteSize > GOOGLE_MAX_BYTES) {
    issues.push({ line: 0, level: "warning", message: `File is ${(byteSize / 1024).toFixed(0)} KiB. Google only processes the first 500 KiB.` });
  }
  if (groups.length === 0 && content.trim()) {
    issues.push({ line: 0, level: "warning", message: "No user-agent groups found — the file places no crawl restrictions." });
  }
  for (const g of groups) {
    if (g.rules.length === 0) {
      issues.push({ line: g.line, level: "info", message: `Group for ${g.userAgents.join(", ")} has no allow/disallow rules, so everything is allowed for it.` });
    }
  }
  const seen = new Map<string, number>();
  for (const g of groups) {
    for (const ua of g.userAgents) {
      if (seen.has(ua)) {
        issues.push({ line: g.line, level: "info", message: `User-agent “${ua}” is declared in more than one group (first on line ${seen.get(ua)}). Google merges them; other crawlers may only read the first.` });
      } else seen.set(ua, g.line);
    }
  }
  const blocksAll = groups.find((g) => g.userAgents.includes("*") && g.rules.some((r) => r.type === "disallow" && r.path === "/") && !g.rules.some((r) => r.type === "allow"));
  if (blocksAll) {
    issues.push({ line: blocksAll.line, level: "warning", message: "“Disallow: /” for all user-agents blocks the entire site from compliant crawlers." });
  }

  issues.sort((a, b) => a.line - b.line);
  return { groups, sitemaps, issues, lineCount: lines.length, byteSize };
}

function truncate(s: string, n = 60) {
  return s.length > n ? `${s.slice(0, n)}…` : s;
}

/** Convert a robots path pattern into an anchored regular expression. */
export function patternToRegExp(pattern: string): RegExp {
  const anchored = pattern.endsWith("$");
  const body = anchored ? pattern.slice(0, -1) : pattern;
  const escaped = body
    .split("*")
    .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&"))
    .join(".*");
  return new RegExp(`^${escaped}${anchored ? "$" : ""}`);
}

/** Normalise a URL or path to the path+query that robots rules match against. */
export function toRobotsPath(input: string): string | null {
  const v = input.trim();
  if (!v) return null;
  if (v.startsWith("/")) return v.split("#")[0];
  try {
    const u = new URL(v);
    return (u.pathname || "/") + u.search;
  } catch {
    return null;
  }
}

/** Select the groups a crawler obeys: exact token, then longest prefix token, then `*`. */
export function selectGroups(groups: RobotsGroup[], userAgent: string): { groups: RobotsGroup[]; matchedAgent: string | null } {
  const token = userAgent.trim().toLowerCase();
  const exact = groups.filter((g) => g.userAgents.includes(token));
  if (exact.length) return { groups: exact, matchedAgent: token };
  let bestLen = 0;
  let bestAgent: string | null = null;
  for (const g of groups) {
    for (const ua of g.userAgents) {
      if (ua !== "*" && token.startsWith(ua) && ua.length > bestLen) {
        bestLen = ua.length;
        bestAgent = ua;
      }
    }
  }
  if (bestAgent) return { groups: groups.filter((g) => g.userAgents.includes(bestAgent!)), matchedAgent: bestAgent };
  const star = groups.filter((g) => g.userAgents.includes("*"));
  return { groups: star, matchedAgent: star.length ? "*" : null };
}

export type RobotsTestResult = {
  allowed: boolean;
  path: string;
  matchedAgent: string | null;
  rule: RobotsRule | null;
  reason: string;
};

export function testUrl(parsed: RobotsParseResult, url: string, userAgent = "*"): RobotsTestResult | { error: string } {
  const path = toRobotsPath(url);
  if (path === null) return { error: "Enter a path starting with “/” or an absolute URL." };
  if (path === "/robots.txt") {
    return { allowed: true, path, matchedAgent: null, rule: null, reason: "/robots.txt itself is always fetchable." };
  }
  const { groups, matchedAgent } = selectGroups(parsed.groups, userAgent || "*");
  if (!matchedAgent) {
    return { allowed: true, path, matchedAgent: null, rule: null, reason: "No group applies to this user-agent, so crawling is allowed." };
  }
  let best: RobotsRule | null = null;
  let decodedPath = path;
  try {
    decodedPath = decodeURI(path);
  } catch {
    /* keep raw path */
  }
  for (const g of groups) {
    for (const rule of g.rules) {
      const re = patternToRegExp(rule.path);
      if (!re.test(path) && !re.test(decodedPath)) continue;
      if (
        !best ||
        rule.path.length > best.path.length ||
        (rule.path.length === best.path.length && rule.type === "allow" && best.type === "disallow")
      ) {
        best = rule;
      }
    }
  }
  if (!best) {
    return { allowed: true, path, matchedAgent, rule: null, reason: `No rule in the “${matchedAgent}” group matches this path, so it is allowed.` };
  }
  return {
    allowed: best.type === "allow",
    path,
    matchedAgent,
    rule: best,
    reason: `Line ${best.line} “${best.type === "allow" ? "Allow" : "Disallow"}: ${best.path}” is the longest matching rule in the “${matchedAgent}” group.`,
  };
}
