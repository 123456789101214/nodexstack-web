// components/sections/PricingSection.jsx
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Globe,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";

const PACKAGES = [
  {
    id: "starter",
    name: "Digital Starter",
    badge: "Founding Offer",
    icon: Globe,
    description:
      "Ideal for local shops, salons, tuition classes, and startups launching a clean online presence fast.",
    originalPrice: "Rs. 45,000",
    price: "Rs. 39,000",
    billingNote: "One-time setup · 7-day delivery",
    featured: false,
    ctaLabel: "Claim Starter Offer",
    whatsappText:
      "Hi NodeXstack! I'm interested in the Digital Starter combo (Rs. 39,000 — Website + 1 AI Promo Reel). Can we discuss my business?",
    features: [
      "Fast 1-Page Modern Responsive Website",
      "Direct WhatsApp Inquiry & Call Buttons",
      "Google Business Profile Setup & Verification Guide",
      "1 Custom AI Promo Reel (25s · 9:16 Vertical)",
      "Mobile-First Speed & Basic Local SEO",
      "Free 14-Day Post-Launch Support",
    ],
  },
  {
    id: "growth",
    name: "Business Growth Combo",
    badge: "Most Popular",
    icon: Sparkles,
    description:
      "Built for clinics, restaurants, vehicle rentals, and showrooms ready to attract steady local buyers.",
    originalPrice: "Rs. 85,000",
    price: "Rs. 69,000",
    billingNote: "Founding launch rate · 7–10 day delivery",
    featured: true,
    ctaLabel: "Book Growth Combo",
    whatsappText:
      "Hi NodeXstack! I'd like to book a quick demo for the Business Growth Combo (Rs. 69,000 — Multi-Page Website + 2 AI Promo Videos).",
    features: [
      "Custom Multi-Page Website (Up to 5 Pages)",
      "Local SEO & Google Maps Ranking Optimization",
      "2 Custom AI Promo / Story Videos (Reel + Landscape)",
      "3 High-Converting Promotional Offer Posters",
      "Direct WhatsApp Lead & Inquiry Routing",
      "Modern Multi-Theme UI & Cloud Deployment",
    ],
  },
  {
    id: "pro",
    name: "Pro Brand System",
    badge: "Full Upgrade",
    icon: Rocket,
    description:
      "Complete digital engine for hotels, villas, wedding vendors, and multi-branch businesses scaling fast.",
    originalPrice: null,
    price: "Rs. 125,000+",
    billingNote: "Custom scope · Dedicated priority build",
    featured: false,
    ctaLabel: "Request Custom Quote",
    whatsappText:
      "Hi NodeXstack! I'm interested in the Pro Brand System (Custom Website + 4 AI Commercial Videos). Let's schedule a consultation.",
    features: [
      "Custom Booking or Interactive Product Catalog Site",
      "WhatsApp Inquiry & Lead Automation Setup",
      "4 Custom AI Commercial & Brand Story Videos",
      "Complete Social Media Launch Visual Kit",
      "Custom Domain, SSL & Performance Monitoring",
      "Priority WhatsApp Support & Strategy Call",
    ],
  },
];

