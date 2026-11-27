import React from "react";
import Link from "next/link";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { Briefcase, Users, Calendar, FileText, Scale, MessageSquare, ArrowRight } from "lucide-react";

const CAPABILITIES = [
  {
    number: "01",
    title: "Matters and Cases",
    description: "Organize complete case matters with team assignments, procedural history, CNR references, and active stages.",
    points: ["Hierarchical case structure", "Restricted matter privacy", "Procedural milestone tracking"],
    icon: Briefcase,
    href: "/platform#matters",
  },
  {
    number: "02",
    title: "Clients and Relationships",
    description: "Centralize corporate and individual client records, dispute histories, billing engagements, and contact directories.",
    points: ["Single client view", "Linked case matters", "Controlled portal access"],
    icon: Users,
    href: "/platform#clients",
  },
  {
    number: "03",
    title: "Hearings and Deadlines",
    description: "Stay ahead of high-stakes court dates, cause list appearances, statutory limitation deadlines, and task queues.",
    points: ["Judicial calendar sync", "Lawyer workload view", "Statutory deadline alerts"],
    icon: Calendar,
    href: "/platform#hearings",
  },
  {
    number: "04",
    title: "Documents and Legal Intelligence",
    description: "Secure matter document vaults with search, OCR text normalization, verified PDF extractions, and bilingual support.",
    points: ["Privileged document storage", "Search & legal extraction", "Strict confidentiality control"],
    icon: FileText,
    href: "/platform#documents",
  },
  {
    number: "05",
    title: "eCourts & Legal Updates",
    description: "Direct CNR linkage to track status transitions, interim orders, and daily cause lists across High Courts and District Courts.",
    points: ["CNR case binding", "Historical case orders", "Verified judicial registry data"],
    icon: Scale,
    href: "/platform#ecourts",
  },
  {
    number: "06",
    title: "Firm Operations & Communication",
    description: "Direct team messaging, client communications, expense tracking, and GST-compliant invoicing workflows.",
    points: ["Encrypted direct messaging", "Disbursement & expense logging", "Multi-role practice governance"],
    icon: MessageSquare,
    href: "/platform#operations",
  },
];

export function PlatformOverview() {
  return (
    <section className="border-b border-[#DFE2DE] bg-[#F7F7F4] py-20 lg:py-24">
      <Container className="space-y-16">
        <SectionHeading
          kicker="02 / Platform Capabilities"
          heading="One workspace. Every important part of your practice."
          lead="Purpose-built for Indian advocates and law firms to reduce context switching and focus on substantive legal craft."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((cap) => {
            const Icon = cap.icon;
            return (
              <div
                key={cap.number}
                className="bg-[#FFFFFF] border border-[#DFE2DE] p-7 rounded-md flex flex-col justify-between hover:border-[#163E63] transition-colors group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-bold text-[#6C7379] tracking-wider uppercase">
                      {cap.number}
                    </span>
                    <Icon className="h-5 w-5 text-[#163E63]" />
                  </div>

                  <h3 className="font-serif text-[22px] font-medium text-[#10151B] leading-snug">
                    {cap.title}
                  </h3>

                  <p className="text-[14px] leading-relaxed text-[#454D54]">
                    {cap.description}
                  </p>

                  <ul className="space-y-1.5 pt-2 text-[13px] text-[#6C7379]">
                    {cap.points.map((pt, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#163E63]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 border-t border-[#DFE2DE]">
                  <Link
                    href={cap.href}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#163E63] group-hover:text-[#10151B] transition-colors"
                  >
                    <span>Explore capability</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
