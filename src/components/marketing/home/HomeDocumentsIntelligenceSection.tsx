"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, FileText, CheckCircle2, Search, Download, AlertCircle, Tag, Eye } from "lucide-react";
import { Container } from "../common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

export function HomeDocumentsIntelligenceSection() {
  const [activeLabel, setActiveLabel] = useState<string>("Obligation");

  const documentLabels = ["Party", "Date", "Obligation", "Clause", "Risk"];

  return (
    <section className="py-20 lg:py-24 bg-white border-b border-[#D8DDD9]">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Short Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: framerEase }}
            className="lg:col-span-5 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[3px] bg-[#F6F5F0] border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.14em] text-[#B48652]">
              <span>03 / Documents and intelligence</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-normal leading-[1.12] text-[#111820] tracking-tight">
              Find the important parts of a document faster.
            </h2>

            <p className="text-base text-[#657078] leading-relaxed">
              Upload legal files, search scanned pages, extract facts, identify clauses, review risks, and keep the output with the matter.
            </p>

            <div className="pt-2">
              <Link
                href="/platform#documents"
                className="inline-flex h-11 items-center justify-center gap-2 px-6 rounded-md bg-[#17324D] text-white text-sm font-medium hover:bg-[#10263B] transition-all shadow-sm cursor-pointer group"
              >
                <span>Explore document workflows</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Realistic Document-First File Workspace */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.85, delay: 0.1, ease: framerEase }}
            className="lg:col-span-7"
          >
            <div className="rounded-lg border border-[#D8DDD9] bg-[#F6F5F0] p-3 sm:p-5 shadow-sm text-left select-none">
              <div className="rounded-lg border border-[#D8DDD9] bg-white shadow-sm overflow-hidden flex flex-col">
                {/* Document Top Bar */}
                <div className="p-3.5 sm:p-4 border-b border-[#D8DDD9] bg-white flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="size-7 rounded-[3px] bg-red-50 text-red-700 border border-red-200 flex items-center justify-center text-[10px] font-bold">
                      PDF
                    </div>
                    <div>
                      <span className="font-bold text-xs sm:text-sm text-[#111820]">
                        Petition.pdf
                      </span>
                      <div className="text-[10px] text-[#657078] flex items-center gap-2">
                        <span>151 Pages</span>
                        <span>•</span>
                        <span className="text-[#2F7D59] font-semibold flex items-center gap-1">
                          <CheckCircle2 className="size-2.5" /> OCR complete · 98%
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Document Labels Specified by Designer */}
                  <div className="flex items-center gap-1 overflow-x-auto text-[10.5px]">
                    {documentLabels.map((lbl) => (
                      <button
                        key={lbl}
                        type="button"
                        onClick={() => setActiveLabel(lbl)}
                        className={`px-2 py-0.5 rounded-[3px] transition-colors cursor-pointer ${
                          activeLabel === lbl
                            ? "bg-[#17324D] text-white font-medium"
                            : "bg-[#F6F5F0] text-[#657078] hover:text-[#111820] border border-[#D8DDD9]"
                        }`}
                      >
                        {lbl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Document Workspace Body */}
                <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 bg-white">
                  {/* Left: Document Page Sheet with Highlights */}
                  <div className="md:col-span-7 rounded-md border border-[#D8DDD9] bg-[#F6F5F0]/40 p-3.5 space-y-2 text-left">
                    <div className="flex items-center justify-between text-[10px] text-[#657078] pb-1 border-b border-[#D8DDD9]/60 font-mono">
                      <span>PAGE 14 OF 151</span>
                      <span className="text-[#17324D] font-medium">Article 226 Special Petition</span>
                    </div>

                    <div className="space-y-1.5 font-serif text-[11px] text-[#111820] leading-relaxed">
                      <p>
                        4. That the Petitioner is a company incorporated under the Companies Act having its registered office at Bengaluru.{" "}
                        <span className="bg-[#E8EFF3] text-[#17324D] px-1 py-0.2 rounded-[3px] font-sans text-[9px] font-semibold">
                          [Party: Petitioner Identified]
                        </span>
                      </p>
                      <p className="p-2.5 rounded-md bg-amber-50/80 border border-amber-200/90 text-amber-950 font-sans text-[10.5px]">
                        <strong>Notice Limitation:</strong> The statutory demand notice was issued on 14.08.2019 without complying with the mandatory thirty (30) day notice window.{" "}
                        <span className="bg-[#B48652] text-white px-1 py-0.2 rounded-[3px] text-[8.5px] font-bold">
                          [Risk Flag]
                        </span>
                      </p>
                      <p className="text-[10px] text-[#657078]">
                        5. Obligation of the respondent authority to provide hearing prior to issuance of recovery certificate under Section 11 of the Act.
                      </p>
                    </div>
                  </div>

                  {/* Right: Extracted-Insights Panel (Specified by Designer) */}
                  <div className="md:col-span-5 rounded-md border border-[#D8DDD9] bg-white p-3.5 space-y-2 text-xs flex flex-col justify-between">
                    <div>
                      <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#B48652] pb-1.5 border-b border-[#D8DDD9]">
                        Extracted insights
                      </div>

                      <div className="mt-2.5 space-y-1.5 text-[11px] text-[#111820]">
                        <div className="flex items-center justify-between py-1 border-b border-[#D8DDD9]/50">
                          <span className="text-[#657078] flex items-center gap-1.5">
                            <CheckCircle2 className="size-3 text-[#2F7D59]" />
                            Parties identified
                          </span>
                          <span className="font-semibold">3 Entities</span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-[#D8DDD9]/50">
                          <span className="text-[#657078] flex items-center gap-1.5">
                            <CheckCircle2 className="size-3 text-[#2F7D59]" />
                            Dates identified
                          </span>
                          <span className="font-semibold">14 Timelines</span>
                        </div>
                        <div className="flex items-center justify-between py-1 border-b border-[#D8DDD9]/50">
                          <span className="text-[#657078] flex items-center gap-1.5">
                            <Tag className="size-3 text-[#49657B]" />
                            Important clauses
                          </span>
                          <span className="font-semibold">8 Clauses</span>
                        </div>
                        <div className="flex items-center justify-between py-1">
                          <span className="text-[#657078] flex items-center gap-1.5">
                            <AlertCircle className="size-3 text-[#A34343]" />
                            Potential risk
                          </span>
                          <span className="font-bold text-[#A34343] bg-red-50 px-1 rounded-[3px]">2 Flagged</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#D8DDD9]">
                      <div className="p-2.5 rounded-md bg-emerald-50 border border-emerald-200 text-center text-[10.5px] font-semibold text-[#2F7D59]">
                        Report ready · Saved to matter record
                      </div>
                    </div>
                  </div>
                </div>

                {/* Workspace Footer */}
                <div className="px-4 py-2 border-t border-[#D8DDD9] bg-[#F6F5F0] flex items-center justify-between text-[11px] text-[#657078]">
                  <span>Zero chatbot popups · Legal document-first workspace</span>
                  <span className="text-[#17324D] font-medium">Export audit brief (.docx)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
