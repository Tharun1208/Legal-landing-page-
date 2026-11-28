"use client";

import React from "react";

/* ─────────────────────────────────────────────────────────────
   SECTION 1: LEGAL TEMPLATES (6 Unique Handcrafted SVGs)
   ───────────────────────────────────────────────────────────── */

// 1. Master Retainer & Engagement Agreement
export function RetainerAgreementSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-ret" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="gold-ret" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#AA7C11" />
        </linearGradient>
        <linearGradient id="paper-ret" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#F8FAFC" />
        </linearGradient>
        <filter id="shadow-ret" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#000000" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Background with subtle grid lines */}
      <rect width="400" height="250" fill="url(#bg-ret)" />
      <g stroke="#334155" strokeWidth="0.5" opacity="0.3">
        <line x1="0" y1="50" x2="400" y2="50" />
        <line x1="0" y1="100" x2="400" y2="100" />
        <line x1="0" y1="150" x2="400" y2="150" />
        <line x1="0" y1="200" x2="400" y2="200" />
        <line x1="100" y1="0" x2="100" y2="250" />
        <line x1="200" y1="0" x2="200" y2="250" />
        <line x1="300" y1="0" x2="300" y2="250" />
      </g>

      {/* Main Retainer Agreement Document */}
      <g filter="url(#shadow-ret)">
        <rect x="75" y="25" width="250" height="200" rx="6" fill="url(#paper-ret)" stroke="#E2E8F0" strokeWidth="1.5" />
        
        {/* Document Header */}
        <rect x="95" y="42" width="70" height="5" rx="2" fill="#0F172A" />
        <rect x="95" y="52" width="120" height="3" rx="1.5" fill="#94A3B8" />
        
        {/* Decorative Scales of Justice Mini Icon in Header */}
        <circle cx="295" cy="48" r="14" fill="#FEF3C7" stroke="#D4AF37" strokeWidth="1" />
        <path d="M295 40v14M290 44h10M288 47l-3 4h6zM302 47l-3 4h6z" stroke="#B45309" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* Contract Clauses lines */}
        <g fill="#CBD5E1">
          <rect x="95" y="70" width="210" height="2.5" rx="1" />
          <rect x="95" y="77" width="195" height="2.5" rx="1" />
          <rect x="95" y="84" width="200" height="2.5" rx="1" />
          <rect x="95" y="91" width="170" height="2.5" rx="1" />

          {/* Section 1 Header */}
          <rect x="95" y="104" width="90" height="3.5" rx="1" fill="#475569" />
          <rect x="95" y="113" width="210" height="2.5" rx="1" />
          <rect x="95" y="120" width="180" height="2.5" rx="1" />

          {/* Section 2 Header */}
          <rect x="95" y="133" width="105" height="3.5" rx="1" fill="#475569" />
          <rect x="95" y="142" width="205" height="2.5" rx="1" />
          <rect x="95" y="149" width="160" height="2.5" rx="1" />
        </g>

        {/* Signature Box & Red Execution Stamp */}
        <rect x="95" y="168" width="100" height="36" rx="4" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1" />
        <text x="102" y="180" fontFamily="sans-serif" fontSize="7" fill="#64748B" fontWeight="600">CLIENT EXECUTION</text>
        <path d="M102 195c12-8 18 5 30-3 8-5 12 3 24-2" stroke="#1E40AF" strokeWidth="1.5" strokeLinecap="round" fill="none" />

        {/* Wax Seal / Certified Stamp */}
        <circle cx="265" cy="186" r="18" fill="url(#gold-ret)" />
        <circle cx="265" cy="186" r="15" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="2 2" />
        <text x="265" y="189" fontFamily="sans-serif" fontSize="6.5" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">VERIFIED</text>
        
        {/* Ribbon tails */}
        <path d="M257 200l-6 16 14-6 14 6-6-16" fill="#B45309" opacity="0.85" />
      </g>
    </svg>
  );
}

// 2. Standard Chamber Non-Disclosure & Privilege Agreement (NDA)
export function ChamberNdaSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-nda" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B132B" />
          <stop offset="100%" stopColor="#1C2541" />
        </linearGradient>
        <linearGradient id="shield-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <filter id="glow-nda" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      <rect width="400" height="250" fill="url(#bg-nda)" />

      {/* Cyber/Privilege Ring Lines */}
      <circle cx="200" cy="125" r="95" stroke="#1E293B" strokeWidth="1.5" strokeDasharray="4 6" />
      <circle cx="200" cy="125" r="70" stroke="#334155" strokeWidth="1" opacity="0.4" />

      {/* Background Confidential Document */}
      <rect x="120" y="35" width="160" height="180" rx="8" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
      <rect x="135" y="50" width="80" height="4" rx="2" fill="#64748B" />
      <rect x="135" y="60" width="130" height="2" rx="1" fill="#334155" />
      <rect x="135" y="68" width="115" height="2" rx="1" fill="#334155" />
      <rect x="135" y="76" width="125" height="2" rx="1" fill="#334155" />

      {/* "PRIVILEGED & CONFIDENTIAL" Banner */}
      <rect x="135" y="88" width="130" height="16" rx="3" fill="#7F1D1D" stroke="#EF4444" strokeWidth="0.8" />
      <text x="200" y="99" fontFamily="monospace" fontSize="6.5" fill="#FCA5A5" fontWeight="bold" textAnchor="middle" letterSpacing="0.08em">
        PRIVILEGED &amp; CONFIDENTIAL
      </text>

      {/* Glowing Central Security Shield with Lock */}
      <g filter="url(#glow-nda)">
        <path d="M200 115 L232 128 C232 165 200 185 200 185 C200 185 168 165 168 128 Z" fill="url(#shield-grad)" stroke="#60A5FA" strokeWidth="2" />
        
        {/* Padlock inside shield */}
        <rect x="192" y="146" width="16" height="14" rx="2.5" fill="#FFFFFF" />
        <path d="M195 146v-5a5 5 0 0 1 10 0v5" stroke="#FFFFFF" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <circle cx="200" cy="153" r="1.5" fill="#1D4ED8" />
      </g>

      {/* Ethical Wall Clearance Badge */}
      <rect x="140" y="196" width="120" height="20" rx="10" fill="#064E3B" stroke="#059669" strokeWidth="1" />
      <text x="200" y="210" fontFamily="sans-serif" fontSize="7" fill="#6EE7B7" fontWeight="bold" textAnchor="middle">
        ETHICAL WALL ISOLATED
      </text>
    </svg>
  );
}

