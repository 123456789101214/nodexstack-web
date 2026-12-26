// components/layout/Navbar.jsx
"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useLenis } from "lenis/react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/lib/constants";

// Premium stroke icons for the nav items
const getNavIcon = (name) => {
  switch (name) {
    case "Services":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 12 12 17 22 12" />
          <polyline points="2 17 12 22 22 17" />
        </svg>
      );
    case "Process":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="18" cy="18" r="3" />
          <circle cx="6" cy="6" r="3" />
          <path d="M13 6h3a2 2 0 0 1 2 2v7" />
          <line x1="6" y1="9" x2="6" y2="21" />
        </svg>
      );
    case "Demos":
    case "Works":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <line x1="3" y1="9" x2="21" y2="9" />
          <line x1="9" y1="21" x2="9" y2="9" />
        </svg>
      );
    case "Pricing":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
          <path d="M7 7h.01" />
        </svg>
      );
    case "Company":
      return (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 21h18" />
          <path d="M9 8h1" />
          <path d="M9 12h1" />
          <path d="M9 16h1" />
          <path d="M14 8h1" />
          <path d="M14 12h1" />
          <path d="M14 16h1" />
          <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16" />
        </svg>
      );
    default:
      return null;
  }
};

const NAV_ITEMS = [
  { name: "Services", target: "#services" },
  { name: "Process", target: "#process" },
  { name: "Demos", target: "#works" },
  { name: "Pricing", target: "#pricing" },
  { name: "Company", target: "#company" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [activeSection, setActiveSection] = useState("");
  const triggerRef = useRef(null);
  const wasOpenRef = useRef(false);
  const lenis = useLenis();
  const shouldReduceMotion = useReducedMotion();

  const demoWhatsAppHref = buildWhatsAppUrl(
    "Hi NodeXstack! I'd like to book a free 5-minute demo for the Website + AI Promo Video combo."
  );

  // Scroll Spy Logic
  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_ITEMS.map((item) => item.target.substring(1));
      let current = "";

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 300 && rect.bottom >= 300) {
            current = section;
          }
        }
      }

      if (window.scrollY < 200) current = "";
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body + Lenis scroll & handle Escape key + focus return
  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();

      const handleKeyDown = (e) => {
        if (e.key === "Escape") {
          setIsOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
        if (lenis) lenis.start();
      };
    } else {
      document.body.style.overflow = "";
      if (lenis) lenis.start();
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        triggerRef.current?.focus();
      }
    }
  }, [isOpen, lenis]);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();

    if (targetId !== "top" && targetId !== "#contact") {
      setActiveSection(targetId.substring(1));
    } else {
      setActiveSection("");
    }

    const wasMenuOpen = isOpen;
    if (wasMenuOpen) setIsOpen(false);

    const scrollNow = () => {
      if (lenis) {
        lenis.scrollTo(targetId === "top" ? 0 : targetId, {
          offset: -100,
          duration: shouldReduceMotion ? 0 : 1.5,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else if (targetId === "top") {
        window.scrollTo({ top: 0, behavior: shouldReduceMotion ? "auto" : "smooth" });
      } else {
        const el = document.querySelector(targetId);
        el?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
      }
    };

    if (wasMenuOpen) {
      setTimeout(scrollNow, shouldReduceMotion ? 0 : 400);
    } else {
      scrollNow();
    }
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : "-100%",
      transition: { duration: shouldReduceMotion ? 0.15 : 0.6, ease: [0.22, 1, 0.36, 1] },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.15 : 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const linkContainerVariants = {
    closed: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.05, staggerDirection: -1 } },
    open: { transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1, delayChildren: shouldReduceMotion ? 0 : 0.2 } },
  };

  const linkVariants = {
    closed: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 20,
      transition: { duration: shouldReduceMotion ? 0.1 : 0.4, ease: [0.22, 1, 0.36, 1] },
    },
    open: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.1 : 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4 pointer-events-none"
      >
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between w-full max-w-5xl px-4 md:px-6 py-3 rounded-full border border-[var(--border)] bg-[var(--surface)]/60 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.08)] pointer-events-auto transition-colors duration-500"
        >
          <Link
            href="/"
            aria-label="NodeXstack Home"
            className="flex items-center gap-2 group relative z-50"
            onClick={(e) => handleNavClick(e, "top")}
          >
            <img
              src="/logo-light.png"
              alt="NodeXstack Light Logo"
              className="theme-logo-light h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
            <img
              src="/logo-dark.png"
              alt="NodeXstack Dark Logo"
              className="theme-logo-dark h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          <div className="hidden md:flex items-center relative z-10 md:gap-2 lg:gap-4 px-2">
            {NAV_ITEMS.map((item) => {
              const isHovered = hoveredNav === item.name;
              const isActive = activeSection === item.target.substring(1);

              return (
                <div key={item.name} className="relative">
                  <a
                    href={item.target}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(e) => handleNavClick(e, item.target)}
                    onMouseEnter={() => {
                      const isTouch =
                        typeof window !== "undefined" &&
                        ("ontouchstart" in window || navigator.maxTouchPoints > 0);
                      if (!isTouch) setHoveredNav(item.name);
                    }}
                    onMouseLeave={() => setHoveredNav(null)}
                    className={`relative flex items-center justify-center text-sm transition-colors cursor-none group
                      md:w-10 md:h-10 lg:w-auto lg:h-auto lg:px-4 lg:py-2 rounded-full z-10
                      focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]
                      ${isActive ? "text-[var(--text-primary)] font-semibold" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium"}
                    `}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeNavPill"
                        className="absolute inset-0 bg-[var(--text-primary)]/[0.04] border border-[var(--text-primary)]/[0.08] rounded-full shadow-[0_0_15px_var(--accent)]/10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}

                    <span className="inline-flex lg:hidden items-center justify-center relative z-10">
                      {getNavIcon(item.name)}
                    </span>

                    <span className="hidden lg:inline relative z-10">
                      {item.name}
                      {!isActive && (
                        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[var(--text-primary)] transition-all duration-300 group-hover:w-full" />
                      )}
                    </span>
                  </a>

                  {/* PREMIUM INFINITE FLOATING TOOLTIP (Adapts to themes) */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: -10, scale: 0.8 }}
                        animate={{
                          opacity: 1,
                          y: shouldReduceMotion ? 0 : [0, 4, 0],
                          scale: 1,
                        }}
                        exit={{ opacity: 0, y: -10, scale: 0.8, transition: { duration: 0.2 } }}
                        transition={{
                          y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
                          opacity: { duration: 0.3, ease: "easeOut" },
                          scale: { type: "spring", stiffness: 400, damping: 25 },
                        }}
                        className="absolute top-[calc(100%+16px)] left-1/2 -translate-x-1/2 pointer-events-none z-50 items-center justify-center hidden lg:flex"
                      >
                        <div className="relative flex items-center gap-2 px-3 py-1.5 bg-[var(--surface)]/95 backdrop-blur-xl border border-[var(--border)] rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.1),inset_0_1px_0_rgba(255,255,255,0.05)]">
                          <div className="absolute -top-[5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[var(--surface)] rotate-45 border-l border-t border-[var(--border)] -z-10" />

                          <span className="relative flex h-2 w-2" aria-hidden="true">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent)] opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--accent)] shadow-[0_0_8px_var(--accent)]" />
                          </span>

                          <span className="text-[10px] font-bold tracking-widest text-[var(--text-primary)] uppercase whitespace-nowrap opacity-90">
                            {item.name}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Tablet Hover Tooltip */}
                  <AnimatePresence>
                    {isHovered && !isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: -4, scale: 0.92 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -4, scale: 0.92 }}
                        transition={{ type: "spring", stiffness: 450, damping: 25 }}
                        className="absolute top-[calc(100%+10px)] left-1/2 -translate-x-1/2 pointer-events-none hidden md:flex lg:hidden z-50"
                      >
                        <div className="relative px-2.5 py-1 bg-[var(--text-primary)] text-[var(--bg)] text-[11px] font-semibold tracking-wide rounded-[6px] shadow-xl whitespace-nowrap">
                          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[var(--text-primary)] rotate-45 rounded-[2px]" />
                          {item.name}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-3 md:gap-4 flex-shrink-0 relative z-50">
            <div className="hidden md:block">
              <ThemeToggle />
            </div>

            <a
              href={demoWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-5 py-2 text-sm font-medium rounded-full bg-[var(--text-primary)] text-[var(--bg)] hover:opacity-90 hover:scale-105 active:scale-95 transition-all duration-300 cursor-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Book Free Demo
            </a>

            <button
              ref={triggerRef}
              type="button"
              className="flex flex-col justify-center items-center w-10 h-10 md:hidden rounded-full border border-[var(--border)] bg-[var(--text-primary)]/5 hover:bg-[var(--text-primary)]/10 transition-colors cursor-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-drawer"
            >
              <div className="relative w-4 h-3 flex flex-col justify-between overflow-hidden">
                <motion.span
                  animate={isOpen ? { rotate: 45, y: 5.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-[1.5px] bg-[var(--text-primary)] rounded-full transform origin-center"
                />
                <motion.span
                  animate={isOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-[1.5px] bg-[var(--text-primary)] rounded-full"
                />
                <motion.span
                  animate={isOpen ? { rotate: -45, y: -5.5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-[1.5px] bg-[var(--text-primary)] rounded-full transform origin-center"
                />
              </div>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
            className="fixed inset-0 z-40 flex flex-col justify-center bg-[var(--bg)]/95 backdrop-blur-2xl px-6 md:hidden pointer-events-auto"
          >
            <motion.div
              variants={linkContainerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className="flex flex-col gap-6"
            >
              {NAV_ITEMS.map((item) => (
                <motion.div key={item.name} variants={linkVariants} className="overflow-hidden">
                  <a
                    href={item.target}
                    onClick={(e) => handleNavClick(e, item.target)}
                    className={`block text-5xl font-light tracking-tight hover:translate-x-2 transition-all duration-300
                      ${activeSection === item.target.substring(1) ? "text-[var(--text-primary)] font-medium" : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"}
                    `}
                  >
                    {item.name}
                  </a>
                </motion.div>
              ))}

              <motion.div variants={linkVariants} className="mt-8 overflow-hidden">
                <a
                  href={demoWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="block w-full py-4 text-center text-lg font-medium rounded-full bg-[var(--text-primary)] text-[var(--bg)] active:scale-95 transition-all duration-300"
                >
                  Book Free Demo
                </a>
              </motion.div>

              <motion.div
                variants={linkVariants}
                className="absolute bottom-10 left-6 right-6 flex justify-between items-center border-t border-[var(--border)] pt-6"
              >
                <div className="flex gap-5 text-sm text-[var(--text-secondary)]">
                  <a
                    href={demoWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-[var(--text-primary)] transition-colors"
                  >
                    Email
                  </a>
                </div>
                <ThemeToggle />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}