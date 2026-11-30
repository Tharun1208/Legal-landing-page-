"use client";

import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown, Clock3, Download, Link2, Lock, RefreshCw, Send, ShieldCheck } from "lucide-react";
import { cn } from "@/utils/cn";

const EASE = [0.22, 1, 0.36, 1] as const;

export interface FaqShownItem {
  id: string;
  question: string;
  answer: string;
  /** Optional "learn more" link shown under the answer. */
  link?: { label: string; href: string };
  preview?: React.ReactNode;
}

export interface FaqShownProps {
  eyebrow?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  items?: FaqShownItem[];
  defaultActiveId?: string;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/*                        Virtual Cursor & Click Animation                    */
/* -------------------------------------------------------------------------- */

function VirtualCursorClick() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 44, y: 34 }}
      animate={{
        opacity: [0, 1, 1, 1, 0],
        x: [44, 12, 3, 3, 14],
        y: [34, 10, 2, 2, -6],
        scale: [1, 1, 0.84, 1, 1],
      }}
      transition={{
        duration: 2.2,
        times: [0, 0.35, 0.65, 0.75, 1],
        ease: "easeInOut",
      }}
      className="pointer-events-none absolute -bottom-1 right-2 z-30 flex items-center justify-center select-none"
    >
      {/* Click ripple animation wave */}
      <motion.span
        initial={{ scale: 0.3, opacity: 0 }}
        animate={{
          scale: [0.3, 2.2],
          opacity: [0, 0.85, 0],
        }}
        transition={{
          delay: 1.4,
          duration: 0.55,
          ease: "easeOut",
        }}
        className="absolute -top-1 -left-1 size-6 rounded-full border border-stone-800 bg-[#B48652]/30 pointer-events-none"
      />

      {/* Modern OS Pointer Cursor SVG */}
      <svg
        width="19"
        height="19"
        viewBox="0 0 24 24"
        fill="none"
        className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]"
      >
        <path
          d="M4.5 3L11.5 21L14.8 13.8L22 10.5L4.5 3Z"
          fill="#111820"
          stroke="#FFFFFF"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
      </svg>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*                             Preview primitives                             */
/* -------------------------------------------------------------------------- */