// 3. Litigation Client Intake & Conflict Clearance Sheet
export function ClientIntakeSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-intake" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-intake)" />

      {/* Clipboard Frame */}
      <rect x="90" y="25" width="220" height="200" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
      {/* Top Clip */}
      <rect x="160" y="16" width="80" height="18" rx="4" fill="#334155" />
      <circle cx="200" cy="25" r="4" fill="#E2E8F0" />

      {/* Header */}
      <text x="110" y="55" fontFamily="sans-serif" fontSize="9" fill="#0F172A" fontWeight="bold">
        CHAMBER CLIENT INTAKE &amp; CONFLICT CHECK
      </text>
      <rect x="110" y="63" width="180" height="1.5" fill="#E2E8F0" />

      {/* Row 1: Corporate Party Name */}
      <rect x="110" y="75" width="180" height="24" rx="4" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1" />
      <text x="118" y="86" fontFamily="sans-serif" fontSize="6.5" fill="#64748B">PETITIONER / PARTY NAME</text>
      <text x="118" y="94" fontFamily="sans-serif" fontSize="7.5" fill="#0F172A" fontWeight="600">Apex Infrastructure Private Ltd.</text>
      <circle cx="278" cy="87" r="6" fill="#10B981" />
      <path d="M275 87l2 2 4-4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />

      {/* Row 2: Conflict Check Status */}
      <rect x="110" y="106" width="180" height="24" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
      <text x="118" y="117" fontFamily="sans-serif" fontSize="6.5" fill="#047857">CONFLICT CHECK: ADVERSE COUNSEL</text>
      <text x="118" y="125" fontFamily="sans-serif" fontSize="7.5" fill="#065F46" fontWeight="bold">CLEARED · ZERO CONFLICT MATCHES</text>
      <circle cx="278" cy="118" r="6" fill="#10B981" />
      <path d="M275 118l2 2 4-4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />

      {/* Row 3: Matter Taxonomy & Bench */}
      <rect x="110" y="137" width="180" height="24" rx="4" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1" />
      <text x="118" y="148" fontFamily="sans-serif" fontSize="6.5" fill="#64748B">MATTER TYPE · JURISDICTION</text>
      <text x="118" y="156" fontFamily="sans-serif" fontSize="7.5" fill="#0F172A" fontWeight="600">Commercial Arbitration · Section 9</text>

      {/* Bottom Authorized Token */}
      <rect x="110" y="170" width="180" height="38" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 3" />
      <text x="118" y="183" fontFamily="sans-serif" fontSize="6.5" fill="#64748B">MANAGING PARTNER CLEARANCE</text>
      <path d="M118 198c10-8 15 6 25-2 10-6 16 4 28-3" stroke="#047857" strokeWidth="1.5" fill="none" />
      <rect x="220" y="176" width="62" height="18" rx="3" fill="#047857" />
      <text x="251" y="188" fontFamily="sans-serif" fontSize="7" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">APPROVED</text>
    </svg>
  );
}

// 4. Certified Court Hearing Status Dispatch Memo
export function CourtDispatchSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-dispatch" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-dispatch)" />

      {/* Operative Order Extract Card */}
      <rect x="80" y="25" width="240" height="200" rx="8" fill="#FFFFFF" stroke="#E0E7FF" strokeWidth="1.5" />

      {/* Top Header Banner */}
      <rect x="80" y="25" width="240" height="38" rx="8" fill="#1E1B4B" />
      <text x="100" y="42" fontFamily="sans-serif" fontSize="8" fill="#A5B4FC" fontWeight="bold" letterSpacing="0.05em">
        HIGH COURT OF DELHI · PRINCIPAL BENCH
      </text>
      <text x="100" y="53" fontFamily="sans-serif" fontSize="7" fill="#E0E7FF">
        Operative Hearing Extract · WP(C) 1042/2026
      </text>

      {/* Order Status Badge */}
      <rect x="95" y="73" width="210" height="28" rx="6" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="1" />
      <circle cx="112" cy="87" r="7" fill="#10B981" />
      <path d="M109 87l2 2 4-4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
      <text x="126" y="84" fontFamily="sans-serif" fontSize="7" fill="#065F46" fontWeight="bold">HEARING RESULT: RELIEF GRANTED</text>
      <text x="126" y="93" fontFamily="sans-serif" fontSize="6.5" fill="#047857">Interim stay granted on Bank Guarantee encashment.</text>

      {/* Order Transcript lines */}
      <rect x="95" y="112" width="210" height="52" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <text x="105" y="125" fontFamily="serif" fontSize="7.5" fill="#334155" fontStyle="italic">
        &ldquo;Issue notice. Till the next date of hearing, the operation of the
      </text>
      <text x="105" y="136" fontFamily="serif" fontSize="7.5" fill="#334155" fontStyle="italic">
        impugned invocation letter shall remain stayed...&rdquo;
      </text>
      <text x="105" y="152" fontFamily="sans-serif" fontSize="6.5" fill="#64748B">
        Coram: Hon&apos;ble Division Bench (Court Hall 14)
      </text>

      {/* Bottom Dispatch Tracking */}
      <rect x="95" y="174" width="210" height="36" rx="4" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="1" />
      <text x="105" y="187" fontFamily="sans-serif" fontSize="6.5" fill="#4338CA" fontWeight="bold">
        DISPATCHED TO CLIENT PORTAL
      </text>
      <text x="105" y="198" fontFamily="sans-serif" fontSize="6" fill="#6366F1">
        Sent 10:45 AM · Viewed by General Counsel at 10:46 AM · Zero WhatsApp Leak
      </text>
      <circle cx="288" cy="192" r="7" fill="#4338CA" />
      <path d="M285 192l2 2 4-4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

// 5. Senior Counsel Argument Brief & Chronology Book
export function ChronologyBriefSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-chron" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#451A03" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-chron)" />

      {/* Binder Spine */}
      <rect x="75" y="30" width="18" height="190" rx="3" fill="#1E293B" stroke="#475569" strokeWidth="1" />
      <circle cx="84" cy="55" r="4" fill="#D4AF37" />
      <circle cx="84" cy="125" r="4" fill="#D4AF37" />
      <circle cx="84" cy="195" r="4" fill="#D4AF37" />

      {/* Main Compilation Pages */}
      <rect x="93" y="30" width="230" height="190" rx="4" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

      {/* 3 Right-Side Colored Index Tabs */}
      <rect x="323" y="45" width="22" height="24" rx="3" fill="#F97316" />
      <text x="334" y="60" fontFamily="sans-serif" fontSize="6" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">TAB 1</text>
      
      <rect x="323" y="75" width="22" height="24" rx="3" fill="#3B82F6" />
      <text x="334" y="90" fontFamily="sans-serif" fontSize="6" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">TAB 2</text>
      
      <rect x="323" y="105" width="22" height="24" rx="3" fill="#10B981" />
      <text x="334" y="120" fontFamily="sans-serif" fontSize="6" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">RATIO</text>

      {/* Document Header */}
      <text x="110" y="55" fontFamily="serif" fontSize="9" fill="#0F172A" fontWeight="bold">
        SENIOR COUNSEL ORAL ARGUMENT COMPILATION
      </text>
      <rect x="110" y="63" width="200" height="1" fill="#E2E8F0" />

      {/* Chronological Grid */}
      <g fontFamily="sans-serif" fontSize="6.5">
        <rect x="110" y="72" width="200" height="18" rx="2" fill="#F8FAFC" />
        <text x="116" y="84" fill="#D97706" fontWeight="bold">12 Mar 2024</text>
        <text x="165" y="84" fill="#334155">Tender covenants executed; Clause 18 stay threshold</text>

        <rect x="110" y="94" width="200" height="18" rx="2" fill="#F1F5F9" />
        <text x="116" y="106" fill="#D97706" fontWeight="bold">18 Jul 2025</text>
        <text x="165" y="106" fill="#334155">Caveat cleared; formal arbitral invocation issued</text>

        <rect x="110" y="116" width="200" height="18" rx="2" fill="#FEF3C7" stroke="#FDE68A" strokeWidth="0.8" />
        <text x="116" y="128" fill="#B45309" fontWeight="bold">CRITICAL GROUND 14</text>
        <text x="195" y="128" fill="#78350F" fontWeight="bold">SCC Ratio: (2024) 4 SCC 182</text>
      </g>

      {/* Highlighted Ratio Snippet */}
      <rect x="110" y="145" width="200" height="55" rx="4" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="1" />
      <text x="118" y="160" fontFamily="sans-serif" fontSize="6.5" fill="#B45309" fontWeight="bold">
        RATIO DECIDENDI EXTRACT (Page 14, Para 22):
      </text>
      <text x="118" y="172" fontFamily="serif" fontSize="7" fill="#78350F" fontStyle="italic">
        &ldquo;Unconditional bank guarantees cannot be encashed where irretrievable
      </text>
      <text x="118" y="183" fontFamily="serif" fontSize="7" fill="#78350F" fontStyle="italic">
        injustice of an exceptional nature is demonstrable on record.&rdquo;
      </text>
    </svg>
  );
}

