"use client";

import { useEffect, useState } from "react";
import { Download, Eye, FileText, AlertCircle, ExternalLink } from "lucide-react";
import { brandConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface PdfProposalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PdfProposalModal({ open, onOpenChange }: PdfProposalModalProps) {
  const [status, setStatus] = useState<"checking" | "available" | "missing">("checking");
  const pdfUrl = brandConfig.proposal.pdfPath;

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch(pdfUrl, { method: "HEAD" })
      .then((res) => {
        if (!active) return;
        setStatus(res.ok ? "available" : "missing");
      })
      .catch(() => {
        if (!active) return;
        setStatus("missing");
      });
    return () => {
      active = false;
    };
  }, [open, pdfUrl]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#4F46E5]" />
            Cost Proposal PDF — Preview & Download
          </DialogTitle>
          <DialogDescription>
            Official quotation document linked at{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs text-slate-800">
              {pdfUrl}
            </code>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <div className="flex items-center gap-2.5 text-sm text-slate-700">
              <Eye className="h-4 w-4 text-[#4F46E5]" />
              <span className="font-medium">{brandConfig.proposal.pdfFileName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" size="sm">
                <a href={pdfUrl} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Open in Tab
                </a>
              </Button>
              <Button asChild variant="accent" size="sm">
                <a href={pdfUrl} download={brandConfig.proposal.pdfFileName}>
                  <Download className="h-4 w-4" />
                  Download Cost Proposal
                </a>
              </Button>
            </div>
          </div>

          {status === "checking" && (
            <div className="flex h-[420px] items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-500">
              Checking PDF document availability...
            </div>
          )}

          {status === "available" && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <iframe
                src={pdfUrl}
                title="Online Coaching Website Final Cost Proposal"
                className="h-[520px] w-full"
              />
            </div>
          )}

          {status === "missing" && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-6 text-sm text-amber-950 space-y-3">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p className="font-semibold">
                    Quotation PDF File Not Placed Yet
                  </p>
                  <p className="text-amber-900/90 leading-relaxed">
                    Per project guidelines, no synthetic replacement PDF has been generated.
                    Place your provided quotation file at:
                  </p>
                  <code className="block rounded-lg bg-white/90 border border-amber-200 px-3 py-2 text-xs font-mono text-slate-800">
                    public/documents/Online_Coaching_Website_Final_Cost_Proposal.pdf
                  </code>
                  <p className="text-xs text-amber-800">
                    Once placed in that folder, both the embedded preview above and all Download Cost Proposal buttons will serve it directly. You can also print this web proposal cleanly using your browser&apos;s Print / Save as PDF option.
                  </p>
                </div>
              </div>
              <div className="pt-2 flex flex-wrap gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                >
                  Print Web Proposal
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
