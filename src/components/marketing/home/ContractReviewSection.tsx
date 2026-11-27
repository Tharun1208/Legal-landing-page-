"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ELLERY_CONTENT } from "../content/elleryContent";

export function ContractReviewSection() {
  const { contractReview } = ELLERY_CONTENT;
  const [activeNoteId, setActiveNoteId] = useState<string>("note-1");
  const framerEase = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="py-20 lg:py-28 bg-[#ffffff] border-b border-[#1c130c]/10">
      <div className="max-w-[1360px] mx-auto px-6 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: framerEase }}
          className="max-w-[620px] mb-12 sm:mb-16"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a6a35] font-general mb-2">
            {contractReview.kicker}
          </div>
          <h2 className="font-gambetta text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#1c130c] mb-4">
            {contractReview.title}
          </h2>
          <p className="font-general text-[15px] sm:text-[16px] text-[#1c130c]/70 leading-relaxed">
            {contractReview.desc}
          </p>
        </motion.div>

        {/* Contract Review Container */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 1.1, ease: framerEase }}
          className="bg-[#ffffff] border border-[#1c130c]/10 rounded-[3px] p-6 sm:p-10 shadow-sm"
        >
          <div className="text-[11.5px] font-bold tracking-wider text-[#1c130c]/50 uppercase mb-4 font-general">
            {contractReview.clauseHeader}
          </div>

          {/* Interactive Clause Text with Marks */}
          <div className="font-gambetta text-[20px] sm:text-[24px] lg:text-[27px] font-normal leading-[1.5] text-[#1c130c] p-6 sm:p-8 bg-slate-50/70 border border-[#1c130c]/10 rounded-[3px] mb-8">
            12.2 Except for a party’s indemnification obligations, in no event shall either party’s aggregate liability{" "}
            <mark
              onMouseEnter={() => setActiveNoteId("note-1")}
              onClick={() => setActiveNoteId("note-1")}
              className={`cursor-pointer px-1 py-0.5 rounded transition-all ${
                activeNoteId === "note-1"
                  ? "bg-amber-200 text-[#1c130c] shadow-xs font-medium"
                  : "bg-amber-100/70 text-[#1c130c] hover:bg-amber-200"
              }`}
            >
              arising out of or related to¹
            </mark>{" "}
            this Agreement exceed the fees{" "}
            <mark
              onMouseEnter={() => setActiveNoteId("note-2")}
              onClick={() => setActiveNoteId("note-2")}
              className={`cursor-pointer px-1 py-0.5 rounded transition-all ${
                activeNoteId === "note-2"
                  ? "bg-amber-200 text-[#1c130c] shadow-xs font-medium"
                  : "bg-amber-100/70 text-[#1c130c] hover:bg-amber-200"
              }`}
            >
              paid or payable²
            </mark>{" "}
            in the twelve (12) months preceding{" "}
            <mark
              onMouseEnter={() => setActiveNoteId("note-3")}
              onClick={() => setActiveNoteId("note-3")}
              className={`cursor-pointer px-1 py-0.5 rounded transition-all ${
                activeNoteId === "note-3"
                  ? "bg-amber-200 text-[#1c130c] shadow-xs font-medium"
                  : "bg-amber-100/70 text-[#1c130c] hover:bg-amber-200"
              }`}
            >
              the first written notice of the claim³
            </mark>
            .
          </div>

          {/* 3 Lawyer Annotation Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {contractReview.notes.map((note) => {
              const isSelected = activeNoteId === note.id;
              return (
                <div
                  key={note.id}
                  onClick={() => setActiveNoteId(note.id)}
                  className={`p-5 rounded-[3px] border cursor-pointer transition-all ${
                    isSelected
                      ? "border-[#1c130c] bg-[#ffffff] shadow-md ring-1 ring-[#1c130c]/20"
                      : "border-[#1c130c]/10 bg-[#ffffff] hover:border-[#1c130c]/20"
                  }`}
                >
                  <div className="font-gambetta text-[17px] font-medium text-[#1c130c]">
                    {note.author}
                  </div>
                  <div className="text-[11.5px] font-semibold text-[#9a6a35] uppercase tracking-wider mb-2.5">
                    {note.role}
                  </div>
                  <p className="font-general text-[13.5px] leading-relaxed text-[#1c130c]/75">
                    {note.text}
                  </p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