// 6. Comprehensive Evidence Index & Chain-of-Custody Sheet
export function EvidenceIndexSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-evi" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-evi)" />

      {/* Main Ledger Table Card */}
      <rect x="70" y="25" width="260" height="200" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />

      {/* Table Header */}
      <rect x="70" y="25" width="260" height="34" rx="8" fill="#1E293B" />
      <text x="90" y="46" fontFamily="sans-serif" fontSize="8" fill="#FFFFFF" fontWeight="bold" letterSpacing="0.05em">
        EVIDENCE LOG &amp; CHAIN OF CUSTODY
      </text>
      <text x="250" y="46" fontFamily="monospace" fontSize="6.5" fill="#94A3B8">
        HASH: #e8a94b2
      </text>

      {/* Table Columns */}
      <rect x="80" y="65" width="240" height="16" fill="#F1F5F9" />
      <text x="90" y="76" fontFamily="sans-serif" fontSize="6.5" fill="#475569" fontWeight="bold">ANNEXURE</text>
      <text x="145" y="76" fontFamily="sans-serif" fontSize="6.5" fill="#475569" fontWeight="bold">DOCUMENT DESCRIPTION</text>
      <text x="255" y="76" fontFamily="sans-serif" fontSize="6.5" fill="#475569" fontWeight="bold">CUSTODY / OCR</text>

      {/* Row 1 */}
      <rect x="80" y="86" width="240" height="24" fill="#FFFFFF" />
      <text x="90" y="101" fontFamily="sans-serif" fontSize="7" fill="#0F172A" fontWeight="bold">P-1 (Original)</text>
      <text x="145" y="101" fontFamily="sans-serif" fontSize="6.5" fill="#334155">Master EPC Contract executed copy</text>
      <text x="255" y="101" fontFamily="sans-serif" fontSize="6.5" fill="#059669" fontWeight="bold">Verified Vault</text>
      <line x1="80" y1="110" x2="320" y2="110" stroke="#F1F5F9" />

      {/* Row 2 */}
      <rect x="80" y="112" width="240" height="24" fill="#F8FAFC" />
      <text x="90" y="127" fontFamily="sans-serif" fontSize="7" fill="#0F172A" fontWeight="bold">P-2 (Certified)</text>
      <text x="145" y="127" fontFamily="sans-serif" fontSize="6.5" fill="#334155">Bank Guarantee invocation notice</text>
      <text x="255" y="127" fontFamily="sans-serif" fontSize="6.5" fill="#059669" fontWeight="bold">OCR Stamped</text>
      <line x1="80" y1="136" x2="320" y2="136" stroke="#E2E8F0" />

      {/* Row 3 */}
      <rect x="80" y="138" width="240" height="24" fill="#FFFFFF" />
      <text x="90" y="153" fontFamily="sans-serif" fontSize="7" fill="#0F172A" fontWeight="bold">P-3 to P-8</text>
      <text x="145" y="153" fontFamily="sans-serif" fontSize="6.5" fill="#334155">Postal tracking receipts &amp; caveats</text>
      <text x="255" y="153" fontFamily="sans-serif" fontSize="6.5" fill="#2563EB" fontWeight="bold">Indexed (86 pp)</text>

      {/* Barcode & Verification Footer */}
      <rect x="80" y="170" width="240" height="42" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      
      {/* Barcode lines */}
      <g stroke="#334155" strokeWidth="1.5">
        <line x1="90" y1="182" x2="90" y2="202" />
        <line x1="93" y1="182" x2="93" y2="202" strokeWidth="3" />
        <line x1="98" y1="182" x2="98" y2="202" />
        <line x1="102" y1="182" x2="102" y2="202" strokeWidth="2" />
        <line x1="106" y1="182" x2="106" y2="202" />
        <line x1="110" y1="182" x2="110" y2="202" strokeWidth="3" />
        <line x1="115" y1="182" x2="115" y2="202" />
        <line x1="119" y1="182" x2="119" y2="202" strokeWidth="2" />
      </g>
      <text x="130" y="190" fontFamily="sans-serif" fontSize="6.5" fill="#0F172A" fontWeight="bold">
        IMMUTABLE AUDIT TRAIL LOGGED
      </text>
      <text x="130" y="199" fontFamily="monospace" fontSize="5.5" fill="#64748B">
        SHA-256: d84e27f18a28c312... Stamped on digital record
      </text>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   SECTION 2: LEGAL NEWS & STATUTORY UPDATES (4 Unique Handcrafted SVGs)
   ───────────────────────────────────────────────────────────── */

// 7. Bharatiya Nyaya Sanhita (BNS) & BNSS Transition
export function BnsStatuteSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-bns" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7C2D12" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>

      <rect width="500" height="220" fill="url(#bg-bns)" />

      {/* Decorative Ashoka Pillar / National Emblem Motif */}
      <circle cx="250" cy="110" r="80" stroke="#FED7AA" strokeWidth="1" strokeDasharray="3 6" opacity="0.25" />

      {/* Indian Penal Code -> BNS Transition Book */}
      <g transform="translate(140, 25)">
        {/* Book Base */}
        <rect x="0" y="10" width="220" height="150" rx="8" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="1.5" />
        
        {/* Book Spine */}
        <rect x="0" y="10" width="22" height="150" rx="4" fill="#9A3412" />
        <text x="11" y="85" fontFamily="serif" fontSize="7" fill="#FED7AA" fontWeight="bold" textAnchor="middle" transform="rotate(-90 11 85)">
          BHARATIYA NYAYA SANHITA 2024–2026
        </text>

        {/* Ashoka Wheel Silhouette on Page */}
        <circle cx="120" cy="55" r="22" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
        <circle cx="120" cy="55" r="5" fill="#EA580C" />
        <g stroke="#EA580C" strokeWidth="1">
          <line x1="120" y1="35" x2="120" y2="75" />
          <line x1="100" y1="55" x2="140" y2="55" />
          <line x1="106" y1="41" x2="134" y2="69" />
          <line x1="106" y1="69" x2="134" y2="41" />
        </g>

        {/* Procedural Changes Header */}
        <text x="120" y="92" fontFamily="sans-serif" fontSize="8" fill="#7C2D12" fontWeight="bold" textAnchor="middle">
          SECTION 63 ELECTRONIC EVIDENCE
        </text>

        {/* Video / Digital Search Icon Badge */}
        <rect x="40" y="104" width="160" height="34" rx="4" fill="#FFEDD5" stroke="#FDBA74" strokeWidth="1" />
        <circle cx="55" cy="121" r="8" fill="#EA580C" />
        <polygon points="53,117 59,121 53,125" fill="#FFFFFF" />
        <text x="70" y="118" fontFamily="sans-serif" fontSize="6.5" fill="#9A3412" fontWeight="bold">
          Mandatory Audio-Visual Seizure Logs
        </text>
        <text x="70" y="128" fontFamily="sans-serif" fontSize="6" fill="#C2410C">
          Tamper-proof digital certificate hash required
        </text>
      </g>
    </svg>
  );
}

