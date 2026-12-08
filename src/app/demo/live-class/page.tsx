"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  FileText,
  Hand,
  HelpCircle,
  Maximize2,
  MessageSquare,
  Mic,
  MicOff,
  Pause,
  Play,
  Radio,
  Send,
  Users,
  Video,
} from "lucide-react";
import { DualModeBar, FloatingProposalButton } from "@/components/layout/DualModeBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { liveClassesData } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input, Textarea, Label } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ChatMessage {
  id: string;
  sender: string;
  role: "student" | "teacher" | "you";
  text: string;
  time: string;
}

const initialMessages: ChatMessage[] = [
  {
    id: "m1",
    sender: "Prof. Meenakshi Iyer",
    role: "teacher",
    text: "Welcome everyone! Today we are solving Gauss's Law symmetry problems for JEE & Class 12 Boards.",
    time: "5:02 PM",
  },
  {
    id: "m2",
    sender: "Riya S.",
    role: "student",
    text: "Ma'am, does the Gaussian surface always have to pass through the point where field is needed?",
    time: "5:05 PM",
  },
  {
    id: "m3",
    sender: "Prof. Meenakshi Iyer",
    role: "teacher",
    text: "Great question Riya! Yes, we choose a symmetric closed surface passing through that point so E stays constant over the area.",
    time: "5:06 PM",
  },
];

