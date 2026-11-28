"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import {
  HomeWorkflowSvg,
  HomeCourtSvg,
  HomeClientPortalSvg,
} from "@/components/marketing/resources/ResourceVectorArt";

const framerEase = [0.22, 1, 0.36, 1] as const;

const HOME_INSIGHTS = [
  {
    id: "insight-1",
    tag: "Workflow",
    readTime: "4 min read",
    date: "November 2026",
    title: "Design the matter around the next action.",
    summary:
      "How Indian law firms eliminate lost context across partner, associate, and clerk transitions.",
    svgComponent: HomeWorkflowSvg,
    sticker: "bl",
    color1: "bg-[#F97316]",
  },
  {
    id: "insight-2",
    tag: "eCourts",
    readTime: "6 min read",
    date: "November 2026",
    title: "What a live court update should tell your team.",
    summary:
      "The essential difference between manual cause-list checking and automated CNR event alerts.",
    svgComponent: HomeCourtSvg,
    sticker: "tl-tr",
    color1: "bg-[#FB923C]",
    color2: "bg-[#10B981]",
  },
  {
    id: "insight-3",
    tag: "Client Portal",
    readTime: "5 min read",
    date: "October 2026",
    title: "Give clients visibility without giving them the whole system.",
    summary:
      "Maintaining attorney-client privilege while giving clients transparent hearing and filing updates.",
    svgComponent: HomeClientPortalSvg,
    sticker: "tl-br",
    color1: "bg-[#F43F5E]",
    color2: "bg-[#8B5CF6]",
  },
];

export function InsightsSection() {
  return (
    <section id="insights" className="py-20 lg:py-24 bg-[#FCFCFD] border-b border-[#D8DDD9] font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-80px" }}
            transition={{ duration: 0.8, ease: framerEase }}
            className="max-w-[620px] space-y-3"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-xs font-semibold uppercase tracking-wider text-[#17324D]">
              <Sparkles className="size-3 text-[#B48652]" />
              <span>Our Blog &amp; Insight</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#111820]">
              Legal News &amp; Resources
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Practical guides and vector intelligence for organizing matters, deadlines, documents, clients, and chamber workflows.
            </p>
          </motion.div>

          <Link
            href="/resources"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#111820] hover:text-[#B48652] transition-colors self-start md:self-end pb-1 border-b border-[#111820] group"
          >
            <span>View all resources &amp; guides</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* 3 Modern Blog Cards with Unique Handcrafted SVGs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HOME_INSIGHTS.map((item, idx) => {
            const SvgComponent = item.svgComponent;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-60px" }}
                transition={{ delay: 0.1 * idx, duration: 0.75, ease: framerEase }}
                className="flex flex-col group cursor-pointer"
              >
                {/* Featured Vector Image with Decorative Sticker Shape */}
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-slate-100 shadow-xs group-hover:shadow-md transition-shadow duration-300 border border-slate-100">
                  <SvgComponent className="w-full h-full object-cover select-none transition-transform duration-500 ease-out group-hover:scale-102" />

                  {/* Decorative Stickers */}
                  {item.sticker === "bl" && (
                    <div
                      className={`absolute -bottom-2 -left-2 size-12 rounded-tr-3xl rounded-br-md ${item.color1} opacity-90 shadow-xs pointer-events-none`}
                    />
                  )}
                  {item.sticker === "tl-tr" && (
                    <>
                      <div
                        className={`absolute -top-2 -left-2 size-12 rounded-br-3xl ${item.color1} opacity-90 shadow-xs pointer-events-none`}
                      />
                      {item.color2 && (
                        <div
                          className={`absolute -top-2 -right-2 size-12 rounded-bl-3xl ${item.color2} opacity-90 shadow-xs pointer-events-none`}
                        />
                      )}
                    </>
                  )}
                  {item.sticker === "tl-br" && (
                    <>
                      <div
                        className={`absolute -top-2 -left-2 size-12 rounded-br-3xl ${item.color1} opacity-90 shadow-xs pointer-events-none`}
                      />
                      {item.color2 && (
                        <div
                          className={`absolute -bottom-2 -right-2 size-12 rounded-tl-3xl ${item.color2} opacity-90 shadow-xs pointer-events-none`}
                        />
                      )}
                    </>
                  )}
                </div>

                {/* Card Body */}
                <div className="pt-4 sm:pt-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-slate-900 group-hover:text-[#17324D] transition-colors">
                      {item.tag}
                    </div>
                    <div className="text-[11.5px] text-slate-500 font-normal">
                      {item.date} · {item.readTime}
                    </div>
                    <h3 className="text-lg sm:text-[19px] font-bold text-slate-900 leading-snug group-hover:text-[#17324D] transition-colors pt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-600 line-clamp-2 leading-relaxed pt-0.5">
                      {item.summary}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href="/resources"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#17324D] group-hover:text-[#B48652] transition-colors"
                    >
                      <span>Read guide</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default InsightsSection;