// 8. Supreme Court of India e-Filing 3.0
export function SupremeCourtSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-sc" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
      </defs>

      <rect width="500" height="220" fill="url(#bg-sc)" />

      {/* Supreme Court Pillars Facade */}
      <g stroke="#334155" strokeWidth="1.5" opacity="0.4">
        {/* Dome */}
        <path d="M200 40 Q250 15 300 40 Z" fill="#1E293B" />
        {/* Columns */}
        <line x1="210" y1="40" x2="210" y2="110" strokeWidth="4" />
        <line x1="230" y1="40" x2="230" y2="110" strokeWidth="4" />
        <line x1="250" y1="40" x2="250" y2="110" strokeWidth="4" />
        <line x1="270" y1="40" x2="270" y2="110" strokeWidth="4" />
        <line x1="290" y1="40" x2="290" y2="110" strokeWidth="4" />
      </g>

      {/* e-Filing 3.0 Stamped Console Card */}
      <g transform="translate(130, 30)">
        <rect x="0" y="0" width="240" height="150" rx="8" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
        
        {/* Top Header */}
        <rect x="0" y="0" width="240" height="30" rx="8" fill="#1E3A8A" />
        <text x="15" y="19" fontFamily="sans-serif" fontSize="8" fill="#FFFFFF" fontWeight="bold">
          SUPREME COURT OF INDIA · e-FILING 3.0
        </text>
        <circle cx="220" cy="15" r="5" fill="#10B981" />

        {/* Verification Checkmarks */}
        <g transform="translate(15, 42)" fontFamily="sans-serif" fontSize="7">
          <circle cx="8" cy="8" r="6" fill="#ECFDF5" stroke="#10B981" />
          <path d="M6 8l2 2 4-4" stroke="#059669" strokeWidth="1" strokeLinecap="round" />
          <text x="22" y="11" fill="#0F172A" fontWeight="600">PDF/A-1b Standard Compliance Verified</text>

          <circle cx="8" cy="28" r="6" fill="#ECFDF5" stroke="#10B981" />
          <path d="M6 28l2 2 4-4" stroke="#059669" strokeWidth="1" strokeLinecap="round" />
          <text x="22" y="31" fill="#0F172A" fontWeight="600">Embedded Bookmarks with Hyperlinks Active</text>

          <circle cx="8" cy="48" r="6" fill="#ECFDF5" stroke="#10B981" />
          <path d="M6 48l2 2 4-4" stroke="#059669" strokeWidth="1" strokeLinecap="round" />
          <text x="22" y="51" fill="#0F172A" fontWeight="600">Digital Token Signature Hash #9482 Checked</text>
        </g>

        {/* Stamped Token Strip */}
        <rect x="15" y="108" width="210" height="28" rx="4" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1" />
        <text x="25" y="120" fontFamily="sans-serif" fontSize="6.5" fill="#1E40AF" fontWeight="bold">
          FILING STATUS: ACCEPTED BY REGISTRY
        </text>
        <text x="25" y="130" fontFamily="monospace" fontSize="6" fill="#3B82F6">
          TOKEN: SC/2026/DEL/99410 · READY FOR BENCH ALLOCATION
        </text>
      </g>
    </svg>
  );
}

// 9. Commercial Courts Act 120-Day Limit
export function CommercialCourtsSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-cc" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      <rect width="500" height="220" fill="url(#bg-cc)" />

      {/* Case Management Dial & Timeline */}
      <g transform="translate(130, 25)">
        <rect x="0" y="0" width="240" height="160" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        
        {/* Header */}
        <rect x="0" y="0" width="240" height="32" rx="8" fill="#450A0A" />
        <text x="15" y="20" fontFamily="sans-serif" fontSize="8" fill="#FECACA" fontWeight="bold">
          COMMERCIAL COURTS ACT · CASE TIMELINE
        </text>

        {/* Circular Countdown Gauge */}
        <g transform="translate(45, 85)">
          <circle cx="0" cy="0" r="32" fill="#FEF2F2" stroke="#FECACA" strokeWidth="3" />
          <circle cx="0" cy="0" r="32" fill="none" stroke="#DC2626" strokeWidth="4" strokeDasharray="140 200" strokeLinecap="round" />
          <text x="0" y="-3" fontFamily="sans-serif" fontSize="11" fill="#991B1B" fontWeight="extrabold" textAnchor="middle">120</text>
          <text x="0" y="9" fontFamily="sans-serif" fontSize="5.5" fill="#B91C1C" fontWeight="bold" textAnchor="middle">DAYS MAX</text>
        </g>

        {/* Timeline Rules Info */}
        <g transform="translate(95, 48)" fontFamily="sans-serif">
          <text x="0" y="12" fontSize="7.5" fill="#0F172A" fontWeight="bold">Statutory Limit on Defence</text>
          <text x="0" y="24" fontSize="6.5" fill="#64748B">Right to file written statement</text>
          <text x="0" y="34" fontSize="6.5" fill="#DC2626" fontWeight="bold">FORFEITED ON DAY 121</text>

          <rect x="0" y="44" width="130" height="22" rx="3" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
          <text x="8" y="55" fontSize="6" fill="#334155" fontWeight="600">Summons Date Auto-Binding:</text>
          <text x="8" y="63" fontSize="6" fill="#059669" fontWeight="bold">Active Countdown Triggered</text>
        </g>

        {/* Summary Judgment Warning Footer */}
        <rect x="15" y="122" width="210" height="26" rx="4" fill="#FEF2F2" stroke="#FCA5A5" strokeWidth="1" />
        <text x="25" y="138" fontFamily="sans-serif" fontSize="6.5" fill="#991B1B" fontWeight="bold">
          ALERT: Consent of parties cannot extend the 120-day ceiling.
        </text>
      </g>
    </svg>
  );
}

