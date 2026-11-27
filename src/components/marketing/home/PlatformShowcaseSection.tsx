"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export function PlatformShowcaseSection() {
  return (
    <section className="py-20 lg:py-28 bg-[#FFFFFF] text-[#1c130c] border-b border-stone-200 font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-14 sm:mb-16"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9a6a35]">
            One connected platform
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1c130c]">
            One Platform for Legal Work
          </h2>
          <p className="text-sm sm:text-base text-[#1c130c]/70 leading-relaxed max-w-xl mx-auto">
            Firms and clients do their best work with Zobay Legal. Run
            everything your team and practice needs on one collaborative platform.
          </p>
        </motion.div>

        {/* Harvey.ai Row Mechanism: Flex-Grow Expansion & Opacity Focus Hover */}
        <div className="group/row gap-4 flex flex-col overflow-hidden md:aspect-[2/1] md:flex-row">
          {/* Card 1: For Law Firms */}
          <Link
            href="/platform"
            className="text-white group/card relative flex aspect-[3/4] flex-1 flex-col overflow-hidden rounded-lg md:aspect-auto duration-500 transition-[flex-grow,opacity] ease-in-out md:hover:grow-[1.4] md:group-hover/row:opacity-40 md:group-hover/row:hover:opacity-100 cursor-pointer bg-[#141210] shadow-md hover:shadow-2xl"
          >
            <div className="flex min-h-0 flex-1 flex-col will-change-transform relative h-full justify-between">
              {/* Background atmospheric smoky texture */}
              <div className="absolute inset-0 md:aspect-[5/4] md:right-auto pointer-events-none">
                <img
                  alt=""
                  aria-hidden="true"
                  src="/images/landing/harvey-bg-firms.webp"
                  className="w-full h-full object-cover object-left opacity-90"
                />
              </div>

              {/* Card Header Content */}
              <div className="gap-3 p-7 sm:p-9 relative flex flex-col z-10">
                <h3 className="font-serif text-3xl sm:text-4xl text-white whitespace-pre-line font-normal tracking-tight">
                  For Law Firms
                </h3>
                <p className="text-sm sm:text-[14.5px] text-white/80 max-w-sm leading-relaxed">
                  Run every client matter securely on one platform, with your lawyers
                  and team working from the same context.
                </p>
                <div className="pt-1">
                  <span className="inline-flex items-center justify-center whitespace-nowrap text-center transition-all duration-300 ease-out w-max px-3.5 h-8 text-xs rounded-sm bg-transparent text-white border border-white/35 hover:border-white hover:bg-white hover:text-[#141210] font-medium shadow-sm">
                    <span>Explore Zobay Legal for Law Firms</span>
                  </span>
                </div>
              </div>

              {/* Our Law Firms Dashboard UI Preview Image */}
              <div className="mt-4 pl-7 sm:pl-9 relative flex-1 flex items-end overflow-hidden">
                <img
                  alt="Zobay Legal Practice Dashboard"
                  src="/images/landing/for-law-firms-dashboard.jpg"
                  className="max-w-none h-auto w-[125vw] shadow-2xl md:ml-6 md:w-[60vw] rounded-tl-lg transition-transform duration-500 ease-out group-hover/card:scale-[1.02]"
                />
              </div>
            </div>
          </Link>

          {/* Card 2: For Clients (changed from For In-House) */}
          <Link
            href="/solutions"
            className="text-white group/card relative flex aspect-[3/4] flex-1 flex-col overflow-hidden rounded-lg md:aspect-auto duration-500 transition-[flex-grow,opacity] ease-in-out md:hover:grow-[1.4] md:group-hover/row:opacity-40 md:group-hover/row:hover:opacity-100 cursor-pointer bg-[#141210] shadow-md hover:shadow-2xl"
          >
            <div className="flex min-h-0 flex-1 flex-col will-change-transform relative h-full justify-between">
              {/* Background atmospheric smoky texture */}
              <div className="absolute inset-0 md:aspect-[5/4] md:left-auto pointer-events-none">
                <img
                  alt=""
                  aria-hidden="true"
                  src="/images/landing/harvey-bg-inhouse.webp"
                  className="w-full h-full object-cover object-right opacity-90"
                />
              </div>

              {/* Card Header Content */}
              <div className="gap-3 p-7 sm:p-9 relative flex flex-col z-10">
                <h3 className="font-serif text-3xl sm:text-4xl text-white whitespace-pre-line font-normal tracking-tight">
                  For Clients
                </h3>
                <p className="text-sm sm:text-[14.5px] text-white/80 max-w-sm leading-relaxed">
                  Give clients transparent visibility into their cases, hearing dates,
                  and shared documents in a secure, branded portal.
                </p>
                <div className="pt-1">
                  <span className="inline-flex items-center justify-center whitespace-nowrap text-center transition-all duration-300 ease-out w-max px-3.5 h-8 text-xs rounded-sm bg-transparent text-white border border-white/35 hover:border-white hover:bg-white hover:text-[#141210] font-medium shadow-sm">
                    <span>Explore Zobay Legal for Clients</span>
                  </span>
                </div>
              </div>

              {/* Our Client Portal UI Preview Image */}
              <div className="mt-4 pl-7 sm:pl-9 relative flex-1 flex items-end overflow-hidden">
                <img
                  alt="Zobay Legal Client Portal"
                  src="/images/landing/for-in-house-portal.jpg"
                  className="max-w-none h-auto w-[125vw] shadow-2xl md:ml-6 md:w-[60vw] rounded-tl-lg transition-transform duration-500 ease-out group-hover/card:scale-[1.02]"
                />
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PlatformShowcaseSection;
