import { Suspense } from "react";
import { DualModeBar, FloatingProposalButton } from "@/components/layout/DualModeBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StudentDashboardClient } from "@/components/demos/StudentDashboardClient";

export default function StudentDemoPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <DualModeBar />
      <SiteHeader />
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center p-12 text-sm text-slate-500">
            Loading interactive student dashboard...
          </div>
        }
      >
        <StudentDashboardClient />
      </Suspense>
      <SiteFooter />
      <FloatingProposalButton />
    </div>
  );
}
