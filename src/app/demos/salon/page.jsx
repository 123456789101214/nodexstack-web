// src/app/demos/salon/page.jsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  Sparkles,
  Calendar,
  Clock,
  MapPin,
  Star,
  ArrowRight,
  Play,
  Check,
  Phone,
  Award,
  Scissors,
  Heart,
  X,
  ExternalLink,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";

// ============================================================================
// DEMO CONFIGURATION
// Drop your generated AI promo video into /public/videos/salon-promo.mp4
// and set `promoVideoSrc: "/videos/salon-promo.mp4"` to enable live playback.
// ============================================================================
const SALON_DEMO_CONFIG = {
  brandName: "VELOUR",
  brandTagline: "BRIDAL & LUXURY SALON",
  location: "Colombo Road, Gampaha",
  hours: "Tue – Sun · 9:00 AM – 7:30 PM",
  rating: "4.9",
  reviewCount: "240+ Google Reviews",
  promoVideoSrc: null, // Change to "/videos/salon-promo.mp4" once rendered
};

const SERVICE_CATEGORIES = [
  {
    id: "bridal",
    label: "Bridal Dressing",
    icon: Heart,
    services: [
      {
        name: "Signature Kandyan / Western Bridal",
        duration: "Full Day Package",
        price: "Rs. 95,000",
        desc: "Complete bridal dressing, luxury HD airbrush makeup, floral hair styling, and pre-shoot touchup.",
        popular: true,
      },
      {
        name: "Homecoming & Engagement Glam",
        duration: "3 Hours",
        price: "Rs. 45,000",
        desc: "Soft-glam editorial makeup, saree or gown draping, and custom hair styling.",
        popular: false,
      },
      {
        name: "Bridesmaid & Retinue Styling",
        duration: "Per Person",
        price: "Rs. 14,500",
        desc: "Coordinated makeup, draping, and hairdo crafted to match the bridal color palette.",
        popular: false,
      },
    ],
  },
  {
    id: "hair",
    label: "Hair & Color",
    icon: Scissors,
    services: [
      {
        name: "Keratin Silk Smoothing Treatment",
        duration: "2.5 Hours",
        price: "Rs. 24,000",
        desc: "Frizz-free humidity protection tailored for Sri Lankan weather with zero harsh damage.",
        popular: true,
      },
      {
        name: "Dimensional Balayage & Gloss",
        duration: "3 Hours",
        price: "Rs. 28,500",
        desc: "Custom hand-painted highlights with bond-repair conditioning mask and blowout.",
        popular: false,
      },
      {
        name: "Precision Cut & Signature Blowout",
        duration: "60 Mins",
        price: "Rs. 5,500",
        desc: "Face-framing consultation, luxury wash, scalp massage, and bouncy salon finish.",
        popular: false,
      },
    ],
  },
  {
    id: "skin",
    label: "Skin & Bridal Glow",
    icon: Sparkles,
    services: [
      {
        name: "Pre-Bridal Hydra-Glow Facial",
        duration: "75 Mins",
        price: "Rs. 12,500",
        desc: "Deep pore hydration, gentle exfoliation, and glass-skin serum infusion.",
        popular: true,
      },
      {
        name: "24K Gold Radiance Cleanup",
        duration: "60 Mins",
        price: "Rs. 8,500",
        desc: "Instant brightness and tired-skin revival before weddings, shoots, or events.",
        popular: false,
      },
      {
        name: "Luxury Gel Manicure & Pedicure",
        duration: "90 Mins",
        price: "Rs. 7,000",
        desc: "Cuticle care, exfoliating spa soak, and chip-resistant bridal neutral or French gel.",
        popular: false,
      },
    ],
  },
];

const REVIEWS = [
  {
    name: "Dilini Perera",
    tag: "Bridal Client · Gampaha",
    text: "Booked my entire Kandyan bridal package right through WhatsApp. The makeup lasted 14 hours effortlessly and looked so natural in photos!",
  },
  {
    name: "Kavindi Silva",
    tag: "Keratin & Balayage",
    text: "Finally a salon outside Colombo with true luxury service. Zero waiting time because appointments are confirmed properly online.",
  },
  {
    name: "Tharushi Fernando",
    tag: "Homecoming Glam",
    text: "Saw their promo reel on Instagram, checked the prices on their website, and booked in two minutes. Best experience ever.",
  },
];

