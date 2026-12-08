"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useIsClient } from "@/lib/useIsClient";
import {
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LineChart as LineChartIcon,
  Menu,
  PlayCircle,
  Radio,
  User,
  Clock,
  Award,
  ArrowRight,
  X,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  liveClassesData,
  recordedLecturesData,
  studentDashboardMock,
} from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type StudentTab =
  | "overview"
  | "courses"
  | "live"
  | "lectures"
  | "tests"
  | "materials"
  | "performance"
  | "notifications"
  | "profile";

const sidebarItems: { id: StudentTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "courses", label: "My Courses", icon: BookOpen },
  { id: "live", label: "Live Classes", icon: Radio },
  { id: "lectures", label: "Recorded Lectures", icon: PlayCircle },
  { id: "tests", label: "Test Series", icon: ClipboardCheck },
  { id: "materials", label: "Study Materials", icon: FileText },
  { id: "performance", label: "My Performance", icon: LineChartIcon },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "profile", label: "Profile", icon: User },
];

export function StudentDashboardClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTabParam = searchParams.get("tab") as StudentTab | null;

  const activeTab: StudentTab =
    initialTabParam && sidebarItems.some((i) => i.id === initialTabParam)
      ? initialTabParam
      : "overview";

  const setActiveTab = (tab: StudentTab) => {
    router.replace(tab === "overview" ? "/demo/student" : `/demo/student?tab=${tab}`, {
      scroll: false,
    });
  };

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mounted = useIsClient();
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [notifications, setNotifications] = useState(
    studentDashboardMock.notifications
  );

  const unreadCount = notifications.filter((n) => n.unread).length;
  const student = studentDashboardMock.student;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <div className="flex-1 bg-[#F8FAFC]">
      {/* Demo Context Strip */}
      <div className="bg-indigo-50 border-b border-indigo-200/80 px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-[#14213D]">
            <Badge variant="accent">Interactive Student Dashboard Demo</Badge>
            <span className="text-slate-600">
              Exploring as sample student <strong>{student.name}</strong> ({student.rollId}) — no login required.
            </span>
          </div>
          <Link
            href="/"
            className="font-semibold text-[#4F46E5] hover:underline"
          >
            ← Back to Public Website
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Mobile Sidebar Toggle */}
        <div className="lg:hidden mb-4 flex items-center justify-between rounded-xl border border-slate-200 bg-white p-3">
          <span className="text-sm font-bold text-[#14213D]">
            {sidebarItems.find((i) => i.id === activeTab)?.label}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMobileNavOpen((prev) => !prev)}
          >
            {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            Menu
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar */}
          <aside
            className={`lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs ${
              mobileNavOpen ? "block" : "hidden lg:block"
            }`}
          >
            <div className="px-3 py-3 border-b border-slate-100 mb-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Student Portal
              </p>
              <p className="text-sm font-bold text-[#14213D] mt-0.5">
                {student.name}
              </p>
              <p className="text-xs text-slate-500">{student.batch}</p>
            </div>

            <nav className="space-y-1" aria-label="Student Dashboard Navigation">
              {sidebarItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#14213D] text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#14213D]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? "text-[#FFB703]" : "text-slate-400"
                        }`}
                      />
                      {item.label}
                    </span>
                    {item.id === "notifications" && unreadCount > 0 && (
                      <span className="rounded-full bg-[#4F46E5] px-2 py-0.5 text-[10px] font-bold text-white">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9 space-y-6">
            {activeTab === "overview" && (
              <>
                {/* Welcome Banner */}
                <Card className="bg-[#14213D] text-white border-0">
                  <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#FFB703]">
                        Welcome back, {student.name}
                      </p>
                      <h1 className="font-display text-2xl font-bold">
                        Stay consistent — your live Physics class is today at 5:00 PM
                      </h1>
                      <p className="text-sm text-slate-300">
                        {student.batch} · {student.streakDays}-day study streak (illustrative demo data)
                      </p>
                    </div>
                    <Button asChild variant="amber" className="shrink-0">
                      <Link href="/demo/live-class">
                        <Radio className="h-4 w-4" />
                        Join Live Class
                      </Link>
                    </Button>
                  </CardContent>
                </Card>

                {/* KPI Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-5 space-y-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Course Completion
                      </span>
                      <p className="font-display text-2xl font-extrabold text-[#14213D]">
                        {student.overallCompletion}%
                      </p>
                      <Progress value={student.overallCompletion} />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-5 space-y-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Live Attendance
                      </span>
                      <p className="font-display text-2xl font-extrabold text-[#14213D]">
                        {student.attendancePercent}%
                      </p>
                      <p className="text-xs text-emerald-700 font-medium">
                        23 of 25 live sessions attended
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-5 space-y-2">
                      <span className="text-xs font-semibold text-slate-500">
                        Latest Mock Score
                      </span>
                      <p className="font-display text-2xl font-extrabold text-[#4F46E5]">
                        82 / 100
                      </p>
                      <p className="text-xs text-slate-500">
                        86% accuracy · Part Test 04
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Continue Learning + Weekly Activity Chart */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                  <Card className="xl:col-span-7">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">
                        Weekly Learning Activity (Hours)
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="h-60 w-full">
                        {mounted ? (
                          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                            <BarChart data={studentDashboardMock.weeklyActivity}>
                              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                              <XAxis dataKey="day" stroke="#64748B" fontSize={12} />
                              <YAxis stroke="#64748B" fontSize={12} unit="h" />
                              <Tooltip
                                formatter={(value) => [`${value} hrs`, "Studied"]}
                                contentStyle={{
                                  borderRadius: "10px",
                                  borderColor: "#E2E8F0",
                                  fontSize: "12px",
                                }}
                              />
                              <Bar
                                dataKey="hours"
                                fill="#4F46E5"
                                radius={[6, 6, 0, 0]}
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        ) : (
                          <div className="h-full w-full rounded-xl bg-slate-50 animate-pulse" />
                        )}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="xl:col-span-5">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">Continue Learning</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {recordedLecturesData.slice(0, 2).map((lec) => (
                        <div
                          key={lec.id}
                          className="rounded-xl border border-slate-200 p-3.5 space-y-2"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <Badge variant="accent">{lec.subject}</Badge>
                            <span className="text-slate-500">{lec.duration}</span>
                          </div>
                          <p className="text-sm font-bold text-[#14213D]">
                            {lec.title}
                          </p>
                          <Progress value={lec.progress} />
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[11px] text-slate-500">
                              {lec.progress}% completed
                            </span>
                            <Link
                              href="/demo/lecture"
                              className="text-xs font-semibold text-[#4F46E5] hover:underline"
                            >
                              Resume →
                            </Link>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* Enrolled Courses & Upcoming Classes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader className="pb-3 flex flex-row items-center justify-between">
                      <CardTitle className="text-base">Enrolled Courses</CardTitle>
                      <button
                        type="button"
                        onClick={() => setActiveTab("courses")}
                        className="text-xs font-semibold text-[#4F46E5] hover:underline cursor-pointer"
                      >
                        View all
                      </button>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {studentDashboardMock.enrolledCourses.map((c) => (
                        <div
                          key={c.id}
                          className="rounded-xl border border-slate-200 p-4 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold text-[#14213D]">
                              {c.title}
                            </h3>
                            <span className="text-xs font-bold text-[#4F46E5]">
                              {c.progress}%
                            </span>
                          </div>
                          <p className="text-xs text-slate-500">{c.batch}</p>
                          <Progress value={c.progress} />
                          <p className="text-[11px] text-slate-500">
                            {c.completedLectures} / {c.totalLectures} lectures watched
                          </p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-3 flex flex-row items-center justify-between">
                      <CardTitle className="text-base">Recent Test Results</CardTitle>
                      <Link
                        href="/demo/test"
                        className="text-xs font-semibold text-[#4F46E5] hover:underline"
                      >
                        Attempt Test →
                      </Link>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {studentDashboardMock.recentTests.map((t) => (
                        <div
                          key={t.id}
                          className="flex items-center justify-between rounded-xl border border-slate-200 p-3.5"
                        >
                          <div className="min-w-0 pr-3">
                            <p className="text-sm font-semibold text-[#14213D] truncate">
                              {t.name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {t.date} · Accuracy {t.accuracy}
                            </p>
                          </div>
                          <Badge variant="success" className="shrink-0">
                            {t.score}
                          </Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </>
            )}

            {activeTab === "courses" && (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#14213D]">
                  My Enrolled Courses
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {studentDashboardMock.enrolledCourses.map((c) => (
                    <Card key={c.id}>
                      <CardContent className="p-6 space-y-4">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Badge variant="accent">{c.batch}</Badge>
                            <h3 className="font-display text-lg font-bold text-[#14213D] mt-2">
                              {c.title}
                            </h3>
                          </div>
                          <GraduationCap className="h-6 w-6 text-[#4F46E5]" />
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs text-slate-600">
                            <span>Syllabus Completion</span>
                            <span className="font-bold text-[#14213D]">
                              {c.progress}%
                            </span>
                          </div>
                          <Progress value={c.progress} />
                        </div>
                        <div className="text-xs text-slate-600 flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-slate-400" />
                          Next Live Class: <strong>{c.nextClass}</strong>
                        </div>
                        <div className="flex gap-2 pt-1">
                          <Button asChild variant="default" size="sm" className="flex-1">
                            <Link href="/demo/lecture">Watch Lectures</Link>
                          </Button>
                          <Button asChild variant="outline" size="sm" className="flex-1">
                            <Link href="/demo/live-class">Live Classroom</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "live" && (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#14213D]">
                  Upcoming & Live Classes
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {liveClassesData.map((cls) => (
                    <Card key={cls.id}>
                      <CardContent className="p-5 space-y-4">
                        <div className="flex items-center justify-between">
                          <Badge variant="accent">{cls.subject}</Badge>
                          <Badge variant={cls.status === "Live" ? "danger" : "secondary"}>
                            {cls.status === "Live" ? "Live Now (Demo)" : "Upcoming"}
                          </Badge>
                        </div>
                        <h3 className="font-display text-base font-bold text-[#14213D]">
                          {cls.topic}
                        </h3>
                        <div className="flex items-center gap-3">
                          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-slate-200">
                            <Image
                              src={cls.teacherImage}
                              alt={cls.teacherName}
                              fill
                              sizes="40px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#14213D]">
                              {cls.teacherName}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {cls.scheduledDate} · {cls.scheduledTime}
                            </p>
                          </div>
                        </div>
                        <Button asChild variant="accent" size="sm" className="w-full">
                          <Link href="/demo/live-class">Enter Live Classroom</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "lectures" && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-bold text-[#14213D]">
                    Recorded Video Library
                  </h2>
                  <Button asChild variant="accent" size="sm">
                    <Link href="/demo/lecture">
                      Open Full Video Player <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {recordedLecturesData.map((lec) => (
                    <Card key={lec.id}>
                      <CardContent className="p-5 space-y-3">
                        <div className="flex items-center justify-between text-xs">
                          <Badge variant="accent">{lec.subject}</Badge>
                          <span className="inline-flex items-center gap-1 text-slate-500">
                            <Clock className="h-3.5 w-3.5" /> {lec.duration}
                          </span>
                        </div>
                        <h3 className="font-display text-base font-bold text-[#14213D]">
                          {lec.title}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {lec.chapter} · {lec.instructor}
                        </p>
                        <Progress value={lec.progress} />
                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs text-slate-500">
                            {lec.progress}% watched
                          </span>
                          <Button asChild variant="outline" size="sm">
                            <Link href="/demo/lecture">Play Lecture</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "tests" && (
              <div className="space-y-5">
                <Card className="border-indigo-200 bg-indigo-50/50">
                  <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <Badge variant="accent">CBT Exam Simulator</Badge>
                      <h2 className="font-display text-lg font-bold text-[#14213D]">
                        Full-Screen Mock Test 05 — PCM Mixed Practice (5 Questions)
                      </h2>
                      <p className="text-sm text-slate-600">
                        Includes countdown timer, question palette, mark for review, and instant answer explanations.
                      </p>
                    </div>
                    <Button asChild variant="accent" className="shrink-0">
                      <Link href="/demo/test">Start Demo Test</Link>
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Previous Attempt History</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {studentDashboardMock.recentTests.map((t) => (
                      <div
                        key={t.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-4"
                      >
                        <div>
                          <p className="font-semibold text-sm text-[#14213D]">
                            {t.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            {t.date} · {t.rank}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-medium text-slate-600">
                            Accuracy: {t.accuracy}
                          </span>
                          <Badge variant="success">{t.score}</Badge>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "materials" && (
              <div className="space-y-4">
                <h2 className="font-display text-xl font-bold text-[#14213D]">
                  Study Materials & DPPs
                </h2>
                <div className="space-y-3">
                  {studentDashboardMock.studyMaterials.map((mat) => (
                    <Card key={mat.id}>
                      <CardContent className="p-4 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-[#4F46E5]">
                            <FileText className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-[#14213D]">
                              {mat.title}
                            </p>
                            <p className="text-xs text-slate-500">
                              {mat.subject} · {mat.type} · {mat.size} · Updated {mat.updated}
                            </p>
                          </div>
                        </div>
                        <Button
                          variant={downloadedId === mat.id ? "secondary" : "outline"}
                          size="sm"
                          onClick={() => setDownloadedId(mat.id)}
                        >
                          {downloadedId === mat.id ? (
                            <>
                              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                              Preview Saved (Mock)
                            </>
                          ) : (
                            <>
                              <Download className="h-4 w-4" />
                              Download PDF
                            </>
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "performance" && (
              <div className="space-y-6">
                <h2 className="font-display text-xl font-bold text-[#14213D]">
                  My Performance Analytics
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {studentDashboardMock.subjectPerformance.map((sub) => (
                    <Card key={sub.subject}>
                      <CardContent className="p-5 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-sm text-[#14213D]">
                            {sub.subject}
                          </span>
                          <Award className="h-4 w-4 text-[#FFB703]" />
                        </div>
                        <p className="font-display text-2xl font-extrabold text-[#4F46E5]">
                          {sub.score}%
                        </p>
                        <Progress value={sub.score} />
                        <p className="text-xs text-slate-500">
                          Question accuracy: {sub.accuracy}%
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">
                      Weekly Study Consistency
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 w-full">
                      {mounted ? (
                        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                          <BarChart data={studentDashboardMock.weeklyActivity}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                            <XAxis dataKey="day" stroke="#64748B" fontSize={12} />
                            <YAxis stroke="#64748B" fontSize={12} unit="h" />
                            <Tooltip />
                            <Bar dataKey="hours" name="Actual Hours" fill="#14213D" radius={[6, 6, 0, 0]} />
                            <Bar dataKey="target" name="Target Hours" fill="#FFB703" radius={[6, 6, 0, 0]} />
                          </BarChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="h-full w-full rounded-xl bg-slate-50 animate-pulse" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "notifications" && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Notifications</CardTitle>
                  <Button variant="outline" size="sm" onClick={markAllRead}>
                    Mark All Read
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`rounded-xl border p-4 flex items-start justify-between gap-3 ${
                        n.unread
                          ? "border-indigo-200 bg-indigo-50/50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Badge variant={n.unread ? "accent" : "secondary"}>
                            {n.category}
                          </Badge>
                          <span className="text-xs text-slate-400">{n.time}</span>
                        </div>
                        <p className="text-sm font-semibold text-[#14213D]">
                          {n.title}
                        </p>
                      </div>
                      {n.unread && (
                        <span className="h-2.5 w-2.5 rounded-full bg-[#4F46E5] mt-1.5 shrink-0" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeTab === "profile" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Student Profile (Sample Account)
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl border border-slate-200 p-4">
                    <span className="text-xs text-slate-500 block">Full Name</span>
                    <strong className="text-[#14213D]">{student.name}</strong>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <span className="text-xs text-slate-500 block">Student ID</span>
                    <strong className="text-[#14213D]">{student.rollId}</strong>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <span className="text-xs text-slate-500 block">Enrolled Batch</span>
                    <strong className="text-[#14213D]">{student.batch}</strong>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <span className="text-xs text-slate-500 block">Email Address</span>
                    <strong className="text-[#14213D]">{student.email}</strong>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <span className="text-xs text-slate-500 block">Phone</span>
                    <strong className="text-[#14213D]">{student.phone}</strong>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <span className="text-xs text-slate-500 block">City</span>
                    <strong className="text-[#14213D]">{student.city}</strong>
                  </div>
                </CardContent>
              </Card>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
