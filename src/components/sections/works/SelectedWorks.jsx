// components/sections/SelectedWorks.jsx
"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useAnimationFrame,
  useMotionValue,
  animate,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLenis } from "lenis/react";
import { buildWhatsAppUrl } from "@/lib/constants";

// 1. MAGNETIC EFFECT COMPONENT
const Magnet = ({ children, strength = 15 }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouse = (e) => {
    if (shouldReduceMotion || !ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX / strength, y: middleY / strength });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
};

// 2. PROJECT & LIVE DEMO DATA
// Note: Currently keeps your live image paths so zero images break today.
// When your 3 Niche Demo Kits (Salon, Cafe, Dental Clinic) + AI Promo Videos are ready,
// place screenshots in /public/demos/ and 25s reels in /public/videos/, then uncomment the niche cards below.
const projects = [
  {
    id: "01",
    title: "NexiaCore Marketing Website",
    category: "High-Converting Web Showcase",
    highlight: "Modern Landing Page · Fast Mobile UX · Conversion Funnels",
    images: [
      "/nexiacore-landing-001.jpg",
      "/nexiacore-landing-002.jpg",
      "/nexiacore-landing-003.jpg",
    ],
    link: "https://nexiacore.shop/",
    ctaLabel: "Live Website",
    aiVideo: {
      // Drop your exported MP4 into /public/videos/nexiacore-promo.mp4 and uncomment `src` to auto-play inside the modal
      // src: "/videos/nexiacore-promo.mp4",
      duration: "25s Commercial Reel",
      description:
        "See how we pair modern web engineering with scroll-stopping AI promotional videos tailored for Sri Lankan businesses.",
      whatsappText:
        "Hi NodeXstack! I checked out your Live Demos and would love to watch an AI Commercial Promo Video sample for my business.",
    },
  },
  {
    id: "02",
    title: "NexiaCore Cloud POS SaaS",
    category: "Full-Stack Cloud System",
    highlight: "Multi-Tenant Architecture · Real-Time Sync · Built by NodeXstack",
    images: [
      "/nexiacore-pos-001.jpg",
      "/nexiacore-pos-002.jpg",
      "/nexiacore-pos-003.jpg",
    ],
    link: "https://app.nexiacore.shop/",
    ctaLabel: "Live Portal",
    credentials: { email: "nexiacorepos@gmail.com", password: "user@123" },
  },
  {
    id: "03",
    title: "NovaCat Cloud Retail Suite",
    category: "Custom Business Software",
    highlight: "Inventory Automation · Live Analytics · Cloud Deployment",
    images: [
      "/novacart-pos-001.jpg",
      "/novacart-pos-002.jpg",
      "/novacart-pos-003.jpg",
    ],
    // No live URL yet -> automatically routes button to WhatsApp Demo Request (zero dead '#' links)
    link: null,
    ctaLabel: "Request Demo",
    whatsappText:
      "Hi NodeXstack! I saw NovaCat Cloud Retail Suite on your site and would like a quick demo of what you can build for my business.",
    credentials: { email: "admin@store.com", password: "Admin@123" },
  },

  {
    id: "04",
    title: "Velour Bridal & Salon Demo",
    category: "Website + AI Promo Video Combo",
    highlight: "WhatsApp Appointment Builder · Luxury Editorial UI · 25s AI Reel",
    images: [
      "/demos/salon-001.jpg",
      "/demos/salon-002.jpg",
      "/demos/salon-003.jpg",
    ],
    link: "#",
    ctaLabel: "Open Live Demo",
    aiVideo: {
      // Video eka haduwama /public/videos/salon-promo.mp4 dala meka uncomment karanna
      // src: "/videos/salon-promo.mp4",
      duration: "25s Vertical AI Reel",
      description:
        "Luxury bridal & salon booking website paired with a 25-second scroll-stopping AI commercial reel.",
      whatsappText:
        "Hi NodeXstack! I checked the Velour Bridal & Salon demo and want a Website + AI Promo Video combo like this for my business.",
    },
  },

  /* =====================================================================
     UPCOMING NICHE DEMO KITS — Uncomment as soon as assets are in /public
     =====================================================================
  {
    id: "04",
    title: "Velour Bridal & Salon Demo",
    category: "Website + AI Promo Video Combo",
    highlight: "WhatsApp Booking · Google Maps SEO · 25s AI Luxury Reel",
    images: [
      "/demos/salon-001.jpg",
      "/demos/salon-002.jpg",
      "/demos/salon-003.jpg",
    ],
    link: "https://salon.nodexstack.com/",
    ctaLabel: "Live Demo",
    aiVideo: {
      src: "/videos/salon-promo.mp4",
      duration: "25s Vertical AI Reel",
      description: "AI commercial promo created for bridal studios and luxury salons.",
    },
  },
  */
];