function PreviewFrame({
  crumb,
  initials,
  children,
}: {
  crumb: string[];
  initials: string;
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-black/5 bg-white shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between border-b border-stone-100 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-1.5 text-[11px] text-stone-400">
          {crumb.map((part, i) => (
            <React.Fragment key={part}>
              {i > 0 && <span className="text-stone-300">/</span>}
              <span
                className={cn(
                  "truncate",
                  i === crumb.length - 1 && "font-medium text-stone-700",
                )}
              >
                {part}
              </span>
            </React.Fragment>
          ))}
        </div>
        <span className="ml-3 flex size-6 shrink-0 items-center justify-center rounded-full bg-stone-200 text-[9px] font-semibold text-stone-500">
          {initials}
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

function Field({
  label,
  value,
  className,
}: {
  label?: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      {label && (
        <div className="mb-1 text-[10px] font-medium text-stone-400">{label}</div>
      )}
      <div className="truncate rounded-md border border-[#D8DDD9] bg-stone-50 px-2.5 py-1.5 text-[11px] text-stone-600">
        {value}
      </div>
    </div>
  );
}

function HighlightButton({
  children,
  doneText,
  className,
  active = true,
  onSuccess,
}: {
  children: React.ReactNode;
  doneText?: string;
  className?: string;
  active?: boolean;
  onSuccess?: () => void;
}) {
  const [clicked, setClicked] = useState(false);

  useEffect(() => {
    setClicked(false);
    if (!active) return;
    const timer = setTimeout(() => {
      setClicked(true);
      onSuccess?.();
    }, 1450);
    return () => clearTimeout(timer);
  }, [active, onSuccess]);

  const handleClick = () => {
    setClicked(true);
    onSuccess?.();
  };

  return (
    <div className="relative inline-block select-none">
      <motion.button
        type="button"
        onClick={handleClick}
        animate={{
          scale: clicked ? [0.96, 1.04, 1] : 1,
        }}
        transition={{ duration: 0.25 }}
        className={cn(
          "relative inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-medium transition-all duration-300 shadow-xs cursor-pointer overflow-hidden",
          clicked
            ? "bg-emerald-700 text-white ring-4 ring-emerald-500/30 shadow-emerald-700/25"
            : "bg-[#111820] text-white ring-2 ring-[#b07c42]/70 ring-offset-2 ring-offset-white hover:bg-[#10263B]",
          className,
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {clicked && doneText ? (
            <motion.span
              key="done"
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="inline-flex items-center gap-1 font-semibold"
            >
              <Check className="size-3 stroke-[3]" />
              <span>{doneText}</span>
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5"
            >
              {children}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Virtual OS Cursor & Click Animation */}
      {active && !clicked && <VirtualCursorClick />}
    </div>
  );
}

function SuccessToast({
  title,
  message,
}: {
  title: string;
  message: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="mt-3 flex items-center gap-2.5 rounded-lg border border-emerald-300 bg-emerald-50/95 px-3 py-2 text-emerald-900 shadow-[0_4px_14px_rgba(16,185,129,0.15)] relative overflow-hidden"
    >
      <motion.div
        initial={{ left: "-60%" }}
        animate={{ left: "160%" }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
        className="absolute top-0 w-20 h-full bg-linear-to-r from-transparent via-white/70 to-transparent pointer-events-none"
      />
      <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white shadow-xs">
        <Check className="size-2.5 stroke-[3.5]" />
      </span>
      <div className="min-w-0">
        <div className="text-[11px] font-semibold leading-tight text-emerald-950">
          {title}
        </div>
        <div className="text-[9px] leading-tight text-emerald-700 mt-0.5">
          {message}
        </div>
      </div>
    </motion.div>
  );
}

function MemberRow({ initials, name, role }: { initials: string; name: string; role: string }) {
  return (
    <div className="flex items-center justify-between border-b border-stone-100 py-2 last:border-b-0">
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-full bg-stone-100 text-[9px] font-semibold text-stone-500">
          {initials}
        </span>
        <span className="text-[11.5px] font-medium text-stone-700">{name}</span>
      </div>
      <span className="text-[11px] text-stone-400">{role}</span>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Mock screens                                 */
/* -------------------------------------------------------------------------- */

function TrialPreview({ active = true }: { active?: boolean }) {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <PreviewFrame crumb={["Zobay", "Onboarding"]} initials="PS">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <div className="text-[13px] font-semibold text-[#111820]">
            Create your firm workspace
          </div>
          <div className="mt-0.5 text-[10.5px] text-stone-400">
            14-day free trial · no card required
          </div>
        </div>
        <span className={cn(
          "rounded-full border px-2 py-0.5 text-[9px] font-semibold transition-colors duration-300",
          isSuccess
            ? "border-emerald-300 bg-emerald-100 text-emerald-800"
            : "border-emerald-200 bg-emerald-50 text-emerald-700"
        )}>
          {isSuccess ? "Active Workspace" : "Trial"}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <Field label="Firm name" value="Zobay & Associates" />
        <Field label="Primary court" value="High Court of Delhi" />
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-[10.5px] text-stone-400">
          {isSuccess ? "1 of 10 seats active" : "0 of 10 seats used"}
        </span>
        <HighlightButton
          active={active}
          doneText="Workspace created!"
          onSuccess={() => setIsSuccess(true)}
        >
          Start free workspace
          <span aria-hidden="true">→</span>
        </HighlightButton>
      </div>

      <AnimatePresence>
        {isSuccess && (
          <SuccessToast
            title="Chamber workspace ready"
            message="14-day free trial active · 10 team seats unlocked"
          />
        )}
      </AnimatePresence>
    </PreviewFrame>
  );
}

function MembersPreview({ active = true }: { active?: boolean }) {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <PreviewFrame crumb={["Zobay", "Settings", "Members"]} initials="PS">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="text-[13px] font-semibold text-[#111820]">Invite people</div>
          <div className="mt-0.5 text-[10.5px] text-stone-400">
            {isSuccess ? "8 of 10 seats used" : "6 of 10 seats used"}
          </div>
        </div>
        {isSuccess && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
            <Check className="size-2.5 stroke-[3]" />
            Invited
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-[#D8DDD9] bg-stone-50 px-2 py-1.5">
          <span className="truncate text-[11px] text-stone-600">arjun@zobay.legal</span>
          <span className="truncate text-[11px] text-stone-500">counsel@zobay.legal</span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-md border border-[#D8DDD9] px-2 py-1.5 text-[11px] text-stone-500">
          Member
          <ChevronDown className="size-3" aria-hidden="true" />
        </span>
        <HighlightButton
          active={active}
          doneText="Invites sent!"
          onSuccess={() => setIsSuccess(true)}
        >
          <Send className="size-3" aria-hidden="true" />
          Send invites
        </HighlightButton>
      </div>

      <div className="mt-3 border-t border-stone-100 pt-1">
        <MemberRow initials="PS" name="Priya Sharma" role="Owner" />
        <MemberRow initials="AM" name="Arjun Mehta" role="Admin" />
        <MemberRow initials="RK" name="R. Kumar" role="Member" />
      </div>

      <AnimatePresence>
        {isSuccess && (
          <SuccessToast
            title="Invitations dispatched"
            message="2 team invites sent via email with single sign-on access"
          />
        )}
      </AnimatePresence>
    </PreviewFrame>
  );
}

function EcourtsPreview({ active = true }: { active?: boolean }) {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <PreviewFrame crumb={["Zobay", "Matters", "Aarav v. State"]} initials="PS">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <div className="text-[13px] font-semibold text-[#111820]">Aarav v. State</div>
          <div className="mt-0.5 font-mono text-[10px] text-stone-400">
            CNR · KAR-HC-2026-0042
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">
          <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
          {isSuccess ? "Synced just now" : "Synced 4 min ago"}
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center justify-between rounded-md border border-[#D8DDD9] bg-stone-50 px-2.5 py-1.5">
          <span className="text-[11px] text-stone-500">Next hearing</span>
          <span className="text-[11px] font-medium text-[#111820]">30 Oct · Court Hall 4</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-[#D8DDD9] bg-stone-50 px-2.5 py-1.5">
          <span className="text-[11px] text-stone-500">Daily cause list</span>
          <span className="text-[11px] font-medium text-[#111820]">Refreshed 10:40 AM</span>
        </div>
        <div className="flex items-center justify-between rounded-md border border-[#D8DDD9] bg-stone-50 px-2.5 py-1.5">
          <span className="text-[11px] text-stone-500">Interim order</span>
          <span className="text-[11px] font-medium text-[#111820]">Uploaded 10:38 AM</span>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-3">
        <div className="flex items-center gap-1.5 text-[10px] text-stone-400">
          <Link2 className="size-3" aria-hidden="true" />
          Updates flow straight into matter timeline.
        </div>
        <HighlightButton
          active={active}
          doneText="Cause list synced!"
          onSuccess={() => setIsSuccess(true)}
        >
          <RefreshCw className="size-3" aria-hidden="true" />
          Sync eCourts
        </HighlightButton>
      </div>

      <AnimatePresence>
        {isSuccess && (
          <SuccessToast
            title="Cause list refreshed"
            message="Court Hall 4 listing verified · High Court of Karnataka"
          />
        )}
      </AnimatePresence>
    </PreviewFrame>
  );
}

function PortalPreview({ active = true }: { active?: boolean }) {
  const [isSuccess, setIsSuccess] = useState(false);

  const rows = [
    { label: "Hearing dates & stage", visible: true },
    { label: "Shared court orders", visible: true },
    { label: "Your approved documents", visible: true },
    { label: "Internal notes & drafts", visible: false },
  ];

  return (
    <PreviewFrame crumb={["Zobay", "Client Portal", "Aarav Infrastructure"]} initials="AI">
      <div className="mb-3">
        <div className="text-[13px] font-semibold text-[#111820]">What your client sees</div>
        <div className="mt-0.5 text-[10.5px] text-stone-400">
          Aarav Infrastructure Ltd. · Portal access
        </div>
      </div>

      <div className="space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-md border border-[#D8DDD9] bg-stone-50 px-2.5 py-1.5"
          >
            <span className="text-[11px] text-stone-600">{row.label}</span>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold",
                row.visible
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-rose-50 text-rose-600",
              )}
            >
              {row.visible ? (
                <Check className="size-2.5" aria-hidden="true" />
              ) : (
                <Lock className="size-2.5" aria-hidden="true" />
              )}
              {row.visible ? "Visible" : "Hidden"}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-3">
        <div className="flex items-center gap-1.5 text-[10px] text-stone-400">
          <ShieldCheck className="size-3" aria-hidden="true" />
          Internal drafts never leave firm.
        </div>
        <HighlightButton
          active={active}
          doneText="Portal link active"
          onSuccess={() => setIsSuccess(true)}
        >
          Share client portal
        </HighlightButton>
      </div>

      <AnimatePresence>
        {isSuccess && (
          <SuccessToast
            title="Client portal link verified"
            message="Authenticated view active for Aarav Infrastructure Ltd."
          />
        )}
      </AnimatePresence>
    </PreviewFrame>
  );
}

const MINI_PLANS = [
  { name: "Starter", price: "₹2,499", note: "Matters, clients, hearings", active: false },
  { name: "Professional", price: "₹4,999", note: "eCourts sync + OCR", active: true },
  { name: "Enterprise", price: "Custom", note: "Multi-office governance", active: false },
];

function PricingPreview({ active = true }: { active?: boolean }) {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <PreviewFrame crumb={["Zobay", "Billing", "Plans"]} initials="PS">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-[13px] font-semibold text-[#111820]">Choose a plan</div>
        <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[9px] font-semibold text-stone-500">
          Billed per user
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {MINI_PLANS.map((plan) => (
          <div
            key={plan.name}
            className={cn(
              "rounded-md border p-2.5 transition-all duration-300",
              plan.active
                ? "border-[#111820] bg-[#111820] text-white shadow-sm"
                : "border-[#D8DDD9] bg-stone-50 text-[#111820]",
            )}
          >
            <div className="text-[10px] font-semibold">{plan.name}</div>
            <div className="mt-1 text-[13px] font-semibold">{plan.price}</div>
            <div
              className={cn(
                "mt-1.5 text-[9px] leading-snug",
                plan.active ? "text-white/60" : "text-stone-500",
              )}
            >
              {plan.note}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-3">
        <span className="text-[10px] text-stone-400">Annual billing saves 20%</span>
        <HighlightButton
          active={active}
          doneText="Plan confirmed"
          onSuccess={() => setIsSuccess(true)}
        >
          Choose Professional
        </HighlightButton>
      </div>

      <AnimatePresence>
        {isSuccess && (
          <SuccessToast
            title="Professional plan confirmed"
            message="All eCourts sync, OCR tools, and team access features enabled"
          />
        )}
      </AnimatePresence>
    </PreviewFrame>
  );
}

function ExportPreview({ active = true }: { active?: boolean }) {
  const [isSuccess, setIsSuccess] = useState(false);

  const rows = [
    { label: "Matters & case history", format: "CSV" },
    { label: "Clients & contacts", format: "CSV" },
    { label: "Documents & orders", format: "ZIP" },
  ];

  return (
    <PreviewFrame crumb={["Zobay", "Settings", "Data"]} initials="PS">
      <div className="mb-3">
        <div className="text-[13px] font-semibold text-[#111820]">Data &amp; export</div>
        <div className="mt-0.5 text-[10.5px] text-stone-400">
          Your firm owns its data, always.
        </div>
      </div>

      <div className="space-y-1.5">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-md border border-[#D8DDD9] bg-stone-50 px-2.5 py-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="rounded bg-white px-1.5 py-0.5 text-[9px] font-semibold text-stone-500 ring-1 ring-stone-200">
                {row.format}
              </span>
              <span className="text-[11px] text-stone-600">{row.label}</span>
            </div>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-stone-500">
              Ready
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-stone-100 pt-3">
        <div className="flex items-center gap-1.5 text-[10px] text-stone-400">
          <ShieldCheck className="size-3" aria-hidden="true" />
          Hosted in India · encrypted at rest.
        </div>
        <HighlightButton
          active={active}
          doneText="ZIP ready!"
          onSuccess={() => setIsSuccess(true)}
        >
          <Download className="size-3" aria-hidden="true" />
          Export all data
        </HighlightButton>
      </div>

      <AnimatePresence>
        {isSuccess && (
          <SuccessToast
            title="Download started"
            message="Encrypted ZIP archive generated and dispatched to your browser"
          />
        )}
      </AnimatePresence>
    </PreviewFrame>
  );
}

function renderScreen(id: string, active: boolean) {
  switch (id) {
    case "trial":
      return <TrialPreview active={active} />;
    case "invite":
      return <MembersPreview active={active} />;
    case "ecourts":
      return <EcourtsPreview active={active} />;
    case "portal":
      return <PortalPreview active={active} />;
    case "pricing":
      return <PricingPreview active={active} />;
    case "export":
      return <ExportPreview active={active} />;
    default:
      return <TrialPreview active={active} />;
  }
}

/* -------------------------------------------------------------------------- */
/*                                Default data                                */
/* -------------------------------------------------------------------------- */

const DEFAULT_ITEMS: FaqShownItem[] = [
  {
    id: "trial",
    question: "Can I try it before I pay?",
    answer:
      "Yes. Every plan starts with a 14-day free trial — no credit card, no sales call. Create your workspace, add a matter, and invite the team. Keep going only if it fits how your firm works.",
    link: { label: "Compare plans", href: "/pricing" },
  },
  {
    id: "invite",
    question: "How do I invite my team?",
    answer:
      "Go to Settings, then Members, and paste their emails or share an invite link. Choose a role — Owner, Admin, or Member — and you only pay for the people who accept.",
    link: { label: "Team & permissions", href: "/platform" },
  },
  {
    id: "ecourts",
    question: "How does eCourts sync work?",
    answer:
      "Link a matter to its CNR number once. Zobay Legal then pulls cause lists, listing changes, hearing dates, and uploaded orders into the matter timeline automatically, so nobody checks five portals every morning.",
    link: { label: "eCourts sync", href: "/platform" },
  },
  {
    id: "portal",
    question: "Can clients see our internal notes?",
    answer:
      "No. The Client Portal is a separate, authenticated view showing only the matters, hearings, and documents you explicitly share. Drafts, internal notes, and matter discussions stay inside the firm workspace.",
    link: { label: "Client portal", href: "/platform" },
  },
  {
    id: "pricing",
    question: "How does pricing work?",
    answer:
      "Plans are billed per user, per month, with an annual option that saves 20%. Starter covers matters, clients, hearings, and documents; Professional adds eCourts sync, OCR intelligence, and team permissions.",
    link: { label: "See pricing", href: "/pricing" },
  },
  {
    id: "export",
    question: "Can I export my data?",
    answer:
      "Anytime. Export matters, clients, and documents from Settings → Data. Data is hosted in India, encrypted at rest, and every access is written to an immutable audit log.",
    link: { label: "Data & security", href: "/company#security" },
  },
];

/* -------------------------------------------------------------------------- */
/*                                   Block                                    */
/* -------------------------------------------------------------------------- */

export function FaqShown({
  eyebrow,
  title = "Answers you can see.",
  titleMuted = "Shown in the app.",
  description = "Pick a question to see where it happens in the app, and what to press.",
  items = DEFAULT_ITEMS,
  defaultActiveId = DEFAULT_ITEMS[0]?.id,
  className,
}: FaqShownProps) {
  const [activeId, setActiveId] = useState<string | undefined>(defaultActiveId);
  const reduce = useReducedMotion();

  const activeItem = items.find((item) => item.id === activeId) ?? items[0];

  const handleSelect = (id: string) => {
    setActiveId(id);
  };

  return (
    <section
      id="faq"
      className={cn("bg-[#F6F5F0] py-20 lg:py-24 border-b border-[#D8DDD9] font-sans", className)}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-lg border border-[#D8DDD9] bg-white px-6 py-10 shadow-sm sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Left: heading + question list */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              {eyebrow ? (
                <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B48652]">
                  {eyebrow}
                </div>
              ) : null}

              <h2 className="max-w-md text-[30px] font-semibold leading-[1.12] tracking-[-0.03em] text-[#111820] sm:text-[38px]">
                {title}
                <span className="mt-1 block text-[#657078]">{titleMuted}</span>
              </h2>

              <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-[#657078]">
                {description}
              </p>

              <div className="mt-8 space-y-0">
                {items.map((item, index) => {
                  const isActive = activeItem?.id === item.id;
                  return (
                    <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "group relative flex w-full items-center gap-4 border-b border-[#D8DDD9] py-3.5 pl-4 pr-1 text-left transition-colors duration-200 sm:py-4 cursor-pointer",
                        isActive ? "bg-[#F6F5F0]" : "hover:bg-[#F6F5F0]/60",
                      )}
                    >
                      {/* Active indicator bar with countdown progress */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute left-0 top-0 bottom-0 w-[2.5px] rounded-full bg-[#B48652] transition-all duration-300",
                          isActive ? "opacity-100" : "opacity-0",
                        )}
                      />
                      <span
                        className={cn(
                          "w-6 shrink-0 text-[11px] font-medium tabular-nums transition-colors",
                          isActive ? "text-[#B48652]" : "text-[#657078]/60",
                        )}
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "text-[14px] leading-snug transition-colors sm:text-[15px]",
                          isActive
                            ? "font-semibold text-[#111820]"
                            : "text-[#657078] group-hover:text-[#111820]",
                        )}
                      >
                        {item.question}
                      </span>
                    </button>
                    {isActive && (
                      <div className="lg:hidden border-b border-[#D8DDD9] bg-[#F6F5F0]/70 px-4 py-4 text-left space-y-3">
                        <div>
                          {item.preview ? item.preview : renderScreen(item.id, true)}
                        </div>
                        <p className="text-[13px] leading-relaxed text-[#657078]">
                          {item.answer}
                        </p>
                        {item.link && (
                          <a
                            href={item.link.href}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#17324D] underline decoration-[#17324D]/30 underline-offset-4 hover:text-[#B48652]"
                          >
                            {item.link.label}
                            <ArrowUpRight className="size-3.5" />
                          </a>
                        )}
                      </div>
                    )}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Right: live app preview with micro mouse animation + answer */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
              className="hidden lg:block min-w-0"
            >
              <div aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeItem?.id}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.32, ease: EASE }}
                  >
                    {activeItem?.preview ? (
                      activeItem.preview
                    ) : (
                      renderScreen(activeItem?.id ?? "trial", true)
                    )}

                    <div className="mt-6">
                      <h3 className="text-[14px] font-semibold text-[#111820] sm:text-[15px]">
                        {activeItem?.question}
                      </h3>
                      <p className="mt-2 max-w-lg text-[12.5px] leading-relaxed text-[#657078] sm:text-[13px]">
                        {activeItem?.answer}
                      </p>
                      {activeItem?.link && (
                        <a
                          href={activeItem.link.href}
                          className="group/link mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#17324D] underline decoration-[#17324D]/30 underline-offset-4 transition-colors hover:text-[#B48652] hover:decoration-[#B48652]/50"
                        >
                          {activeItem.link.label}
                          <ArrowUpRight
                            className="size-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FaqShown;
