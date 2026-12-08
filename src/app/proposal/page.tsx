"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Layers,
  LayoutDashboard,
  MessageCircle,
  Printer,
  Rocket,
  Server,
  ShieldCheck,
  Sparkles,
  Wrench,
} from "lucide-react";
import { DualModeBar } from "@/components/layout/DualModeBar";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { BudgetCalculator } from "@/components/proposal/BudgetCalculator";
import { RevenueCalculator } from "@/components/proposal/RevenueCalculator";
import { PdfProposalModal } from "@/components/proposal/PdfProposalModal";
import { brandConfig, getWhatsAppHref } from "@/config/site";
import {
  commercialTermsList,
  developmentScopeModules,
  futureExpansionItems,
  infrastructureTableRows,
  maintenanceInclusions,
  proposalOverviewCards,
  roadmapPhases,
} from "@/data/proposalData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label, Textarea } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function ProposalPage() {
  const [pdfModalOpen, setPdfModalOpen] = useState(false);
  const [approvalOpen, setApprovalOpen] = useState(false);
  const [approvalConfirmed, setApprovalConfirmed] = useState(false);
  const [syncedAnnualTechCost, setSyncedAnnualTechCost] = useState(188473);

  const [instituteName, setInstituteName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");

  if (!brandConfig.proposal.enabled) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
        <Card className="max-w-md text-center">
          <CardContent className="p-8 space-y-4">
            <h1 className="font-display text-xl font-bold text-[#14213D]">
              Proposal Mode Disabled
            </h1>
            <p className="text-sm text-slate-600">
              The commercial proposal route has been disabled for the public production website.
            </p>
            <Button asChild variant="accent">
              <Link href="/">Return to Coaching Website</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleApprovalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setApprovalConfirmed(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <DualModeBar />

      {/* Proposal Sticky Header */}
      <header className="no-print sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <BrandLogo href="/proposal" />
            <Badge variant="accent" className="hidden sm:inline-flex">
              Commercial Project Proposal
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="hidden sm:inline-flex"
            >
              <Printer className="h-4 w-4" />
              Print
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPdfModalOpen(true)}
            >
              <Eye className="h-4 w-4" />
              Preview PDF
            </Button>
            <Button asChild variant="accent" size="sm">
              <a
                href={brandConfig.proposal.pdfPath}
                download={brandConfig.proposal.pdfFileName}
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Download Cost Proposal</span>
                <span className="sm:hidden">PDF</span>
              </a>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-[#14213D] text-white py-14 lg:py-18 border-b border-white/10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="max-w-3xl space-y-4">
              <Badge variant="amber">
                <Sparkles className="h-3 w-3" />
                Prepared for {brandConfig.proposal.preparedFor}
              </Badge>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Your Digital Coaching Platform Starts Here
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                A complete, scalable and professionally managed online learning platform designed for your institute.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="no-print flex flex-wrap gap-3">
              <Button asChild variant="amber">
                <Link href="/">
                  Explore Website Demo
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href="/demo/student">
                  <LayoutDashboard className="h-4 w-4" />
                  View Student Dashboard
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href="/demo/admin">
                  <ShieldCheck className="h-4 w-4" />
                  View Admin Dashboard
                </Link>
              </Button>
              <Button
                type="button"
                variant="accent"
                onClick={() => setPdfModalOpen(true)}
              >
                <Download className="h-4 w-4" />
                Download Cost Proposal
              </Button>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          {/* Project Investment Overview */}
          <section className="space-y-5">
            <div className="space-y-1.5">
              <Badge variant="accent">Executive Summary</Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
                Project Investment Overview
              </h2>
              <p className="text-sm text-slate-600">
                The estimated first-year investment is based on approximately{" "}
                <strong>100 active students</strong> and includes an{" "}
                <strong>infrastructure contingency</strong>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {proposalOverviewCards.map((card, idx) => (
                <Card
                  key={card.label}
                  className={
                    idx === 3
                      ? "border-[#4F46E5] bg-indigo-50/40"
                      : "bg-white"
                  }
                >
                  <CardContent className="p-6 space-y-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {card.label}
                    </span>
                    <p className="font-display text-3xl font-extrabold text-[#14213D]">
                      {card.value}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {card.note}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Development Scope */}
          <section className="space-y-5">
            <div className="space-y-1.5">
              <Badge variant="accent">
                <Layers className="h-3 w-3" />
                Included Deliverables
              </Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
                Complete Initial Development Scope
              </h2>
              <p className="text-sm text-slate-600">
                All 17 modules listed below are included in the agreed initial project build.
              </p>
            </div>

            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {developmentScopeModules.map((mod) => (
                    <div
                      key={mod}
                      className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-sm font-medium text-[#14213D]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>{mod}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </section>

          {/* One-Time Development Fee & Monthly Maintenance Side-by-Side */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* One-Time Development Fee */}
            <Card className="lg:col-span-5 border-indigo-200 bg-white">
              <CardHeader className="border-b border-slate-100 pb-4">
                <Badge variant="amber" className="w-fit mb-2">
                  Special Commercial Offer
                </Badge>
                <CardTitle className="text-xl">
                  One-Time Development Fee
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-5">
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between text-sm">
                    <span className="text-slate-600">
                      Standard Reference Development Value
                    </span>
                    <span className="font-semibold text-slate-400 line-through">
                      ₹1,65,000
                    </span>
                  </div>
                  <div className="rounded-xl bg-[#14213D] text-white p-4 flex items-baseline justify-between">
                    <span className="text-sm font-medium text-slate-200">
                      Offered Project Development Fee
                    </span>
                    <span className="font-display text-3xl font-extrabold text-[#FFB703]">
                      ₹33,000
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  Offered as a special introductory project fee for your institute&apos;s launch — this fee applies strictly to the agreed initial development scope listed above.
                </p>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#14213D]">
                    Milestone Payment Terms
                  </p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">50% Advance (at kickoff)</span>
                    <strong className="text-[#14213D]">₹16,500</strong>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">
                      50% on Successful Deployment
                    </span>
                    <strong className="text-[#14213D]">₹16,500</strong>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Monthly Website Maintenance */}
            <Card className="lg:col-span-7 bg-white">
              <CardHeader className="border-b border-slate-100 pb-4 flex flex-row flex-wrap items-center justify-between gap-2">
                <div>
                  <Badge variant="accent" className="mb-2">
                    <Wrench className="h-3 w-3" />
                    Ongoing Care & Support
                  </Badge>
                  <CardTitle className="text-xl">
                    Monthly Website Maintenance
                  </CardTitle>
                </div>
                <div className="text-right">
                  <span className="font-display text-2xl font-extrabold text-[#4F46E5]">
                    ₹6,000
                  </span>
                  <span className="text-xs text-slate-500 block">per month</span>
                </div>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {maintenanceInclusions.map((inc) => (
                    <div
                      key={inc}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#4F46E5] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-1.5 text-xs text-slate-600 leading-relaxed">
                  <p>
                    • <strong>Support Hours Policy:</strong> Includes up to 8 developer support hours per month; unused support hours do not automatically roll over to subsequent months.
                  </p>
                  <p>
                    • <strong>Billing Commencement:</strong> Monthly maintenance charges commence only after production deployment.
                  </p>
                  <p>
                    • <strong>Exclusions:</strong> Major new feature development, complete redesigns, mobile apps, and work beyond the 8-hour support scope will be quoted separately. Uploading or managing videos, study files, and documents, as well as day-to-day administrative operations or real-time technical assistance required during or after live classes, are the client&apos;s responsibility and are not covered under monthly maintenance. If dedicated live-class or operational assistance is required, the client will need to hire dedicated staff or engage the developer separately at an agreed negotiated cost. Standard business-hours technical support applies (24/7 live human support or guaranteed uninterrupted service is not included).
                  </p>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Third-Party Infrastructure Table */}
          <section className="space-y-5">
            <div className="space-y-1.5">
              <Badge variant="accent">
                <Server className="h-3 w-3" />
                Transparent Direct Vendor Stack
              </Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
                Third-Party Infrastructure & Subscription Costs
              </h2>
              <p className="text-sm text-slate-600">
                Estimated monthly infrastructure total: approximately{" "}
                <strong>₹8,101/month</strong> (plus ₹1,500/year domain).
              </p>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Service</TableHead>
                      <TableHead>Provider</TableHead>
                      <TableHead className="text-right">Estimated Cost</TableHead>
                      <TableHead className="text-right">Billing</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {infrastructureTableRows.map((row) => (
                      <TableRow key={row.service}>
                        <TableCell className="font-semibold text-[#14213D]">
                          {row.service}
                        </TableCell>
                        <TableCell>{row.provider}</TableCell>
                        <TableCell className="text-right font-semibold text-[#14213D]">
                          {row.estimatedCost}
                        </TableCell>
                        <TableCell className="text-right text-xs text-slate-500">
                          {row.billing}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs text-slate-600 space-y-1">
              <p>
                • <strong>Client Ownership & Direct Billing:</strong> All third-party accounts and subscriptions are registered under the coaching institute&apos;s own ownership and paid directly by the client.
              </p>
              <p>
                • <strong>Variable Usage Disclosure:</strong> Video storage and streaming bandwidth expenses vary with actual library size and student watch hours, and third-party vendor pricing may change over time.
              </p>
            </div>
          </section>

          {/* Interactive Infrastructure Budget Calculator */}
          <BudgetCalculator
            onAnnualTechExpenseChange={setSyncedAnnualTechCost}
          />

          {/* Business Potential Calculator */}
          <RevenueCalculator syncedAnnualTechCost={syncedAnnualTechCost} />

          {/* Project Roadmap */}
          <section className="space-y-5">
            <div className="space-y-1.5">
              <Badge variant="accent">
                <Calendar className="h-3 w-3" />
                Proposed Delivery Plan
              </Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
                Project Implementation Roadmap
              </h2>
              <p className="text-sm text-slate-600">
                Estimated development duration: <strong>6–8 weeks</strong> from requirement confirmation, advance payment, and receipt of required institute materials (proposed timeline, not a guaranteed deadline).
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {roadmapPhases.map((p) => (
                <Card key={p.phase} className="bg-white">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="default">{p.phase}</Badge>
                      <span className="text-xs font-semibold text-[#4F46E5]">
                        {p.window}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-bold text-[#14213D]">
                      {p.title}
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-600">
                      {p.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Future Expansion */}
          <section className="space-y-5">
            <div className="space-y-1.5">
              <Badge variant="amber">
                <Rocket className="h-3 w-3" />
                Optional Future Upgrades (Not Included in Initial Quotation)
              </Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
                Future Growth & Expansion Roadmap
              </h2>
              <p className="text-sm text-slate-600">
                Your platform architecture can expand seamlessly into these optional modules in future phases as your institute scales.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {futureExpansionItems.map((item) => (
                <Card key={item.title} className="bg-white border-dashed border-slate-300">
                  <CardContent className="p-4 space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#4F46E5]">
                      {item.category}
                    </span>
                    <p className="text-sm font-bold text-[#14213D]">
                      {item.title}
                    </p>
                    <span className="inline-block text-[11px] text-slate-500">
                      Optional Add-on
                    </span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Commercial Terms */}
          <section className="space-y-5">
            <div className="space-y-1.5">
              <Badge variant="secondary">Commercial Terms & Conditions</Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
                Commercial Terms
              </h2>
            </div>

            <Card>
              <CardContent className="p-6">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-slate-700">
                  {commercialTermsList.map((term) => (
                    <li key={term} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#14213D] shrink-0 mt-0.5" />
                      <span>{term}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* Client Approval CTA */}
          <section className="no-print rounded-2xl bg-[#14213D] text-white p-8 sm:p-10 shadow-xl">
            <div className="max-w-3xl space-y-4">
              <Badge variant="amber">Next Steps</Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Ready to Take Your Coaching Institute Online?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Launch your own professionally designed digital learning platform with complete control over your branding, courses, students and growth.
              </p>

              <div className="pt-2 flex flex-wrap gap-3">
                <Button
                  type="button"
                  variant="amber"
                  size="lg"
                  onClick={() => {
                    setApprovalConfirmed(false);
                    setApprovalOpen(true);
                  }}
                >
                  Approve Project Proposal
                </Button>

                {brandConfig.whatsapp.enabled && (
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-white/25 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  >
                    <a
                      href={getWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-400" />
                      Discuss Requirements
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </Button>
                )}

                <Button
                  type="button"
                  variant="accent"
                  size="lg"
                  onClick={() => setPdfModalOpen(true)}
                >
                  <FileText className="h-4 w-4" />
                  Download Full Quotation
                </Button>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* PDF Preview & Download Modal */}
      <PdfProposalModal open={pdfModalOpen} onOpenChange={setPdfModalOpen} />

      {/* Proposal Approval Confirmation Modal */}
      <Dialog open={approvalOpen} onOpenChange={setApprovalOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Project Proposal Confirmation Preview</DialogTitle>
            <DialogDescription>
              Capture your institute&apos;s onboarding details below. Note: This is an interactive concept prototype — entries are not submitted or stored on a remote server.
            </DialogDescription>
          </DialogHeader>

          {approvalConfirmed ? (
            <div className="space-y-4 py-2">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-2 text-sm text-emerald-950">
                <p className="font-bold flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  Proposal Summary Prepared Locally (Prototype Mode)
                </p>
                <p className="text-xs leading-relaxed">
                  <strong>Important:</strong> Because this is a frontend prototype without a connected backend, your form details have <strong>not</strong> been transmitted or stored remotely. To finalize approval, send the summary directly via WhatsApp or email.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs space-y-1 text-slate-700">
                <p><strong>Institute:</strong> {instituteName}</p>
                <p><strong>Contact Person:</strong> {contactPerson}</p>
                <p><strong>Email:</strong> {contactEmail}</p>
                <p><strong>Phone:</strong> {contactPhone}</p>
                {additionalNotes && <p><strong>Notes:</strong> {additionalNotes}</p>}
              </div>

              <div className="flex flex-wrap gap-2">
                {brandConfig.whatsapp.enabled && (
                  <Button asChild variant="accent" className="flex-1">
                    <a
                      href={getWhatsAppHref(
                        `Hello, we would like to proceed with the Online Coaching Website Proposal (₹33,000). Institute: ${instituteName}, Contact: ${contactPerson}, Phone: ${contactPhone}. Notes: ${additionalNotes || "None"}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Summary on WhatsApp
                    </a>
                  </Button>
                )}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setApprovalOpen(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleApprovalSubmit} className="space-y-3.5">
              <div className="space-y-1.5">
                <Label htmlFor="app-inst">Institute Name</Label>
                <Input
                  id="app-inst"
                  required
                  placeholder="e.g., Apex Scholars Institute"
                  value={instituteName}
                  onChange={(e) => setInstituteName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="app-person">Contact Person</Label>
                  <Input
                    id="app-person"
                    required
                    placeholder="Director / Coordinator Name"
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="app-phone">Phone Number</Label>
                  <Input
                    id="app-phone"
                    required
                    placeholder="+91 98XXX XXXXX"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="app-email">Email Address</Label>
                <Input
                  id="app-email"
                  type="email"
                  required
                  placeholder="director@institute.in"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="app-notes">Additional Requirements</Label>
                <Textarea
                  id="app-notes"
                  placeholder="Batch details, custom branding colors, target launch month..."
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                />
              </div>
              <Button type="submit" variant="accent" className="w-full">
                Prepare Approval Summary
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
