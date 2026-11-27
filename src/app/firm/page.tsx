"use client";

import React from "react";
import Link from "next/link";
import { MarketingHeader } from "@/components/marketing/layout/MarketingHeader";
import { MarketingFooter } from "@/components/marketing/layout/MarketingFooter";
import { ELLERY_CONTENT } from "@/components/marketing/content/elleryContent";

export default function FirmPage() {
  const { about, brand } = ELLERY_CONTENT;

  return (
    <div className="min-h-screen flex flex-col bg-[#ffffff] text-[#111820] font-general selection:bg-amber-100">
      <MarketingHeader />

      <main className="flex-1">
        {/* Page Hero */}
        <section className="pt-16 pb-12 sm:pt-24 sm:pb-16 bg-[#ffffff] border-b border-[#D8DDD9]">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
            <div className="max-w-3xl">
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B48652] mb-3">
                {about.kicker}
              </div>
              <h1 className="font-gambetta text-[44px] sm:text-[62px] lg:text-[76px] font-normal leading-[0.96] tracking-[-0.04em] text-[#111820] mb-6">
                Fifteen years,
                <br />
                one floor.
              </h1>
              <p className="font-general text-[17px] sm:text-[19px] leading-relaxed text-[#111820]/75 max-w-2xl">
                From half a floor to all of it. Forty-one lawyers on LaSalle Street who believe the lawyers who draft your agreements should sit down the hall from the ones who would argue them.
              </p>
            </div>
          </div>
        </section>

        {/* Narrative & Photo Story */}
        <section className="py-20 lg:py-28 bg-[#ffffff] border-b border-[#D8DDD9]">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Narrative Story */}
              <div className="lg:col-span-6 space-y-6">
                <h2 className="font-gambetta text-[36px] sm:text-[46px] font-normal leading-[1.08] tracking-[-0.03em] text-[#111820]">
                  {about.title}
                </h2>

                <div className="space-y-5 text-[15px] sm:text-[16px] leading-[1.7] text-[#111820]/75 font-general">
                  {about.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                <div className="pt-4">
                  <Link
                    href="/#conflict-check"
                    className="inline-flex items-center gap-3 bg-[#17324D] text-white pl-5 pr-2.5 py-3 rounded-md text-[13.5px] font-medium hover:bg-[#10263B] transition-all group"
                  >
                    <span>Start a conflict check</span>
                    <span className="w-6 h-6 bg-[#ffffff] text-[#1d140e] flex items-center justify-center text-xs rounded-md transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>

              {/* Right Column: Photos & Stats */}
              <div className="lg:col-span-6 space-y-8">
                <div className="grid grid-cols-2 gap-4">
                  {about.photos.map((photo, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-[4/3] rounded-md overflow-hidden border border-slate-200 shadow-sm group"
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                        <span className="text-[11px] text-white/90 line-clamp-1">
                          {photo.alt}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                  {about.stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="p-5 bg-[#ffffff] border border-slate-200 rounded-md shadow-2xs hover:border-[#D8DDD9] transition-all"
                    >
                      <div className="font-gambetta text-[36px] sm:text-[42px] font-normal leading-none text-[#111820] mb-2">
                        {stat.num}
                      </div>
                      <div className="font-general text-xs font-medium leading-snug text-[#111820]/60">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <MarketingFooter />
    </div>
  );
}