const TIME_SLOTS = ["10:00 AM", "12:00 PM", "2:30 PM", "4:30 PM", "6:00 PM"];

export default function SalonDemoPage() {
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState("bridal");
  const [selectedService, setSelectedService] = useState(
    "Signature Kandyan / Western Bridal (Rs. 95,000)"
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("10:00 AM");
  const [customerName, setCustomerName] = useState("");
  const [reelModalOpen, setReelModalOpen] = useState(false);

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeTab) ||
    SERVICE_CATEGORIES[0];

  const allServiceOptions = SERVICE_CATEGORIES.flatMap((cat) =>
    cat.services.map((s) => `${s.name} (${s.price})`)
  );

  const ownerOrderHref = buildWhatsAppUrl(
    "Hi NodeXstack! I just checked out the Velour Salon Live Demo and I want a Website + AI Promo Video combo like this for my business."
  );

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const guest = customerName.trim() || "Client";
    const dateText = selectedDate || "this week";
    const bookingMessage = `Hi Velour Salon! (Live Demo Preview via NodeXstack)\n\nName: ${guest}\nService: ${selectedService}\nPreferred Date: ${dateText}\nTime Slot: ${selectedTime}\n\nPlease let me know if this slot is available.`;

    window.open(buildWhatsAppUrl(bookingMessage), "_blank", "noopener,noreferrer");
  };

  const quickSelectService = (service) => {
    setSelectedService(`${service.name} (${service.price})`);
    const el = document.getElementById("salon-booking");
    el?.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#181412] selection:bg-[#C59B5F]/30 selection:text-[#181412] font-sans">
      {/* =================================================================
          1. NODEXSTACK DEMO ATTRIBUTION BAR (Converts Visiting Business Owners)
         ================================================================= */}
      <div className="sticky top-0 z-50 bg-[#14110F] text-[#FAF7F2] border-b border-[#C59B5F]/25 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-2 w-2 rounded-full bg-[#C59B5F] animate-pulse" />
            <span className="font-mono tracking-wider uppercase text-[#E5D5BC]">
              NodeXstack Live Concept Demo
            </span>
            <span className="hidden sm:inline text-[#FAF7F2]/50">·</span>
            <Link
              href="/#works"
              className="hidden sm:inline text-[#FAF7F2]/75 hover:text-[#C59B5F] underline underline-offset-4 transition-colors"
            >
              Back to NodeXstack
            </Link>
          </div>

          <a
            href={ownerOrderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C59B5F] text-[#14110F] px-3.5 py-1 font-semibold hover:bg-[#D8B27A] transition-colors"
          >
            <span>Want this for your Salon?</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* =================================================================
          2. SALON LUXURY HEADER
         ================================================================= */}
      <header className="sticky top-[41px] z-40 bg-[#FAF7F2]/90 backdrop-blur-md border-b border-[#181412]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between">
          <a href="#salon-top" className="flex flex-col leading-none">
            <span className="font-serif text-2xl tracking-[0.22em] font-semibold text-[#181412]">
              {SALON_DEMO_CONFIG.brandName}
            </span>
            <span className="mt-1 text-[9px] tracking-[0.32em] uppercase text-[#8E6F42] font-medium">
              {SALON_DEMO_CONFIG.brandTagline}
            </span>
          </a>

          <nav
            aria-label="Salon navigation"
            className="hidden md:flex items-center gap-8 text-xs uppercase tracking-[0.18em] font-medium text-[#181412]/75"
          >
            <a href="#salon-services" className="hover:text-[#8E6F42] transition-colors">
              Services
            </a>
            <a href="#salon-reel" className="hover:text-[#8E6F42] transition-colors">
              AI Showcase
            </a>
            <a href="#salon-reviews" className="hover:text-[#8E6F42] transition-colors">
              Reviews
            </a>
            <a href="#salon-booking" className="hover:text-[#8E6F42] transition-colors">
              Location
            </a>
          </nav>

          <a
            href="#salon-booking"
            className="inline-flex items-center gap-2 rounded-full bg-[#181412] text-[#FAF7F2] px-5 py-2.5 text-xs uppercase tracking-[0.16em] font-medium hover:bg-[#8E6F42] transition-colors"
          >
            <span>Book Now</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main id="salon-top">
        {/* =================================================================
            3. LUXURY EDITORIAL HERO SECTION
           ================================================================= */}
        <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
          {/* Warm Soft Champagne Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[#C59B5F]/15 blur-[120px]"
          />

          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C59B5F]/40 bg-[#C59B5F]/10 px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] text-[#7D5E33] font-semibold">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Bridal · Hair · Luxury Skin Care</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl sm:text-5xl lg:text-[4rem] leading-[1.08] font-medium tracking-tight text-[#181412]">
                Timeless Bridal Elegance &amp;{" "}
                <span className="italic text-[#8E6F42]">Modern Hair Artistry.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#574E47]">
                From signature Kandyan &amp; Western bridal dressing to humidity-proof
                keratin treatments — experience private studio luxury in Gampaha
                with instant WhatsApp booking.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row gap-4">
                <a
                  href="#salon-booking"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#181412] text-[#FAF7F2] px-8 py-4 text-xs sm:text-sm uppercase tracking-[0.16em] font-semibold hover:bg-[#8E6F42] transition-all"
                >
                  <span>Book on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => setReelModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#181412]/20 bg-white/80 px-8 py-4 text-xs sm:text-sm uppercase tracking-[0.16em] font-semibold text-[#181412] hover:border-[#8E6F42] hover:text-[#8E6F42] transition-all"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Watch 25s AI Reel</span>
                </button>
              </div>

              {/* Google Rating Trust Strip */}
              <div className="mt-10 pt-7 border-t border-[#181412]/10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="flex text-[#C59B5F]" aria-label="5 out of 5 stars">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} className="w-4 h-4 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="font-semibold text-[#181412]">
                    {SALON_DEMO_CONFIG.rating}
                  </span>
                  <span className="text-[#574E47]">
                    ({SALON_DEMO_CONFIG.reviewCount})
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[#574E47]">
                  <MapPin className="w-4 h-4 text-[#8E6F42]" aria-hidden="true" />
                  <span>{SALON_DEMO_CONFIG.location}</span>
                </div>
              </div>
            </motion.div>

            {/* Right Editorial Showcase Card (Zero Broken Image Fallback + Ready for AI Studio Visual) */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative rounded-[2rem] bg-[#14110F] text-[#FAF7F2] p-7 sm:p-9 overflow-hidden shadow-[0_30px_80px_-20px_rgba(20,17,15,0.35)] border border-[#C59B5F]/30">
                <div
                  aria-hidden="true"
                  className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#C59B5F]/25 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-[#8E6F42]/20 blur-3xl"
                />

                <div className="relative z-10 flex flex-col justify-between min-h-[420px]">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-[#C59B5F]/40 bg-[#C59B5F]/15 px-3.5 py-1 text-[10px] font-mono uppercase tracking-[0.22em] text-[#E5C691]">
                      2026 Bridal Season Open
                    </span>
                    <Award className="w-5 h-5 text-[#C59B5F]" aria-hidden="true" />
                  </div>

                  {/* Editorial Arch Frame */}
                  <div className="my-8 rounded-t-[7rem] rounded-b-2xl border border-[#C59B5F]/35 bg-gradient-to-b from-[#2A221D] via-[#1C1714] to-[#14110F] p-8 text-center">
                    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#C59B5F]">
                      Private Studio Experience
                    </p>
                    <p className="mt-3 font-serif text-3xl sm:text-4xl italic text-[#FAF7F2]">
                      Velour Signature Glow
                    </p>
                    <p className="mt-3 text-xs text-[#FAF7F2]/65 leading-relaxed max-w-xs mx-auto">
                      One-bride-per-day exclusivity · International luxury
                      cosmetics · Certified stylists
                    </p>
                    <button
                      type="button"
                      onClick={() => setReelModalOpen(true)}
                      className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#C59B5F] text-[#14110F] px-5 py-2.5 text-xs font-semibold uppercase tracking-widest hover:bg-[#D8B27A] transition-colors"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                      <span>Preview AI Reel</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between text-xs border-t border-white/10 pt-5 text-[#FAF7F2]/75">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C59B5F]" aria-hidden="true" />
                      {SALON_DEMO_CONFIG.hours}
                    </span>
                    <span className="font-mono text-[#E5C691]">Instant Booking</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* =================================================================
            4. INTERACTIVE SERVICE MENU & TRANSPARENT LKR PRICING
           ================================================================= */}
        <section
          id="salon-services"
          className="py-20 sm:py-24 bg-white border-y border-[#181412]/10"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <p className="text-xs font-mono uppercase tracking-[0.24em] text-[#8E6F42] font-semibold">
                  Transparent Menu
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#181412]">
                  Curated Salon Services
                </h2>
              </div>

              {/* Category Filter Pills */}
              <div
                role="tablist"
                aria-label="Service categories"
                className="flex flex-wrap gap-2"
              >
                {SERVICE_CATEGORIES.map((cat) => {
                  const Icon = cat.icon;
                  const isActive = cat.id === activeTab;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      type="button"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(cat.id)}
                      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold transition-all ${
                        isActive
                          ? "bg-[#181412] text-[#FAF7F2] shadow-md"
                          : "bg-[#FAF7F2] text-[#574E47] border border-[#181412]/15 hover:border-[#8E6F42]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{cat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {activeCategory.services.map((service) => (
                  <article
                    key={service.name}
                    className={`relative rounded-3xl p-7 flex flex-col justify-between border transition-all ${
                      service.popular
                        ? "bg-[#14110F] text-[#FAF7F2] border-[#C59B5F]/50 shadow-xl"
                        : "bg-[#FAF7F2] text-[#181412] border-[#181412]/10 hover:border-[#C59B5F]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span
                          className={`text-[11px] font-mono uppercase tracking-widest ${
                            service.popular ? "text-[#E5C691]" : "text-[#8E6F42]"
                          }`}
                        >
                          {service.duration}
                        </span>
                        {service.popular && (
                          <span className="rounded-full bg-[#C59B5F] text-[#14110F] px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                            Most Booked
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-2xl font-medium leading-snug">
                        {service.name}
                      </h3>
                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          service.popular ? "text-[#FAF7F2]/75" : "text-[#574E47]"
                        }`}
                      >
                        {service.desc}
                      </p>
                    </div>

                    <div className="mt-8 pt-5 border-t border-current/10 flex items-center justify-between gap-4">
                      <div>
                        <span className="block text-[10px] uppercase tracking-widest opacity-60">
                          Starting From
                        </span>
                        <span className="text-xl font-semibold">{service.price}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => quickSelectService(service)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                          service.popular
                            ? "bg-[#C59B5F] text-[#14110F] hover:bg-[#D8B27A]"
                            : "bg-[#181412] text-[#FAF7F2] hover:bg-[#8E6F42]"
                        }`}
                      >
                        <span>Select</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* =================================================================
            5. AI COMMERCIAL PROMO REEL SHOWCASE (9:16 VERTICAL FRAME)
           ================================================================= */}
        <section id="salon-reel" className="py-20 sm:py-24 bg-[#14110F] text-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs font-mono uppercase tracking-[0.24em] text-[#C59B5F] font-semibold">
                Included in the NodeXstack Combo
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl font-medium leading-tight">
                Scroll-Stopping{" "}
                <span className="italic text-[#E5C691]">AI Commercial Reels</span>{" "}
                for Instagram, TikTok &amp; Facebook.
              </h2>
              <p className="mt-5 text-base text-[#FAF7F2]/75 leading-relaxed">
                Static posters get scrolled past in half a second. Every website
                package pairs your booking site with studio-grade vertical AI
                promo videos designed to stop local brides and salon clients mid-scroll.
              </p>

              <ul className="mt-7 space-y-3 text-sm text-[#FAF7F2]/85">
                {[
                  "9:16 Vertical format optimized for TikTok, IG Reels & FB Stories",
                  "Sinhala or English studio voiceover + custom commercial music",
                  "Direct link-in-bio funnel straight to your WhatsApp booking site",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C59B5F]/20 text-[#C59B5F]">
                      <Check className="w-3 h-3" aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 9:16 Phone Mockup Frame */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-[270px] sm:w-[300px] aspect-[9/16] rounded-[2.6rem] border-[6px] border-[#2C2521] bg-gradient-to-b from-[#2A211B] via-[#17120F] to-[#0D0A09] p-5 flex flex-col justify-between shadow-[0_30px_80px_rgba(0,0,0,0.65)] overflow-hidden">
                {SALON_DEMO_CONFIG.promoVideoSrc ? (
                  <video
                    src={SALON_DEMO_CONFIG.promoVideoSrc}
                    controls
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                ) : (
                  <>
                    <div className="relative z-10 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[#E5C691]">
                      <span>9:16 AI Reel</span>
                      <span>00:25</span>
                    </div>

                    <div className="relative z-10 text-center my-auto px-2">
                      <button
                        type="button"
                        onClick={() => setReelModalOpen(true)}
                        aria-label="Preview AI Promo Reel details"
                        className="mx-auto w-16 h-16 rounded-full bg-[#C59B5F] text-[#14110F] flex items-center justify-center shadow-[0_0_35px_rgba(197,155,95,0.45)] hover:scale-105 transition-transform"
                      >
                        <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                      </button>
                      <p className="mt-5 font-serif text-xl italic text-[#FAF7F2]">
                        &ldquo;Your Dream Bridal Glow Awaits&rdquo;
                      </p>
                      <p className="mt-2 text-xs text-[#FAF7F2]/60">
                        Velour Bridal &amp; Salon · Commercial Spot
                      </p>
                    </div>

                    <div className="relative z-10 rounded-xl bg-white/10 backdrop-blur-md p-3 text-center border border-white/10">
                      <span className="text-[11px] font-semibold uppercase tracking-widest text-[#E5C691]">
                        Tap Link to Book Instantly ↑
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* =================================================================
            6. CLIENT REVIEWS
           ================================================================= */}
        <section id="salon-reviews" className="py-20 sm:py-24 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-mono uppercase tracking-[0.24em] text-[#8E6F42] font-semibold">
                Verified Local Love
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-medium text-[#181412]">
                Loved by Brides &amp; Clients
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REVIEWS.map((review) => (
                <article
                  key={review.name}
                  className="rounded-3xl bg-white p-7 border border-[#181412]/10 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-1 text-[#C59B5F] mb-4">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star key={s} className="w-4 h-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[#4A423B]">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#181412]/10">
                    <p className="font-semibold text-sm text-[#181412]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#8E6F42]">{review.tag}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* =================================================================
            7. INSTANT WHATSAPP APPOINTMENT BUILDER + LOCATION
           ================================================================= */}
        <section
          id="salon-booking"
          className="py-20 sm:py-24 bg-white border-t border-[#181412]/10"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Interactive Booking Form */}
            <div className="lg:col-span-7 rounded-[2rem] bg-[#FAF7F2] border border-[#181412]/10 p-7 sm:p-10">
              <p className="text-xs font-mono uppercase tracking-[0.24em] text-[#8E6F42] font-semibold">
                Zero-Friction Appointments
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#181412]">
                Reserve Your Slot in 30 Seconds
              </h2>
              <p className="mt-2 text-sm text-[#574E47]">
                Pick your service and preferred time — your details open ready to
                send on WhatsApp.
              </p>

              <form onSubmit={handleBookingSubmit} className="mt-7 space-y-5">
                <div>
                  <label
                    htmlFor="salon-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#574E47] mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="salon-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Nethmi Jayawardena"
                    className="w-full rounded-xl border border-[#181412]/15 bg-white px-4 py-3.5 text-sm text-[#181412] focus:border-[#8E6F42] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="salon-service"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#574E47] mb-2"
                  >
                    Select Service
                  </label>
                  <select
                    id="salon-service"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full rounded-xl border border-[#181412]/15 bg-white px-4 py-3.5 text-sm text-[#181412] focus:border-[#8E6F42] focus:outline-none"
                  >
                    {allServiceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="salon-date"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#574E47] mb-2"
                    >
                      Preferred Date
                    </label>
                    <div className="relative">
                      <input
                        id="salon-date"
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full rounded-xl border border-[#181412]/15 bg-white px-4 py-3.5 text-sm text-[#181412] focus:border-[#8E6F42] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#574E47] mb-2">
                      Preferred Time
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTime(slot)}
                          className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${
                            selectedTime === slot
                              ? "bg-[#181412] text-[#FAF7F2]"
                              : "bg-white border border-[#181412]/15 text-[#574E47] hover:border-[#8E6F42]"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#181412] text-[#FAF7F2] py-4 text-xs sm:text-sm uppercase tracking-[0.16em] font-semibold hover:bg-[#8E6F42] transition-colors"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm Appointment on WhatsApp</span>
                </button>
              </form>
            </div>

            {/* Studio Contact & NodeXstack Conversion Card */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-[2rem] bg-[#14110F] text-[#FAF7F2] p-8 border border-[#C59B5F]/25">
                <h3 className="font-serif text-2xl font-medium">
                  Visit Velour Studio
                </h3>
                <ul className="mt-6 space-y-4 text-sm text-[#FAF7F2]/80">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#C59B5F] shrink-0 mt-1" aria-hidden="true" />
                    <span>No. 42, Colombo Road, Gampaha, Sri Lanka</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#C59B5F] shrink-0 mt-1" aria-hidden="true" />
                    <span>{SALON_DEMO_CONFIG.hours}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#C59B5F] shrink-0 mt-1" aria-hidden="true" />
                    <span>Instant WhatsApp Concierge</span>
                  </li>
                </ul>
              </div>

              {/* Owner Conversion Pitch Box */}
              <div className="rounded-[2rem] bg-[#FAF7F2] border-2 border-[#C59B5F]/50 p-8">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#8E6F42]">
                  Own a Salon or Bridal Studio?
                </span>
                <h3 className="mt-2 font-serif text-2xl font-medium text-[#181412]">
                  Launch Your Own Branded Site + AI Reel in 7 Days.
                </h3>
                <p className="mt-2 text-sm text-[#574E47] leading-relaxed">
                  Customized with your real photos, salon services, LKR prices,
                  Google Maps profile, and 25-second AI promo reel — built by{" "}
                  <strong>NodeXstack Software Solutions</strong>.
                </p>
                <a
                  href={ownerOrderHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#C59B5F] text-[#14110F] py-3.5 text-xs uppercase tracking-[0.16em] font-bold hover:bg-[#B48A4F] transition-colors"
                >
                  <span>Get This Package on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =================================================================
          8. AI REEL MODAL
         ================================================================= */}
      <AnimatePresence>
        {reelModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Velour Salon AI Promo Reel Preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setReelModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              className="w-full max-w-md rounded-3xl bg-[#14110F] border border-[#C59B5F]/40 p-6 text-[#FAF7F2] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs uppercase tracking-widest text-[#C59B5F]">
                  25s AI Commercial Reel
                </span>
                <button
                  type="button"
                  aria-label="Close video preview"
                  onClick={() => setReelModalOpen(false)}
                  className="w-8 h-8 rounded-full border border-white/15 flex items-center justify-center hover:bg-white/10"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {SALON_DEMO_CONFIG.promoVideoSrc ? (
                <video
                  src={SALON_DEMO_CONFIG.promoVideoSrc}
                  controls
                  autoPlay
                  playsInline
                  className="w-full max-h-[60vh] rounded-2xl bg-black"
                />
              ) : (
                <div className="rounded-2xl border border-[#C59B5F]/25 bg-white/5 p-6 text-center">
                  <p className="font-serif text-xl italic text-[#E5C691]">
                    Velour Bridal &amp; Salon — Promo Spot
                  </p>
                  <p className="mt-2 text-xs text-[#FAF7F2]/70 leading-relaxed">
                    Once you export your 25-second reel to{" "}
                    <code className="text-[#C59B5F]">/public/videos/salon-promo.mp4</code>,
                    it plays right inside this modal and phone mockup.
                  </p>
                  <a
                    href={ownerOrderHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#C59B5F] text-[#14110F] px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
                  >
                    Request Live Reel on WhatsApp
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}