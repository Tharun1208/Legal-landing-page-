"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Lock, FileCheck, UserCheck, CheckCircle2 } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HomeSecuritySection() {
  return (
    <section className="py-20 lg:py-24 bg-[#F6F5F0] border-b border-[#D8DDD9]">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
            <span>Built for professional control</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] font-normal leading-[1.12] text-[#111820] tracking-tight">
            Sensitive legal work needs clear access.
          </h2>

          <p className="text-base sm:text-lg text-[#657078] leading-relaxed max-w-2xl mx-auto">
            Control who can see a matter, document, task, or client update. Keep an activity history for important changes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 max-w-5xl mx-auto items-stretch">
          {/* Left Column: 3 Trust Cards Specified by Designer */}
          <div className="lg:col-span-6 space-y-4 text-left">
            <div className="p-6 rounded-lg border border-[#D8DDD9] bg-white shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg font-bold text-[#17324D]">
                  ISO 27001
                </span>
                <span className="text-[10px] font-semibold text-[#2F7D59] bg-emerald-50 px-2 py-0.5 rounded-[3px] border border-emerald-200">
                  Certified Architecture
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#657078] leading-relaxed">
                Information security management controls for protecting firm and matter data.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-[#D8DDD9] bg-white shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg font-bold text-[#17324D]">
                  SOC 2
                </span>
                <span className="text-[10px] font-semibold text-[#2F7D59] bg-emerald-50 px-2 py-0.5 rounded-[3px] border border-emerald-200">
                  Type II Criteria
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#657078] leading-relaxed">
                Operational controls reviewed against SOC 2 Type II trust-service criteria.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-[#D8DDD9] bg-white shadow-xs space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-serif text-lg font-bold text-[#17324D]">
                  Role-based permissions
                </span>
                <span className="text-[10px] font-semibold text-[#B48652] bg-amber-50 px-2 py-0.5 rounded-[3px] border border-amber-200">
                  Granular RBAC
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#657078] leading-relaxed">
                Give partners, advocates, associates, interns, and clients the access they need—not the access they do not.
              </p>
            </div>
          </div>

          {/* Right Column: Product Proof Permission Table Specified by Designer */}
          <div className="lg:col-span-6">
            <div className="rounded-lg border border-[#D8DDD9] bg-white p-6 sm:p-7 text-left shadow-sm h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-[#D8DDD9] text-xs font-semibold text-[#111820]">
                  <span>Role Access Matrix</span>
                  <span className="text-[10px] font-normal text-[#657078]">Matter-scoped permissions</span>
                </div>

                <div className="mt-4 divide-y divide-[#D8DDD9]/70 text-xs">
                  <div className="py-3 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-[#111820] block">Lead counsel</span>
                      <span className="text-[10px] text-[#657078]">Senior Partner / Managing Advocate</span>
                    </div>
                    <span className="text-[11px] font-bold text-[#17324D] bg-[#E8EFF3] px-2.5 py-1 rounded">
                      Full access
                    </span>
                  </div>

                  <div className="py-3 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-[#111820] block">Junior advocate</span>
                      <span className="text-[10px] text-[#657078]">Associate Counsel / Drafting Lead</span>
                    </div>
                    <span className="text-[11px] font-bold text-[#49657B] bg-slate-100 px-2.5 py-1 rounded">
                      Hearings + documents
                    </span>
                  </div>

                  <div className="py-3 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-[#111820] block">Intern</span>
                      <span className="text-[10px] text-[#657078]">Legal Researcher / Case Assistant</span>
                    </div>
                    <span className="text-[11px] font-bold text-[#B48652] bg-amber-50 px-2.5 py-1 rounded border border-amber-200">
                      Assigned tasks
                    </span>
                  </div>

                  <div className="py-3 flex items-center justify-between">
                    <div>
                      <span className="font-bold text-[#111820] block">Client</span>
                      <span className="text-[10px] text-[#657078]">In-House GC / Authorized Litigant</span>
                    </div>
                    <span className="text-[11px] font-bold text-[#2F7D59] bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200">
                      Shared documents only
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#D8DDD9] text-[11px] text-[#657078] flex items-center justify-between">
                <span>Complete immutable audit log for every file view & edit</span>
                <span className="text-[#17324D] font-semibold">256-bit AES</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
