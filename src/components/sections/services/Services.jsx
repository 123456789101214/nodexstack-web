// components/sections/services/Services.jsx
"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Cloud,
  Layers,
  Globe,
  Cpu,
  PenTool,
  Clapperboard,
  ArrowUpRight,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";

const servicesData = [
  {
    title: "Cloud SaaS & Custom Web Apps",
    description:
      "Multi-tenant SaaS products, custom business portals, and high-speed cloud applications architected for reliability, security, and long-term scale.",
    icon: <Cloud className="w-6 h-6" aria-hidden="true" />,
    gradient: "from-[var(--accent)]/20 to-transparent",
    ctaText: "Discuss SaaS Build",
    whatsappText:
      "Hi NodeXstack! I'd like to discuss building a custom Cloud SaaS or web application for my business.",
  },
  {
    title: "OMS, LMS & Cloud POS Systems",
    description:
      "End-to-end Order Management (OMS), Learning Management (LMS), and multi-branch Cloud POS systems engineered to automate daily operations.",
    icon: <Layers className="w-6 h-6" aria-hidden="true" />,
    gradient: "from-[var(--accent-deep)]/20 to-transparent",
    ctaText: "Explore Business Systems",
    whatsappText:
      "Hi NodeXstack! I'm interested in a custom OMS, LMS, or Cloud POS system for my operations.",
  },
  {
    title: "High-Converting Business Websites",
    description:
      "Fast, mobile-first websites paired with Google Maps SEO and one-tap WhatsApp lead capture — engineered to turn local searches into paying clients.",
    icon: <Globe className="w-6 h-6" aria-hidden="true" />,
    gradient: "from-[var(--text-primary)]/10 to-transparent",
    ctaText: "Inquire Website",
    whatsappText:
      "Hi NodeXstack! I'd like to build a modern, high-converting website for my business.",
  },
  {
    title: "AI Integrations & Automation",
    description:
      "Practical AI features, automated customer workflows, and intelligent tools integrated directly into your software to cut manual work and boost speed.",
    icon: <Cpu className="w-6 h-6" aria-hidden="true" />,
    gradient: "from-[var(--accent)]/20 to-transparent",
    ctaText: "Automate With AI",
    whatsappText:
      "Hi NodeXstack! I want to explore AI integrations or workflow automation for my business.",
  },
  {
    title: "UI/UX & Product Design Systems",
    description:
      "Clean, conversion-focused product interfaces, responsive dashboards, and cohesive visual systems crafted to make your brand look flagship-grade.",
    icon: <PenTool className="w-6 h-6" aria-hidden="true" />,
    gradient: "from-[var(--accent-deep)]/20 to-transparent",
    ctaText: "Upgrade UI/UX",
    whatsappText:
      "Hi NodeXstack! I'd like to upgrade the UI/UX design of our website or software product.",
  },
  {
    title: "AI Promo Videos & Brand Launch",
    description:
      "Scroll-stopping AI commercial reels, brand stories, and promotional visuals for Facebook and TikTok — bundled seamlessly with your web launch.",
    icon: <Clapperboard className="w-6 h-6" aria-hidden="true" />,
    gradient: "from-[var(--text-primary)]/10 to-transparent",
    ctaText: "See Promo Samples",
    whatsappText:
      "Hi NodeXstack! Can you share samples of your AI Commercial Promo Videos and launch combos?",
  },
];

export default function Services() {
  const shouldReduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    show: {
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative w-full bg-[var(--bg)] py-32 z-20 transition-colors duration-700"
    >
      {/* Top Divider with Glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[var(--border)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)]/30 to-transparent blur-sm"
      />

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/50 backdrop-blur-md mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span className="text-xs font-medium tracking-wide text-[var(--text-secondary)] uppercase">
                Core Capabilities
              </span>
            </div>
            <h2
              id="services-heading"
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] mb-6"
            >
              Full-Stack Engineering{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-deep)]">
                Built to Scale.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <p className="text-[var(--text-secondary)] max-w-sm text-sm leading-relaxed">
              From multi-tenant Cloud SaaS, OMS, and LMS platforms to
              high-converting business websites and AI commercial media — we
              deliver complete digital systems under one roof.
            </p>
          </motion.div>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {servicesData.map((service) => (
            <motion.article
              key={service.title}
              variants={cardVariants}
              className="group relative p-[1px] rounded-2xl bg-[var(--border)]/50 hover:bg-transparent overflow-hidden transition-all duration-500"
            >
              {/* Border Gradient Reveal on Hover */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-br from-[var(--text-primary)]/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              />

              <div className="relative h-full bg-[var(--surface)] p-8 rounded-2xl overflow-hidden flex flex-col justify-between z-10 transition-colors duration-700">
                {/* Background Glow */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${service.gradient} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`}
                />

                <div>
                  <div className="w-12 h-12 rounded-xl border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--text-secondary)] mb-6 group-hover:text-[var(--accent)] group-hover:scale-110 group-hover:bg-[var(--border)]/50 transition-all duration-500">
                    {service.icon}
                  </div>

                  <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-3 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[var(--text-primary)] group-hover:to-[var(--text-secondary)] transition-all">
                    {service.title}
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-light group-hover:text-[var(--text-primary)]/90 transition-colors">
                    {service.description}
                  </p>
                </div>

                {/* Real Clickable WhatsApp CTA */}
                <a
                  href={buildWhatsAppUrl(service.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]/70 group-hover:text-[var(--accent)] transition-colors w-fit cursor-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded"
                >
                  <span>{service.ctaText}</span>
                  <ArrowUpRight
                    className="w-4 h-4 opacity-60 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}