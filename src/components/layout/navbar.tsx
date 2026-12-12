"use client";

import { Fragment, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ArrowUpRight, ArrowRight, Wrench, BookOpen, Activity, Building2, Sparkles, Layers, Handshake, LayoutGrid, PhoneCall } from "lucide-react";
import { cn } from "@/lib/utils";
import { primaryNav, siteConfig } from "@/constants/site";
import { megaMenuServices } from "@/data/services";
import { Button } from "@/components/ui/button";

/** Resources mega menu. Tools is the featured, highlighted entry. */
const RESOURCE_FEATURE = {
  label: "Free Tools",
  href: "/tools",
  description: "SEO checkers, ad calculators and planners you can use right now, no sign-up.",
  icon: Wrench,
  tags: ["SEO", "Paid ads", "Calculators", "Planning"],
};
const RESOURCE_LINKS = [
  { label: "Portfolio", href: "/portfolio", description: "Selected websites, campaigns and brand work", icon: LayoutGrid },
  { label: "Blog", href: "/blog", description: "Researched playbooks on SEO, AI search and growth", icon: BookOpen },
  { label: "Digital Pulse", href: "/digital-pulse", description: "What changed in search, ads and AI, and what to do", icon: Activity, live: true },
  { label: "Industries", href: "/industries", description: "How we work in your sector", icon: Building2 },
];
/** Highlighted entry at the foot of the Services mega menu. */
const PACKAGES = {
  label: "Growth Packages",
  href: "/services/growth-packages",
  description: "Ready-made service bundles for local growth, leads, visibility and launches.",
};

