"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  GraduationCap,
  LineChart,
  Radio,
  PlayCircle,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { brandConfig } from "@/config/site";

const highlights = [
  {
    title: "Live Interactive Classes",
    subtitle: "Two-way doubt solving & polls",
    icon: Radio,
  },
  {
    title: "Learn Anytime",
    subtitle: "Unlimited HD lecture revision",
    icon: Clock,
  },
  {
    title: "Expert Faculty",
    subtitle: "Experienced subject mentors",
    icon: GraduationCap,
  },
  {
    title: "Performance Tracking",
    subtitle: "Mock test & accuracy insights",
    icon: LineChart,
  },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-white border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1.5 text-xs font-semibold text-[#4F46E5]">
              <span className="h-2 w-2 rounded-full bg-[#FFB703]" />
              <span>{brandConfig.name} · Structured Online Coaching</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight text-[#14213D] leading-[1.15]">
              Your Ambition. Our Guidance.{" "}
              <span className="text-[#4F46E5]">Your Success.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {brandConfig.subTagline}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Button asChild variant="default" size="xl">
                <a href="#courses">
                  Explore Courses
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button asChild variant="outline" size="xl" className="border-slate-300">
                <Link href="/demo/live-class">
                  <PlayCircle className="h-5 w-5 text-[#4F46E5]" />
                  Experience Demo Class
                </Link>
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                JEE, NEET, Boards & Foundation
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                Interactive Student & Test Demos Ready
              </span>
            </div>
          </motion.div>

          {/* Right Photography */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src="/images/hero-educator.jpg"
                  alt={`Educator teaching physics concepts on a digital smartboard at ${brandConfig.name}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Clean floating info cards */}
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-2">
                <Link
                  href="/demo/student"
                  className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 hover:border-[#4F46E5]/50 hover:bg-indigo-50/40 transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#14213D] text-[#FFB703]">
                    <LineChart className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#14213D] truncate">
                      Student Portal Demo
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      Progress, notes & analytics
                    </p>
                  </div>
                </Link>

                <Link
                  href="/demo/test"
                  className="flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 hover:border-[#4F46E5]/50 hover:bg-indigo-50/40 transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
                    <Radio className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#14213D] truncate">
                      Try 5-Question CBT Test
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">
                      Timer, palette & instant score
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4 Feature Highlights */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 rounded-xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#14213D]">
                    {item.title}
                  </h2>
                  <p className="text-xs text-slate-600">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