// 10. DPDP Law Chamber Data Compliance
export function DpdpComplianceSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-dpdp" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#042F2E" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      <rect width="500" height="220" fill="url(#bg-dpdp)" />

      {/* Cyber Security & Data Privacy Graphic */}
      <g transform="translate(130, 25)">
        <rect x="0" y="0" width="240" height="160" rx="8" fill="#FFFFFF" stroke="#99F6E4" strokeWidth="1.5" />
        
        {/* Header */}
        <rect x="0" y="0" width="240" height="32" rx="8" fill="#134E4A" />
        <text x="15" y="20" fontFamily="sans-serif" fontSize="8" fill="#CCFBF1" fontWeight="bold">
          DPDP ACT · LEGAL CHAMBER PRIVACY VAULT
        </text>

        {/* Client Data Isolation Barrier Graphic */}
        <g transform="translate(15, 45)">
          {/* Public Messaging Danger Box */}
          <rect x="0" y="0" width="95" height="58" rx="4" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
          <text x="10" y="16" fontFamily="sans-serif" fontSize="6.5" fill="#991B1B" fontWeight="bold">Public Chat / WhatsApp</text>
          <text x="10" y="28" fontFamily="sans-serif" fontSize="5.5" fill="#DC2626">Audit Leak Risk: HIGH</text>
          <text x="10" y="38" fontFamily="sans-serif" fontSize="5.5" fill="#DC2626">No Ethical Wall Boundary</text>
          <line x1="5" y1="46" x2="90" y2="46" stroke="#FECACA" />
          <text x="10" y="53" fontFamily="sans-serif" fontSize="5.5" fill="#991B1B" fontWeight="bold">NON-COMPLIANT</text>

          {/* Secure Zobay Portal Box */}
          <rect x="115" y="0" width="95" height="58" rx="4" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1" />
          <text x="125" y="16" fontFamily="sans-serif" fontSize="6.5" fill="#166534" fontWeight="bold">Zobay Client Portal</text>
          <text x="125" y="28" fontFamily="sans-serif" fontSize="5.5" fill="#15803D">AES-256 Vault Encryption</text>
          <text x="125" y="38" fontFamily="sans-serif" fontSize="5.5" fill="#15803D">Immutable View Logs</text>
          <line x1="120" y1="46" x2="205" y2="46" stroke="#BBF7D0" />
          <text x="125" y="53" fontFamily="sans-serif" fontSize="5.5" fill="#166534" fontWeight="bold">100% DPDP READY</text>
        </g>

        {/* Bottom Banner */}
        <rect x="15" y="115" width="210" height="32" rx="4" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1" />
        <text x="25" y="128" fontFamily="sans-serif" fontSize="6.5" fill="#0F766E" fontWeight="bold">
          MANDATORY CLIENT CONSENT &amp; AUDIT TRAIL
        </text>
        <text x="25" y="138" fontFamily="sans-serif" fontSize="6" fill="#115E59">
          Zero cross-matter data contamination guaranteed.
        </text>
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   SECTION 3: GUIDES & OPERATIONAL INSIGHTS (6 Unique Handcrafted SVGs)
   ───────────────────────────────────────────────────────────── */

// 11. Workspace Setup in 10 Minutes
export function WorkspaceSetupSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-ws" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-ws)" />

      {/* Modern Dashboard Cockpit */}
      <rect x="60" y="25" width="280" height="190" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
      
      {/* Top Navbar */}
      <rect x="60" y="25" width="280" height="28" rx="8" fill="#0F172A" />
      <circle cx="75" cy="39" r="4" fill="#EF4444" />
      <circle cx="87" cy="39" r="4" fill="#F59E0B" />
      <circle cx="99" cy="39" r="4" fill="#10B981" />
      <text x="120" y="42" fontFamily="sans-serif" fontSize="7" fill="#E2E8F0" fontWeight="bold">
        CHAMBER ONBOARDING: MATTER TAXONOMY &amp; BILLING SETUP
      </text>

      {/* 3 Step Cards */}
      <g transform="translate(75, 65)">
        {/* Step 1: Managing Partner */}
        <rect x="0" y="0" width="75" height="80" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="37" cy="22" r="12" fill="#FEF3C7" stroke="#F59E0B" />
        <text x="37" y="25" fontFamily="sans-serif" fontSize="7" fill="#92400E" fontWeight="bold" textAnchor="middle">MP</text>
        <text x="37" y="46" fontFamily="sans-serif" fontSize="6.5" fill="#0F172A" fontWeight="bold" textAnchor="middle">Managing Partner</text>
        <text x="37" y="56" fontFamily="sans-serif" fontSize="5.5" fill="#64748B" textAnchor="middle">Hourly Rates</text>
        <rect x="10" y="62" width="55" height="10" rx="2" fill="#10B981" />
        <text x="37" y="69" fontFamily="sans-serif" fontSize="5.5" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">Configured</text>

        {/* Step 2: Senior Counsel */}
        <rect x="90" y="0" width="75" height="80" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="127" cy="22" r="12" fill="#E0E7FF" stroke="#6366F1" />
        <text x="127" y="25" fontFamily="sans-serif" fontSize="7" fill="#3730A3" fontWeight="bold" textAnchor="middle">SC</text>
        <text x="127" y="46" fontFamily="sans-serif" fontSize="6.5" fill="#0F172A" fontWeight="bold" textAnchor="middle">Senior Advocate</text>
        <text x="127" y="56" fontFamily="sans-serif" fontSize="5.5" fill="#64748B" textAnchor="middle">Court Appearance</text>
        <rect x="100" y="62" width="55" height="10" rx="2" fill="#10B981" />
        <text x="127" y="69" fontFamily="sans-serif" fontSize="5.5" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">Assigned</text>

        {/* Step 3: Associate */}
        <rect x="180" y="0" width="70" height="80" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="215" cy="22" r="12" fill="#CFFAFE" stroke="#06B6D4" />
        <text x="215" y="25" fontFamily="sans-serif" fontSize="7" fill="#155E75" fontWeight="bold" textAnchor="middle">AS</text>
        <text x="215" y="46" fontFamily="sans-serif" fontSize="6.5" fill="#0F172A" fontWeight="bold" textAnchor="middle">Associate Team</text>
        <text x="215" y="56" fontFamily="sans-serif" fontSize="5.5" fill="#64748B" textAnchor="middle">Drafting / Filing</text>
        <rect x="188" y="62" width="54" height="10" rx="2" fill="#10B981" />
        <text x="215" y="69" fontFamily="sans-serif" fontSize="5.5" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">Ready</text>
      </g>

      {/* Completion Meter */}
      <rect x="75" y="160" width="250" height="36" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
      <text x="88" y="176" fontFamily="sans-serif" fontSize="7" fill="#065F46" fontWeight="bold">
        CHAMBER WORKSPACE ACTIVE: SETUP TIME 8 MINS 42 SECONDS
      </text>
      <rect x="88" y="182" width="224" height="6" rx="3" fill="#E2E8F0" />
      <rect x="88" y="182" width="224" height="6" rx="3" fill="#10B981" />
    </svg>
  );
}

// 12. Automated CNR Binding & eCourts Sync
export function CnrSyncSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-cnr" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-cnr)" />

      {/* Live CNR Synchronizer Terminal Card */}
      <rect x="65" y="25" width="270" height="190" rx="8" fill="#FFFFFF" stroke="#6EE7B7" strokeWidth="1.5" />
      
      {/* Top Console Bar */}
      <rect x="65" y="25" width="270" height="30" rx="8" fill="#064E3B" />
      <text x="80" y="44" fontFamily="sans-serif" fontSize="8" fill="#A7F3D0" fontWeight="bold">
        eCOURTS LIVE CNR BINDING ENGINE
      </text>
      <circle cx="315" cy="40" r="5" fill="#10B981" />

      {/* 16-Digit CNR Number Badge */}
      <rect x="80" y="65" width="240" height="34" rx="4" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1" />
      <text x="90" y="78" fontFamily="sans-serif" fontSize="6.5" fill="#15803D" fontWeight="bold">ACTIVE CASE CNR NUMBER:</text>
      <text x="90" y="91" fontFamily="monospace" fontSize="8.5" fill="#14532D" fontWeight="bold" letterSpacing="0.1em">
        KAHC01-008492-2026
      </text>
      <rect x="250" y="72" width="60" height="18" rx="3" fill="#10B981" />
      <text x="280" y="84" fontFamily="sans-serif" fontSize="6.5" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">SYNCED ✓</text>

      {/* Cause List Status Grid */}
      <g transform="translate(80, 110)">
        <rect x="0" y="0" width="115" height="50" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        <text x="8" y="14" fontFamily="sans-serif" fontSize="6.5" fill="#64748B">HIGH COURT CAUSE LIST</text>
        <text x="8" y="26" fontFamily="sans-serif" fontSize="8" fill="#0F172A" fontWeight="bold">Court Hall 4 · Item #12</text>
        <text x="8" y="40" fontFamily="sans-serif" fontSize="6" fill="#059669" fontWeight="bold">Auto-Scanned at 06:00 AM</text>

        <rect x="125" y="0" width="115" height="50" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
        <text x="133" y="14" fontFamily="sans-serif" fontSize="6.5" fill="#64748B">BENCH PROCEEDINGS</text>
        <text x="133" y="26" fontFamily="sans-serif" fontSize="8" fill="#0F172A" fontWeight="bold">Passed Over to 2:00 PM</text>
        <text x="133" y="40" fontFamily="sans-serif" fontSize="6" fill="#D97706" fontWeight="bold">Next on Board Alert Sent</text>
      </g>

      {/* Zero Missed Hearings Guarantee Footer */}
      <rect x="80" y="170" width="240" height="30" rx="4" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1" />
      <text x="200" y="189" fontFamily="sans-serif" fontSize="7" fill="#047857" fontWeight="bold" textAnchor="middle">
        100% AUTOMATED CAUSE LIST AUDIT · ZERO MISSED HEARINGS
      </text>
    </svg>
  );
}

