"use client";

import { useEffect, useState } from "react";
import { Check, Link2, Linkedin, Share2, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/** Share controls: native share sheet where available, plus copy link, X, LinkedIn and email. */
export function ShareButtons({ url, title, className, vertical }: { url: string; title: string; className?: string; vertical?: boolean }) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  useEffect(() => setCanNativeShare(typeof navigator !== "undefined" && "share" in navigator), []);

  const enc = encodeURIComponent;
  const btn =
    "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <div className={cn("flex items-center gap-2", vertical && "flex-col items-start", className)}>
      {vertical && <p className="mb-1 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Share</p>}
      <div className={cn("flex gap-2", vertical && "flex-wrap")}>
        {canNativeShare && (
          <button type="button" className={btn} aria-label="Share via device" onClick={() => navigator.share({ title, url }).catch(() => undefined)}>
            <Share2 className="h-4 w-4" />
          </button>
        )}
        <button type="button" className={btn} onClick={copy} aria-label={copied ? "Link copied" : "Copy link"}>
          {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
        </button>
        <a className={btn} aria-label="Share on X" target="_blank" rel="noopener noreferrer" href={`https://twitter.com/intent/tweet?url=${enc(url)}&text=${enc(title)}`}>
          <XIcon className="h-3.5 w-3.5" />
        </a>
        <a className={btn} aria-label="Share on LinkedIn" target="_blank" rel="noopener noreferrer" href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}>
          <Linkedin className="h-4 w-4" />
        </a>
        <a className={btn} aria-label="Share by email" href={`mailto:?subject=${enc(title)}&body=${enc(url)}`}>
          <Mail className="h-4 w-4" />
        </a>
      </div>
      <span className="sr-only" aria-live="polite">{copied ? "Link copied to clipboard" : ""}</span>
    </div>
  );
}
