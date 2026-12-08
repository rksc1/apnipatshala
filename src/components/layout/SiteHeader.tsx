"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  LogIn,
  ArrowRight,
  GraduationCap,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { brandConfig } from "@/config/site";
import { coursesData } from "@/data/mockData";

const navLinks = [
  { label: "Home", href: "/#top" },
  { label: "Courses", href: "/#courses" },
  { label: "Live Classes", href: "/#live-classes" },
  { label: "Test Series", href: "/demo/test" },
  { label: "Study Materials", href: "/demo/student?tab=materials" },
  { label: "About Us", href: "/#why-choose-us" },
  { label: "Contact", href: "/#footer-contact" },
];

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [enrolOpen, setEnrolOpen] = useState(false);
  const [enrolSubmitted, setEnrolSubmitted] = useState(false);
  const [enrolName, setEnrolName] = useState("");
  const [enrolPhone, setEnrolPhone] = useState("");
  const [enrolCourse, setEnrolCourse] = useState(coursesData[0].title);

  const handleEnrolSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEnrolSubmitted(true);
  };

  return (
    <>
      <header className="no-print sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <BrandLogo />

          <nav className="hidden xl:flex items-center gap-6" aria-label="Main Navigation">
            {navLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-slate-600 hover:text-[#14213D] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setLoginOpen(true)}
            >
              <LogIn className="h-4 w-4" />
              Login
            </Button>
            <Button
              variant="accent"
              size="sm"
              onClick={() => {
                setEnrolSubmitted(false);
                setEnrolOpen(true);
              }}
            >
              Enrol Now
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <button
            type="button"
            className="xl:hidden rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2">
              {navLinks.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#14213D]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                className="flex-1"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLoginOpen(true);
                }}
              >
                <LogIn className="h-4 w-4" />
                Login
              </Button>
              <Button
                variant="accent"
                size="sm"
                className="flex-1"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setEnrolSubmitted(false);
                  setEnrolOpen(true);
                }}
              >
                Enrol Now
              </Button>
            </div>
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Interactive Prototype Demos
              </p>
              <div className="flex flex-wrap gap-1.5">
                <Link
                  href="/demo/student"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  Student Dashboard
                </Link>
                <Link
                  href="/demo/live-class"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  Live Classroom
                </Link>
                <Link
                  href="/demo/lecture"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  Lecture Player
                </Link>
                <Link
                  href="/demo/test"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  Test Series
                </Link>
                <Link
                  href="/demo/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                >
                  Admin Panel
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Simulated Login Modal */}
      <Dialog open={loginOpen} onOpenChange={setLoginOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Portal Login Preview</DialogTitle>
            <DialogDescription>
              This prototype uses simulated accounts. Choose a role below to explore the live platform dashboards immediately without registration.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 pt-2">
            <Link
              href="/demo/student"
              onClick={() => setLoginOpen(false)}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:border-[#4F46E5] hover:bg-indigo-50/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4F46E5]/10 text-[#4F46E5]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-[#14213D]">Student Portal Demo</p>
                  <p className="text-xs text-slate-500">
                    Courses, live classes, lectures, tests & analytics
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>

            <Link
              href="/demo/admin"
              onClick={() => setLoginOpen(false)}
              className="flex items-center justify-between rounded-xl border border-slate-200 p-4 hover:border-[#14213D] hover:bg-slate-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#14213D]/10 text-[#14213D]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-[#14213D]">Admin & Teacher Dashboard</p>
                  <p className="text-xs text-slate-500">
                    Manage courses, batches, uploads & revenue
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-400" />
            </Link>

            <p className="text-xs text-slate-500 pt-1">
              In production, students and faculty authenticate securely via email/OTP or password using Supabase Authentication.
            </p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Simulated Enrol Now Modal */}
      <Dialog open={enrolOpen} onOpenChange={setEnrolOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Enrol in {brandConfig.name}</DialogTitle>
            <DialogDescription>
              Interactive enrolment preview — no payment or account creation is performed in this prototype.
            </DialogDescription>
          </DialogHeader>

          {enrolSubmitted ? (
            <div className="space-y-4 py-3 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <p className="font-semibold text-[#14213D]">
                  Demo Enrolment Preview Confirmed
                </p>
                <p className="text-sm text-slate-600">
                  Selected batch: <span className="font-medium">{enrolCourse}</span>. In the live website, students proceed to Razorpay checkout and unlock instant dashboard access.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <Button asChild variant="accent" className="flex-1">
                  <Link href="/demo/student" onClick={() => setEnrolOpen(false)}>
                    Open Student Dashboard
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setEnrolOpen(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleEnrolSubmit} className="space-y-4 pt-1">
              <div className="space-y-1.5">
                <Label htmlFor="enrol-name">Student Full Name</Label>
                <Input
                  id="enrol-name"
                  required
                  placeholder="e.g., Aarav Sharma"
                  value={enrolName}
                  onChange={(e) => setEnrolName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="enrol-phone">Mobile Number</Label>
                <Input
                  id="enrol-phone"
                  required
                  placeholder="+91 98XXX XXXXX"
                  value={enrolPhone}
                  onChange={(e) => setEnrolPhone(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="enrol-course">Select Target Batch</Label>
                <select
                  id="enrol-course"
                  value={enrolCourse}
                  onChange={(e) => setEnrolCourse(e.target.value)}
                  className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                >
                  {coursesData.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </div>
              <Button type="submit" variant="accent" className="w-full">
                Preview Enrolment Flow
              </Button>
              <p className="text-[11px] text-slate-500 text-center">
                Prototype simulation only — form entries are not transmitted or stored externally.
              </p>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
