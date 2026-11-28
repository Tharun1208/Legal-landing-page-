"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Quote,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Award,
} from "lucide-react";
import { cn } from "@/utils/cn";

const framerEase = [0.22, 1, 0.36, 1] as const;

export interface TestimonialFilmItem {
  id: string;
  quote: string;
  author: string;
  designation: string;
  firm: string;
  courtLocation: string;
  imageSrc: string;
  imageAlt: string;
  metricBadge: string;
  tagline: string;
}

export const INDIAN_LEGAL_FILM_TESTIMONIALS: TestimonialFilmItem[] = [
  {
    id: "delhi-hc-counsel",
    quote:
      "Before LegalX, our clerks spent two hours every morning manually comparing PDF cause lists. Now, courtroom listings sync directly into each advocate's matter docket by 7:30 AM before we even leave for the High Court.",
    author: "Adv. Rajeshwar Sharma",
    designation: "Senior Advocate & Chamber Head",
    firm: "Sharma & Associates Chambers",
    courtLocation: "Supreme Court of India & Delhi High Court",
    imageSrc: "/images/solutions/role_advocate.jpg",
    imageAlt: "Indian Senior Advocate holding petition brief file in legal chamber",
    metricBadge: "320+ HC & SC Listings Tracked Daily",
    tagline: "High Court & Apex Bench Practice",
  },
  {
    id: "bengaluru-managing-partner",
    quote:
      "The executive visibility across our four practice branches is unprecedented. I can monitor high-stakes limitation deadlines, partner caseloads, and court hearing outcomes without calling emergency status meetings.",
    author: "Priya Venkatramani",
    designation: "Managing Partner",
    firm: "Venkatramani Legal Chambers",
    courtLocation: "Bengaluru · Karnataka High Court Bench",
    imageSrc: "/images/solutions/lawyers_client.jpg",
    imageAlt: "Indian Managing Partner and legal counsel in chamber advisory session",
    metricBadge: "Zero Missed Limitation Filings in 18 Months",
    tagline: "Commercial Litigation & Arbitration",
  },
  {
    id: "mumbai-corporate-litigant",
    quote:
      "The dedicated Client Portal completely transformed our litigation relationship. Instead of chasing counsel over WhatsApp, our board logs in directly to view certified interim orders, daily hearing notes, and upcoming argument dates.",
    author: "Kunal Singhania",
    designation: "General Counsel & Vice President (Legal)",
    firm: "Singhania Infrastructure & Realty Group",
    courtLocation: "Mumbai · Bombay High Court & NCLT",
    imageSrc: "/images/solutions/role_client.jpg",
    imageAlt: "Indian corporate client and advocate consultation across chamber desk",
    metricBadge: "₹180+ Cr Commercial Disputes Under Tracking",
    tagline: "NCLT & Commercial Division",
  },
  {
    id: "bombay-associates-desk",
    quote:
      "The bilingual OCR-indexed case search across twenty-year-old scanned annexures and regional affidavits is a game changer. We produce cross-examination citations and precedent files in minutes instead of days.",
    author: "Arjun Deshmukh & Meera Iyer",
    designation: "Principal Associates",
    firm: "Deshmukh & Iyer Advocates",
    courtLocation: "High Court of Judicature at Bombay",
    imageSrc: "/images/solutions/role_associate.jpg",
    imageAlt: "Legal associates reviewing Indian court files and pleadings at law desk",
    metricBadge: "14,000+ Scanned Pleading Pages Searchable",
    tagline: "Statutory Limitation & Evidence Indexing",
  },
];

export interface TestimonialsFilmProps {
  title?: string;
  eyebrow?: string;
  description?: string;
  items?: TestimonialFilmItem[];
  className?: string;
  autoPlayInterval?: number;
}

