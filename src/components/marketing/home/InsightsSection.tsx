"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const framerEase = [0.22, 1, 0.36, 1] as const;

const HOME_INSIGHTS = [
  {
    id: "insight-1",
    tag: "Workflow",
    readTime: "4 min read",
    date: "November 2026",
    title: "Design the matter around the next action.",
    summary:
      "How Indian law chambers eliminate lost context across partner, associate, and clerk handoffs with unified case timelines.",
    imgSrc: "/images/resources/laptop-collaboration.jpg",
    blobColor: "bg-[#FF7A59]", // warm coral blob
  },
  {
    id: "insight-2",
    tag: "eCourts",
    readTime: "6 min read",
    date: "November 2026",
    title: "What a live court update should tell your team.",
    summary:
      "The essential difference between manual cause-list checking and automated CNR event alerts with real-time pass-over alerts.",
    imgSrc: "/images/resources/ecourts-hearing.jpg",
    blobColor: "bg-[#00A389]", // teal blob
  },
  {
    id: "insight-3",
    tag: "Client Portal",
    readTime: "5 min read",
    date: "October 2026",
    title: "Give clients visibility without giving them the whole system.",
    summary:
      "Maintaining strict attorney-client privilege while giving corporate clients transparent hearing listings and certified order access.",
    imgSrc: "/images/resources/team-meeting.jpg",
    blobColor: "bg-[#7E57C2]", // soft purple blob
  },
];

export function InsightsSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const width = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -width : width,
      behavior: "smooth",
    });
  };

  return (
    <section id="insights" className="py-20 lg:py-24 bg-[#FAF9F6] border-b border-[#D8DDD9] font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: framerEase }}
            className="max-w-[620px] space-y-3 text-left"
          >
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#111820]">
              Legal News &amp; Resources
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Practical guides and chamber intelligence for organizing matters, deadlines, documents, clients, and litigation workflows.
            </p>
          </motion.div>

          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111820] hover:text-[#B48652] transition-colors self-start md:self-end pb-1 border-b border-[#111820] group cursor-pointer"
          >
            <span>View all resources &amp; templates</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Modern Blog Cards: Horizontal scroll on mobile with arrow controls, 3-col grid on desktop */}
        <div
          ref={scrollRef}
          className="flex flex-row overflow-x-auto snap-x snap-mandatory gap-6 pb-4 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:pb-0"
        >
          {HOME_INSIGHTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.1 * idx, duration: 0.75, ease: framerEase }}
              className="min-w-[85%] sm:min-w-[65%] snap-center md:min-w-0 group bg-white border border-[#E5E0D8] rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg hover:border-[#17324D]/40 transition-all duration-300 flex flex-col text-left cursor-pointer"
            >
              {/* Photo Header with Soft Organic Blob Accent */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F2EDE4] p-2.5">
                {/* Organic Decorative Corner Blob */}
                <div
                  className={`absolute -bottom-6 -right-6 w-28 h-28 rounded-full ${item.blobColor} opacity-70 blur-xs transition-transform duration-500 group-hover:scale-110`}
                />
                <div
                  className={`absolute -top-6 -left-6 w-20 h-20 rounded-full ${item.blobColor} opacity-30 blur-xs`}
                />

                {/* Real High-Resolution Photo */}
                <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xs">
                  <Image
                    src={item.imgSrc}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 85vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-104"
                  />
                </div>
              </div>

              {/* Card Meta & Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#B48652] uppercase tracking-wider font-bold text-[11px]">
                      {item.tag}
                    </span>
                    <span className="text-slate-400 font-mono text-[10.5px]">
                      {item.date} · {item.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-normal text-slate-900 group-hover:text-[#17324D] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#F0ECE4] flex items-center justify-between">
                  <Link
                    href="/resources"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#17324D] group-hover:text-[#B48652] transition-colors cursor-pointer"
                  >
                    <span>Read guide</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                    Chamber Guide
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mobile Horizontal Scroll Arrows */}
        <div className="flex md:hidden items-center justify-end gap-2 mt-4">
          <button
            type="button"
            onClick={() => scrollByCard("left")}
            aria-label="Scroll insights left"
            className="size-9 rounded-full border border-[#D8DDD9] bg-white text-[#17324D] flex items-center justify-center hover:bg-[#17324D] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard("right")}
            aria-label="Scroll insights right"
            className="size-9 rounded-full border border-[#D8DDD9] bg-white text-[#17324D] flex items-center justify-center hover:bg-[#17324D] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
