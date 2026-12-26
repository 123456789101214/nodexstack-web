// components/sections/Company.jsx
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Clapperboard,
  Clock,
  Code2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";

const COMPANY_STATS = [
  {
    value: "4+ Years",
    label: "Web, Software & Digital Production",
  },
  {
    value: "7 Days",
    label: "Guaranteed Launch Turnaround",
  },
  {
    value: "100%",
    label: "Registered Sri Lankan Business",
  },
  {
    value: "1-on-1",
    label: "Direct Founder WhatsApp Access",
  },
];

const ADVANTAGE_PILLARS = [
  {
    icon: Clapperboard,
    eyebrow: "Unfair Advantage",
    title: "Web Engineering + AI Media Under One Roof",
    description:
      "Most local businesses end up paying a web developer and a separate video agency — and still get mismatched branding. We engineer your website and produce your scroll-stopping AI promo reels together as one cohesive system.",
  },
  {
    icon: ShieldCheck,
    eyebrow: "Local Accountability",
    title: "Registered Sri Lankan Business, Zero Disappearing Freelancers",
    description:
      "NodeXstack Software Solutions is a legally registered Sri Lankan tech studio serving Gampaha, Colombo, and island-wide brands. Transparent LKR pricing, 50% advance terms, and real post-launch support you can actually reach.",
  },
  {
    icon: Clock,
    eyebrow: "Zero Tech Headaches",
    title: "Built for Busy Business Owners — Not Tech Jargon",
    description:
      "You don't need to worry about servers, domains, or complex forms. We handle hosting, Google Maps optimization, mobile speed, and direct WhatsApp lead buttons so you only focus on answering new customer inquiries.",
  },
];

export default function Company() {
  const shouldReduceMotion = useReducedMotion();

  const chatHref = buildWhatsAppUrl(
    "Hi Nehan / NodeXstack! I read about your studio and would like to discuss a Website + AI Promo Video upgrade for my business."
  );

  return (
    <section
      id="company"
      aria-labelledby="company-heading"
      className="relative w-full bg-[var(--bg)] py-24 lg:py-32 overflow-hidden z-20 transition-colors duration-700"
    >
      {/* Top Subtle Divider */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--border)] to-transparent"
      />

      {/* Ambient Theme-Adaptive Glow */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-1/4 -left-1/4 w-[50vw] max-w-[680px] h-[50vw] max-h-[680px] bg-[var(--accent)]/10 blur-[140px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[40vw] max-w-[520px] h-[40vw] max-h-[520px] bg-[var(--accent-deep)]/10 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* LEFT COLUMN — Story, Trust Signals & Stats */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-32"
          >
            {/* Pill Badge matching Hero & Pricing */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)]/60 border border-[var(--border)] backdrop-blur-xl shadow-sm mb-6">
              <span
                className="w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-widest">
                Why NodeXstack
              </span>
            </div>

            <h2
              id="company-heading"
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.12]"
            >
              Built for Local Brands.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-deep)]">
                Engineered to Global Standards.
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
              Great local businesses lose customers every day simply because
              they look outdated online. NodeXstack bridges the gap between
              modern full-stack engineering and commercial AI media — giving
              growing Sri Lankan businesses the digital polish of a flagship
              brand.
            </p>

            {/* Location & Registered Pill */}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/50">
                <BadgeCheck className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                Registered Software Solutions Studio
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/50">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                Gampaha &amp; Colombo, Sri Lanka
              </span>
            </div>

            {/* 2x2 Compact Stats Grid */}
            <div className="mt-9 grid grid-cols-2 gap-4">
              {COMPANY_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/45 backdrop-blur-xl transition-colors duration-300 hover:border-[var(--border-accent)]"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                  <div className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-[var(--text-secondary)] leading-snug">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT COLUMN — 3 Glass Advantage Pillars + Direct Founder CTA */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {ADVANTAGE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;

              return (
                <motion.article
                  key={pillar.title}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.7,
                    delay: idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative p-7 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 backdrop-blur-xl hover:border-[var(--border-accent)] transition-all duration-500 overflow-hidden"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                  {/* Subtle Corner Hover Glow */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 right-0 w-44 h-44 bg-[var(--accent)]/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  />

                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-start gap-5">
                    <div className="w-12 h-12 rounded-xl border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--accent)] shrink-0 group-hover:scale-105 group-hover:border-[var(--border-accent)] transition-all duration-300">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <div className="flex-1">
                      <span className="inline-block font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-2">
                        {pillar.eyebrow}
                      </span>
                      <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}

            {/* Direct Builder Card */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-8 rounded-2xl border border-[var(--border-accent)] bg-[var(--surface)]/70 backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-5"
              style={{ boxShadow: "var(--card-shadow-featured)" }}
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-[var(--accent)]/10 border border-[var(--border-accent)] flex items-center justify-center text-[var(--accent)] shrink-0">
                  <Code2 className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-[var(--text-primary)]">
                    Talk Directly to the Engineer Building Your Site
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[var(--text-secondary)] font-light">
                    No sales reps or hidden handoffs — send a quick WhatsApp
                    message and get a clear plan in 5 minutes.
                  </p>
                </div>
              </div>

              <a
                href={chatHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[var(--text-primary)] text-[var(--bg)] text-sm font-medium hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat Directly</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}