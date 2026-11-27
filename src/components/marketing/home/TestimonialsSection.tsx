"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FEEDBACKS = [
  {
    id: "fb-1",
    quote:
      "“What we have seen at our chambers with Zobay Legal is by far the most organized matter and hearing workflow adoption our team has ever been a part of.”",
    name: "Priya Sharma",
    role: "Managing Partner",
    firm: "Sharma & Associates",
    image: "/images/landing/partners/avatar1.webp",
  },
  {
    id: "fb-2",
    quote:
      "“Having cases, eCourts updates, and client portal access in one connected workspace eliminated hours of manual status tracking every week.”",
    name: "Arjun Mehta",
    role: "Senior Litigation Counsel",
    firm: "Mehta Chambers, Delhi",
    image: "/images/landing/partners/avatar2.webp",
  },
  {
    id: "fb-3",
    quote:
      "“Our clients love the clarity of the Client Portal, and our associates never miss a limitation deadline or court listing.”",
    name: "Neha Kulkarni",
    role: "Partner, Corporate & Advisory",
    firm: "Kulkarni Legal LLP",
    image: "/images/landing/partners/avatar3.webp",
  },
  {
    id: "fb-4",
    quote:
      "“Restricted matter permissions and audit history gave our firm the confidence to move every sensitive engagement onto one platform.”",
    name: "Rohan Deshmukh",
    role: "Head of Firm Operations",
    firm: "Deshmukh & Co.",
    image: "/images/landing/partners/avatar4.webp",
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % FEEDBACKS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = FEEDBACKS[activeIndex];

  return (
    <section className="py-20 lg:py-24 bg-[#F6F5F0] border-b border-[#D8DDD9] font-sans">
      <div className="max-w-[1200px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Portrait */}
          <div className="md:col-span-5">
            <div className="aspect-square w-full max-w-[380px] mx-auto rounded-lg overflow-hidden bg-stone-300 shadow-sm border border-[#D8DDD9]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.name}
                  initial={{ opacity: 0.4, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Right Quote & Attribution */}
          <div className="md:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
                  Trusted by Chambers &amp; Firms
                </div>
                <blockquote className="font-serif text-2xl sm:text-3xl lg:text-[32px] leading-[1.3] text-[#111820] font-normal">
                  {current.quote}
                </blockquote>

                <div className="space-y-1">
                  <div className="text-sm font-semibold text-[#111820]">
                    {current.name}
                  </div>
                  <div className="text-xs text-[#657078]">{current.role}</div>
                </div>

                <div className="font-serif text-base text-[#111820]/80 tracking-tight">
                  {current.firm}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Segmented Progress Bar */}
        <div className="mt-14 grid grid-cols-4 gap-3 max-w-3xl">
          {FEEDBACKS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View feedback from ${item.name}`}
              className="group py-2 text-left focus:outline-none cursor-pointer"
            >
              <div className="h-[2px] w-full bg-[#D8DDD9] overflow-hidden rounded-full">
                <div
                  className={`h-full transition-all duration-500 ${
                    idx <= activeIndex ? "bg-[#17324D] w-full" : "bg-transparent w-0"
                  }`}
                />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