// 13. Client Portal Access Control (No Internal Draft Leakage)
export function ClientPortalSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-cp" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#2E1065" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-cp)" />

      {/* Split Window: Internal Chamber vs Client View */}
      <rect x="60" y="25" width="280" height="190" rx="8" fill="#FFFFFF" stroke="#C4B5FD" strokeWidth="1.5" />
      
      {/* Top Header */}
      <rect x="60" y="25" width="280" height="28" rx="8" fill="#3B0764" />
      <text x="75" y="43" fontFamily="sans-serif" fontSize="8" fill="#F3E8FF" fontWeight="bold">
        PRIVILEGE FIREWALL: CHAMBER WORKSPACE VS CLIENT PORTAL
      </text>

      {/* Left: Internal Work (Protected/Hidden) */}
      <g transform="translate(75, 65)">
        <rect x="0" y="0" width="118" height="110" rx="4" fill="#FEF2F2" stroke="#FECACA" strokeWidth="1" />
        <rect x="0" y="0" width="118" height="20" rx="4" fill="#991B1B" />
        <text x="8" y="13" fontFamily="sans-serif" fontSize="6.5" fill="#FFFFFF" fontWeight="bold">
          INTERNAL (CHAMBER ONLY)
        </text>
        
        <g transform="translate(8, 28)" fontFamily="sans-serif" fontSize="6">
          <text x="0" y="10" fill="#991B1B" fontWeight="bold">🔒 Unfiled Draft Petition v4</text>
          <text x="0" y="22" fill="#7F1D1D">🔒 Senior Counsel Strategy Notes</text>
          <text x="0" y="34" fill="#7F1D1D">🔒 Confidential Partner Time Log</text>
          <text x="0" y="46" fill="#7F1D1D">🔒 Witness Interview Memo</text>
          <rect x="0" y="56" width="102" height="18" rx="2" fill="#FEE2E2" stroke="#FCA5A5" />
          <text x="51" y="68" fill="#B91C1C" fontWeight="bold" textAnchor="middle">100% INVISIBLE TO CLIENT</text>
        </g>
      </g>

      {/* Right: Client Portal View (Calm & Verified) */}
      <g transform="translate(207, 65)">
        <rect x="0" y="0" width="118" height="110" rx="4" fill="#F0FDF4" stroke="#BBF7D0" strokeWidth="1" />
        <rect x="0" y="0" width="118" height="20" rx="4" fill="#166534" />
        <text x="8" y="13" fontFamily="sans-serif" fontSize="6.5" fill="#FFFFFF" fontWeight="bold">
          CLIENT VIEW (AUTHENTICATED)
        </text>

        <g transform="translate(8, 28)" fontFamily="sans-serif" fontSize="6">
          <text x="0" y="10" fill="#166534" fontWeight="bold">✓ Next Hearing: 18 Dec 2026</text>
          <text x="0" y="22" fill="#14532D">✓ Certified Court Order (WP 1042)</text>
          <text x="0" y="34" fill="#14532D">✓ High Court Cause List Item #14</text>
          <text x="0" y="46" fill="#14532D">✓ Approved Account Summary</text>
          <rect x="0" y="56" width="102" height="18" rx="2" fill="#DCFCE7" stroke="#86EFAC" />
          <text x="51" y="68" fill="#15803D" fontWeight="bold" textAnchor="middle">CALM CLIENT VISIBILITY</text>
        </g>
      </g>

      {/* Central Privilege Lock Divider */}
      <circle cx="200" cy="120" r="10" fill="#17324D" stroke="#FFFFFF" strokeWidth="1.5" />
      <path d="M198 120v-3a2 2 0 0 1 4 0v3" stroke="#FFFFFF" strokeWidth="1.2" fill="none" />
      <rect x="196" y="120" width="8" height="7" rx="1" fill="#FFFFFF" />
    </svg>
  );
}

// 14. Turn Scanned Court Orders into Searchable OCR
export function OcrScanSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-ocr" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#451A03" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id="laser" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
          <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-ocr)" />

      {/* Scanned Court Order Paper */}
      <g transform="translate(85, 25)">
        <rect x="0" y="0" width="230" height="200" rx="6" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="1.5" />
        
        {/* Court Stamp on paper */}
        <circle cx="195" cy="35" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" strokeDasharray="2 2" />
        <text x="195" y="38" fontFamily="serif" fontSize="6.5" fill="#B45309" fontWeight="bold" textAnchor="middle">
          CERTIFIED
        </text>

        {/* Paper Header */}
        <text x="25" y="35" fontFamily="serif" fontSize="8.5" fill="#78350F" fontWeight="bold">
          HIGH COURT BENCH ORDER
        </text>
        <text x="25" y="47" fontFamily="monospace" fontSize="6" fill="#B45309">
          CASE NO. WP(C) 1042 OF 2026
        </text>
        <line x1="25" y1="54" x2="205" y2="54" stroke="#FCD34D" />

        {/* OCR Scanning Glow Beam across document */}
        <rect x="10" y="80" width="210" height="40" fill="url(#laser)" />
        <line x1="10" y1="100" x2="220" y2="100" stroke="#0284C7" strokeWidth="2" strokeDasharray="4 2" />

        {/* Scanned Text turning into Searchable Tokens */}
        <g fontFamily="serif" fontSize="7">
          <text x="25" y="75" fill="#451A03">In the matter of: Apex Infrastructure vs. Union of India</text>
          
          {/* Highlighted OCR Token Box */}
          <rect x="25" y="93" width="135" height="14" rx="2" fill="#BAE6FD" stroke="#0284C7" />
          <text x="28" y="103" fontFamily="monospace" fontSize="6.5" fill="#0369A1" fontWeight="bold">
            [OCR MATCH: &quot;unconditional bank guarantee&quot;]
          </text>
          
          <text x="25" y="125" fill="#78350F" fontStyle="italic">
            &ldquo;...respondent is restrained from taking coercive steps...&rdquo;
          </text>
          <text x="25" y="140" fill="#451A03">
            Operative clause extract bookmarked to Page 12, Para 14.
          </text>
        </g>

        {/* Bilingual Search Recognition Strip */}
        <rect x="20" y="155" width="190" height="32" rx="4" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
        <text x="30" y="168" fontFamily="sans-serif" fontSize="6.5" fill="#92400E" fontWeight="bold">
          BILINGUAL INDIAN TEXT RECOGNITION ACTIVE
        </text>
        <text x="30" y="178" fontFamily="sans-serif" fontSize="6" fill="#B45309">
          De-skewed · 600 DPI Clean Text Layer Embedded
        </text>
      </g>
    </svg>
  );
}