export default function PricingSection() {
  const shouldReduceMotion = useReducedMotion();

  const retainerHref = buildWhatsAppUrl(
    "Hi NodeXstack! I'd like to know more about the Monthly Care & Content Plan (Rs. 12,000/mo — Hosting + Updates + 2 AI Promo Reels)."
  );

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative w-full bg-[var(--bg)] py-24 lg:py-32 overflow-hidden transition-colors duration-700"
    >
      {/* Subtle Theme-Adaptive Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[70vw] max-w-[820px] h-[360px] bg-[var(--accent)]/10 blur-[140px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header matching Hero pill & typography */}
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)]/60 border border-[var(--border)] backdrop-blur-xl shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)]" />
            <span className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-widest">
              Packages &amp; Pricing
            </span>
          </div>

          <h2
            id="pricing-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.15]"
          >
            Transparent Combos Built for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-deep)]">
              Local Growth.
            </span>
          </h2>

          <p className="mt-5 text-base sm:text-lg text-[var(--text-secondary)] font-light leading-relaxed">
            Every package combines modern web engineering with custom AI
            promotional videos — so your business stands out on Google,
            Facebook, and TikTok from day one.
          </p>
        </div>

        {/* 3-Column Glassmorphic Pricing Cards */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-7 lg:items-stretch">
          {PACKAGES.map((pkg, idx) => {
            const Icon = pkg.icon;
            const href = buildWhatsAppUrl(pkg.whatsappText);

            return (
              <motion.article
                key={pkg.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28 }}
                whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={shouldReduceMotion ? {} : { y: -4 }}
                className={`relative flex flex-col rounded-2xl border backdrop-blur-xl p-7 sm:p-8 transition-colors duration-300 ${
                  pkg.featured
                    ? "bg-[var(--surface)]/75 border-[var(--border-accent)] lg:-translate-y-2"
                    : "bg-[var(--surface)]/45 border-[var(--border)] hover:border-[var(--border-accent)]"
                }`}
                style={{
                  boxShadow: pkg.featured
                    ? "var(--card-shadow-featured)"
                    : "var(--card-shadow)",
                }}
              >
                {/* Top Accent Line on Featured Card */}
                {pkg.featured && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-10 top-0 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
                  />
                )}

                {/* Card Top Row: Icon + Badge */}
                <div className="flex items-center justify-between gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
                  </div>

                  {pkg.badge && (
                    <span
                      className={`px-3.5 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                        pkg.featured
                          ? "bg-[var(--accent)] text-[var(--accent-contrast)]"
                          : "bg-[var(--accent)]/10 text-[var(--accent)] border border-[var(--accent)]/25"
                      }`}
                    >
                      {pkg.badge}
                    </span>
                  )}
                </div>

                {/* Title & Description */}
                <h3 className="mt-6 text-xl font-semibold text-[var(--text-primary)]">
                  {pkg.name}
                </h3>
                <p className="mt-2.5 text-sm text-[var(--text-secondary)] leading-relaxed font-light">
                  {pkg.description}
                </p>

                {/* Price Block */}
                <div className="mt-6 py-5 border-y border-[var(--border)]">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                      {pkg.price}
                    </span>
                    {pkg.originalPrice && (
                      <span className="text-sm text-[var(--text-secondary)] line-through opacity-70">
                        {pkg.originalPrice}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--text-secondary)] tracking-wide">
                    {pkg.billingNote}
                  </p>
                </div>

                {/* Feature List */}
                <ul className="mt-6 space-y-3.5 flex-1">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-[var(--text-secondary)]"
                    >
                      <span className="mt-0.5 w-5 h-5 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center shrink-0">
                        <Check
                          className="w-3 h-3 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-[var(--text-primary)]/90 leading-snug">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Pill CTA Button matching Hero.jsx */}
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group mt-8 w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
                    pkg.featured
                      ? "bg-[var(--text-primary)] text-[var(--bg)] hover:scale-[1.02] active:scale-[0.98]"
                      : "bg-[var(--surface)]/30 text-[var(--text-primary)] border border-[var(--border)] hover:bg-[var(--surface)]/80 hover:border-[var(--border-accent)]"
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </motion.article>
            );
          })}
        </div>

        {/* Optional Monthly Retainer Glass Strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={shouldReduceMotion ? {} : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 p-6 sm:p-8 rounded-2xl bg-[var(--surface)]/50 border border-[var(--border)] backdrop-blur-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20 flex items-center justify-center shrink-0">
              <RefreshCw className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[var(--accent)] mb-1">
                <Video className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Optional Monthly Care &amp; Content Plan</span>
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
                Keep Your Site Fast &amp; Socials Active —{" "}
                <span className="text-[var(--accent)]">Rs. 12,000 / mo</span>
              </h3>
              <p className="mt-1 text-sm text-[var(--text-secondary)] max-w-2xl font-light">
                Includes cloud hosting, offer/price updates, uptime monitoring,
                plus <strong className="font-medium text-[var(--text-primary)]">2 fresh AI Promo Reels every month</strong> for
                your seasonal promotions.
              </p>
            </div>
          </div>

          <a
            href={retainerHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-medium text-[var(--text-primary)] bg-[var(--surface)]/40 border border-[var(--border-accent)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            <span>Add Monthly Plan</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </a>
        </motion.div>

        {/* Payment Terms Reassurance Note */}
        <p className="mt-7 flex items-center justify-center gap-2 text-center text-xs sm:text-sm text-[var(--text-secondary)]">
          <ShieldCheck className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
          <span>
            Simple terms: 50% advance to kick off · Remaining 50% only after
            you review and approve the final website &amp; AI videos.
          </span>
        </p>
      </div>
    </section>
  );
}