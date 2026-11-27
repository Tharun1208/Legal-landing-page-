import React from "react";
import { Container } from "../common/Container";
import { MarketingButton } from "../common/Button";

export function FinalCTA() {
  return (
    <section className="bg-[#163E63] text-white py-20 lg:py-24">
      <Container>
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <div className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#E2EDF5]">
            Start Your Firm Workspace
          </div>

          <h2 className="font-serif text-[38px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.0] tracking-tight text-white">
            Bring your firm&apos;s work into one connected workspace.
          </h2>

          <p className="text-[17px] sm:text-[18px] leading-relaxed text-[#E2EDF5]/90 max-w-xl mx-auto">
            Organize active litigation, track judicial dates across Indian courts, and deliver transparent client service.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <MarketingButton variant="primary" href="/login?mode=signup" className="bg-white text-[#10151B] hover:bg-[#F7F7F4] border-white">
              Start free
            </MarketingButton>
            <MarketingButton variant="outline" href="/pricing#demo" className="text-white border-white/60 hover:border-white hover:text-white">
              Book a demo
            </MarketingButton>
          </div>

          <div className="text-[12px] text-[#E2EDF5]/70 pt-2">
            No credit card required · Instant firm setup · Verified data privacy
          </div>
        </div>
      </Container>
    </section>
  );
}
