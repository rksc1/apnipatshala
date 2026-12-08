"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BarChart3,
  BookOpenCheck,
  ClipboardCheck,
  GraduationCap,
  PlayCircle,
  Video,
  ArrowRight,
} from "lucide-react";
import {
  facultyData,
  faqsData,
  learningJourneySteps,
  whyChooseUsData,
} from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const iconMap = {
  GraduationCap,
  Video,
  PlayCircle,
  BookOpenCheck,
  ClipboardCheck,
  BarChart3,
} as const;

export function AcademyFeaturesAndJourney() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <>
      {/* Why Choose Our Academy */}
      <section
        id="why-choose-us"
        className="py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <Badge variant="accent">Platform Advantages</Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
              Why Choose Our Academy
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Built to bring classroom discipline, structured study materials, and measurable student progress into one seamless experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUsData.map((feature) => {
              const Icon = iconMap[feature.icon as keyof typeof iconMap];
              return (
                <Card key={feature.title} className="bg-white">
                  <CardContent className="p-6 space-y-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#14213D]">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section id="faculty" className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <Badge variant="amber">Illustrative Faculty Profiles</Badge>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
                Learn From Dedicated Subject Mentors
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Sample faculty showcase demonstrating how your institute&apos;s teachers, credentials, and subjects will be presented.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facultyData.map((fac) => (
              <Card key={fac.id} className="overflow-hidden bg-white">
                <div className="relative h-64 w-full bg-slate-100">
                  <Image
                    src={fac.image}
                    alt={fac.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                </div>
                <CardContent className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="accent">{fac.subject}</Badge>
                    <span className="text-[11px] font-medium text-slate-500">
                      Sample Profile
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14213D]">
                    {fac.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#4F46E5]">
                    {fac.experience}
                  </p>
                  <p className="text-xs text-slate-600">{fac.qualifications}</p>
                  <p className="text-sm text-slate-600 pt-1 leading-relaxed">
                    {fac.bio}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Experience Student Journey */}
      <section
        id="learning-journey"
        className="py-16 lg:py-20 bg-[#14213D] text-white"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
            <Badge variant="amber">Student Learning Experience</Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              A Clear Five-Step Journey to Exam Readiness
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Click any stage below to preview how learners move smoothly from discovery to measurable score improvement.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {learningJourneySteps.map((s, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left rounded-xl border p-5 transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#FFB703] bg-white/10 shadow-lg"
                      : "border-white/15 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-display text-xs font-bold uppercase tracking-widest text-[#FFB703]">
                      Step {s.step}
                    </span>
                    {idx < learningJourneySteps.length - 1 && (
                      <ArrowRight className="hidden lg:block h-4 w-4 text-slate-400" />
                    )}
                  </div>
                  <h3 className="font-display text-base font-bold text-white">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">
                    {s.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="amber">
              <Link href="/demo/student">Explore Student Dashboard</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="/demo/test">Try Online Test Series</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 lg:py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <Badge variant="accent">Questions & Answers</Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Common student and parent questions about enrolment, live classes, study materials, and platform access.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-3">
            {faqsData.map((faq, idx) => (
              <AccordionItem key={faq.question} value={`faq-${idx}`}>
                <AccordionTrigger>{faq.question}</AccordionTrigger>
                <AccordionContent>{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
