"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Search,
  Globe,
  BrainCircuit,
  UserCheck,
  CalendarCheck,
  Users,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GradientBackdrop } from "@/components/shared/gradient-backdrop";
import { FlowChain } from "@/components/shared/flow-chain";
import { capabilityChips } from "@/data/home";

const EXAMPLE_FLOW = [
  { label: "Search & Ads", icon: Search },
  { label: "Website Enquiry", icon: Globe },
  { label: "AI Qualification", icon: BrainCircuit },
  { label: "Team Review", icon: UserCheck },
  { label: "Call Booked", icon: CalendarCheck },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden pt-28">
      <GradientBackdrop />
      {/* Soft #EAF2D0 glows behind the copy and the flow card (steel blue in dark mode) */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-[#EAF2D0] blur-3xl dark:bg-btn-border/15" />
        <div className="absolute right-[-8rem] top-[18%] h-[34rem] w-[34rem] rounded-full bg-[#EAF2D0]/90 blur-3xl dark:bg-btn-border/20" />
        <div className="absolute bottom-0 left-1/3 h-64 w-[40rem] rounded-full bg-[#EAF2D0]/80 blur-3xl dark:bg-tint/60" />
      </div>

      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          {/* ---------- Left: copy ---------- */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge>
                <Sparkles className="h-3.5 w-3.5" />
                Digital marketing · Creative technology · Intelligent automation
              </Badge>
            </motion.div>

            <h1 className="mt-6 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem] xl:text-[3.75rem]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  Make Your Business Work Smarter.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="text-gradient block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  Grow Stronger.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground md:text-lg"
            >
              We bring digital marketing, creative production, web development
              and AI automation together to help businesses build a stronger
              digital presence and move forward with purpose.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.56 }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base"
            >
              From getting discovered on Google and creating content that
              captures attention to building better websites and automating
              everyday operations, we connect the right people, platforms and
              technology around your business goals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.62 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Button href="/contact" size="lg">
                Let&apos;s Discuss Your Project <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button href="/services" variant="outline" size="lg">
                Explore Our Services
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-10 flex flex-wrap items-center gap-2"
            >
              {capabilityChips.map((chip, i) => (
                <span key={chip} className="flex items-center">
                  <span className="text-xs font-medium text-muted-foreground">{chip}</span>
                  {i < capabilityChips.length - 1 && (
                    <span className="mx-2 h-1 w-1 rounded-full bg-muted-foreground/40" />
                  )}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ---------- Right: example agent workflow ---------- */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="glass-card relative overflow-hidden p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Example: from search to sales call</p>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-tint px-3 py-1 text-xs font-medium text-steel-strong ring-1 ring-steel/30">
                  Human in the loop
                </span>
              </div>

              <div className="mt-6">
                <FlowChain items={EXAMPLE_FLOW} orientation="vertical" size="md" />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Search and ads bring the enquiry, an AI agent qualifies it, your
                team reviews it and the call is booked. Marketing and
                automation working as one system, with people in control.
              </p>
            </div>

            {/* Floating chips */}
            <div className="absolute -left-6 -top-7 hidden animate-float sm:block">
              <div className="glass flex items-center gap-2 rounded-2xl px-4 py-3 shadow-soft">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl icon-tile text-icon">
                  <BrainCircuit className="h-4 w-4" />
                </span>
                <div className="text-sm">
                  <p className="font-semibold leading-none">AI lead</p>
                  <p className="text-xs text-muted-foreground">qualification</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 -right-4 hidden animate-float [animation-delay:-3s] sm:block">
              <div className="glass flex items-center gap-2 rounded-2xl px-4 py-3 shadow-soft">
                <Users className="h-4 w-4" />
                <p className="text-sm font-semibold leading-none">Human oversight, always</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
