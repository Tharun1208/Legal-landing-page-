"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/marketing/common/Container";

const framerEase = [0.22, 1, 0.36, 1] as const;

const LEDGER_STATES = [
  {
    invoice: "Invoice 0148",
    status: "GST ready",
    bars: ["40%", "62%", "48%", "78%", "100%"],
    note: "Books ready for your CA",
  },
  {
    invoice: "Invoice 0149",
    status: "Paid · UPI",
    bars: ["55%", "74%", "64%", "92%", "84%"],
    note: "Payment matched to invoice",
  },
  {
    invoice: "GSTR-1",
    status: "Reconciled",
    bars: ["48%", "82%", "70%", "88%", "96%"],
    note: "Monthly ledger exported",
  },
];

const VOICE_STATES = [
  {
    label: "Customer call",
    duration: "02:14",
    scale: [0.35, 0.7, 0.5, 0.9, 0.6, 0.8, 0.4, 0.95, 0.65, 0.45, 0.85, 0.55, 0.35, 0.75],
    note: "Notes saved after the call",
  },
  {
    label: "Kannada · EN",
    duration: "01:48",
    scale: [0.6, 0.45, 0.85, 0.55, 0.95, 0.5, 0.75, 0.4, 0.85, 0.65, 0.5, 0.9, 0.6, 0.45],
    note: "Translated to English summary",
  },
  {
    label: "Hindi · EN",
    duration: "03:06",
    scale: [0.45, 0.85, 0.6, 0.45, 0.75, 0.95, 0.55, 0.7, 0.45, 0.85, 0.6, 0.5, 0.8, 0.65],
    note: "Action items sent to team",
  },
];

function LedgersMiniPreview() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % LEDGER_STATES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const current = LEDGER_STATES[activeIdx];

  return (
    <div className="relative h-[210px] overflow-hidden border-b border-[#D8DDD9]">
      <div
        className="absolute -inset-2.5"
        style={{ background: "linear-gradient(135deg, #F1E6D6 0%, #E3CDAA 100%)" }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 300 210"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="#B48652" opacity=".25">
          <path d="M0 150 Q80 110 150 135 T300 90" />
          <path d="M0 175 Q80 135 150 160 T300 115" />
        </g>
      </svg>
      <span className="absolute right-3.5 top-3.5 z-[3] inline-flex items-center rounded-full border border-[#D8DDD9] bg-[#F6F5F0] px-2.5 py-[3px] text-[11px] font-medium text-[#B48652]">
        Coming soon
      </span>
      <div className="absolute left-[22px] top-11 z-[2] w-[178px] rounded-lg bg-white px-3 py-2.5 text-[11px] text-[#111820] shadow-[0_10px_24px_-8px_rgba(17,24,32,0.35)]">
        <div className="flex justify-between gap-2.5 py-[3px]">
          <AnimatePresence mode="wait">
            <motion.span
              key={current.invoice}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2, ease: framerEase }}
              className="text-[#657078]"
            >
              {current.invoice}
            </motion.span>
          </AnimatePresence>
          <AnimatePresence mode="wait">
            <motion.span
              key={current.status}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2, ease: framerEase }}
              className="font-semibold text-[#B48652]"
            >
              {current.status}
            </motion.span>
          </AnimatePresence>
        </div>
        <div className="mt-1.5 flex h-[58px] items-end gap-[5px]">
          {current.bars.map((h, i) => (
            <motion.i
              key={i}
              animate={{ height: h }}
              transition={{ duration: 0.45, delay: i * 0.04, ease: framerEase }}
              className={`flex-1 rounded-t-[3px] ${
                i === (activeIdx + 4) % 5 ? "bg-[#B48652]" : "bg-[#17324D]"
              }`}
            />
          ))}
        </div>
      </div>
      <div className="absolute bottom-[22px] right-5 z-[2] flex items-center gap-2 overflow-hidden rounded-lg bg-white px-[11px] py-2 text-[11px] text-[#111820] shadow-[0_10px_24px_-8px_rgba(17,24,32,0.35)]">
        <Check className="size-3.5 shrink-0 text-[#B48652]" strokeWidth={2.2} aria-hidden="true" />
        <AnimatePresence mode="wait">
          <motion.span
            key={activeIdx}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: framerEase }}
            className="whitespace-nowrap"
          >
            {current.note}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

