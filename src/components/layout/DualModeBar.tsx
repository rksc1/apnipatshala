"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FileText,
  Globe,
  Sparkles,
  LayoutDashboard,
  Radio,
  PlaySquare,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";
import { brandConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function DualModeBar() {
  const pathname = usePathname();
  const isProposal = pathname?.startsWith("/proposal");

  if (!brandConfig.proposal.enabled) {
    return null;
  }

  return (
    <div className="no-print bg-[#14213D] text-white border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFB703]/15 border border-[#FFB703]/40 px-2.5 py-0.5 text-[11px] font-semibold text-[#FFB703]">
            <Sparkles className="h-3 w-3" />
            {brandConfig.proposal.conceptLabel}
          </span>

          <div
            className="inline-flex items-center rounded-lg bg-white/10 p-0.5"
            role="navigation"
            aria-label="Dual Mode Switcher"
          >
            <Link
              href="/"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-all",
                !isProposal
                  ? "bg-white text-[#14213D] shadow-xs"
                  : "text-slate-200 hover:text-white"
              )}
            >
              <Globe className="h-3.5 w-3.5" />
              Explore Coaching Website
            </Link>
            <Link
              href="/proposal"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-semibold transition-all",
                isProposal
                  ? "bg-[#4F46E5] text-white shadow-xs"
                  : "text-slate-200 hover:text-white"
              )}
            >
              <FileText className="h-3.5 w-3.5" />
              View Project Proposal
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-1 text-xs text-slate-300">
          <span className="mr-1.5 text-slate-400">Interactive Demos:</span>
          <Link
            href="/demo/student"
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-white/10 hover:text-white transition-colors",
              pathname === "/demo/student" && "bg-white/15 text-white font-semibold"
            )}
          >
            <LayoutDashboard className="h-3 w-3 text-[#FFB703]" />
            Student
          </Link>
          <Link
            href="/demo/live-class"
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-white/10 hover:text-white transition-colors",
              pathname === "/demo/live-class" && "bg-white/15 text-white font-semibold"
            )}
          >
            <Radio className="h-3 w-3 text-emerald-400" />
            Live Class
          </Link>
          <Link
            href="/demo/lecture"
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-white/10 hover:text-white transition-colors",
              pathname === "/demo/lecture" && "bg-white/15 text-white font-semibold"
            )}
          >
            <PlaySquare className="h-3 w-3 text-indigo-300" />
            Lectures
          </Link>
          <Link
            href="/demo/test"
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-white/10 hover:text-white transition-colors",
              pathname === "/demo/test" && "bg-white/15 text-white font-semibold"
            )}
          >
            <ClipboardCheck className="h-3 w-3 text-sky-300" />
            Test Series
          </Link>
          <Link
            href="/demo/admin"
            className={cn(
              "inline-flex items-center gap-1 rounded-md px-2 py-1 hover:bg-white/10 hover:text-white transition-colors",
              pathname === "/demo/admin" && "bg-white/15 text-white font-semibold"
            )}
          >
            <ShieldCheck className="h-3 w-3 text-amber-300" />
            Admin
          </Link>
        </div>
      </div>
    </div>
  );
}

export function FloatingProposalButton() {
  const pathname = usePathname();
  if (!brandConfig.proposal.enabled || pathname?.startsWith("/proposal")) {
    return null;
  }

  return (
    <div className="no-print fixed bottom-5 right-5 z-40">
      <Link
        href="/proposal"
        className="inline-flex items-center gap-2 rounded-full bg-[#14213D] px-4 py-2.5 text-sm font-semibold text-white shadow-lg ring-1 ring-white/20 transition-all hover:bg-[#4F46E5] hover:-translate-y-0.5"
      >
        <FileText className="h-4 w-4 text-[#FFB703]" />
        <span>View Project Proposal</span>
      </Link>
    </div>
  );
}
