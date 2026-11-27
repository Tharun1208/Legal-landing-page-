"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { MarketingButton } from "../common/Button";

export interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileNavigation({ isOpen, onClose }: MobileNavigationProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F7F7F4] md:hidden animate-in fade-in duration-200">
      <div className="flex h-[76px] items-center justify-between border-b border-[#DFE2DE] px-5 sm:px-7">
        <Link href="/" onClick={onClose} className="font-serif text-[22px] font-bold text-[#10151B]">
          Zobay <span className="font-sans font-normal text-[#6C7379]">Legal</span>
        </Link>
        <button
          type="button"
          onClick={onClose}
          className="p-2 text-[#10151B]"
          aria-label="Close menu"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-8 space-y-6">
        <nav className="flex flex-col space-y-4 text-[18px] font-medium text-[#10151B]">
          <Link href="/" onClick={onClose} className="py-2 border-b border-[#DFE2DE]/50">
            Home
          </Link>
          <Link href="/platform" onClick={onClose} className="py-2 border-b border-[#DFE2DE]/50">
            Platform
          </Link>
          <Link href="/solutions" onClick={onClose} className="py-2 border-b border-[#DFE2DE]/50">
            Solutions
          </Link>
          <Link href="/pricing" onClick={onClose} className="py-2 border-b border-[#DFE2DE]/50">
            Pricing
          </Link>
          <Link href="/resources" onClick={onClose} className="py-2 border-b border-[#DFE2DE]/50">
            Resources
          </Link>
          <Link href="/company" onClick={onClose} className="py-2 border-b border-[#DFE2DE]/50">
            Company
          </Link>
        </nav>

        <div className="pt-6 space-y-3">
          <MarketingButton variant="primary" href="/login?mode=signup" className="w-full text-center">
            Start free
          </MarketingButton>
          <MarketingButton variant="light" href="/login" className="w-full text-center">
            Sign in to Law Firm Portal
          </MarketingButton>
          <MarketingButton variant="outline" href="/client-portal/login" className="w-full text-center">
            Client Portal Sign In
          </MarketingButton>
        </div>
      </div>
    </div>
  );
}
