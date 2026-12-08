import { DualModeBar, FloatingProposalButton } from "@/components/layout/DualModeBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/landing/HeroSection";
import { CoursesSection } from "@/components/landing/CoursesSection";
import { LiveClassesSection } from "@/components/landing/LiveClassesSection";
import { RecordedLecturesSection } from "@/components/landing/RecordedLecturesSection";
import { AcademyFeaturesAndJourney } from "@/components/landing/AcademyFeaturesAndJourney";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <DualModeBar />
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <CoursesSection />
        <LiveClassesSection />
        <RecordedLecturesSection />
        <AcademyFeaturesAndJourney />
      </main>
      <SiteFooter />
      <FloatingProposalButton />
    </div>
  );
}