function VoiceMiniPreview() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % VOICE_STATES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const current = VOICE_STATES[activeIdx];

  return (
    <div className="relative h-[210px] overflow-hidden border-b border-[#D8DDD9]">
      <div
        className="absolute -inset-2.5"
        style={{ background: "linear-gradient(135deg, #E8EFF3 0%, #C9D8E2 100%)" }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 300 210"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="#17324D" opacity=".14">
          <circle cx="60" cy="170" r="80" />
          <circle cx="60" cy="170" r="55" />
          <circle cx="60" cy="170" r="30" />
        </g>
      </svg>
      <span className="absolute right-3.5 top-3.5 z-[3] inline-flex items-center rounded-full border border-[#D8DDD9] bg-[#F6F5F0] px-2.5 py-[3px] text-[11px] font-medium text-[#B48652]">
        Coming soon
      </span>
      <div className="absolute left-[22px] top-11 z-[2] w-[184px] rounded-lg bg-white px-3 py-2.5 text-[11px] text-[#111820] shadow-[0_10px_24px_-8px_rgba(17,24,32,0.35)]">
        <div className="flex justify-between gap-2.5 py-[3px]">
          <AnimatePresence mode="wait">
            <motion.span
              key={current.label}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.2, ease: framerEase }}
            >
              {current.label}
            </motion.span>
          </AnimatePresence>
          <span className="font-mono text-[#657078]">{current.duration}</span>
        </div>
        <div className="mt-1.5 flex h-[34px] items-center gap-[3px]">
          {current.scale.map((factor, i) => (
            <motion.i
              key={i}
              animate={{ height: `${Math.round(factor * 100)}%` }}
              transition={{ duration: 0.4, delay: i * 0.025, ease: framerEase }}
              className={`w-[3px] rounded-xs ${i % 4 === 1 ? "bg-[#B48652]" : "bg-[#17324D]"}`}
            />
          ))}
        </div>
      </div>
      <div className="absolute bottom-[22px] right-5 z-[2] flex items-center gap-2 overflow-hidden rounded-lg bg-white px-[11px] py-2 text-[11px] text-[#111820] shadow-[0_10px_24px_-8px_rgba(17,24,32,0.35)]">
        <Check className="size-3.5 shrink-0 text-[#B48652]" strokeWidth={2.2} aria-hidden="true" />
        <AnimatePresence mode="wait">
          <motion.span
            key={activeIdx}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: framerEase }}
            className="whitespace-nowrap"
          >
            {current.note}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}

function NotifyFoot({ product }: { product: string }) {
  const [step, setStep] = useState<"idle" | "form" | "done">("idle");
  const [email, setEmail] = useState("");
  const [hasError, setHasError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step === "form") {
      inputRef.current?.focus();
    }
  }, [step]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setHasError(true);
      return;
    }
    setHasError(false);
    setStep("done");
  };

  if (step === "done") {
    return (
      <div className="flex h-10 items-center gap-2 text-[13px] font-semibold text-[#17324D]">
        <CheckCircle2 className="size-[18px] text-[#2E9E6B]" aria-hidden="true" />
        <span>You are on the list.</span>
      </div>
    );
  }

  if (step === "form") {
    return (
      <form className="flex gap-2" onSubmit={handleSubmit} noValidate>
        <input
          ref={inputRef}
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (hasError) setHasError(false);
          }}
          placeholder="Your work email"
          aria-label={`Email for Zobay ${product} updates`}
          className={`h-10 min-w-0 flex-1 rounded-lg border bg-[#F6F5F0] px-3 text-[13px] text-[#111820] outline-none transition-colors focus:border-[#17324D] focus:bg-white ${
            hasError ? "border-[#B3402A]" : "border-[#D8DDD9]"
          }`}
          required
        />
        <button
          type="submit"
          className="inline-flex h-10 items-center justify-center rounded-lg border border-[#17324D] bg-[#17324D] px-4 text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-px hover:bg-[#0F2538] cursor-pointer"
        >
          Notify me
        </button>
      </form>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setStep("form")}
      className="group/btn inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#D8DDD9] bg-white px-4 text-[13px] font-semibold text-[#111820] transition-all duration-200 hover:-translate-y-px hover:border-[#17324D] cursor-pointer"
    >
      <span>Notify me</span>
      <ArrowRight
        className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-[3px]"
        aria-hidden="true"
      />
    </button>
  );
}

const LEGAL_ROWS = [
  { caseNo: "WP 1042/26", time: "10:30", note: "Order synced · Court Hall 4" },
  { caseNo: "OS 218/25", time: "11:45", note: "Kannada order translated" },
  { caseNo: "Arb. 88/26", time: "02:15", note: "Client portal updated" },
];

