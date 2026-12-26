// components/sections/hero/Hero.jsx
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Layers, Cpu } from "lucide-react";
import NodeGlobe from "../../ui/NodeGlobe";
import ThreeParticles from "@/components/ui/ThreeParticles";
import { buildWhatsAppUrl } from "@/lib/constants";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const projectWhatsAppHref = buildWhatsAppUrl(
    "Hi NodeXstack! I'd like to discuss a software, cloud system, or website project for my business."
  );

  // Framer Motion variants for premium staggered entrance
  const containerVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0 },
    visible: {
      opacity: 1,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : {
            staggerChildren: 0.15,
            delayChildren: 0.2,
          },
    },
  };

  const itemVariants = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: shouldReduceMotion ? 0 : 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-screen w-full bg-[var(--bg)] flex items-center justify-center overflow-hidden pt-20 transition-colors duration-700 lg:pt-32"
    >
      {/* 1. Ambient Background Effects (Theme Adaptive) */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        {/* Animated Grid - Uses CSS variable border for seamless theme switching */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />

        {/* Aurora Glows - Tied to theme accents */}
        <div className="absolute top-0 left-1/4 w-[80vw] md:w-[50vw] h-[50vh] bg-[var(--accent)]/15 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 right-1/4 w-[60vw] h-[60vh] bg-[var(--accent-deep)]/15 blur-[150px] rounded-full mix-blend-screen" />
      </div>

      {/* 2. 3D Particles (Mouse Interactive Layer) */}
      <div className="absolute inset-0 z-0 opacity-80 mix-blend-luminosity" aria-hidden="true">
        <ThreeParticles />
      </div>

      {/* Premium Noise Texture Overlay */}
      <div
        className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none mix-blend-overlay z-0"
        aria-hidden="true"
      />

      {/* 3. Main Content Layer */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography, CTAs, Floating Widgets */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col relative z-20 pointer-events-auto"
          >
            {/* Software Engineering Eyebrow Badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)]/60 border border-[var(--border)] w-max mb-8 mt-12 lg:mt-0 backdrop-blur-xl shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_10px_var(--accent)]" />
              <span className="text-xs font-semibold text-[var(--text-primary)] uppercase tracking-widest">
                Cloud Systems · SaaS · Web &amp; AI
              </span>
            </motion.div>

            {/* Main Headline - Pure Software Company Positioning */}
            <motion.h1
              id="hero-heading"
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-[var(--text-primary)] mb-6 leading-[1.08]"
            >
              Engineering Scalable <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-deep)]">
                Software &amp; Cloud Systems.
              </span>
            </motion.h1>

            {/* Full-Capability Software Description */}
            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-[var(--text-secondary)] mb-10 max-w-lg leading-relaxed font-light"
            >
              From high-performance business websites to custom Cloud SaaS, OMS,
              LMS, POS, and AI-powered platforms — we engineer reliable digital
              systems built to automate operations and scale your business.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center">
              {/* Primary CTA - Direct WhatsApp Project Consultation */}
              <a
                href={projectWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-[var(--text-primary)] text-[var(--bg)] rounded-full font-medium overflow-hidden transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Project
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </a>

              {/* Secondary CTA - Jump to Live Systems & Demos */}
              <Link
                href="#works"
                className="group px-8 py-4 rounded-full font-medium text-[var(--text-primary)] bg-[var(--surface)]/30 border border-[var(--border)] hover:bg-[var(--surface)]/80 transition-all duration-300 backdrop-blur-md flex items-center gap-2 shadow-sm cursor-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
              >
                <Layers
                  className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors duration-300"
                  aria-hidden="true"
                />
                View Live Systems
              </Link>
            </motion.div>

            {/* Floating Glass Widget (Core Software Capabilities) */}
            <motion.div
              variants={itemVariants}
              whileHover={shouldReduceMotion ? {} : { y: -5 }}
              transition={{ duration: 0.3 }}
              className="mt-14 p-5 rounded-2xl bg-[var(--surface)]/50 border border-[var(--border)] backdrop-blur-xl max-w-sm flex items-center gap-5 shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 flex items-center justify-center border border-[var(--accent)]/20 shrink-0">
                <Cpu className="w-5 h-5 text-[var(--accent)]" aria-hidden="true" />
              </div>
              <div>
                <div className="text-sm font-medium text-[var(--text-secondary)] mb-1">
                  Custom Engineered Systems
                </div>
                <div className="text-[var(--text-primary)] font-semibold flex items-center gap-2 text-base sm:text-lg">
                  SaaS · OMS · LMS · Web
                  <span className="flex h-2.5 w-2.5 relative ml-1" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: NodeGlobe Interactive 3D (100% Untouched) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 1.2, ease: "easeOut", delay: 0.4 }
            }
            className="relative w-full h-full min-h-[500px] flex items-center justify-center z-20"
          >
            {/* Theme-adaptive soft glow behind the globe */}
            <div
              className="absolute inset-0 bg-gradient-to-tr from-[var(--accent)]/10 to-transparent blur-3xl rounded-full pointer-events-none transition-colors duration-700"
              aria-hidden="true"
            />

            <NodeGlobe hideHUD={false} />
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade - Ensures smooth blend into the next section across all themes */}
      <div
        className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[var(--bg)] to-transparent z-10 pointer-events-none transition-colors duration-700"
        aria-hidden="true"
      />
    </section>
  );
}