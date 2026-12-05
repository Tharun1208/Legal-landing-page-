"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function PlatformShowcaseSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F6F5F0] text-[#111820] border-b border-[#D8DDD9] font-sans">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-14"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
            04 / Two portals
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#111820]">
            One platform for the firm. One clear view for the client.
          </h2>
          <p className="text-sm sm:text-base text-[#657078] leading-relaxed max-w-xl mx-auto">
            Your team gets the full operating workspace. Clients see only the matters,
            hearings, documents, and updates meant for them.
          </p>
        </motion.div>

        {/* Harvey.ai Row Mechanism: Horizontal scroll on mobile, Flex-Grow Expansion on desktop */}
        <div className="group/row gap-5 flex flex-row overflow-x-auto snap-x snap-mandatory pb-4 md:pb-0 md:overflow-hidden md:aspect-[2/1]">
          {/* Card 1: Firm Portal */}
          <Link
            href="/solutions#partner"
            className="text-white group/card relative flex min-w-[72%] sm:min-w-[62%] snap-center md:min-w-0 aspect-square flex-1 flex-col overflow-hidden rounded-lg md:aspect-auto duration-500 transition-[flex-grow,opacity] ease-in-out md:hover:grow-[1.35] md:group-hover/row:opacity-40 md:group-hover/row:hover:opacity-100 cursor-pointer bg-[#17324D] shadow-md hover:shadow-2xl border border-[#D8DDD9]/30"
          >
            <div className="flex min-h-0 flex-1 flex-col will-change-transform relative h-full justify-between">
              {/* Background atmospheric smoky texture */}
              <div className="absolute inset-0 md:aspect-[5/4] md:right-auto pointer-events-none">
                <Image
                  alt=""
                  aria-hidden="true"
                  src="/images/landing/harvey-bg-firms.webp"
                  fill
                  sizes="(max-width: 768px) 85vw, 50vw"
                  className="object-cover object-left opacity-80"
                />
              </div>

              {/* Card Header Content */}
              <div className="gap-3 p-7 sm:p-9 relative flex flex-col md:h-[260px] z-10">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B48652] bg-[#B48652]/20 px-2 py-0.5 rounded">
                    Chambers &amp; Law Firms
                  </span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-white whitespace-pre-line font-normal tracking-tight">
                  Firm Portal
                </h3>
                <p className="text-sm sm:text-[14.5px] text-white/80 max-w-sm leading-relaxed">
                  Manage matters, team assignments, deadlines, hearings, documents,
                  communication, and access from one firm workspace.
                </p>

                <div className="pt-2">
                  <span className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap text-center transition-all duration-300 ease-out w-max px-4 h-9 text-xs rounded-md bg-transparent text-white border border-white/40 hover:border-white hover:bg-white hover:text-[#17324D] font-medium shadow-sm">
                    <span>Explore the Firm Portal</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover/card:translate-x-1" />
                  </span>
                </div>
              </div>

              {/* Practice Dashboard UI Preview Image */}
              <div className="mt-4 pl-7 sm:pl-9 relative h-[300px] sm:h-[340px] md:h-[360px] flex items-start overflow-hidden">
                <Image
                  alt="Zobay Legal Firm Portal Dashboard"
                  src="/images/landing/for-law-firms-dashboard.jpg"
                  width={906}
                  height={322}
                  sizes="(max-width: 768px) 90vw, 50vw"
                  className="max-w-none h-full w-auto object-cover object-left-top shadow-2xl rounded-tl-lg transition-transform duration-500 ease-out group-hover/card:scale-[1.02]"
                />
              </div>
            </div>
          </Link>

          {/* Card 2: Client Portal */}
          <Link
            href="/solutions#client"
            className="text-white group/card relative flex min-w-[85%] sm:min-w-[75%] snap-center md:min-w-0 aspect-square flex-1 flex-col overflow-hidden rounded-lg md:aspect-auto duration-500 transition-[flex-grow,opacity] ease-in-out md:hover:grow-[1.35] md:group-hover/row:opacity-40 md:group-hover/row:hover:opacity-100 cursor-pointer bg-[#10263B] shadow-md hover:shadow-2xl border border-[#D8DDD9]/30"
          >
            <div className="flex min-h-0 flex-1 flex-col will-change-transform relative h-full justify-between">
              {/* Background atmospheric smoky texture */}
              <div className="absolute inset-0 md:aspect-[5/4] md:left-auto pointer-events-none">
                <Image
                  alt=""
                  aria-hidden="true"
                  src="/images/landing/harvey-bg-inhouse.webp"
                  fill
                  sizes="(max-width: 768px) 85vw, 50vw"
                  className="object-cover object-right opacity-80"
                />
              </div>

              {/* Card Header Content */}
              <div className="gap-3 p-7 sm:p-9 relative flex flex-col md:h-[260px] z-10">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B48652] bg-[#B48652]/20 px-2 py-0.5 rounded">
                    Client Experience
                  </span>
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-white whitespace-pre-line font-normal tracking-tight">
                  Client Portal
                </h3>
                <p className="text-sm sm:text-[14.5px] text-white/80 max-w-sm leading-relaxed">
                  Give clients a secure, focused place to view their matters, upcoming
                  hearings, shared files, and firm updates.
                </p>

                <div className="pt-2">
                  <span className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap text-center transition-all duration-300 ease-out w-max px-4 h-9 text-xs rounded-md bg-transparent text-white border border-white/40 hover:border-white hover:bg-white hover:text-[#10263B] font-medium shadow-sm">
                    <span>Explore the Client Portal</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover/card:translate-x-1" />
                  </span>
                </div>
              </div>

              {/* Client Portal UI Preview Image */}
              <div className="mt-4 pl-7 sm:pl-9 relative h-[300px] sm:h-[340px] md:h-[360px] flex items-start overflow-hidden">
                <Image
                  alt="Zobay Legal Client Portal"
                  src="/images/landing/for-in-house-portal.jpg"
                  width={906}
                  height={372}
                  sizes="(max-width: 768px) 90vw, 50vw"
                  className="max-w-none h-full w-auto object-cover object-left-top shadow-2xl rounded-tl-lg transition-transform duration-500 ease-out group-hover/card:scale-[1.02]"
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
