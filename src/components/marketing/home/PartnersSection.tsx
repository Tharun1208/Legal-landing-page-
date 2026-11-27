"use client";

import React from "react";
import { motion } from "framer-motion";
import { ELLERY_CONTENT } from "../content/elleryContent";

export function PartnersSection() {
  const { partners } = ELLERY_CONTENT;
  const framerEase = [0.22, 1, 0.36, 1] as const;

  return (
    <section id="partners" className="py-20 lg:py-28 bg-[#ffffff] border-b border-[#1c130c]/10">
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
            Senior Counsel
          </div>
          <h2 className="font-gambetta text-[36px] sm:text-[46px] lg:text-[52px] font-normal leading-[1.08] tracking-[-0.03em] text-[#1c130c] mb-4">
            The partner you hire is the one you get.
          </h2>
          <p className="font-general text-[15px] sm:text-[16px] text-[#1c130c]/70 leading-relaxed">
            No handoffs to unbilled associates. A partner leads every matter and remains your first point of contact.
          </p>
        </motion.div>

        {/* 3 Partner Cards with Staggered Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {partners.roster.map((partner, idx) => (
            <motion.div
              key={partner.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.1 * idx, duration: 1.1, ease: framerEase }}
              className="bg-[#ffffff] border border-[#1c130c]/10 rounded-[3px] overflow-hidden shadow-sm hover:shadow-md hover:border-[#1c130c]/20 transition-all flex flex-col group"
            >
              {/* Photo */}
              <div className="relative aspect-[4/5] overflow-hidden bg-slate-100">
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-gambetta text-[22px] font-normal text-[#1c130c] mb-1">
                    {partner.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#9a6a35] mb-3 font-general">
                    {partner.focus}
                  </div>
                  <p className="font-general text-[13.5px] leading-relaxed text-[#1c130c]/75 mb-5">
                    {partner.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-[#1c130c]/60 font-general">
                  <span className="font-medium text-[#1c130c]">{partner.directPhone}</span>
                  <span>{partner.barYear}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
