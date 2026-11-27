"use client";

import React from "react";
import Image from "next/image";
import { ELLERY_CONTENT } from "../content/elleryContent";

export function AboutSection() {
  const { about } = ELLERY_CONTENT;

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#ffffff] border-b border-[#1c130c]/10">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Narrative Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a6a35] font-general">
              {about.kicker}
            </div>

            <h2 className="font-gambetta text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#1c130c]">
              {about.title}
            </h2>

            <div className="space-y-5 text-[15px] sm:text-[16px] leading-[1.7] text-[#1c130c]/75 font-general">
              {about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          {/* Right Column: Entrance Photos & Stats */}
          <div className="lg:col-span-6 space-y-8">
            {/* 2 Photo Cards */}
            <div className="grid grid-cols-2 gap-4">
              {about.photos.map((photo, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[4/3] rounded-[3px] overflow-hidden border border-[#1c130c]/10 shadow-sm group"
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

            {/* 4 Large Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {about.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-[#ffffff] border border-[#1c130c]/10 rounded-[3px] shadow-[0_2px_8px_rgba(28,19,12,0.02)] hover:border-[#1c130c]/20 transition-all"
                >
                  <div className="font-gambetta text-[36px] sm:text-[42px] font-normal leading-none text-[#1c130c] mb-2">
                    {stat.num}
                  </div>
                  <div className="font-general text-xs font-medium leading-snug text-[#1c130c]/60">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
