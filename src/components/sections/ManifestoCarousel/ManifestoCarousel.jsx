// components/sections/ManifestoCarousel.jsx
"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Zap, Layers, Layout, Cpu, ShieldCheck } from "lucide-react";

const engineeringStandards = [
  {
    id: 1,
    metric: "01",
    title: "Speed-First Engineering",
    description:
      "No bloated templates or sluggish load times. Every website and web app is engineered to open instantly on Sri Lankan mobile networks and rank cleanly on Google.",
    icon: <Zap className="w-6 h-6" aria-hidden="true" />,
  },
  {
    id: 2,
    metric: "02",
    title: "Scalable Cloud Architecture",
    description:
      "From multi-tenant SaaS products to OMS, LMS, and Cloud POS platforms — we structure databases and APIs so your system grows smoothly without costly rewrites.",
    icon: <Layers className="w-6 h-6" aria-hidden="true" />,
  },
  {
    id: 3,
    metric: "03",
    title: "Conversion-Focused UI/UX",
    description:
      "Clean, flagship-grade interfaces crafted for real users. Every layout, button, and WhatsApp lead flow is designed to build instant trust and drive customer action.",
    icon: <Layout className="w-6 h-6" aria-hidden="true" />,
  },
  {
    id: 4,
    metric: "04",
    title: "Practical AI & Promo Media",
    description:
      "We pair smart AI workflow automation inside your software with scroll-stopping AI commercial reels — giving your business both technical power and visual reach.",
    icon: <Cpu className="w-6 h-6" aria-hidden="true" />,
  },
  {
    id: 5,
    metric: "05",
    title: "Reliable Uptime & Direct Support",
    description:
      "Built with clean security practices, automated cloud deployments, and direct 1-on-1 access to the engineer who built your system whenever you need updates.",
    icon: <ShieldCheck className="w-6 h-6" aria-hidden="true" />,
  },
];

export default function ManifestoCarousel() {
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [contentWidth, setContentWidth] = useState(0);

  const innerRef = useRef(null);
  const x = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  // Measure single block width accurately (pr-6 is already included in offsetWidth)
  useEffect(() => {
    const calculateWidth = () => {
      if (innerRef.current) {
        setContentWidth(innerRef.current.offsetWidth);
      }
    };

    calculateWidth();

    const resizeObserver = new ResizeObserver(calculateWidth);
    if (innerRef.current) resizeObserver.observe(innerRef.current);

    return () => resizeObserver.disconnect();
  }, []);

  // Seamless 60fps infinite scroll with tab-switch delta clamp
  useAnimationFrame((_, delta) => {
    if (isHovered || isDragging || contentWidth === 0 || shouldReduceMotion) return;

    const clampedDelta = Math.min(delta, 50);
    const moveBy = (clampedDelta / 1000) * 38;
    let currentX = x.get() - moveBy;

    if (currentX <= -contentWidth) {
      currentX += contentWidth;
    } else if (currentX > 0) {
      currentX -= contentWidth;
    }

    x.set(currentX);
  });

  // Wrap smoothly after manual pointer/touch drag
  const handleDragEnd = () => {
    setIsDragging(false);
    if (contentWidth === 0) return;

    let currentX = x.get();
    while (currentX <= -contentWidth) currentX += contentWidth;
    while (currentX > 0) currentX -= contentWidth;
    x.set(currentX);
  };

  const blocksToRender = shouldReduceMotion ? [1] : [1, 2];

  return (
    <section
      aria-labelledby="manifesto-heading"
      className="relative w-full py-28 md:py-32 overflow-hidden bg-[var(--bg)] transition-colors duration-700"
    >
      {/* Subtle background noise and dynamic glow adapted for all 3 themes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 pointer-events-none mix-blend-overlay opacity-[0.04] bg-[url('/noise.png')]"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[var(--accent)]/10 blur-[150px] rounded-full pointer-events-none transition-colors duration-700"
      />

      <div className="container mx-auto px-6 max-w-7xl relative z-10 mb-14 md:mb-16">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ type: "spring", damping: 20, stiffness: 80 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[var(--border)] bg-[var(--surface)]/50 backdrop-blur-md mb-6">
              <span
                className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_8px_var(--accent)]"
                aria-hidden="true"
              />
              <span className="text-xs font-medium tracking-widest text-[var(--text-secondary)] uppercase">
                Engineering Standards
              </span>
            </div>

            <h2
              id="manifesto-heading"
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-[var(--text-primary)] mb-2 transition-colors duration-700"
            >
              Engineering Without <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent)] to-[var(--accent-deep)]">
                Compromise.
              </span>
            </h2>
          </div>

          <p className="text-[var(--text-secondary)] text-base md:text-lg max-w-sm mb-2 font-light leading-relaxed transition-colors duration-700">
            Whether it&apos;s a 7-day business website or a custom Cloud SaaS
            platform, drag to explore the standards behind every build.
          </p>
        </motion.div>
      </div>

      {/* Infinite Carousel Container */}
      <div
        className={`relative z-10 w-full ${
          shouldReduceMotion ? "overflow-x-auto px-6" : "overflow-hidden"
        }`}
        style={
          shouldReduceMotion
            ? undefined
            : {
                maskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              }
        }
      >
        <motion.div
          style={shouldReduceMotion ? undefined : { x }}
          drag={shouldReduceMotion ? false : "x"}
          dragElastic={0.05}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={handleDragEnd}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={() => setIsHovered(true)}
          onTouchEnd={() => setIsHovered(false)}
          className="flex w-max cursor-grab active:cursor-grabbing py-8 select-none"
        >
          {blocksToRender.map((blockId) => (
            <div
              key={blockId}
              ref={blockId === 1 ? innerRef : null}
              aria-hidden={blockId === 2 ? "true" : undefined}
              className="flex gap-6 pr-6"
            >
              {engineeringStandards.map((standard) => (
                <motion.article
                  key={`${blockId}-${standard.id}`}
                  whileHover={shouldReduceMotion ? {} : { y: -8, scale: 0.99 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="relative group w-[320px] sm:w-[360px] md:w-[420px] p-8 rounded-3xl bg-[var(--surface)]/45 backdrop-blur-xl border border-[var(--border)] hover:border-[var(--border-accent)] transition-all duration-500 flex flex-col justify-between h-[330px] sm:h-[340px] overflow-hidden cursor-none"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                  {/* Subtle Hover Gradient Inside Card */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 rounded-full border border-[var(--border)] bg-[var(--bg)]/60 flex items-center justify-center text-[var(--text-secondary)] group-hover:text-[var(--accent)] group-hover:border-[var(--border-accent)] group-hover:bg-[var(--accent)]/10 transition-all duration-500 group-hover:scale-110">
                        {standard.icon}
                      </div>
                      <span className="text-xs font-mono text-[var(--text-secondary)]/70 group-hover:text-[var(--accent)] tracking-widest transition-colors duration-500">
                        {standard.metric}
                      </span>
                    </div>

                    <div className="mt-auto">
                      <h3 className="text-xl sm:text-2xl font-medium text-[var(--text-primary)] mb-3 tracking-tight transition-colors duration-700">
                        {standard.title}
                      </h3>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed font-light group-hover:text-[var(--text-primary)]/90 transition-colors duration-500">
                        {standard.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}