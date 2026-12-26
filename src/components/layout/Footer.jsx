// components/layout/Footer.jsx
"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useLenis } from "lenis/react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/constants";

const FOOTER_COLUMNS = [
  {
    title: "Explore",
    links: [
      { name: "Services", href: "#services" },
      { name: "7-Day Process", href: "#process" },
      { name: "Live Demos", href: "#works" },
      { name: "Combo Pricing", href: "#pricing" },
      { name: "Why NodeXstack", href: "#company" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { name: "Business Websites", href: "#services" },
      { name: "AI Promo Videos", href: "#services" },
      { name: "Google Maps & SEO", href: "#services" },
      { name: "Cloud & POS Systems", href: "#works" },
      { name: "Monthly Care Plan", href: "#pricing" },
    ],
  },
];

export default function Footer() {
  const [businessName, setBusinessName] = useState("");
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();

  const phoneDisplay = SITE_CONFIG.phoneDisplay || "+94 77 320 5206";
  const directWhatsAppHref = buildWhatsAppUrl(
    "Hi NodeXstack! I'd like to book a free 5-minute demo for my business."
  );

  const handleAnchorClick = (e, href) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();

    if (lenis) {
      lenis.scrollTo(href, {
        offset: -100,
        duration: shouldReduceMotion ? 0 : 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
  };

  const handleQuickDemoSubmit = (e) => {
    e.preventDefault();
    const cleaned = businessName.trim();
    const msg = cleaned
      ? `Hi NodeXstack! My business is "${cleaned}". I'd like to see a free 5-minute demo for your Website + AI Promo Video combo.`
      : "Hi NodeXstack! I'd like to see a free 5-minute demo for your Website + AI Promo Video combo.";

    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setBusinessName("");
  };

  const containerVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : {
            staggerChildren: 0.1,
            delayChildren: 0.15,
          },
    },
  };

  const itemVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <footer className="relative bg-[var(--bg)] text-[var(--text-primary)] overflow-hidden pt-24 pb-8 border-t border-[var(--border)] transition-colors duration-700 ease-in-out">
      {/* Background Glow/Noise Elements (Preserved) */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_top,color-mix(in_srgb,var(--accent)_15%,transparent),transparent_70%)] opacity-60 pointer-events-none transition-colors duration-700"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.04] pointer-events-none mix-blend-overlay"
      />

      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 mb-20"
        >
          {/* Brand & Instant WhatsApp Demo Column */}
          <motion.div variants={itemVariants} className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Link
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  if (lenis) {
                    lenis.scrollTo(0, { duration: shouldReduceMotion ? 0 : 1.4 });
                  } else {
                    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
                  }
                }}
                className="inline-flex flex-col mb-6 group cursor-none"
              >
                <span className="text-2xl font-bold tracking-tighter text-[var(--text-primary)] leading-none transition-colors duration-500">
                  NodeX
                  <span className="text-[var(--accent)] group-hover:text-[var(--accent-deep)] transition-colors duration-300">
                    stack
                  </span>
                </span>
                <span className="mt-1 text-[9px] font-mono font-semibold tracking-[0.28em] uppercase text-[var(--text-secondary)]">
                  {SITE_CONFIG.brandSubtitle}
                </span>
              </Link>

              <p className="text-[var(--text-secondary)] text-sm md:text-base max-w-sm leading-relaxed mb-8 transition-colors duration-500">
                Modern business websites, scroll-stopping AI commercial videos,
                and scalable cloud systems — engineered in Sri Lanka to help
                local brands win more customers.
              </p>
            </div>

            {/* Working Instant WhatsApp Demo Input (Zero Backend Needed) */}
            <div className="mt-4 lg:mt-auto">
              <h4 className="text-xs font-mono font-semibold tracking-widest text-[var(--accent)] uppercase mb-3 transition-colors duration-500">
                Get a Free 5-Min Demo on WhatsApp
              </h4>
              <form
                onSubmit={handleQuickDemoSubmit}
                className="relative group flex items-center max-w-md"
              >
                <label htmlFor="footer-business-input" className="sr-only">
                  Enter your business name
                </label>
                <input
                  id="footer-business-input"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Your business name (e.g. Salon / Cafe)"
                  className="w-full bg-[var(--surface)]/50 border border-[var(--border)] hover:border-[var(--text-secondary)] transition-colors duration-300 rounded-full py-4 pl-6 pr-36 text-sm text-[var(--text-primary)] placeholder-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]/50 backdrop-blur-xl"
                />
                <button
                  type="submit"
                  className="absolute right-2 inline-flex items-center gap-1.5 px-5 py-2.5 bg-[var(--text-primary)] text-[var(--bg)] font-medium text-xs sm:text-sm rounded-full transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_var(--cursor-glow-1)] active:scale-95 cursor-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <span>Get Demo</span>
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </form>
            </div>
          </motion.div>

          {/* Navigation + Direct Contact Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            {FOOTER_COLUMNS.map((column) => (
              <motion.div key={column.title} variants={itemVariants} className="flex flex-col">
                <h4 className="text-sm font-semibold tracking-wider text-[var(--text-primary)] mb-6 transition-colors duration-500">
                  {column.title}
                </h4>
                <ul className="space-y-4">
                  {column.links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.href}
                        onClick={(e) => handleAnchorClick(e, link.href)}
                        className="text-[var(--text-secondary)] hover:text-[var(--accent)] text-sm transition-all duration-300 hover:translate-x-1 inline-block cursor-none"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}

            {/* Column 3: Direct Contact */}
            <motion.div variants={itemVariants} className="col-span-2 md:col-span-1 flex flex-col">
              <h4 className="text-sm font-semibold tracking-wider text-[var(--text-primary)] mb-6 transition-colors duration-500">
                Contact
              </h4>
              <ul className="space-y-4 text-sm text-[var(--text-secondary)]">
                <li>
                  <a
                    href={directWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-[var(--accent)] transition-colors duration-300 cursor-none"
                  >
                    <Phone className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <span>{phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-[var(--accent)] transition-colors duration-300 cursor-none break-all"
                  >
                    <Mail className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
                    <span>{SITE_CONFIG.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{SITE_CONFIG.location}</span>
                </li>
                <li className="pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[var(--accent)] hover:underline cursor-none"
                  >
                    Send Project Brief →
                  </Link>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Animated Divider (Preserved) */}
        <motion.div
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--border)] to-transparent origin-center mb-8"
        />

        {/* Bottom Bar: Copyright, Tagline & Direct Actions */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 pb-2"
        >
          <motion.p
            variants={itemVariants}
            className="text-[var(--text-secondary)] text-xs md:text-sm transition-colors duration-500 text-center md:text-left"
          >
            &copy; {new Date().getFullYear()} NodeXstack Software Solutions. All
            rights reserved.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="font-mono text-xs text-[var(--text-secondary)] tracking-wide"
          >
            Built with precision. Driven by impact.{" "}
            <span className="text-[var(--accent)]">&lt;/&gt;</span>
          </motion.p>

          <motion.div variants={itemVariants} className="flex items-center space-x-5">
            {/* Direct WhatsApp Icon */}
            <a
              href={directWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--text-secondary)] hover:text-[#25D366] hover:scale-110 transition-all duration-300 cursor-none"
              aria-label="Chat with NodeXstack on WhatsApp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
            </a>

            {/* Direct Email Icon */}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:scale-110 transition-all duration-300 cursor-none"
              aria-label="Email NodeXstack"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Massive Background Logo Watermark (Preserved Theme-Aware Crossfade) */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 w-full overflow-hidden flex justify-center items-end translate-y-[35%] pointer-events-none select-none z-0"
      >
        <Image
          src="/logo-dark.png"
          alt=""
          width={1800}
          height={600}
          className="w-[120vw] min-w-[1000px] max-w-[1800px] h-auto object-contain transition-opacity duration-1000 ease-in-out pointer-events-none select-none opacity-[0.03] [html.light_&]:opacity-0"
        />
        <Image
          src="/logo-light.png"
          alt=""
          width={1800}
          height={600}
          className="absolute bottom-0 w-[120vw] min-w-[1000px] max-w-[1800px] h-auto object-contain transition-opacity duration-1000 ease-in-out pointer-events-none select-none opacity-0 [html.light_&]:opacity-[0.04]"
        />
      </div>
    </footer>
  );
}