// Reusable Hover Overlay
const ExpandOverlay = ({ onExpand }) => (
  <div className="absolute inset-0 bg-[var(--bg)]/0 group-hover:bg-[var(--bg)]/40 transition-all duration-500 z-20 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
    <button
      type="button"
      aria-label="Expand preview image"
      onClick={(e) => {
        e.stopPropagation();
        onExpand();
      }}
      className="w-12 h-12 rounded-full bg-[var(--surface)]/90 backdrop-blur-md flex items-center justify-center text-[var(--text-primary)] shadow-[0_0_20px_rgba(0,0,0,0.4)] transform scale-50 group-hover:scale-100 transition-transform duration-500 ease-[0.16,1,0.3,1] pointer-events-auto hover:bg-[var(--accent)] hover:text-[var(--accent-contrast)] border border-[var(--border)] cursor-none"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
      </svg>
    </button>
  </div>
);

// Copy to Clipboard Micro-interaction Component for the Credentials Modal
const CredentialBlock = ({ label, value }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="group relative w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/50 hover:bg-[var(--text-primary)] hover:border-[var(--text-primary)] transition-all duration-300 cursor-none overflow-hidden"
    >
      <div className="flex flex-col gap-1">
        <span className="text-[10px] font-mono tracking-widest uppercase text-[var(--text-secondary)] group-hover:text-[var(--bg)]/70 transition-colors duration-300">
          {label}
        </span>
        <span className="text-sm font-mono text-[var(--text-primary)] group-hover:text-[var(--bg)] transition-colors duration-300">
          {value}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <AnimatePresence mode="wait">
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-xs font-mono text-emerald-500 group-hover:text-[var(--bg)]"
            >
              Copied!
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="text-xs font-mono text-[var(--text-secondary)] group-hover:text-[var(--bg)]/70 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              Copy
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </button>
  );
};

