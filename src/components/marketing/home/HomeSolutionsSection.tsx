"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const framerEase = [0.22, 1, 0.36, 1] as const;

interface AudienceCard {
  id: string;
  badge: string;
  headline: string;
  today: string;
  withZobay: string;
  image: string;
  imageAlt: string;
}

const AUDIENCES: AudienceCard[] = [
  {
    id: "solo",
    badge: "Solo advocates",
    headline: "Your whole practice, in your pocket.",
    today: "Dates in a diary, papers in a bag, clients phoning at night.",
    withZobay: "One screen for today's hearings and every case. Free to start.",
    image: "/images/role-counsel-in.jpg",
    imageAlt: "Advocate checking the day's hearings in chambers",
  },
  {
    id: "chambers",
    badge: "Small chambers",
    headline: "Seniors, juniors and clerks on the same page.",
    today: "Everyone keeps their own list, and nobody has the full picture.",
    withZobay: "The whole team works from the same cases and hearings.",
    image: "/images/role-associate-in.jpg",
    imageAlt: "Associates working together on case papers",
  },
  {
    id: "firms",
    badge: "Larger firms",
    headline: "See the whole firm without chasing.",
    today: "Partners chase updates and cannot tell who is overloaded.",
    withZobay:
      "One view of every case, hearing and advocate, with access you control.",
    image: "/images/role-partner-in.jpg",
    imageAlt: "Managing partner reviewing firm-wide case overview",
  },
  {
    id: "in-house",
    badge: "In-house legal teams",
    headline: "Every outside case, in one place.",
    today: "Updates from outside counsel arrive by email and get lost.",
    withZobay:
      "One place for every case and update, shared with the business.",
    image: "/images/role-client-in.jpg",
    imageAlt: "In-house counsel reviewing case progress on the client portal",
  },
];

export function HomeSolutionsSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F6F5F0] text-[#111820] border-b border-[#D8DDD9] font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: framerEase }}
          className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-14"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
            Who it is made for
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#111820]">
            Made for how Indian advocates actually work.
          </h2>
          <p className="text-sm sm:text-base text-[#657078] leading-relaxed max-w-2xl mx-auto">
            Whether you practise alone or run a firm of fifty, Zobay Legal fits the way your day already runs.
          </p>
        </motion.div>

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {AUDIENCES.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: framerEase }}
              className="flex flex-col bg-white border border-[#D8DDD9] rounded-lg p-5 shadow-sm hover:shadow-md hover:border-[#17324D]/40 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-[#D8DDD9] bg-[#F6F5F0] shadow-xs">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-5 inline-flex self-start items-center gap-2 px-3 py-1 rounded-full bg-[#F6F5F0] border border-[#D8DDD9] text-xs font-semibold uppercase tracking-wider text-[#B48652]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B48652]" />
                <span>{item.badge}</span>
              </div>

              <h3 className="mt-4 font-serif text-xl font-normal tracking-tight text-[#111820] leading-snug">
                {item.headline}
              </h3>

              <p className="mt-3 text-xs text-[#657078] leading-relaxed">
                <span className="font-semibold text-[#111820]/70">Today: </span>
                {item.today}
              </p>

              <p className="mt-2 text-xs text-[#111820] leading-relaxed font-medium">
                <span className="font-semibold text-[#17324D]">
                  With Zobay Legal:{" "}
                </span>
                {item.withZobay}
              </p>

              <div className="mt-auto pt-5">
                <Link
                  href="/auth/signup"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#111820] hover:text-[#B48652] transition-colors group"
                >
                  <span>Start free</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HomeSolutionsSection;