// 15. What's New in Zobay Legal: Autumn 2026 Release Notes
export function ReleaseNotesSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-rel" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E7490" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-rel)" />

      {/* Modern Release Cockpit Card */}
      <rect x="65" y="25" width="270" height="190" rx="8" fill="#FFFFFF" stroke="#67E8F9" strokeWidth="1.5" />
      
      {/* Top Header */}
      <rect x="65" y="25" width="270" height="32" rx="8" fill="#164E63" />
      <text x="80" y="44" fontFamily="sans-serif" fontSize="8" fill="#CFFAFE" fontWeight="bold">
        AUTUMN 2026 RELEASE COCKPIT · v4.2.0
      </text>
      <rect x="260" y="32" width="60" height="16" rx="3" fill="#06B6D4" />
      <text x="290" y="43" fontFamily="sans-serif" fontSize="6.5" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">NEW UPDATE</text>

      {/* 3 Release Feature Tiles */}
      <g transform="translate(80, 68)" fontFamily="sans-serif">
        <rect x="0" y="0" width="240" height="26" rx="4" fill="#ECFEFF" stroke="#A5F3FC" strokeWidth="1" />
        <circle cx="12" cy="13" r="6" fill="#06B6D4" />
        <text x="25" y="12" fontSize="7" fill="#164E63" fontWeight="bold">Real-Time Cause List Radar Engine</text>
        <text x="25" y="20" fontSize="6" fill="#0891B2">Dynamic courtroom item tracking with live bench passover notices</text>

        <rect x="0" y="32" width="240" height="26" rx="4" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="1" />
        <circle cx="12" cy="45" r="6" fill="#0D9488" />
        <text x="25" y="44" fontSize="7" fill="#115E59" fontWeight="bold">High-Speed Multi-Page OCR Pipeline</text>
        <text x="25" y="52" fontSize="6" fill="#0F766E">Process 120-page legal filings in under 8 seconds with zero lag</text>

        <rect x="0" y="64" width="240" height="26" rx="4" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1" />
        <circle cx="12" cy="77" r="6" fill="#2563EB" />
        <text x="25" y="76" fontSize="7" fill="#1E3A8A" fontWeight="bold">Immutable Privileged Audit Vault</text>
        <text x="25" y="84" fontSize="6" fill="#1D4ED8">Tamper-proof digital dispatch log for client updates</text>
      </g>

      {/* System Status Strip */}
      <rect x="80" y="172" width="240" height="28" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
      <circle cx="95" cy="186" r="4" fill="#10B981" />
      <text x="105" y="190" fontFamily="sans-serif" fontSize="6.5" fill="#334155" fontWeight="bold">
        Production Deployment Status: 100% Operational across all chambers
      </text>
    </svg>
  );
}

// 16. Structuring Senior Counsel Briefing Books for Stay Hearings
export function BriefingBookStaySvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-bb" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4C0519" />
          <stop offset="100%" stopColor="#1E1B4B" />
        </linearGradient>
      </defs>

      <rect width="400" height="250" fill="url(#bg-bb)" />

      {/* Emergency Stay Petition & Red Ribbon Brief */}
      <g transform="translate(80, 25)">
        <rect x="0" y="0" width="240" height="195" rx="6" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.5" />
        
        {/* Urgent Stay Red Ribbon */}
        <rect x="0" y="0" width="240" height="30" rx="6" fill="#9F1239" />
        <text x="15" y="19" fontFamily="sans-serif" fontSize="8" fill="#FFE4E6" fontWeight="bold">
          HIGH COURT URGENT STAY APPLICATION · BRIEFING BOOK
        </text>

        {/* Emergency Stamp */}
        <circle cx="215" cy="55" r="18" fill="#BE123C" />
        <circle cx="215" cy="55" r="15" fill="none" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="2 2" />
        <text x="215" y="58" fontFamily="sans-serif" fontSize="6.5" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">
          URGENT
        </text>

        {/* Core Strategy Points */}
        <g transform="translate(15, 42)" fontFamily="sans-serif">
          <text x="0" y="12" fontSize="8" fill="#881337" fontWeight="bold">Ground 14: Stay on Bank Guarantee Encashment</text>
          
          <rect x="0" y="24" width="180" height="32" rx="4" fill="#FFFFFF" stroke="#FECDD3" strokeWidth="1" />
          <text x="8" y="38" fontSize="6.5" fill="#9F1239" fontWeight="bold">1. Egregious Fraud Pleaded in Para 16</text>
          <text x="8" y="48" fontSize="6" fill="#4C0519">Tender covenants breached with documentary evidence</text>

          <rect x="0" y="62" width="180" height="32" rx="4" fill="#FFFFFF" stroke="#FECDD3" strokeWidth="1" />
          <text x="8" y="76" fontSize="6.5" fill="#9F1239" fontWeight="bold">2. Special Equities &amp; Irretrievable Injustice</text>
          <text x="8" y="86" fontSize="6" fill="#4C0519">SCC Precedent: (2024) 4 SCC 182 bookmarked at Tab B</text>
        </g>

        {/* Tabbed Index Ribbon Marker */}
        <rect x="15" y="146" width="210" height="34" rx="4" fill="#FFE4E6" stroke="#FB7185" strokeWidth="1" />
        <text x="25" y="159" fontFamily="sans-serif" fontSize="6.5" fill="#881337" fontWeight="bold">
          ORAL ARGUMENT COCKPIT: TABBED BENCH COMPILATION READY
        </text>
        <text x="25" y="169" fontFamily="sans-serif" fontSize="6" fill="#9F1239">
          Delivered to Court Master &amp; Bench Associate at 09:15 AM
        </text>
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   HOMEPAGE INSIGHTS SECTION (3 Dedicated Unique SVGs)
   ───────────────────────────────────────────────────────────── */

