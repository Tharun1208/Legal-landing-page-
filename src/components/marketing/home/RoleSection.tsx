import React from "react";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";
import { ShieldCheck, Award, Briefcase, GraduationCap, Users } from "lucide-react";

const ROLES = [
  {
    role: "Managing Partners",
    headline: "Complete firm oversight & operational health",
    description: "Monitor matter progress, revenue realization, client retention, and associate utilization across every practice group.",
    icon: Award,
  },
  {
    role: "Senior Advocates & Counsel",
    headline: "Focused trial preparation & case strategy",
    description: "Access synthesized pleadings, historical citations, court transcripts, and urgent cause-list appearances without administrative noise.",
    icon: ShieldCheck,
  },
  {
    role: "Associates & Advocates",
    headline: "Daily task orchestration & docket control",
    description: "Manage filing deadlines, draft submissions, client correspondences, and hearing attendances with real-time team notifications.",
    icon: Briefcase,
  },
  {
    role: "Interns & Legal Clerks",
    headline: "Structured research & document assembly",
    description: "Conduct citation lookups, upload case exhibits, track court registry statuses, and prepare briefs under supervisory review.",
    icon: GraduationCap,
  },
  {
    role: "Corporate & Individual Clients",
    headline: "Transparent dispute & advisory tracking",
    description: "View hearing outcomes, download certified filings, check upcoming appearances, and correspond directly with counsel.",
    icon: Users,
  },
];

export function RoleSection() {
  return (
    <section className="border-b border-[#DFE2DE] bg-[#FFFFFF] py-20 lg:py-24">
      <Container className="space-y-16">
        <SectionHeading
          kicker="05 / Role Alignment"
          heading="Designed for every role in your legal ecosystem."
          lead="Every stakeholder—from senior litigation partners to legal clerks and institutional clients—has an intentional, tailored interface."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ROLES.map((r, i) => {
            const Icon = r.icon;
            return (
              <div
                key={i}
                className="p-7 rounded-md border border-[#DFE2DE] bg-[#F7F7F4] space-y-3"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-white border border-[#DFE2DE] text-[#163E63]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="font-semibold text-[15px] text-[#10151B]">
                    {r.role}
                  </h4>
                </div>
                <div className="font-serif text-[17px] font-medium text-[#10151B]">
                  {r.headline}
                </div>
                <p className="text-[13px] leading-relaxed text-[#6C7379]">
                  {r.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
