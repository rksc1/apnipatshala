"use client";

import { useState } from "react";
import Link from "next/link";
import { useIsClient } from "@/lib/useIsClient";
import {
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  CreditCard,
  GraduationCap,
  Layers,
  LayoutDashboard,
  Plus,
  Radio,
  Search,
  Upload,
  Users,
  Video,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { DualModeBar, FloatingProposalButton } from "@/components/layout/DualModeBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { brandConfig } from "@/config/site";
import {
  adminMockData,
  coursesData,
  facultyData,
  liveClassesData,
  recordedLecturesData,
} from "@/data/mockData";
import { formatINR } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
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

type AdminTab =
  | "overview"
  | "courses"
  | "batches"
  | "students"
  | "faculty"
  | "lectures"
  | "live"
  | "tests"
  | "payments"
  | "notifications"
  | "reports";

const adminNav: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "courses", label: "Courses", icon: BookOpen },
  { id: "batches", label: "Batches", icon: Layers },
  { id: "students", label: "Students", icon: Users },
  { id: "faculty", label: "Faculty", icon: GraduationCap },
  { id: "lectures", label: "Upload Lectures", icon: Video },
  { id: "live", label: "Schedule Live", icon: Radio },
  { id: "tests", label: "Create Tests", icon: ClipboardList },
  { id: "payments", label: "Payment History", icon: CreditCard },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "reports", label: "Reports", icon: BarChart3 },
];