export function HomeWorkflowSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-hwf" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#bg-hwf)" />
      
      {/* Matter Pipeline Board */}
      <g transform="translate(65, 30)">
        <rect x="0" y="0" width="270" height="185" rx="8" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        
        {/* Top Header */}
        <rect x="0" y="0" width="270" height="28" rx="8" fill="#0F172A" />
        <text x="15" y="18" fontFamily="sans-serif" fontSize="7.5" fill="#E2E8F0" fontWeight="bold">
          CHAMBER MATTER WORKFLOW: NEXT ACTION PIPELINE
        </text>

        {/* 3 Columns */}
        <g transform="translate(15, 38)" fontFamily="sans-serif">
          {/* Column 1 */}
          <rect x="0" y="0" width="75" height="100" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="8" y="14" fontSize="6.5" fill="#475569" fontWeight="bold">PLEADINGS (4)</text>
          <rect x="6" y="22" width="63" height="24" rx="3" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="10" y="32" fontSize="5.5" fill="#0F172A" fontWeight="bold">Writ Petition Draft</text>
          <text x="10" y="40" fontSize="5" fill="#059669">Assigned: Adv. Roy</text>

          <rect x="6" y="52" width="63" height="24" rx="3" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="10" y="62" fontSize="5.5" fill="#0F172A" fontWeight="bold">Caveat Search Disch</text>
          <text x="10" y="70" fontSize="5" fill="#059669">Ready for Stamping</text>

          {/* Column 2 */}
          <rect x="85" y="0" width="75" height="100" rx="4" fill="#FEF3C7" stroke="#FDE68A" />
          <text x="93" y="14" fontSize="6.5" fill="#B45309" fontWeight="bold">CAUSE LIST (2)</text>
          <rect x="91" y="22" width="63" height="34" rx="3" fill="#FFFFFF" stroke="#FCD34D" />
          <text x="95" y="32" fontSize="5.5" fill="#78350F" fontWeight="bold">Court 14 · Item #12</text>
          <text x="95" y="42" fontSize="5" fill="#B45309">Passed Over 2:00 PM</text>
          <text x="95" y="50" fontSize="5" fill="#DC2626" fontWeight="bold">High Priority Stay</text>

          {/* Column 3 */}
          <rect x="170" y="0" width="70" height="100" rx="4" fill="#F0FDF4" stroke="#BBF7D0" />
          <text x="178" y="14" fontSize="6.5" fill="#15803D" fontWeight="bold">DISPATCHED (8)</text>
          <rect x="176" y="22" width="58" height="24" rx="3" fill="#FFFFFF" stroke="#86EFAC" />
          <text x="180" y="32" fontSize="5.5" fill="#166534" fontWeight="bold">Order Uploaded</text>
          <text x="180" y="40" fontSize="5" fill="#15803D">Client Viewed 10:46</text>
        </g>

        {/* Bottom Status */}
        <rect x="15" y="148" width="240" height="25" rx="4" fill="#F1F5F9" />
        <text x="25" y="164" fontFamily="sans-serif" fontSize="6.5" fill="#334155" fontWeight="bold">
          Active Transition: Zero Lost Context Across Partners &amp; Clerks
        </text>
      </g>
    </svg>
  );
}

export function HomeCourtSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-hct" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0B132B" />
          <stop offset="100%" stopColor="#1C2541" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#bg-hct)" />

      {/* Live Court Radar Display */}
      <g transform="translate(65, 30)">
        <rect x="0" y="0" width="270" height="185" rx="8" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.5" />
        
        {/* Header */}
        <rect x="0" y="0" width="270" height="30" rx="8" fill="#1E3A8A" />
        <text x="15" y="19" fontFamily="sans-serif" fontSize="8" fill="#FFFFFF" fontWeight="bold">
          HIGH COURT OF DELHI · LIVE BENCH MONITOR
        </text>
        <circle cx="250" cy="15" r="4" fill="#10B981" />

        {/* Live Radar Compass & Court Halls */}
        <g transform="translate(15, 42)">
          <rect x="0" y="0" width="240" height="48" rx="4" fill="#EFF6FF" stroke="#BFDBFE" />
          <circle cx="25" cy="24" r="16" fill="#DBEAFE" stroke="#3B82F6" strokeWidth="1.5" />
          <path d="M25 12v12l8 8" stroke="#1D4ED8" strokeWidth="1.5" strokeLinecap="round" />
          
          <text x="50" y="18" fontFamily="sans-serif" fontSize="7.5" fill="#1E40AF" fontWeight="bold">
            Division Bench · Court Hall 14
          </text>
          <text x="50" y="28" fontFamily="sans-serif" fontSize="6.5" fill="#1D4ED8">
            Current Board: Item #11 Arguments Concluded
          </text>
          <text x="50" y="38" fontFamily="sans-serif" fontSize="6.5" fill="#047857" fontWeight="bold">
            NEXT ON BOARD: ITEM #12 (YOUR CHAMBER MATTER)
          </text>
        </g>

        {/* Cause List Event Alerts */}
        <g transform="translate(15, 100)" fontFamily="sans-serif">
          <rect x="0" y="0" width="240" height="34" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="10" y="14" fontSize="6.5" fill="#64748B">10:45 AM · Operative Order Transcript</text>
          <text x="10" y="25" fontSize="7" fill="#0F172A" fontWeight="600">Interim Stay Extended · Next Hearing 18 Dec 2026</text>
        </g>

        {/* Automated Alert Footer */}
        <rect x="15" y="144" width="240" height="28" rx="4" fill="#ECFDF5" stroke="#A7F3D0" />
        <text x="25" y="161" fontFamily="sans-serif" fontSize="6.5" fill="#047857" fontWeight="bold">
          AUTOMATED CNR BINDING ACTIVE · ZERO MANUAL RE-CHECKING
        </text>
      </g>
    </svg>
  );
}

export function HomeClientPortalSvg({ className = "w-full h-full" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 250" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bg-hcp" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#312E81" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>
      <rect width="400" height="250" fill="url(#bg-hcp)" />

      {/* Client Access Window */}
      <g transform="translate(65, 30)">
        <rect x="0" y="0" width="270" height="185" rx="8" fill="#FFFFFF" stroke="#C7D2FE" strokeWidth="1.5" />
        
        {/* Header */}
        <rect x="0" y="0" width="270" height="30" rx="8" fill="#3730A3" />
        <text x="15" y="19" fontFamily="sans-serif" fontSize="8" fill="#E0E7FF" fontWeight="bold">
          AUTHENTICATED CLIENT PORTAL · GENERAL COUNSEL ACCESS
        </text>

        {/* Client Interface */}
        <g transform="translate(15, 42)" fontFamily="sans-serif">
          {/* Welcome Card */}
          <rect x="0" y="0" width="240" height="42" rx="4" fill="#EEF2FF" stroke="#C7D2FE" />
          <text x="12" y="16" fontSize="7" fill="#312E81" fontWeight="bold">Matter: Apex Infrastructure vs. Union of India</text>
          <text x="12" y="26" fontSize="6" fill="#4338CA">Client: General Counsel &amp; Legal Director Dashboard</text>
          <text x="12" y="35" fontSize="6" fill="#047857" fontWeight="bold">Status: Interim Injunction Protected</text>

          {/* Secure Document Download */}
          <rect x="0" y="50" width="240" height="42" rx="4" fill="#F8FAFC" stroke="#E2E8F0" />
          <circle cx="20" cy="71" r="10" fill="#E0E7FF" />
          <path d="M16 71h8M20 67v8M18 73l2 2 2-2" stroke="#4338CA" strokeWidth="1.2" fill="none" />
          
          <text x="36" y="66" fontSize="6.5" fill="#0F172A" fontWeight="bold">Certified Court Order_28Nov2026.pdf</text>
          <text x="36" y="76" fontSize="5.5" fill="#64748B">Authenticated Operative Extract · Digitally Watermarked</text>
          <rect x="180" y="60" width="50" height="20" rx="3" fill="#4338CA" />
          <text x="205" y="73" fontSize="6" fill="#FFFFFF" fontWeight="bold" textAnchor="middle">View Order</text>
        </g>

        {/* Security Assurance */}
        <rect x="15" y="144" width="240" height="28" rx="4" fill="#F0FDF4" stroke="#BBF7D0" />
        <text x="25" y="161" fontFamily="sans-serif" fontSize="6.5" fill="#15803D" fontWeight="bold">
          ZERO WHATSAPP LEAKAGE · TAMPER-PROOF CLIENT LOG
        </text>
      </g>
    </svg>
  );
}
