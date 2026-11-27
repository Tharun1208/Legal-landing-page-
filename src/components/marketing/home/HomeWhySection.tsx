"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, Clock, CheckCircle2, XCircle, ArrowRight } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HomeWhySection() {
  return (
    <section className="py-20 lg:py-24 bg-white border-b border-[#D8DDD9]">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-[#F6F5F0] border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
            <span>Why Zobay Legal</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal leading-[1.12] text-[#111820] tracking-tight">
            Replace scattered legal operations with one visible system.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center max-w-5xl mx-auto">
          {/* Left Column: 3 Direct Points Specified by Designer */}
          <div className="lg:col-span-6 space-y-5 text-left">
            <div className="p-5 sm:p-6 rounded-lg border border-[#D8DDD9] bg-[#F6F5F0]/50 space-y-2">
              <div className="flex items-center gap-2 font-serif text-lg font-bold text-[#111820]">
                <Eye className="size-4 text-[#17324D]" />
                <h3>See the whole matter</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#657078] leading-relaxed">
                Case details, client records, hearings, documents, tasks, and history stay connected.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-lg border border-[#D8DDD9] bg-[#F6F5F0]/50 space-y-2">
              <div className="flex items-center gap-2 font-serif text-lg font-bold text-[#111820]">
                <CheckCircle2 className="size-4 text-[#2F7D59]" />
                <h3>Reduce follow-up</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#657078] leading-relaxed">
                Teams know what is assigned. Clients can see the updates that belong to them.
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-lg border border-[#D8DDD9] bg-[#F6F5F0]/50 space-y-2">
              <div className="flex items-center gap-2 font-serif text-lg font-bold text-[#111820]">
                <Clock className="size-4 text-[#A66A24]" />
                <h3>Act before the deadline</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#657078] leading-relaxed">
                Hearings, eCourts changes, and critical tasks remain visible before they become urgent.
              </p>
            </div>
          </div>

          {/* Right Column: Bold Editorial Before-and-After Comparison Card */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-[#D8DDD9] bg-[#F6F5F0] p-6 sm:p-7 space-y-4 text-left shadow-sm">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#B48652] pb-2 border-b border-[#D8DDD9]">
                Operational Comparison
              </div>

              {/* Before Box */}
              <div className="p-4 rounded-md border border-red-200 bg-white space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#A34343]">
                  <XCircle className="size-4" />
                  <span>Before</span>
                </div>
                <div className="text-xs sm:text-sm font-medium text-[#111820]">
                  Email · spreadsheets · folders · separate calendars
                </div>
                <p className="text-[11px] text-[#657078] leading-relaxed">
                  Scattered matter updates across WhatsApp groups, missed cause list changes, and repetitive client status phone calls.
                </p>
              </div>

              {/* After Box */}
              <div className="p-4 rounded-md border border-emerald-300 bg-emerald-50/40 space-y-2 shadow-xs">
                <div className="flex items-center gap-2 text-xs font-bold text-[#2F7D59]">
                  <CheckCircle2 className="size-4" />
                  <span>After</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-[#111820]">
                  One matter workspace · shared deadlines · controlled client access
                </div>
                <p className="text-[11px] text-[#657078] leading-relaxed">
                  Automatic eCourts synchronization, single-source case records, and verified client transparency without leaking firm billing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
