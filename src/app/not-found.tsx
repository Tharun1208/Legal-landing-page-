import Link from "next/link";
import { ArrowLeft, ArrowRight, Scale } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex-1 flex items-center justify-center bg-[#F6F5F0] text-[#111820] py-24 sm:py-32 px-6 border-b border-[#D8DDD9] font-sans overflow-hidden">
      {/* Subtle radial glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_35%,rgba(180,134,82,0.08),transparent)]"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-xl w-full text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#D8DDD9] text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652] shadow-2xs">
          <Scale className="size-3.5 text-[#B48652]" aria-hidden="true" />
          <span>404 · Page Not Found</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-tight leading-[1.08] text-[#111820]">
          This record isn&apos;t in the docket.
        </h1>

        <p className="text-sm sm:text-base text-[#657078] leading-relaxed max-w-md mx-auto">
          The page you are looking for may have moved, or is being prepared for our upcoming release. Let&apos;s get you back to your workspace.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-[#17324D] hover:bg-[#10263B] text-white text-sm font-semibold shadow-sm transition-all group"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/features"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md bg-white border border-[#D8DDD9] hover:border-[#17324D] hover:bg-[#E8EFF3]/50 text-[#111820] text-sm font-medium transition-all group"
          >
            <span>Explore Features</span>
            <ArrowRight className="size-4 text-[#B48652] transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="pt-6 border-t border-[#D8DDD9] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-[#657078]">
          <Link href="/pricing" className="hover:text-[#111820] transition-colors">
            Pricing
          </Link>
          <span className="text-stone-300">·</span>
          <Link href="/resources" className="hover:text-[#111820] transition-colors">
            Resources
          </Link>
          <span className="text-stone-300">·</span>
          <Link href="/about" className="hover:text-[#111820] transition-colors">
            About Us
          </Link>
          <span className="text-stone-300">·</span>
          <Link href="/about#contact" className="hover:text-[#111820] transition-colors">
            Book a demo
          </Link>
        </div>
      </div>
    </section>
  );
}
