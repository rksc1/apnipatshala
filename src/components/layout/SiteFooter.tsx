"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { brandConfig } from "@/config/site";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function SiteFooter() {
  const [legalModal, setLegalModal] = useState<"privacy" | "terms" | null>(null);

  return (
    <>
      <footer
        id="footer-contact"
        className="no-print bg-[#14213D] text-slate-300 border-t border-white/10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <BrandLogo dark />
              <p className="text-sm text-slate-300/90 leading-relaxed">
                Structured live classes, concept-first recorded video lectures, and exam-grade online test series designed for ambitious learners across India.
              </p>
              <p className="text-xs text-slate-400">
                Illustrative coaching platform demonstration. All institute names, courses, and fees shown on this preview are configurable.
              </p>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
                Popular Courses
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/#courses" className="hover:text-[#FFB703] transition-colors">
                    JEE Preparation (Main & Advanced)
                  </Link>
                </li>
                <li>
                  <Link href="/#courses" className="hover:text-[#FFB703] transition-colors">
                    NEET UG Medical Preparation
                  </Link>
                </li>
                <li>
                  <Link href="/#courses" className="hover:text-[#FFB703] transition-colors">
                    Class 10 Foundation Batch
                  </Link>
                </li>
                <li>
                  <Link href="/#courses" className="hover:text-[#FFB703] transition-colors">
                    Class 12 Boards Mastery
                  </Link>
                </li>
                <li>
                  <Link href="/#courses" className="hover:text-[#FFB703] transition-colors">
                    Competitive Exam & Foundation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
                Student Support
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link href="/demo/student" className="hover:text-[#FFB703] transition-colors">
                    Student Learning Portal
                  </Link>
                </li>
                <li>
                  <Link href="/demo/live-class" className="hover:text-[#FFB703] transition-colors">
                    Demo Live Classroom
                  </Link>
                </li>
                <li>
                  <Link href="/demo/lecture" className="hover:text-[#FFB703] transition-colors">
                    Recorded Lecture Library
                  </Link>
                </li>
                <li>
                  <Link href="/demo/test" className="hover:text-[#FFB703] transition-colors">
                    Online CBT Test Series
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="hover:text-[#FFB703] transition-colors">
                    Frequently Asked Questions
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
                Contact Details
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#FFB703] shrink-0 mt-0.5" />
                  <span>{brandConfig.contact.phone}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="h-4 w-4 text-[#FFB703] shrink-0 mt-0.5" />
                  <span>{brandConfig.contact.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#FFB703] shrink-0 mt-0.5" />
                  <span>{brandConfig.contact.address}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#FFB703] shrink-0 mt-0.5" />
                  <span>{brandConfig.contact.supportHours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <p>
              © {brandConfig.establishedYear} {brandConfig.name}. Illustrative Platform Prototype.
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal("privacy")}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal("terms")}
                className="hover:text-white transition-colors cursor-pointer"
              >
                Terms of Service
              </button>
            </div>
          </div>
        </div>
      </footer>

      <Dialog open={legalModal !== null} onOpenChange={(o) => !o && setLegalModal(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>
              {legalModal === "privacy"
                ? `Privacy Policy — ${brandConfig.name} (Placeholder)`
                : `Terms of Service — ${brandConfig.name} (Placeholder)`}
            </DialogTitle>
            <DialogDescription>
              Template legal placeholder for the final production coaching website.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
            {legalModal === "privacy" ? (
              <>
                <p>
                  In the live production deployment, this page outlines how {brandConfig.name} collects, stores, and protects student registration details, attendance logs, and test performance records.
                </p>
                <p>
                  Payment credentials are never stored on academy servers; all transactions are processed directly via PCI-DSS compliant payment gateways such as Razorpay.
                </p>
              </>
            ) : (
              <>
                <p>
                  In the live production deployment, this page defines batch access validity, acceptable platform usage, intellectual property rules for recorded lectures and study PDFs, and refund/cancellation guidelines.
                </p>
                <p>
                  Enrolled student accounts are strictly for individual academic use and protected against unauthorized sharing.
                </p>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
