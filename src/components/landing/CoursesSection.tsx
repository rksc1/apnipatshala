"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  PlayCircle,
  Radio,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { coursesData, type CourseItem } from "@/data/mockData";
import { formatINR } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const categories = ["All", "JEE", "NEET", "Boards", "Foundation", "Competitive"] as const;

export function CoursesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);

  const filtered =
    selectedCategory === "All"
      ? coursesData
      : coursesData.filter((c) => c.category === selectedCategory);

  return (
    <section id="courses" className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <Badge variant="accent">Structured Batches</Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
              Popular Coaching Courses
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Targeted online batches combining live concept classes, recorded revision libraries, and mock tests.{" "}
              <span className="text-slate-500 italic">
                (Displayed course pricing is illustrative for demonstration.)
              </span>
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#14213D] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <Card
              key={course.id}
              className="overflow-hidden flex flex-col hover:shadow-md transition-shadow border-slate-200"
            >
              {/* Course Thumbnail */}
              <div
                className={`relative h-44 bg-gradient-to-br ${course.thumbnailBg} p-5 flex flex-col justify-between text-white`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white">
                    <Sparkles className="h-3 w-3 text-[#FFB703]" />
                    {course.badge}
                  </span>
                  {course.liveAvailable ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-300/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-100">
                      <Radio className="h-3 w-3" />
                      Live + Recorded
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-slate-100">
                      <PlayCircle className="h-3 w-3" />
                      Recorded Library
                    </span>
                  )}
                </div>

                <div className="flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-[#FFB703] font-semibold">
                      {course.category} Program
                    </p>
                    <h3 className="font-display text-lg font-bold leading-snug text-white">
                      {course.title}
                    </h3>
                  </div>
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-white/80 bg-slate-200">
                    <Image
                      src={course.facultyImage}
                      alt={course.faculty}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <CardContent className="p-5 flex-1 space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {course.tagline}
                </p>

                <div className="space-y-2 text-xs text-slate-600 pt-1">
                  <div className="flex items-center gap-2">
                    <UserCheck className="h-4 w-4 text-[#4F46E5] shrink-0" />
                    <span className="font-medium text-slate-800">{course.faculty}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5 text-slate-400" />
                      {course.lecturesCount}+ Lectures
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-baseline justify-between">
                  <div>
                    <span className="text-[11px] font-medium text-slate-500 block">
                      Illustrative Course Fee
                    </span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-xl font-extrabold text-[#14213D]">
                        {formatINR(course.samplePrice)}
                      </span>
                      <span className="text-xs text-slate-400 line-through">
                        {formatINR(course.originalPrice)}
                      </span>
                    </div>
                  </div>
                  <Badge variant="amber">Sample Pricing</Badge>
                </div>
              </CardContent>

              <CardFooter className="p-5 pt-0 flex gap-2.5">
                <Button
                  variant="default"
                  className="flex-1"
                  onClick={() => setActiveCourse(course)}
                >
                  View Course
                </Button>
                <Button asChild variant="outline" className="flex-1">
                  <Link href="/demo/lecture">
                    <PlayCircle className="h-4 w-4 text-[#4F46E5]" />
                    Explore Demo
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      {/* Course Details Modal */}
      <Dialog open={activeCourse !== null} onOpenChange={(o) => !o && setActiveCourse(null)}>
        <DialogContent className="max-w-xl">
          {activeCourse && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="accent">{activeCourse.badge}</Badge>
                  <Badge variant="secondary">{activeCourse.duration}</Badge>
                </div>
                <DialogTitle>{activeCourse.title}</DialogTitle>
                <DialogDescription>{activeCourse.tagline}</DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Batch Highlights
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeCourse.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Illustrative Syllabus Snapshot
                  </p>
                  <div className="space-y-2">
                    {activeCourse.syllabus.map((s) => (
                      <div
                        key={s.module}
                        className="rounded-lg border border-slate-200 p-3 text-sm"
                      >
                        <p className="font-semibold text-[#14213D]">{s.module}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{s.topics}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
                  <div>
                    <span className="text-xs text-slate-500 block">
                      Illustrative Fee (Demo Only)
                    </span>
                    <span className="font-display text-xl font-bold text-[#14213D]">
                      {formatINR(activeCourse.samplePrice)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button asChild variant="outline">
                      <Link href="/demo/student" onClick={() => setActiveCourse(null)}>
                        Student View
                      </Link>
                    </Button>
                    <Button asChild variant="accent">
                      <Link href="/demo/lecture" onClick={() => setActiveCourse(null)}>
                        Watch Demo Lecture
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
