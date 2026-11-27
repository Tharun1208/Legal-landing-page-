import React from "react";
import { Container } from "../common/Container";
import { MarketingButton } from "../common/Button";
import { ImageContainer } from "../common/ImageContainer";

export function ClientPortalSection() {
  return (
    <section className="border-b border-[#DFE2DE] bg-[#F7F7F4] py-20 lg:py-24">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left: Product Information */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#6C7379]">
              04 / Client Portal Experience
            </div>

            <h2 className="font-serif text-[34px] sm:text-[44px] font-medium leading-[1.05] tracking-tight text-[#10151B]">
              Keep clients informed without losing control.
            </h2>

            <p className="text-[16px] sm:text-[17px] leading-relaxed text-[#454D54]">
              Give your clients direct, self-service access to authorized matter updates, shared court orders, hearing schedules, and billing records—while keeping internal lawyer notes and draft pleadings strictly confidential.
            </p>

            <ul className="space-y-2.5 text-[14px] text-[#6C7379]">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#163E63]" />
                <span>Matter status updates without disruptive phone calls</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#163E63]" />
                <span>Controlled document viewing based on advocate permissions</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#163E63]" />
                <span>Dedicated client login separate from the internal firm workspace</span>
              </li>
            </ul>

            <div className="pt-2">
              <MarketingButton variant="blue" href="/client-portal/login">
                View the client portal
              </MarketingButton>
            </div>
          </div>

          {/* Right: Client Portal Preview (16:10) */}
          <div className="lg:col-span-6">
            <ImageContainer
              src="/images/product/client-portal.webp"
              alt="Zobay Legal Client Portal preview"
              aspectRatio="16/10"
              fallback={
                <div className="w-full h-full bg-[#FFFFFF] p-6 flex flex-col justify-between text-[#10151B]">
                  <div className="flex items-center justify-between border-b border-[#DFE2DE] pb-3 text-xs">
                    <span className="font-bold text-[#163E63]">Client Portal · Litigant View</span>
                    <span className="text-emerald-700 font-medium">● Secure Portal</span>
                  </div>
                  <div className="space-y-3 my-auto">
                    <div className="text-sm font-semibold text-[#10151B]">Aarav Metals v. State of Karnataka</div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-[#EEF0ED] p-3 rounded text-left">
                        <div className="text-[11px] text-[#6C7379]">Next Hearing</div>
                        <div className="text-sm font-bold text-[#10151B]">30 Nov 2026</div>
                        <div className="text-[10px] text-[#6C7379]">High Court Hall 14</div>
                      </div>
                      <div className="bg-[#EEF0ED] p-3 rounded text-left">
                        <div className="text-[11px] text-[#6C7379]">Shared Documents</div>
                        <div className="text-sm font-bold text-[#10151B]">12 Records</div>
                        <div className="text-[10px] text-[#6C7379]">Last updated today</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-[11px] text-[#6C7379] pt-2 border-t border-[#DFE2DE]">
                    Assigned Lead Advocate: Adv. Priya Sharma
                  </div>
                </div>
              }
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
