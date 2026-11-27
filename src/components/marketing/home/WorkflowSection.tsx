import React from "react";
import { Container } from "../common/Container";
import { SectionHeading } from "../common/SectionHeading";

const STEPS = [
  {
    step: "01",
    title: "Client Intake",
    description: "Record corporate or individual client profiles, conflicts, and engagement mandates.",
  },
  {
    step: "02",
    title: "Matter Creation",
    description: "Structure legal matters, assign lead counsel, associates, and set confidentiality levels.",
  },
  {
    step: "03",
    title: "Document Vault",
    description: "Upload pleadings, contracts, and evidentiary records into encrypted, tagged repositories.",
  },
  {
    step: "04",
    title: "Hearings & eCourts",
    description: "Track judicial CNR listings, cause lists, and calculate statutory limitation deadlines.",
  },
  {
    step: "05",
    title: "Team Execution",
    description: "Collaborate via internal discussions, task delegation, and research notes.",
  },
  {
    step: "06",
    title: "Client Visibility",
    description: "Share approved filings, order transcripts, and stage updates via the secure Client Portal.",
  },
];

export function WorkflowSection() {
  return (
    <section className="border-b border-[#DFE2DE] bg-[#FFFFFF] py-20 lg:py-24">
      <Container className="space-y-16">
        <SectionHeading
          kicker="03 / Connected Workflows"
          heading="From the first client conversation to the next court date."
          lead="Eliminate fragmented files, missed court calls, and manual follow-ups with an integrated matter lifecycle."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {STEPS.map((s) => (
            <div key={s.step} className="space-y-3 relative">
              <div className="text-[14px] font-bold text-[#163E63] border-b-2 border-[#163E63] pb-2 inline-block">
                {s.step}
              </div>
              <h4 className="font-serif text-[18px] font-medium text-[#10151B]">
                {s.title}
              </h4>
              <p className="text-[13px] leading-relaxed text-[#6C7379]">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