// 3. STACKING CARD COMPONENT
const StackedCard = ({
  project,
  index,
  progress,
  totalCards,
  onImageClick,
  onDemoClick,
  onVideoClick,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const startRange = totalCards > 1 ? index * (1 / totalCards) : 0;
  const scale = useTransform(progress, [startRange, 1], [1, targetScale]);

  const stickyTop = `calc(10vh + ${index * 30}px)`;

  // Infinite Drag & Scroll Logic
  const [isHovered, setIsHovered] = useState(false);
  const [contentWidth, setContentWidth] = useState(0);
  const innerRef = useRef(null);
  const x = useMotionValue(0);

  useEffect(() => {
    const calculateWidth = () => {
      if (innerRef.current) {
        setContentWidth(innerRef.current.offsetWidth + 24);
      }
    };
    calculateWidth();
    window.addEventListener("resize", calculateWidth);
    return () => window.removeEventListener("resize", calculateWidth);
  }, []);

  const handleManualScroll = (direction) => {
    const shiftAmount = window.innerWidth < 768 ? 320 : 650;
    const currentX = x.get();
    const targetX = currentX + (direction === "left" ? shiftAmount : -shiftAmount);

    animate(x, targetX, {
      type: "spring",
      stiffness: 200,
      damping: 30,
      mass: 1,
    });
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isHovered) return;
      if (e.key === "ArrowLeft") handleManualScroll("left");
      if (e.key === "ArrowRight") handleManualScroll("right");
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isHovered, x]);

  useAnimationFrame((time, delta) => {
    if (isHovered || contentWidth === 0 || shouldReduceMotion) return;

    const moveBy = (delta / 1000) * 30;
    let currentX = x.get();
    currentX -= moveBy;

    if (currentX <= -contentWidth) {
      currentX = currentX + contentWidth;
    } else if (currentX > 0) {
      currentX = currentX - contentWidth;
    }

    x.set(currentX);
  });

  const actionHref =
    project.link && project.link !== "#"
      ? project.link
      : buildWhatsAppUrl(
          project.whatsappText ||
            `Hi NodeXstack! I'd like to see a live demo similar to ${project.title}.`
        );

  return (
    <div
      className="h-screen flex items-start justify-center sticky top-0 px-2 md:px-8"
      style={{ top: stickyTop }}
    >
      <motion.div
        style={{ scale: shouldReduceMotion ? 1 : scale }}
        className="group/card w-full max-w-[1440px] mx-auto h-[75vh] md:h-[80vh] max-h-[850px] rounded-[30px] sm:rounded-[40px] md:rounded-[60px] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-5 shadow-[0_10px_40px_transparent] hover:shadow-[0_10px_40px_var(--accent)]/10 transition-shadow duration-700 origin-top overflow-hidden relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        {/* Top Row: Info & Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 px-1 md:px-2 shrink-0 z-10">
          <div className="flex flex-col gap-1 sm:gap-2">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <span className="text-2xl md:text-4xl font-bold text-[var(--accent)] transition-colors duration-700">
                {project.id}
              </span>
              <span className="text-[var(--text-secondary)] font-mono text-[9px] sm:text-xs tracking-widest uppercase border border-[var(--border)] px-3 sm:px-4 py-1 sm:py-1.5 rounded-full transition-colors duration-700">
                {project.category}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-1">
              <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium text-[var(--text-primary)] tracking-tight transition-colors duration-700">
                {project.title}
              </h3>

              {/* AI Promo Reel Trigger Pill */}
              {project.aiVideo && (
                <button
                  type="button"
                  onClick={() => onVideoClick(project)}
                  className="group flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 bg-[var(--accent)]/10 hover:bg-[var(--accent)] backdrop-blur-md border border-[var(--border-accent)] rounded-full transition-all duration-300 w-fit cursor-none"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-[var(--accent)] group-hover:text-[var(--accent-contrast)] transition-colors"
                    aria-hidden="true"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  <span className="text-[9px] sm:text-xs font-mono text-[var(--accent)] group-hover:text-[var(--accent-contrast)] uppercase tracking-widest transition-colors">
                    AI Promo Reel
                  </span>
                </button>
              )}

              {/* Credentials Trigger Pill */}
              {project.credentials && (
                <button
                  type="button"
                  onClick={() => onDemoClick(project)}
                  className="group flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 bg-[var(--bg)]/40 hover:bg-[var(--bg)] backdrop-blur-md border border-[var(--border)] rounded-full transition-all duration-300 w-fit cursor-none"
                >
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <span className="text-[9px] sm:text-xs font-mono text-[var(--text-primary)] group-hover:text-[var(--accent)] uppercase tracking-widest transition-colors">
                    Demo Access
                  </span>
                </button>
              )}
            </div>

            {project.highlight && (
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] font-light mt-0.5">
                {project.highlight}
              </p>
            )}
          </div>

          <Magnet>
            <Link
              href={actionHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-5 py-2 sm:px-8 sm:py-3.5 rounded-full border border-[var(--border)] text-[var(--text-primary)] text-[10px] sm:text-sm font-medium uppercase tracking-widest hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-all duration-500 cursor-none shrink-0 w-fit"
            >
              {project.ctaLabel || "Live Project"}
            </Link>
          </Magnet>
        </div>

        {/* Floating Premium Navigation Arrows (Visible on Desktop Hover) */}
        <div className="absolute right-6 top-[60%] -translate-y-1/2 items-center gap-3 z-30 opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 hidden sm:flex pointer-events-none">
          <button
            type="button"
            aria-label="Scroll screenshots left"
            onClick={() => handleManualScroll("left")}
            className="pointer-events-auto w-12 h-12 rounded-full backdrop-blur-lg bg-[var(--surface)]/80 border border-[var(--border)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_10px_20px_rgba(0,0,0,0.3)] cursor-none"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Scroll screenshots right"
            onClick={() => handleManualScroll("right")}
            className="pointer-events-auto w-12 h-12 rounded-full backdrop-blur-lg bg-[var(--surface)]/80 border border-[var(--border)] flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] hover:scale-110 active:scale-95 transition-all duration-300 shadow-[0_10px_20px_rgba(0,0,0,0.3)] cursor-none"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* Bottom Row: Carousel */}
        <div
          className="relative w-full flex-grow overflow-hidden rounded-[20px] sm:rounded-[30px] mt-2 sm:mt-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
            maskImage:
              "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
          }}
        >
          <motion.div
            style={{ x }}
            drag="x"
            dragConstraints={{ left: -contentWidth, right: 0 }}
            dragElastic={0.15}
            className="flex w-max h-full items-center py-2 cursor-grab active:cursor-grabbing"
          >
            {[1, 2].map((blockId) => (
              <div
                key={blockId}
                ref={blockId === 1 ? innerRef : null}
                className="flex gap-6 pr-6 h-full"
              >
                {project.images.map((img, i) => (
                  <div
                    key={`${blockId}-${i}`}
                    className="relative h-full min-h-[250px] md:min-h-[350px] lg:min-h-[400px] w-[85vw] md:w-[600px] lg:w-[700px] shrink-0 rounded-[20px] sm:rounded-[30px] overflow-hidden group bg-[var(--bg)] border border-[var(--border)]/40 pointer-events-auto"
                  >
                    <Image
                      src={img}
                      alt={`${project.title} Preview ${i + 1}`}
                      fill
                      className="object-cover object-top sm:object-center group-hover:scale-105 transition-transform duration-1000 ease-[0.16,1,0.3,1]"
                      sizes="(max-width: 768px) 85vw, 600px"
                      priority={i < 2 && index === 0 && blockId === 1}
                      draggable="false"
                    />
                    <div className="absolute inset-0 border border-[var(--text-primary)]/10 rounded-[20px] sm:rounded-[30px] pointer-events-none z-10 mix-blend-overlay" />
                    <ExpandOverlay
                      onExpand={() => onImageClick({ images: project.images, index: i })}
                    />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

// 4. MAIN SECTION
export default function SelectedWorks() {
  const containerRef = useRef(null);
  const lenis = useLenis();

  const [lightboxData, setLightboxData] = useState(null);
  const [demoProject, setDemoProject] = useState(null);
  const [videoProject, setVideoProject] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Sync body + Lenis scroll lock whenever any modal/lightbox is active
  useEffect(() => {
    const anyModalOpen = Boolean(lightboxData || demoProject || videoProject);
    if (anyModalOpen) {
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();
    } else {
      document.body.style.overflow = "";
      if (lenis) lenis.start();
    }
    return () => {
      document.body.style.overflow = "";
      if (lenis) lenis.start();
    };
  }, [lightboxData, demoProject, videoProject, lenis]);

  const paginateLightbox = (newDirection) => {
    setLightboxData((prev) => {
      if (!prev) return prev;
      let nextIndex = prev.index + newDirection;
      if (nextIndex < 0) nextIndex = prev.images.length - 1;
      if (nextIndex >= prev.images.length) nextIndex = 0;
      return { ...prev, index: nextIndex };
    });
  };

  // Global keyboard shortcuts for Lightbox + Modals
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxData) {
        if (e.key === "ArrowLeft") paginateLightbox(-1);
        if (e.key === "ArrowRight") paginateLightbox(1);
        if (e.key === "Escape") setLightboxData(null);
      } else if (demoProject && e.key === "Escape") {
        setDemoProject(null);
      } else if (videoProject && e.key === "Escape") {
        setVideoProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxData, demoProject, videoProject]);

  return (
    <>
      <section
        id="works"
        aria-labelledby="works-heading"
        className="relative w-full overflow-x-clip bg-[var(--bg)] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 pb-28 md:pt-32 md:pb-48 z-10 transition-colors duration-700"
      >
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[var(--accent)]/10 blur-[150px] rounded-full pointer-events-none transition-colors duration-700"
        />

        <div className="max-w-[1440px] mx-auto px-4 md:px-8 xl:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8 mb-10 md:mb-20">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-6"
              >
                <span className="text-[var(--accent)] font-mono text-xs sm:text-sm tracking-widest transition-colors duration-700">
                  03
                </span>
                <span className="h-[1px] w-8 sm:w-12 bg-[var(--accent)]/30 transition-colors duration-700" />
                <span className="text-[var(--accent)] font-mono text-xs sm:text-sm tracking-widest uppercase transition-colors duration-700">
                  Live Demos &amp; Shipped Products
                </span>
              </motion.div>

              <motion.h2
                id="works-heading"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(2.75rem,7vw,6.25rem)] leading-[1] font-medium text-[var(--text-primary)] tracking-tighter transition-colors duration-700"
              >
                Live Demos
              </motion.h2>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-md text-sm sm:text-base text-[var(--text-secondary)] font-light leading-relaxed lg:pb-2"
            >
              Explore real web platforms and cloud systems engineered by
              NodeXstack — plus interactive demos ready to customize for your
              business in 7 days.
            </motion.p>
          </div>
        </div>

        {/* Fixed z-index (z-10) so modals & lightbox always sit cleanly above cards */}
        <div
          ref={containerRef}
          className="relative w-full px-2 md:px-8 xl:px-12 z-10"
          style={{ paddingBottom: "10vh" }}
        >
          {projects.map((project, index) => (
            <StackedCard
              key={project.id}
              project={project}
              index={index}
              progress={scrollYProgress}
              totalCards={projects.length}
              onImageClick={setLightboxData}
              onDemoClick={setDemoProject}
              onVideoClick={setVideoProject}
            />
          ))}
        </div>
      </section>

      {/* 5. CINEMATIC SWIPEABLE IMAGE LIGHTBOX */}
      <AnimatePresence>
        {lightboxData && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image preview lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[10000] flex items-center justify-center p-0 sm:p-8 bg-[var(--bg)]/95 backdrop-blur-2xl overflow-hidden"
          >
            <div className="absolute top-6 right-6 sm:top-10 sm:right-10 z-[10010]">
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxData(null)}
                className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-all duration-300 shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:scale-110 active:scale-95 cursor-none"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <button
              type="button"
              aria-label="Previous image"
              onClick={() => paginateLightbox(-1)}
              className="hidden sm:flex absolute left-8 z-[10010] w-14 h-14 items-center justify-center rounded-full bg-[var(--surface)]/50 backdrop-blur border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-all duration-300 hover:scale-110 cursor-none"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => paginateLightbox(1)}
              className="hidden sm:flex absolute right-8 z-[10010] w-14 h-14 items-center justify-center rounded-full bg-[var(--surface)]/50 backdrop-blur border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-all duration-300 hover:scale-110 cursor-none"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            <div className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing">
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightboxData.index}
                  initial={{ opacity: 0, x: 100, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -100, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={1}
                  onDragEnd={(e, { offset }) => {
                    if (offset.x < -75) paginateLightbox(1);
                    else if (offset.x > 75) paginateLightbox(-1);
                  }}
                  className="relative w-full max-w-[95vw] sm:max-w-[85vw] h-[75vh] sm:h-[85vh]"
                >
                  <Image
                    src={lightboxData.images[lightboxData.index]}
                    alt="Fullscreen View"
                    fill
                    className="object-contain rounded-[20px] sm:rounded-[30px]"
                    sizes="100vw"
                    priority
                    draggable="false"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. PREMIUM DEMO CREDENTIALS MODAL */}
      <AnimatePresence>
        {demoProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${demoProject.title} demo credentials`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[10010] flex items-center justify-center p-4 bg-[var(--bg)]/80 backdrop-blur-xl"
            onClick={() => setDemoProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-md bg-[var(--surface)] border border-[var(--border)] rounded-[24px] sm:rounded-[30px] p-5 sm:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.8)] relative flex flex-col gap-5 sm:gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-[var(--text-secondary)]">
                    Secure Access
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close credentials modal"
                  onClick={() => setDemoProject(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-colors duration-300 cursor-none"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <div>
                <h3 className="text-xl sm:text-3xl font-medium text-[var(--text-primary)] tracking-tight">
                  {demoProject.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1 sm:mt-2 leading-relaxed">
                  Use the following credentials to access the live demo environment.
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:gap-3">
                <CredentialBlock label="Demo Email" value={demoProject.credentials.email} />
                <CredentialBlock label="Password" value={demoProject.credentials.password} />
              </div>

              <Link
                href={
                  demoProject.link && demoProject.link !== "#"
                    ? demoProject.link
                    : buildWhatsAppUrl(
                        `Hi NodeXstack! I'd like live access to the ${demoProject.title} demo.`
                      )
                }
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 sm:py-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg)] flex items-center justify-center gap-2 font-medium uppercase tracking-widest text-[10px] sm:text-xs hover:opacity-90 transition-opacity mt-2 cursor-none"
              >
                {demoProject.link && demoProject.link !== "#"
                  ? "Launch Demo Portal"
                  : "Request Demo Link"}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 7. AI PROMO VIDEO SHOWCASE MODAL */}
      <AnimatePresence>
        {videoProject && videoProject.aiVideo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${videoProject.title} AI promo reel`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[10010] flex items-center justify-center p-4 bg-[var(--bg)]/85 backdrop-blur-xl"
            onClick={() => setVideoProject(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="w-full max-w-lg bg-[var(--surface)] border border-[var(--border)] rounded-[24px] sm:rounded-[30px] p-5 sm:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.8)] relative flex flex-col gap-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_8px_var(--accent)]" />
                  <span className="text-[10px] font-mono tracking-widest uppercase text-[var(--accent)]">
                    {videoProject.aiVideo.duration || "AI Commercial Reel"}
                  </span>
                </div>
                <button
                  type="button"
                  aria-label="Close AI promo modal"
                  onClick={() => setVideoProject(null)}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-[var(--bg)] border border-[var(--border)] text-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg)] transition-colors duration-300 cursor-none"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-medium text-[var(--text-primary)] tracking-tight">
                  {videoProject.title} — AI Promo
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                  {videoProject.aiVideo.description}
                </p>
              </div>

              {videoProject.aiVideo.src ? (
                <div className="relative w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-black">
                  <video
                    src={videoProject.aiVideo.src}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="w-full max-h-[55vh] object-contain"
                  />
                </div>
              ) : (
                <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--bg)]/60 text-center flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 border border-[var(--border-accent)] flex items-center justify-center text-[var(--accent)]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </div>
                  <p className="text-sm text-[var(--text-primary)] font-medium">
                    Want to see an AI Promo Reel tailored to your industry?
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] max-w-sm">
                    Tap below and we&apos;ll send a 25-second commercial reel demo directly to your WhatsApp.
                  </p>
                </div>
              )}

              <a
                href={buildWhatsAppUrl(
                  videoProject.aiVideo.whatsappText ||
                    `Hi NodeXstack! I'd like a Website + AI Promo Video combo like ${videoProject.title} for my business.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 sm:py-4 rounded-xl bg-[var(--text-primary)] text-[var(--bg)] flex items-center justify-center gap-2 font-medium uppercase tracking-widest text-[10px] sm:text-xs hover:opacity-90 transition-opacity cursor-none"
              >
                Get This Combo on WhatsApp
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m12 5 7 7-7 7" />
                </svg>
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}