export default function AdminDashboardDemoPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const mounted = useIsClient();
  const [studentQuery, setStudentQuery] = useState("");

  // Local state lists so modals actually demonstrate adding items
  const [courses, setCourses] = useState(coursesData);
  const [lectures, setLectures] = useState(recordedLecturesData);
  const [liveSchedule, setLiveSchedule] = useState(liveClassesData);
  const [testsList, setTestsList] = useState([
    { id: "TST-01", title: "JEE Main Full Mock #05", questions: 90, duration: "180 mins", status: "Published" },
    { id: "TST-02", title: "NEET Biology NCERT Drill", questions: 45, duration: "45 mins", status: "Published" },
  ]);
  const [sentAnnouncements, setSentAnnouncements] = useState([
    { id: "A-1", title: "Part Test 04 Solutions Uploaded", audience: "JEE Lakshya 2027", sent: "Yesterday" },
  ]);

  // Modals
  const [courseModal, setCourseModal] = useState(false);
  const [lectureModal, setLectureModal] = useState(false);
  const [liveModal, setLiveModal] = useState(false);

  // Form states
  const [newCourseTitle, setNewCourseTitle] = useState("");
  const [newCourseFee, setNewCourseFee] = useState("9999");
  const [newCourseDuration, setNewCourseDuration] = useState("10 Months");

  const [newLecTitle, setNewLecTitle] = useState("");
  const [newLecSubject, setNewLecSubject] = useState<"Physics" | "Chemistry" | "Mathematics" | "Biology">("Physics");
  const [newLecChapter, setNewLecChapter] = useState("");

  const [newLiveTopic, setNewLiveTopic] = useState("");
  const [newLiveSubject, setNewLiveSubject] = useState("Physics");
  const [newLiveTime, setNewLiveTime] = useState("6:00 PM – 7:15 PM IST");

  const [newTestTitle, setNewTestTitle] = useState("");
  const [announceText, setAnnounceText] = useState("");
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);

  const notify = (msg: string) => {
    setFeedbackBanner(msg);
    setTimeout(() => setFeedbackBanner(null), 4000);
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseTitle.trim()) return;
    setCourses((prev) => [
      {
        ...prev[0],
        id: `course-${Date.now()}`,
        title: newCourseTitle.trim(),
        samplePrice: Number(newCourseFee) || 9999,
        duration: newCourseDuration,
        badge: "New Batch (Demo)",
        lecturesCount: 120,
      },
      ...prev,
    ]);
    setNewCourseTitle("");
    setCourseModal(false);
    setActiveTab("courses");
    notify("New course added to local prototype state.");
  };

  const handleUploadLecture = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLecTitle.trim()) return;
    setLectures((prev) => [
      {
        id: `lec-${Date.now()}`,
        title: newLecTitle.trim(),
        chapter: newLecChapter.trim() || "Chapter 01 · Demo Module",
        subject: newLecSubject,
        duration: "45:00",
        durationSeconds: 2700,
        instructor: "Prof. Meenakshi Iyer",
        freePreview: true,
        progress: 0,
        thumbnailAccent: "#4F46E5",
        summary: "Newly uploaded lecture entry in interactive admin demonstration.",
        notesFile: "Demo_Lecture_Notes.pdf",
      },
      ...prev,
    ]);
    setNewLecTitle("");
    setNewLecChapter("");
    setLectureModal(false);
    setActiveTab("lectures");
    notify("Recorded lecture added to library (local simulation).");
  };

  const handleScheduleLive = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLiveTopic.trim()) return;
    setLiveSchedule((prev) => [
      {
        id: `live-${Date.now()}`,
        subject: newLiveSubject,
        topic: newLiveTopic.trim(),
        teacherName: "Prof. Arvind Kulkarni",
        teacherRole: "Senior Faculty",
        teacherImage: "/images/faculty-2.jpg",
        scheduledDate: "Tomorrow",
        scheduledTime: newLiveTime,
        duration: "75 mins",
        status: "Upcoming",
        studentsWatching: 0,
        batchName: "JEE Lakshya 2027",
      },
      ...prev,
    ]);
    setNewLiveTopic("");
    setLiveModal(false);
    setActiveTab("live");
    notify("Live class scheduled in local demonstration state.");
  };

  const filteredStudents = adminMockData.students.filter(
    (s) =>
      s.name.toLowerCase().includes(studentQuery.toLowerCase()) ||
      s.batch.toLowerCase().includes(studentQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <DualModeBar />
      <SiteHeader />

      {/* Top Strip */}
      <div className="bg-slate-900 text-white px-4 sm:px-6 lg:px-8 py-2.5 border-b border-slate-800">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2">
            <Badge variant="amber">Admin & Teacher Dashboard Demo</Badge>
            <span className="text-slate-300">
              Manage courses, batches, lectures, live classes, and illustrative revenue in real time.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="accent" onClick={() => setCourseModal(true)}>
              <Plus className="h-3.5 w-3.5" /> Create Course
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              onClick={() => setLectureModal(true)}
            >
              <Upload className="h-3.5 w-3.5" /> Upload Lecture
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              onClick={() => setLiveModal(true)}
            >
              <Calendar className="h-3.5 w-3.5" /> Schedule Class
            </Button>
          </div>
        </div>
      </div>

      {feedbackBanner && (
        <div className="bg-emerald-50 border-b border-emerald-200 px-4 py-2 text-center text-xs font-semibold text-emerald-800 flex items-center justify-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          {feedbackBanner}
        </div>
      )}

      <div className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar */}
          <aside className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
            <div className="px-3 py-2.5 border-b border-slate-100 mb-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Institute Control Panel
              </p>
              <p className="text-sm font-bold text-[#14213D]">{brandConfig.shortName} Admin</p>
            </div>
            <nav className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1">
              {adminNav.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#14213D] text-white"
                        : "text-slate-600 hover:bg-slate-100 hover:text-[#14213D]"
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[#FFB703]" : "text-slate-400"
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-9 space-y-6">
            {activeTab === "overview" && (
              <>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="p-5">
                      <span className="text-xs text-slate-500">Total Students (Sim.)</span>
                      <p className="font-display text-2xl font-extrabold text-[#14213D] mt-1">
                        112
                      </p>
                      <span className="text-[11px] text-emerald-600 font-medium">
                        +14 this month
                      </span>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-5">
                      <span className="text-xs text-slate-500">Active Courses</span>
                      <p className="font-display text-2xl font-extrabold text-[#14213D] mt-1">
                        {courses.length}
                      </p>
                      <span className="text-[11px] text-slate-500">
                        {adminMockData.batches.length} running batches
                      </span>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-5">
                      <span className="text-xs text-slate-500">Total Faculty</span>
                      <p className="font-display text-2xl font-extrabold text-[#14213D] mt-1">
                        {facultyData.length}
                      </p>
                      <span className="text-[11px] text-slate-500">
                        Illustrative team
                      </span>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-5">
                      <span className="text-xs text-slate-500">Upcoming Live Classes</span>
                      <p className="font-display text-2xl font-extrabold text-[#4F46E5] mt-1">
                        {liveSchedule.length}
                      </p>
                      <span className="text-[11px] text-slate-500">
                        Next at 5:00 PM IST
                      </span>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">
                      Illustrative Monthly Fee Collection Overview (₹)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 w-full">
                      {mounted ? (
                        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                          <AreaChart data={adminMockData.revenueSeries}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                            <XAxis dataKey="month" stroke="#64748B" fontSize={12} />
                            <YAxis
                              stroke="#64748B"
                              fontSize={12}
                              tickFormatter={(v) => `₹${v / 1000}k`}
                            />
                            <Tooltip
                              formatter={(value) => [
                                formatINR(Number(value)),
                                "Sample Revenue",
                              ]}
                            />
                            <Area
                              type="monotone"
                              dataKey="revenue"
                              stroke="#4F46E5"
                              fill="#4F46E5"
                              fillOpacity={0.14}
                              strokeWidth={2.5}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      ) : (
                        <div className="h-full w-full rounded-xl bg-slate-50 animate-pulse" />
                      )}
                    </div>
                  </CardContent>
                </Card>
              </>
            )}

            {activeTab === "courses" && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Course Management ({courses.length})</CardTitle>
                  <Button size="sm" variant="accent" onClick={() => setCourseModal(true)}>
                    <Plus className="h-4 w-4" /> Create Course
                  </Button>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Course Title</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Lectures</TableHead>
                        <TableHead>Sample Fee</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {courses.map((c) => (
                        <TableRow key={c.id}>
                          <TableCell className="font-semibold text-[#14213D]">
                            {c.title}
                          </TableCell>
                          <TableCell>{c.duration}</TableCell>
                          <TableCell>{c.lecturesCount}</TableCell>
                          <TableCell>{formatINR(c.samplePrice)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}

            {activeTab === "batches" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Batch Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Batch</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Lead Faculty</TableHead>
                        <TableHead>Students</TableHead>
                        <TableHead>Schedule</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {adminMockData.batches.map((b) => (
                        <TableRow key={b.id}>
                          <TableCell className="font-semibold text-[#14213D]">
                            {b.name}
                          </TableCell>
                          <TableCell>{b.course}</TableCell>
                          <TableCell>{b.faculty}</TableCell>
                          <TableCell>{b.students}</TableCell>
                          <TableCell>{b.timing}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}

            {activeTab === "students" && (
              <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <CardTitle className="text-lg">Student Directory (Sample)</CardTitle>
                  <div className="relative w-full sm:w-64">
                    <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                    <Input
                      placeholder="Search student or batch..."
                      value={studentQuery}
                      onChange={(e) => setStudentQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead>Batch</TableHead>
                        <TableHead>Attendance</TableHead>
                        <TableHead>Fee Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.map((s) => (
                        <TableRow key={s.id}>
                          <TableCell className="font-mono text-xs">{s.id}</TableCell>
                          <TableCell className="font-semibold text-[#14213D]">
                            {s.name}
                          </TableCell>
                          <TableCell>{s.batch}</TableCell>
                          <TableCell>{s.attendance}</TableCell>
                          <TableCell>
                            <Badge
                              variant={s.feeStatus === "Paid" ? "success" : "amber"}
                            >
                              {s.feeStatus}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}

            {activeTab === "faculty" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Faculty Management</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {facultyData.map((f) => (
                    <div
                      key={f.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                    >
                      <div>
                        <p className="font-bold text-[#14213D]">{f.name}</p>
                        <p className="text-xs text-slate-500">
                          {f.subject} · {f.qualifications}
                        </p>
                      </div>
                      <Badge variant="accent">{f.experience}</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeTab === "lectures" && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">
                    Recorded Lectures ({lectures.length})
                  </CardTitle>
                  <Button size="sm" variant="accent" onClick={() => setLectureModal(true)}>
                    <Upload className="h-4 w-4" /> Upload Lecture
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {lectures.map((l) => (
                    <div
                      key={l.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                    >
                      <div>
                        <Badge variant="secondary">{l.subject}</Badge>
                        <p className="font-bold text-sm text-[#14213D] mt-1">
                          {l.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {l.chapter} · {l.duration}
                        </p>
                      </div>
                      <Button asChild variant="outline" size="sm">
                        <Link href="/demo/lecture">Preview Player</Link>
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeTab === "live" && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">
                    Scheduled Live Classes ({liveSchedule.length})
                  </CardTitle>
                  <Button size="sm" variant="accent" onClick={() => setLiveModal(true)}>
                    <Calendar className="h-4 w-4" /> Schedule Live Class
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3">
                  {liveSchedule.map((cls) => (
                    <div
                      key={cls.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <Badge variant="accent">{cls.subject}</Badge>
                          <Badge variant={cls.status === "Live" ? "danger" : "secondary"}>
                            {cls.status}
                          </Badge>
                        </div>
                        <p className="font-bold text-sm text-[#14213D] mt-1">
                          {cls.topic}
                        </p>
                        <p className="text-xs text-slate-500">
                          {cls.teacherName} · {cls.scheduledDate} · {cls.scheduledTime}
                        </p>
                      </div>
                      <Button asChild variant="outline" size="sm">
                        <Link href="/demo/live-class">Open Classroom</Link>
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {activeTab === "tests" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Create & Manage Online Tests</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newTestTitle.trim()) return;
                      setTestsList((prev) => [
                        {
                          id: `TST-0${prev.length + 1}`,
                          title: newTestTitle.trim(),
                          questions: 30,
                          duration: "60 mins",
                          status: "Draft (Demo)",
                        },
                        ...prev,
                      ]);
                      setNewTestTitle("");
                      notify("Sample test paper created locally.");
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      placeholder="New test title (e.g., Optics Chapter Quiz)"
                      value={newTestTitle}
                      onChange={(e) => setNewTestTitle(e.target.value)}
                    />
                    <Button type="submit" variant="accent">
                      Create Test
                    </Button>
                  </form>

                  <div className="space-y-2.5">
                    {testsList.map((t) => (
                      <div
                        key={t.id}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-3.5 text-sm"
                      >
                        <div>
                          <p className="font-bold text-[#14213D]">{t.title}</p>
                          <p className="text-xs text-slate-500">
                            {t.questions} Questions · {t.duration}
                          </p>
                        </div>
                        <Badge variant="success">{t.status}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "payments" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    Payment History (Illustrative Razorpay Ledger)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Ref ID</TableHead>
                        <TableHead>Student</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead>Amount</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {adminMockData.payments.map((p) => (
                        <TableRow key={p.txnId}>
                          <TableCell className="font-mono text-xs">{p.txnId}</TableCell>
                          <TableCell className="font-semibold text-[#14213D]">
                            {p.student}
                          </TableCell>
                          <TableCell>{p.course}</TableCell>
                          <TableCell>{p.method}</TableCell>
                          <TableCell className="font-bold">{formatINR(p.amount)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            )}

            {activeTab === "notifications" && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Broadcast Student Notification</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!announceText.trim()) return;
                      setSentAnnouncements((prev) => [
                        {
                          id: `A-${Date.now()}`,
                          title: announceText.trim(),
                          audience: "All Active Batches",
                          sent: "Just now",
                        },
                        ...prev,
                      ]);
                      setAnnounceText("");
                      notify("Announcement dispatched to demo batch feed.");
                    }}
                    className="flex gap-2"
                  >
                    <Input
                      placeholder="Write an announcement for students..."
                      value={announceText}
                      onChange={(e) => setAnnounceText(e.target.value)}
                    />
                    <Button type="submit" variant="accent">
                      Send Alert
                    </Button>
                  </form>

                  <div className="space-y-2.5">
                    {sentAnnouncements.map((a) => (
                      <div
                        key={a.id}
                        className="rounded-xl border border-slate-200 p-3.5 text-sm flex items-center justify-between"
                      >
                        <div>
                          <p className="font-semibold text-[#14213D]">{a.title}</p>
                          <p className="text-xs text-slate-500">Audience: {a.audience}</p>
                        </div>
                        <span className="text-xs text-slate-400">{a.sent}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "reports" && (
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">
                    Academic & Enrolment Reports
                  </CardTitle>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => notify("Mock CSV report generated locally.")}
                  >
                    Export Summary (Demo)
                  </Button>
                </CardHeader>
                <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div className="rounded-xl border border-slate-200 p-4">
                    <span className="text-xs text-slate-500">Average Batch Attendance</span>
                    <p className="font-display text-2xl font-bold text-[#14213D] mt-1">
                      90.4%
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <span className="text-xs text-slate-500">Mock Test Completion</span>
                    <p className="font-display text-2xl font-bold text-[#4F46E5] mt-1">
                      84%
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-4">
                    <span className="text-xs text-slate-500">Video Watch Retention</span>
                    <p className="font-display text-2xl font-bold text-emerald-600 mt-1">
                      78%
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </main>
        </div>
      </div>

      {/* Create Course Modal */}
      <Dialog open={courseModal} onOpenChange={setCourseModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Create New Course (Demo)</DialogTitle>
            <DialogDescription>
              Add a sample batch to the local course catalogue.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateCourse} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="c-title">Course Title</Label>
              <Input
                id="c-title"
                required
                placeholder="e.g., JEE Crash Course 2027"
                value={newCourseTitle}
                onChange={(e) => setNewCourseTitle(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="c-fee">Illustrative Fee (₹)</Label>
                <Input
                  id="c-fee"
                  type="number"
                  value={newCourseFee}
                  onChange={(e) => setNewCourseFee(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="c-dur">Duration</Label>
                <Input
                  id="c-dur"
                  value={newCourseDuration}
                  onChange={(e) => setNewCourseDuration(e.target.value)}
                />
              </div>
            </div>
            <Button type="submit" variant="accent" className="w-full">
              Publish Course (Local State)
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Upload Lecture Modal */}
      <Dialog open={lectureModal} onOpenChange={setLectureModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Upload Recorded Lecture (Demo)</DialogTitle>
            <DialogDescription>
              Simulates uploading a video lecture to Bunny Stream and attaching chapter metadata.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUploadLecture} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="l-title">Lecture Title</Label>
              <Input
                id="l-title"
                required
                placeholder="e.g., Rotational Dynamics — Moment of Inertia"
                value={newLecTitle}
                onChange={(e) => setNewLecTitle(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="l-sub">Subject</Label>
                <select
                  id="l-sub"
                  value={newLecSubject}
                  onChange={(e) =>
                    setNewLecSubject(
                      e.target.value as "Physics" | "Chemistry" | "Mathematics" | "Biology"
                    )
                  }
                  className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm"
                >
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Biology">Biology</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="l-chap">Chapter</Label>
                <Input
                  id="l-chap"
                  placeholder="Chapter 07"
                  value={newLecChapter}
                  onChange={(e) => setNewLecChapter(e.target.value)}
                />
              </div>
            </div>
            <Button type="submit" variant="accent" className="w-full">
              Add Lecture to Library
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {/* Schedule Live Class Modal */}
      <Dialog open={liveModal} onOpenChange={setLiveModal}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Schedule Live Class (Demo)</DialogTitle>
            <DialogDescription>
              Simulates creating a live Zoom/streaming session for a batch.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleScheduleLive} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="live-topic">Session Topic</Label>
              <Input
                id="live-topic"
                required
                placeholder="e.g., Wave Optics Interference Doubt Clinic"
                value={newLiveTopic}
                onChange={(e) => setNewLiveTopic(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="live-sub">Subject</Label>
                <Input
                  id="live-sub"
                  value={newLiveSubject}
                  onChange={(e) => setNewLiveSubject(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="live-time">Time Slot</Label>
                <Input
                  id="live-time"
                  value={newLiveTime}
                  onChange={(e) => setNewLiveTime(e.target.value)}
                />
              </div>
            </div>
            <Button type="submit" variant="accent" className="w-full">
              Schedule Session
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <SiteFooter />
      <FloatingProposalButton />
    </div>
  );
}
