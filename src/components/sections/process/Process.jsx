// components/sections/process/Process.jsx
"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Search, Layers, Code2, Rocket } from "lucide-react";

const processSteps = [
  {
    id: "01",
    phaseTag: "Phase 01",
    title: "Discovery & System Scope",
    description:
      "We start with a focused WhatsApp chat or strategy call to map your business goals, user workflows, and core features — locking in a clear roadmap and transparent pricing with zero tech confusion.",
    icon: <Search className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />,
    tech: ["Goal Mapping", "Scope & Roadmap", "Transparent Quote"],
  },
  {
    id: "02",
    phaseTag: "Phase 02",
    title: "Architecture & UI/UX Design",
    description:
      "Before engineering begins, we design mobile-first interfaces, scalable system architecture, and clean database schemas — along with visual direction and scripts for web and AI promo launches.",
    icon: (
      <Layers
        className="w-5 h-5 text-[var(--accent-deep,var(--accent))]"
        aria-hidden="true"
      />
    ),
    tech: ["Mobile-First UI", "System Architecture", "Visual Direction"],
  },
  {
    id: "03",
    phaseTag: "Phase 03",
    title: "Full-Stack Engineering & AI Build",
    description:
      "We build with clean, production-grade code — shipping fast business websites, multi-tenant Cloud SaaS, OMS/LMS/POS platforms, API integrations, and AI automation or promo media with live previews.",
    icon: <Code2 className="w-5 h-5 text-[var(--text-primary)]" aria-hidden="true" />,
    tech: ["Next.js & Node.js", "Cloud & APIs", "AI & Media Systems"],
  },
  {
    id: "04",
    phaseTag: "Phase 04",
    title: "QA Testing, Cloud Launch & Support",
    description:
      "Every release passes mobile, speed, and security checks before going live on cloud infrastructure — complete with domain/Google setup, smooth handover, and reliable ongoing technical support.",
    icon: <Rocket className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />,
    tech: ["Speed & QA Audit", "Cloud Deployment", "Ongoing Support"],
  },
];

export default function Process() {
  const containerRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll setup for the animated vertical line
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative w-full bg-[var(--bg)] py-32 z-20 overflow-hidden transition-colors duration-700"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -right-1/4 w-[50vw] h-[50vw] bg-[var(--accent)]/10 blur-[120px] rounded-full mix-blend-normal" />
        <div className="absolute bottom-1/4 -left-1/4 w-[40vw] h-[40vw] bg-[var(--accent-deep,var(--accent))]/10 blur-[120px] rounded-full mix-blend-normal" />
      </div>

      <div className="container mx-auto px-4 max-w-5xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)]/50 mb-6 backdrop-blur-md">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_8px_var(--accent)]"
                aria-hidden="true"
              />
              <span className="text-xs font-medium tracking-wide text-[var(--text-secondary)] uppercase">
                Engineering Process
              </span>
            </div>

            <h2
              id="process-heading"
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[var(--text-primary)] mb-6"
            >
              From Concept to Scalable <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-deep,var(--accent))]">
                Digital Product.
              </span>
            </h2>

            <p className="mx-auto max-w-2xl text-sm md:text-base text-[var(--text-secondary)] font-light leading-relaxed">
              A clear, zero-fluff workflow — whether we&apos;re launching a
              business website combo in 7 days or engineering a custom Cloud
              SaaS, OMS, or LMS platform.
            </p>
          </motion.div>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative w-full">
          {/* Default Faded Line */}
          <div
            aria-hidden="true"
            className="absolute left-[27px] md:left-[39px] top-0 bottom-0 w-[2px] bg-[var(--border)]"
          />

          {/* Animated Glowing Progress Line */}
          <motion.div
            aria-hidden="true"
            className="absolute left-[27px] md:left-[39px] top-0 w-[2px] bg-gradient-to-b from-[var(--accent)] via-[var(--accent-deep,var(--accent))]/80 to-transparent shadow-[0_0_15px_var(--accent)]"
            style={{ height: shouldReduceMotion ? "100%" : lineHeight }}
          />

          {/* Steps */}
          <div className="flex flex-col gap-16 md:gap-24">
            {processSteps.map((step) => (
              <motion.div
                key={step.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex items-start gap-8 md:gap-16 group"
              >
                {/* Timeline Node */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-14 h-14 md:w-20 md:h-20 rounded-full bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center group-hover:border-[var(--accent)]/50 group-hover:shadow-[0_0_20px_var(--accent)] transition-all duration-500 relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-tr from-[var(--accent)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    />
                    <span className="font-mono text-lg md:text-2xl font-bold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors relative z-10">
                      {step.id}
                    </span>
                  </div>
                </div>

                {/* Content Card */}
                <div className="flex-1 pt-2 md:pt-4">
                  <div className="p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 backdrop-blur-xl group-hover:bg-[var(--surface)]/70 transition-colors duration-500 relative overflow-hidden">
                    {/* Hover Glow Effect inside card */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 right-0 w-64 h-64 bg-[var(--accent)]/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4 relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="p-2.5 rounded-lg bg-[var(--surface)] border border-[var(--border)] shadow-sm">
                          {step.icon}
                        </div>
                        <h3 className="text-xl md:text-2xl font-semibold text-[var(--text-primary)] tracking-tight">
                          {step.title}
                        </h3>
                      </div>

                      <span className="px-3 py-1 rounded-full text-[10px] md:text-xs font-mono uppercase tracking-widest text-[var(--accent)] bg-[var(--accent)]/10 border border-[var(--border-accent)]">
                        {step.phaseTag}
                      </span>
                    </div>

                    <p className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed font-light mb-6 max-w-2xl relative z-10">
                      {step.description}
                    </p>

                    {/* Deliverable Pills */}
                    <div className="flex flex-wrap items-center gap-2 relative z-10">
                      {step.tech.map((techItem) => (
                        <span
                          key={techItem}
                          className="px-3 py-1 text-[10px] md:text-xs font-mono font-medium rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] group-hover:border-[var(--accent)]/40 group-hover:text-[var(--text-primary)] transition-colors duration-300"
                        >
                          {techItem}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}