function LegalMiniPreview() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % LEGAL_ROWS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-[210px] overflow-hidden border-b border-[#D8DDD9]">
      <div
        className="absolute -inset-2.5"
        style={{ background: "linear-gradient(135deg, #17324D 0%, #24496C 100%)" }}
      />
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 300 210"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="none" stroke="#fff" opacity=".12">
          <circle cx="250" cy="40" r="70" />
          <circle cx="250" cy="40" r="45" />
          <circle cx="250" cy="40" r="20" />
        </g>
      </svg>
      <span className="absolute right-3.5 top-3.5 z-[3] inline-flex items-center gap-1.5 rounded-full border border-[#D8DDD9] bg-white px-2.5 py-[3px] text-[11px] font-medium text-[#17324D]">
        <span className="relative h-1.5 w-1.5 rounded-full bg-[#2E9E6B]">
          <span className="absolute -inset-[3px] animate-ping rounded-full border border-[#2E9E6B]" />
        </span>
        You are here
      </span>

      <div className="absolute left-[22px] top-7 z-[2] w-[184px] rounded-lg bg-white px-3 py-2 text-[11px] text-[#111820] shadow-[0_10px_24px_-8px_rgba(17,24,32,0.35)]">
        <div className="mb-1 flex items-center justify-between text-[10px] uppercase tracking-[0.08em]">
          <span className="text-[#657078]">Cause list</span>
          <span className="font-semibold text-[#B48652]">eCourts live</span>
        </div>
        {LEGAL_ROWS.map((row, i) => {
          const isActive = i === activeIdx;
          return (
            <div
              key={row.caseNo}
              className={`flex items-center justify-between gap-2.5 rounded px-1.5 py-[2px] transition-colors duration-300 ${
                isActive ? "bg-[#E8EFF3] text-[#17324D]" : "text-[#111820]"
              }`}
            >
              <span className={isActive ? "font-medium" : ""}>{row.caseNo}</span>
              <b className="font-mono font-semibold text-[#17324D]">{row.time}</b>
            </div>
          );
        })}
      </div>

      <div className="absolute bottom-3.5 right-5 z-[2] flex items-center gap-2 overflow-hidden rounded-lg bg-white px-[11px] py-1.5 text-[11px] text-[#111820] shadow-[0_10px_24px_-8px_rgba(17,24,32,0.35)]">
        <Check className="size-3.5 shrink-0 text-[#B48652]" strokeWidth={2.2} aria-hidden="true" />
        <AnimatePresence mode="wait">
          <motion.span
            key={activeIdx}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: framerEase }}
            className="whitespace-nowrap"
          >
            {LEGAL_ROWS[activeIdx].note}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
function FamilyCard({ children }: { children: React.ReactNode }) {
  return (
    <article className="relative flex flex-col overflow-hidden rounded-[14px] border border-[#D8DDD9] bg-white">
      {children}
    </article>
  );
}