const RESOURCE_PATHS = ["/portfolio", "/tools", "/blog", "/digital-pulse", "/industries", "/resources"];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"services" | "resources" | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      {/* Once scrolled, a fade behind the bar hides content passing through the gap above and around it. */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-background via-background/85 to-transparent transition-opacity duration-500",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />
      <nav
        className={cn(
          "flex w-full max-w-7xl items-center justify-between rounded-full px-4 py-2.5 transition-[background-color,border-color,box-shadow] duration-500 md:px-5",
          scrolled
            ? "border border-border bg-background shadow-soft"
            : "border border-transparent bg-transparent"
        )}
      >
        <Link href="/" className="flex items-center gap-2 pl-2 font-display text-lg font-semibold tracking-tight">
          {siteConfig.name.toLowerCase()}
          <span className="text-muted-foreground">.</span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((link) =>
            link.label === "Services" ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setOpenMenu("services")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground xl:px-4",
                    pathname.startsWith("/services") && "text-foreground"
                  )}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                <AnimatePresence>
                  {openMenu === "services" && (
                    <div className="absolute left-1/2 top-full w-[min(880px,calc(100vw-3rem))] -translate-x-1/2 pt-3">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="glass-card p-3"
                      >
                        <div className="grid grid-cols-3 gap-1">
                          {megaMenuServices.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className={cn(
                                "group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-muted",
                                pathname === item.href && "bg-muted"
                              )}
                            >
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                                <item.icon className="h-4 w-4" />
                              </span>
                              <span className="min-w-0">
                                <span className="flex items-center gap-1 text-sm font-medium leading-snug">
                                  {item.label}
                                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                                </span>
                                <span className="mt-0.5 block truncate text-xs text-muted-foreground">{item.description}</span>
                              </span>
                            </Link>
                          ))}
                        </div>
                        <div className="mt-2 flex items-stretch gap-2 border-t border-border pt-3">
                          <Link
                            href={PACKAGES.href}
                            className={cn(
                              "group/pkg silver-frame relative flex flex-1 items-center gap-4 overflow-hidden rounded-2xl bg-gradient-to-r from-tint via-background to-tint px-4 py-3 transition-shadow duration-300 hover:shadow-glow",
                              pathname === PACKAGES.href && "shadow-glow"
                            )}
                          >
                            <span aria-hidden className="absolute -left-8 -top-10 h-28 w-28 rounded-full bg-steel/25 blur-2xl" />
                            <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                              <Layers className="h-5 w-5" />
                            </span>
                            <span className="relative min-w-0 flex-1">
                              <span className="flex items-center gap-2 text-sm font-semibold">
                                {PACKAGES.label}
                                <span className="inline-flex items-center gap-1 rounded-full bg-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-background">
                                  <Sparkles className="h-2.5 w-2.5" /> Bundles
                                </span>
                              </span>
                              <span className="mt-0.5 block truncate text-xs text-muted-foreground">{PACKAGES.description}</span>
                            </span>
                            <ArrowRight className="relative h-4 w-4 shrink-0 text-icon transition-transform duration-200 group-hover/pkg:translate-x-0.5" />
                          </Link>
                          <Link
                            href="/services"
                            className="flex shrink-0 items-center gap-1 rounded-2xl px-4 text-xs font-medium transition-colors hover:bg-muted"
                          >
                            All services <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            ) : link.label === "Resources" ? (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => setOpenMenu("resources")}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground xl:px-4",
                    RESOURCE_PATHS.some((p) => pathname.startsWith(p)) && "text-foreground"
                  )}
                >
                  {link.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </Link>
                <AnimatePresence>
                  {openMenu === "resources" && (
                    <div className="absolute left-1/2 top-full w-[min(680px,calc(100vw-3rem))] -translate-x-1/2 pt-3">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="glass-card p-3"
                      >
                        <div className="grid grid-cols-[1.05fr_1fr] gap-3">
                          {/* Featured: Free Tools */}
                          <Link
                            href={RESOURCE_FEATURE.href}
                            className="group/feature silver-frame relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-tint via-background to-tint p-5 transition-shadow duration-300 hover:shadow-glow"
                          >
                            <span aria-hidden className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-steel/30 blur-3xl transition-opacity duration-500 group-hover/feature:opacity-100 sm:opacity-70" />
                            <span aria-hidden className="absolute inset-0 bg-grid-light bg-[size:22px_22px] opacity-50 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_70%)] dark:bg-grid-dark" />
                            <span className="relative flex items-center justify-between">
                              <span className="flex h-10 w-10 items-center justify-center rounded-xl icon-tile text-icon">
                                <RESOURCE_FEATURE.icon className="h-5 w-5" />
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-foreground px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-background">
                                <Sparkles className="h-3 w-3" /> Free
                              </span>
                            </span>
                            <span className="relative mt-5 text-base font-semibold">{RESOURCE_FEATURE.label}</span>
                            <span className="relative mt-1 text-xs leading-relaxed text-muted-foreground">{RESOURCE_FEATURE.description}</span>
                            <span className="relative mt-4 flex flex-wrap gap-1.5">
                              {RESOURCE_FEATURE.tags.map((t) => (
                                <span key={t} className="rounded-full border border-border bg-background/80 px-2 py-0.5 text-[10px] font-medium">
                                  {t}
                                </span>
                              ))}
                            </span>
                            <span className="relative mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-steel-strong">
                              Explore tools
                              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/feature:translate-x-0.5" />
                            </span>
                          </Link>

                          {/* Portfolio, Blog, Pulse, Industries */}
                          <div className="flex flex-col gap-1">
                            {RESOURCE_LINKS.map((item) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                  "group flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-muted",
                                  pathname.startsWith(item.href) && "bg-muted"
                                )}
                              >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl icon-tile text-icon">
                                  <item.icon className="h-4 w-4" />
                                </span>
                                <span className="min-w-0">
                                  <span className="flex items-center gap-1.5 text-sm font-medium leading-snug">
                                    {item.label}
                                    {item.live && (
                                      <span className="relative flex h-1.5 w-1.5" aria-label="Updated regularly">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-steel opacity-60 motion-reduce:hidden" />
                                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-steel" />
                                      </span>
                                    )}
                                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
                                  </span>
                                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{item.description}</span>
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-4 border-t border-border px-3 pb-1 pt-3 text-xs">
                          <span className="text-muted-foreground">Our work, playbooks and free tools in one place.</span>
                          <Link href="/resources" className="inline-flex items-center gap-1 font-medium hover:underline hover:underline-offset-4">
                            All resources <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            ) : link.href === "/partners" ? (
              /* Highlighted: Partners gets a tinted pill with a live dot. */
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "ml-1 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-btn-border/60 bg-tint px-3 py-1.5 text-sm font-medium text-foreground shadow-soft transition-[border-color,box-shadow] duration-200 hover:border-btn-border hover:shadow-glow xl:px-3.5",
                  pathname.startsWith("/partners") && "border-btn-border shadow-glow"
                )}
              >
                <span className="relative flex h-2 w-2" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-btn-border opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-btn-border" />
                </span>
                <Handshake className="h-3.5 w-3.5 text-icon" aria-hidden />
                {link.label}
              </Link>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground xl:px-4",
                  (link.href === "/" ? pathname === "/" : pathname.startsWith(link.href)) && "text-foreground"
                )}
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <Button href="/talk-to-sales" size="sm" variant="outline" className="whitespace-nowrap max-xl:px-3" title="Talk to Sales">
              <PhoneCall className="h-3.5 w-3.5" aria-hidden />
              <span className="max-xl:sr-only">Talk to Sales</span>
            </Button>
          </div>
          <div className="hidden sm:block">
            <Button href="/contact" size="sm" className="whitespace-nowrap">
              Contact Us
            </Button>
          </div>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            data-lenis-prevent
            className="glass-card absolute inset-x-4 top-20 z-40 max-h-[calc(100dvh-6rem)] overflow-y-auto p-4 lg:hidden"
          >
            <div className="flex flex-col">
              {primaryNav.map((link) => (
                <Fragment key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                      link.href === "/partners"
                        ? "mt-1 flex items-center gap-2 border border-btn-border/60 bg-tint text-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    {link.href === "/partners" && <Handshake className="h-4 w-4 text-icon" aria-hidden />}
                    {link.label}
                    {link.href === "/partners" && (
                      <span className="ml-auto rounded-full bg-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-background">
                        Join
                      </span>
                    )}
                  </Link>
                  {link.label === "Resources" && (
                    <ul className="mb-2 grid grid-cols-2 gap-1 px-2">
                      {[RESOURCE_FEATURE, ...RESOURCE_LINKS].map((item, i) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={cn(
                              "flex items-center gap-2 rounded-xl px-2 py-2 text-xs font-medium transition-colors hover:bg-muted",
                              i === 0 && "bg-tint text-steel-strong"
                            )}
                          >
                            <item.icon className="h-3.5 w-3.5 shrink-0 text-icon" />
                            <span className="leading-tight">{item.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                  {link.label === "Services" && (
                    <Link
                      href={PACKAGES.href}
                      className="silver-frame mx-2 mb-2 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-tint via-background to-tint px-3 py-2.5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg icon-tile text-icon">
                        <Layers className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1 text-sm font-semibold">{PACKAGES.label}</span>
                      <span className="rounded-full bg-foreground px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-background">
                        Bundles
                      </span>
                    </Link>
                  )}
                  {link.label === "Services" && (
                    <ul className="mb-2 grid grid-cols-2 gap-1 px-2">
                      {megaMenuServices.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="flex items-center gap-2 rounded-xl px-2 py-2 text-xs font-medium transition-colors hover:bg-muted"
                          >
                            <item.icon className="h-3.5 w-3.5 shrink-0 text-icon" />
                            <span className="leading-tight">{item.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </Fragment>
              ))}
              <div className="mt-3 grid grid-cols-2 gap-2">
                <Button href="/talk-to-sales" variant="outline">
                  <PhoneCall className="h-4 w-4" aria-hidden /> Talk to Sales
                </Button>
                <Button href="/contact">Contact Us</Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