export function TestimonialsFilm({
  title = "Trusted by India’s leading chambers and advocates.",
  eyebrow = "Testimonials / Indian Legal Practitioners",
  description = "Hear how managing partners, senior counsel, and corporate clients streamline high-stakes litigation with LegalX.",
  items = INDIAN_LEGAL_FILM_TESTIMONIALS,
  className = "",
  autoPlayInterval = 7000,
}: TestimonialsFilmProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeItem = items[activeIndex] || items[0];

  useEffect(() => {
    if (isPaused || autoPlayInterval <= 0) return;

    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, autoPlayInterval);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, autoPlayInterval, items.length, activeIndex]);

  const handlePrev = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    setIsPaused(true);
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  return (
    <section
      className={cn(
        "py-20 lg:py-24 bg-[#FAF9F5] text-[#111820] border-b border-[#D8DDD9] font-sans relative overflow-hidden",
        className
      )}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Cinematic subtle film grain & soft gradient backdrop */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_40%_at_50%_-10%,rgba(180,134,82,0.06),transparent)]"
        aria-hidden="true"
      />

      <div className="max-w-[1320px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: framerEase }}
          className="max-w-3xl mx-auto text-center space-y-3.5 mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] shadow-xs">
            <Sparkles className="size-3 text-[#B48652]" />
            <span>{eyebrow}</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#111820] leading-[1.12]">
            {title}
          </h2>

          <p className="text-sm sm:text-base text-[#657078] max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        </motion.div>

        {/* Cinematic Main Stage (Top Header Rail completely removed as requested) */}
        <div className="relative rounded-2xl border border-[#D8DDD9] bg-white shadow-xl overflow-hidden">
          {/* 2-Column Display: Pure Human Photo on the Left, Rich Testimonial on the Right */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.45, ease: framerEase }}
              className="grid grid-cols-1 lg:grid-cols-12 min-h-[460px] lg:min-h-[500px]"
            >
              {/* Left Column: ONLY THE IMAGE, NOT ANYTHING ELSE */}
              <div className="lg:col-span-6 relative overflow-hidden bg-slate-100 min-h-[340px] sm:min-h-[420px] lg:min-h-full">
                <img
                  src={activeItem.imageSrc}
                  alt={activeItem.imageAlt}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
                />
              </div>

              {/* Right Column: Editorial Quote, Practitioner Bio & Verified Metric */}
              <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-between bg-white space-y-6">
                <div className="space-y-6">
                  {/* Quote Icon & Practice Tag */}
                  <div className="flex items-center justify-between border-b border-[#D8DDD9] pb-4">
                    <div className="inline-flex items-center gap-2">
                      <div className="size-8 rounded-full bg-[#17324D]/5 border border-[#17324D]/10 flex items-center justify-center text-[#17324D]">
                        <Quote className="size-4 text-[#B48652]" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#17324D]">
                        Verified Chamber Review
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1 text-xs text-[#B48652] font-semibold">
                      <Award className="size-3.5" />
                      <span>{activeItem.tagline}</span>
                    </div>
                  </div>

                  {/* The Editorial Quote */}
                  <blockquote className="font-serif text-xl sm:text-2xl lg:text-[25px] font-normal text-[#111820] leading-[1.38] tracking-tight">
                    “{activeItem.quote}”
                  </blockquote>

                  {/* Impact Metric Badge */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FAF9F5] border border-[#D8DDD9] text-xs font-medium text-[#17324D]">
                    <ShieldCheck className="size-4 text-[#B48652] shrink-0" />
                    <span><strong>Measured Result:</strong> {activeItem.metricBadge}</span>
                  </div>
                </div>

                {/* Author Footer & Navigation Controls */}
                <div className="pt-6 border-t border-[#D8DDD9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-serif text-lg font-semibold text-[#111820]">
                      {activeItem.author}
                    </h4>
                    <p className="text-xs text-[#657078] mt-0.5">
                      {activeItem.designation} · <strong className="text-[#111820] font-normal">{activeItem.firm}</strong>
                    </p>
                    <p className="text-[11px] text-[#B48652] font-mono mt-0.5">
                      {activeItem.courtLocation}
                    </p>
                  </div>

                  {/* Prev / Next Buttons with White Arrow Color */}
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimonial"
                      className="size-11 rounded-full bg-[#17324D] hover:bg-[#10263B] text-white transition-all flex items-center justify-center cursor-pointer shadow-md hover:scale-105 active:scale-95"
                    >
                      <ChevronLeft className="size-5 text-white" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimonial"
                      className="size-11 rounded-full bg-[#17324D] hover:bg-[#10263B] text-white transition-all flex items-center justify-center cursor-pointer shadow-md hover:scale-105 active:scale-95"
                    >
                      <ChevronRight className="size-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Film Strip Progress Dots */}
        <div className="mt-6 flex items-center justify-center gap-2">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setIsPaused(true);
                setActiveIndex(idx);
              }}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 cursor-pointer",
                idx === activeIndex
                  ? "w-8 bg-[#17324D]"
                  : "w-2 bg-[#D8DDD9] hover:bg-[#657078]"
              )}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

// Support for shadcn import alias
export { TestimonialsFilm as TestimonialsAside };

export function Example() {
  return <TestimonialsFilm />;
}

export default TestimonialsFilm;