export function ZobayFamilySection() {
  return (
    <section id="zobay-family" className="relative overflow-hidden border-b border-[#D8DDD9] bg-[#F6F5F0] py-20 lg:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.75, ease: framerEase }}
          className="mx-auto mb-12 max-w-[680px] space-y-3 text-center sm:mb-14"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B48652]">
            The Zobay family
          </div>
          <h2 className="font-serif text-[32px] font-normal leading-[1.1] text-[#111820] sm:text-4xl lg:text-5xl">
            Zobay Legal is part of Zobay.
          </h2>
          <p className="text-sm leading-relaxed text-[#657078] sm:text-base">
            Zobay builds simple, AI-powered software for the way Indian businesses work. Zobay Legal is the first
            product for law firms, and more are on the way.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-[460px] grid-cols-1 gap-[22px] lg:max-w-[1120px] lg:grid-cols-3">
          {/* ZOBAY LEGAL */}
          <FamilyCard>
            <LegalMiniPreview />

            <div className="flex flex-1 flex-col px-6 pb-[22px]">
              <div className="relative z-[4] -mt-[26px] mb-3.5 grid size-[52px] place-items-center rounded-xl border border-[#D8DDD9] bg-white shadow-[0_6px_16px_-6px_rgba(17,24,32,0.25)]">
                <img
                  src="/images/zobay-logo.svg"
                  alt="Zobay Legal"
                  className="size-8 object-contain"
                />
              </div>
              <h3 className="font-serif text-2xl font-normal text-[#111820]">Zobay Legal</h3>
              <div className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#B48652]">
                For law firms and advocates
              </div>
              <p className="mt-2.5 mb-3.5 text-sm leading-[1.6] text-[#657078]">
                The AI workspace for law firms: cases, hearings, papers and clients in one place.
              </p>
              <ul className="mb-[18px] grid gap-2 p-0">
                <li className="flex items-center gap-[9px] text-[13px] text-[#111820]">
                  <Check className="size-[15px] shrink-0 text-[#B48652]" strokeWidth={2.4} aria-hidden="true" />
                  <span>Live eCourts hearing updates</span>
                </li>
                <li className="flex items-center gap-[9px] text-[13px] text-[#111820]">
                  <Check className="size-[15px] shrink-0 text-[#B48652]" strokeWidth={2.4} aria-hidden="true" />
                  <span>Scan and translate Kannada and Hindi papers</span>
                </li>
                <li className="flex items-center gap-[9px] text-[13px] text-[#111820]">
                  <Check className="size-[15px] shrink-0 text-[#B48652]" strokeWidth={2.4} aria-hidden="true" />
                  <span>One login for you and your clients</span>
                </li>
              </ul>
              <div className="mt-auto min-h-[62px] border-t border-[#D8DDD9] pt-4">
                <Link
                  href="/features"
                  className="group/btn inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-[#17324D] bg-[#17324D] px-4 text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-px hover:bg-[#0F2538]"
                >
                  <span>See features</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover/btn:translate-x-[3px]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </FamilyCard>

          {/* ZOBAY LEDGERS */}
          <FamilyCard>
            <LedgersMiniPreview />

            <div className="flex flex-1 flex-col px-6 pb-[22px]">
              <div className="relative z-[4] -mt-[26px] mb-3.5 grid size-[52px] place-items-center overflow-hidden rounded-xl border border-[#D8DDD9] bg-white shadow-[0_6px_16px_-6px_rgba(17,24,32,0.25)]">
                <img
                  src="/images/zobay-ledgers-logo-light.svg"
                  alt="Zobay Ledgers"
                  className="size-11 object-contain"
                />
              </div>
              <h3 className="font-serif text-2xl font-normal text-[#111820]">Zobay Ledgers</h3>
              <div className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#B48652]">
                Accounts and billing
              </div>
              <p className="mt-2.5 mb-3.5 text-sm leading-[1.6] text-[#657078]">
                Accounts and billing, made simple for Indian businesses.
              </p>
              <ul className="mb-[18px] grid gap-2 p-0">
                <li className="flex items-center gap-[9px] text-[13px] text-[#111820]">
                  <Check className="size-[15px] shrink-0 text-[#B48652]" strokeWidth={2.4} aria-hidden="true" />
                  <span>GST invoices in a few taps</span>
                </li>
                <li className="flex items-center gap-[9px] text-[13px] text-[#111820]">
                  <Check className="size-[15px] shrink-0 text-[#B48652]" strokeWidth={2.4} aria-hidden="true" />
                  <span>Payments and receipts in one view</span>
                </li>
                <li className="flex items-center gap-[9px] text-[13px] text-[#111820]">
                  <Check className="size-[15px] shrink-0 text-[#B48652]" strokeWidth={2.4} aria-hidden="true" />
                  <span>Reports your CA can use</span>
                </li>
              </ul>
              <div className="mt-auto min-h-[62px] border-t border-[#D8DDD9] pt-4">
                <NotifyFoot product="Ledgers" />
              </div>
            </div>
          </FamilyCard>

          {/* ZOBAY VOICE */}
          <FamilyCard>
            <VoiceMiniPreview />

            <div className="flex flex-1 flex-col px-6 pb-[22px]">
              <div className="relative z-[4] -mt-[26px] mb-3.5 grid size-[52px] place-items-center rounded-xl border border-[#D8DDD9] bg-white shadow-[0_6px_16px_-6px_rgba(17,24,32,0.25)]">
                <img
                  src="/images/zobay-voice-icon.svg"
                  alt="Zobay Voice"
                  className="size-8 object-contain"
                />
              </div>
              <h3 className="font-serif text-2xl font-normal text-[#111820]">Zobay Voice</h3>
              <div className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#B48652]">
                Calls and conversations
              </div>
              <p className="mt-2.5 mb-3.5 text-sm leading-[1.6] text-[#657078]">
                Voice tools that help your business talk to customers.
              </p>
              <ul className="mb-[18px] grid gap-2 p-0">
                <li className="flex items-center gap-[9px] text-[13px] text-[#111820]">
                  <Check className="size-[15px] shrink-0 text-[#B48652]" strokeWidth={2.4} aria-hidden="true" />
                  <span>Calls that write their own notes</span>
                </li>
                <li className="flex items-center gap-[9px] text-[13px] text-[#111820]">
                  <Check className="size-[15px] shrink-0 text-[#B48652]" strokeWidth={2.4} aria-hidden="true" />
                  <span>Works in Hindi, Kannada and English</span>
                </li>
                <li className="flex items-center gap-[9px] text-[13px] text-[#111820]">
                  <Check className="size-[15px] shrink-0 text-[#B48652]" strokeWidth={2.4} aria-hidden="true" />
                  <span>Every customer call, searchable</span>
                </li>
              </ul>
              <div className="mt-auto min-h-[62px] border-t border-[#D8DDD9] pt-4">
                <NotifyFoot product="Voice" />
              </div>
            </div>
          </FamilyCard>
        </div>
      </Container>
    </section>
  );
}