export default function LiveClassDemoPage() {
  const activeSession = liveClassesData[0];
  const playerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [studentCount, setStudentCount] = useState(activeSession.studentsWatching);
  const [slideIndex, setSlideIndex] = useState(0);

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [chatInput, setChatInput] = useState("");

  const [doubtModalOpen, setDoubtModalOpen] = useState(false);
  const [doubtText, setDoubtText] = useState("");
  const [submittedDoubts, setSubmittedDoubts] = useState<string[]>([
    "Why is electric flux independent of the shape of the closed surface?",
  ]);
  const [notesDownloaded, setNotesDownloaded] = useState(false);

  const slides = [
    {
      title: "1. Gauss's Law Statement",
      formula: "Φ = ∮ E · dA = q_enclosed / ε₀",
      point: "Total electric flux through any closed surface depends solely on the net charge enclosed inside it.",
    },
    {
      title: "2. Flux Through a Cube Face",
      formula: "Φ_face = q / (6ε₀)",
      point: "When a point charge q sits at the exact center of a cube, all 6 faces share equal flux by symmetry.",
    },
    {
      title: "3. Infinite Line Charge Field",
      formula: "E = λ / (2πε₀r)",
      point: "Construct a coaxial cylindrical Gaussian surface of radius r and length L around the line charge.",
    },
  ];

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    const newMsg: ChatMessage = {
      id: `you-${Date.now()}`,
      sender: "You (Demo Student)",
      role: "you",
      text: trimmed,
      time: "Just now",
    };
    setMessages((prev) => [...prev, newMsg]);
    setChatInput("");
  };

  const handleToggleHand = () => {
    setHandRaised((prev) => {
      const next = !prev;
      setStudentCount((c) => (next ? c + 1 : activeSession.studentsWatching));
      return next;
    });
  };

  const handleFullScreen = () => {
    if (!playerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      playerRef.current.requestFullscreen?.().catch(() => {});
    }
  };

  const handleSubmitDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtText.trim()) return;
    setSubmittedDoubts((prev) => [doubtText.trim(), ...prev]);
    setDoubtText("");
    setDoubtModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <DualModeBar />
      <SiteHeader />

      {/* Explicit Demo Notice */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
            <span>
              <strong>Simulated Live Classroom Demo:</strong> This is an interactive concept preview, not an actual live broadcast. In production, live classes integrate with <strong>Zoom</strong> or a dedicated live streaming provider based on your institute&apos;s requirements.
            </span>
          </div>
          <Link href="/demo/student" className="font-semibold text-[#4F46E5] hover:underline">
            Student Dashboard →
          </Link>
        </div>
      </div>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Video Player + Controls + Notes/Upcoming */}
          <div className="lg:col-span-8 space-y-5">
            {/* Classroom Video Stage */}
            <div
              ref={playerRef}
              className="rounded-2xl overflow-hidden border border-slate-800 bg-[#14213D] text-white shadow-lg"
            >
              {/* Top Overlay Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950/60 px-4 py-3 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-white">
                    <Radio className="h-3 w-3 animate-pulse" />
                    Demo Live
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white">
                    {activeSession.subject}: {activeSession.topic}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1">
                    <Users className="h-3.5 w-3.5 text-[#FFB703]" />
                    {studentCount} Students (Sim.)
                  </span>
                </div>
              </div>

              {/* Main Teaching Board + Teacher PiP */}
              <div className="relative aspect-video bg-gradient-to-br from-[#14213D] to-[#1D2F57] p-6 sm:p-10 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <Badge variant="amber">Interactive Digital Board</Badge>
                  <div className="flex gap-1.5">
                    {slides.map((s, idx) => (
                      <button
                        key={s.title}
                        type="button"
                        onClick={() => setSlideIndex(idx)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                          slideIndex === idx
                            ? "bg-[#4F46E5] text-white"
                            : "bg-white/10 text-slate-300 hover:bg-white/20"
                        }`}
                      >
                        Slide {idx + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="my-auto max-w-xl space-y-4">
                  <p className="text-xs uppercase tracking-widest text-[#FFB703] font-semibold">
                    {isPlaying ? "Live Concept Board" : "Stream Paused (Demo)"}
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {slides[slideIndex].title}
                  </h2>
                  <div className="rounded-xl border border-white/20 bg-white/10 px-5 py-4 font-mono text-base sm:text-lg text-[#FFB703]">
                    {slides[slideIndex].formula}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                    {slides[slideIndex].point}
                  </p>
                </div>

                {/* Teacher Picture-in-Picture */}
                <div className="flex items-end justify-between gap-4">
                  <div className="flex items-center gap-2.5 rounded-xl bg-slate-950/70 border border-white/15 p-2 pr-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg">
                      <Image
                        src={activeSession.teacherImage}
                        alt={activeSession.teacherName}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        {activeSession.teacherName}
                      </p>
                      <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <Video className="h-3 w-3" /> Speaking
                      </p>
                    </div>
                  </div>

                  {handRaised && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFB703] px-3 py-1 text-xs font-bold text-[#14213D]">
                      <Hand className="h-3.5 w-3.5" />
                      Hand Raised
                    </span>
                  )}
                </div>
              </div>

              {/* Control Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-950 px-4 py-3 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    className="bg-white/10 text-white hover:bg-white/20"
                    onClick={() => setIsPlaying((p) => !p)}
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-4 w-4" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" /> Resume
                      </>
                    )}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    className="bg-white/10 text-white hover:bg-white/20"
                    onClick={() => setIsMuted((m) => !m)}
                  >
                    {isMuted ? (
                      <>
                        <MicOff className="h-4 w-4 text-rose-400" /> Muted
                      </>
                    ) : (
                      <>
                        <Mic className="h-4 w-4 text-emerald-400" /> Audio On
                      </>
                    )}
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant={handRaised ? "amber" : "secondary"}
                    className={!handRaised ? "bg-white/10 text-white hover:bg-white/20" : ""}
                    onClick={handleToggleHand}
                  >
                    <Hand className="h-4 w-4" />
                    {handRaised ? "Lower Hand" : "Raise Hand"}
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    variant="accent"
                    onClick={() => setDoubtModalOpen(true)}
                  >
                    <HelpCircle className="h-4 w-4" />
                    Ask a Doubt
                  </Button>

                  <Button
                    type="button"
                    size="sm"
                    variant="secondary"
                    className="bg-white/10 text-white hover:bg-white/20"
                    onClick={handleFullScreen}
                    aria-label="Toggle full screen"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Teacher Info + Tabs for Class Notes & Upcoming Lectures */}
            <Card>
              <CardContent className="p-5">
                <Tabs defaultValue="notes">
                  <TabsList className="w-full sm:w-auto">
                    <TabsTrigger value="notes">Class Notes & Doubts</TabsTrigger>
                    <TabsTrigger value="upcoming">Upcoming Lectures</TabsTrigger>
                    <TabsTrigger value="faculty">Teacher Profile</TabsTrigger>
                  </TabsList>

                  <TabsContent value="notes" className="space-y-4 pt-2">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <div className="flex items-center gap-3">
                        <FileText className="h-5 w-5 text-[#4F46E5]" />
                        <div>
                          <p className="text-sm font-bold text-[#14213D]">
                            Gauss_Law_Live_Annotated_Slides.pdf
                          </p>
                          <p className="text-xs text-slate-500">
                            Synced with board slides · 1.9 MB
                          </p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant={notesDownloaded ? "secondary" : "outline"}
                        onClick={() => setNotesDownloaded(true)}
                      >
                        {notesDownloaded ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                            Downloaded (Mock)
                          </>
                        ) : (
                          "Download Class Notes"
                        )}
                      </Button>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Doubt Queue ({submittedDoubts.length})
                      </p>
                      {submittedDoubts.map((d, i) => (
                        <div
                          key={i}
                          className="rounded-lg border border-slate-200 bg-white p-3 text-xs text-slate-700"
                        >
                          <span className="font-semibold text-[#4F46E5]">Q:</span> {d}
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="upcoming" className="space-y-3 pt-2">
                    {liveClassesData.slice(1).map((cls) => (
                      <div
                        key={cls.id}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-4"
                      >
                        <div>
                          <Badge variant="secondary">{cls.subject}</Badge>
                          <p className="text-sm font-bold text-[#14213D] mt-1">
                            {cls.topic}
                          </p>
                          <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                            <Calendar className="h-3.5 w-3.5" />
                            {cls.scheduledDate} · {cls.scheduledTime} ({cls.duration})
                          </p>
                        </div>
                        <Badge variant="accent">Reminder Set</Badge>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="faculty" className="pt-2">
                    <div className="flex items-center gap-4">
                      <div className="relative h-16 w-16 overflow-hidden rounded-full border border-slate-200 shrink-0">
                        <Image
                          src={activeSession.teacherImage}
                          alt={activeSession.teacherName}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#14213D]">
                          {activeSession.teacherName}
                        </h3>
                        <p className="text-xs font-medium text-[#4F46E5]">
                          {activeSession.teacherRole}
                        </p>
                        <p className="text-xs text-slate-600 mt-1">
                          Batch: {activeSession.batchName} · Proposed live integration: Zoom Pro or dedicated streaming provider.
                        </p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Right: Live Chat Panel */}
          <div className="lg:col-span-4">
            <Card className="h-full flex flex-col max-h-[680px]">
              <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-[#4F46E5]" />
                  <h3 className="font-display text-sm font-bold text-[#14213D]">
                    Live Classroom Chat
                  </h3>
                </div>
                <Badge variant="success">Active</Badge>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-xl p-3 text-xs space-y-1 border ${
                      msg.role === "teacher"
                        ? "bg-indigo-50 border-indigo-200"
                        : msg.role === "you"
                        ? "bg-[#14213D] text-white border-[#14213D]"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-bold ${
                          msg.role === "teacher"
                            ? "text-[#4F46E5]"
                            : msg.role === "you"
                            ? "text-[#FFB703]"
                            : "text-[#14213D]"
                        }`}
                      >
                        {msg.sender}
                      </span>
                      <span
                        className={`text-[10px] ${
                          msg.role === "you" ? "text-slate-300" : "text-slate-400"
                        }`}
                      >
                        {msg.time}
                      </span>
                    </div>
                    <p
                      className={`leading-relaxed ${
                        msg.role === "you" ? "text-slate-100" : "text-slate-700"
                      }`}
                    >
                      {msg.text}
                    </p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSendChat}
                className="p-3 border-t border-slate-200 bg-white flex gap-2"
              >
                <Input
                  placeholder="Type a message in class chat..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                />
                <Button type="submit" variant="accent" size="icon" aria-label="Send chat message">
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </main>

      <Dialog open={doubtModalOpen} onOpenChange={setDoubtModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Ask a Doubt to Faculty</DialogTitle>
            <DialogDescription>
              Submit your question to the live teacher doubt queue (local demo interaction).
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitDoubt} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="doubt-input">Your Question</Label>
              <Textarea
                id="doubt-input"
                required
                placeholder="e.g., How do we determine flux when the charge lies on the edge of the cube?"
                value={doubtText}
                onChange={(e) => setDoubtText(e.target.value)}
              />
            </div>
            <Button type="submit" variant="accent" className="w-full">
              Submit to Doubt Queue
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <SiteFooter />
      <FloatingProposalButton />
    </div>
  );
}
