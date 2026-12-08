"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Lock,
  Pause,
  Play,
  Plus,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { DualModeBar, FloatingProposalButton } from "@/components/layout/DualModeBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { recordedLecturesData } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

interface BookmarkItem {
  id: string;
  lectureId: string;
  timeSeconds: number;
  label: string;
}

function formatTime(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = Math.floor(totalSeconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function RecordedLectureDemoPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentLecture = recordedLecturesData[activeIndex];

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(640);
  const [playbackSpeed, setPlaybackSpeed] = useState("1x");
  const [quality, setQuality] = useState("1080p");
  const [showWatermark, setShowWatermark] = useState(true);
  const [completedIds, setCompletedIds] = useState<string[]>(["lec-1"]);
  const [notesDownloaded, setNotesDownloaded] = useState<string | null>(null);

  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([
    {
      id: "bm-1",
      lectureId: "lec-1",
      timeSeconds: 512,
      label: "Range vs Angle Formula Derivation",
    },
    {
      id: "bm-2",
      lectureId: "lec-2",
      timeSeconds: 780,
      label: "King's Property JEE Solved Example",
    },
  ]);
  const [bookmarkLabel, setBookmarkLabel] = useState("");

  useEffect(() => {
    if (!isPlaying) return;
    const speedNum = parseFloat(playbackSpeed.replace("x", "")) || 1;
    const timer = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev >= currentLecture.durationSeconds) {
          setIsPlaying(false);
          return currentLecture.durationSeconds;
        }
        return Math.min(currentLecture.durationSeconds, prev + speedNum);
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, playbackSpeed, currentLecture.durationSeconds]);

  const handleSelectLecture = (idx: number) => {
    setActiveIndex(idx);
    setCurrentTime(180);
    setIsPlaying(false);
  };

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddBookmark = (e: React.FormEvent) => {
    e.preventDefault();
    const label = bookmarkLabel.trim() || `Concept Marker @ ${formatTime(currentTime)}`;
    setBookmarks((prev) => [
      {
        id: `bm-${Date.now()}`,
        lectureId: currentLecture.id,
        timeSeconds: Math.floor(currentTime),
        label,
      },
      ...prev,
    ]);
    setBookmarkLabel("");
  };

  const overallCompletionPercent = Math.round(
    (completedIds.length / recordedLecturesData.length) * 100
  );

  const lectureBookmarks = bookmarks.filter(
    (b) => b.lectureId === currentLecture.id
  );

  const progressPercent = Math.round(
    (currentTime / currentLecture.durationSeconds) * 100
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <DualModeBar />
      <SiteHeader />

      <div className="bg-indigo-50 border-b border-indigo-200/80 px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-[#14213D]">
            <Badge variant="accent">Recorded Lecture Player Demo</Badge>
            <span className="text-slate-600">
              Interactive player simulation with speed/quality controls, bookmarks, notes, and watermark preview.
            </span>
          </div>
          <Link href="/demo/student" className="font-semibold text-[#4F46E5] hover:underline">
            ← Back to Student Dashboard
          </Link>
        </div>
      </div>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Player & Controls */}
          <div className="lg:col-span-8 space-y-5">
            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0F172A] text-white shadow-lg">
              {/* Video Area */}
              <div className="relative aspect-video bg-gradient-to-br from-[#14213D] via-[#1B2B4E] to-[#0F172A] p-6 sm:p-10 flex flex-col justify-between select-none">
                {/* Student-Specific Watermark Visual Preview */}
                {showWatermark && (
                  <div
                    className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
                    aria-hidden="true"
                  >
                    <div className="rotate-[-18deg] rounded-lg border border-white/15 bg-white/5 px-4 py-1.5 text-xs sm:text-sm font-mono text-white/40 tracking-wider">
                      Aarav Sharma · EDU-2026-1048 · +91-98112-45890
                    </div>
                  </div>
                )}

                <div className="relative z-10 flex items-center justify-between text-xs text-slate-300">
                  <span className="rounded-md bg-white/10 px-2.5 py-1 font-medium">
                    {currentLecture.subject} · {currentLecture.chapter}
                  </span>
                  <span className="rounded-md bg-white/10 px-2.5 py-1 font-mono">
                    {quality} · {playbackSpeed}
                  </span>
                </div>

                <div className="relative z-10 my-auto text-center space-y-3 max-w-xl mx-auto">
                  <p className="text-xs uppercase tracking-widest text-[#FFB703] font-semibold">
                    {isPlaying ? "Playing Lecture" : "Lecture Paused"}
                  </p>
                  <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {currentLecture.title}
                  </h1>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {currentLecture.summary}
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#4F46E5] text-white shadow-lg hover:bg-[#4338CA] transition-transform hover:scale-105 cursor-pointer"
                      aria-label={isPlaying ? "Pause lecture" : "Play lecture"}
                    >
                      {isPlaying ? (
                        <Pause className="h-6 w-6" />
                      ) : (
                        <Play className="h-6 w-6 ml-0.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="relative z-10 text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Instructor: {currentLecture.instructor}</span>
                  <span>Simulated Bunny Stream Player</span>
                </div>
              </div>

              {/* Scrubber & Controls */}
              <div className="bg-slate-950 px-4 py-3.5 space-y-3 border-t border-white/10">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-slate-300 w-12">
                    {formatTime(currentTime)}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={currentLecture.durationSeconds}
                    value={currentTime}
                    onChange={(e) => setCurrentTime(Number(e.target.value))}
                    aria-label="Seek lecture timeline"
                    className="flex-1 accent-[#4F46E5] cursor-pointer"
                  />
                  <span className="font-mono text-xs text-slate-400 w-12 text-right">
                    {currentLecture.duration}
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      className="bg-white/10 text-white hover:bg-white/20"
                      onClick={() => setIsPlaying((p) => !p)}
                    >
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      {isPlaying ? "Pause" : "Play"}
                    </Button>

                    {/* Playback Speed */}
                    <select
                      aria-label="Playback speed"
                      value={playbackSpeed}
                      onChange={(e) => setPlaybackSpeed(e.target.value)}
                      className="h-8 rounded-md border border-white/15 bg-slate-900 px-2 text-xs text-white focus:outline-none"
                    >
                      {["0.75x", "1x", "1.25x", "1.5x", "2x"].map((s) => (
                        <option key={s} value={s}>
                          Speed {s}
                        </option>
                      ))}
                    </select>

                    {/* Video Quality */}
                    <select
                      aria-label="Video quality"
                      value={quality}
                      onChange={(e) => setQuality(e.target.value)}
                      className="h-8 rounded-md border border-white/15 bg-slate-900 px-2 text-xs text-white focus:outline-none"
                    >
                      {["360p", "720p", "1080p"].map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      className="bg-white/10 text-white hover:bg-white/20"
                      disabled={activeIndex === 0}
                      onClick={() => handleSelectLecture(activeIndex - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Prev
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="secondary"
                      className="bg-white/10 text-white hover:bg-white/20"
                      disabled={activeIndex === recordedLecturesData.length - 1}
                      onClick={() => handleSelectLecture(activeIndex + 1)}
                    >
                      Next
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Bar: Mark Completed, Notes, Watermark Preview */}
            <Card>
              <CardContent className="p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Button
                      type="button"
                      variant={
                        completedIds.includes(currentLecture.id)
                          ? "secondary"
                          : "accent"
                      }
                      size="sm"
                      onClick={() => toggleCompleted(currentLecture.id)}
                    >
                      <CheckCircle2
                        className={`h-4 w-4 ${
                          completedIds.includes(currentLecture.id)
                            ? "text-emerald-600"
                            : ""
                        }`}
                      />
                      {completedIds.includes(currentLecture.id)
                        ? "Completed"
                        : "Mark as Completed"}
                    </Button>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setNotesDownloaded(currentLecture.id)}
                    >
                      <Download className="h-4 w-4" />
                      {notesDownloaded === currentLecture.id
                        ? `Saved: ${currentLecture.notesFile}`
                        : "Download Notes (PDF)"}
                    </Button>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Eye className="h-4 w-4 text-slate-500" />
                    <span className="text-xs font-medium text-slate-700">
                      Watermark Preview
                    </span>
                    <Switch
                      checked={showWatermark}
                      onCheckedChange={setShowWatermark}
                      aria-label="Toggle student watermark preview"
                    />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex items-start gap-2.5 text-xs text-slate-600">
                  <ShieldAlert className="h-4 w-4 text-[#4F46E5] shrink-0 mt-0.5" />
                  <span>
                    <strong>Content Protection Preview:</strong> The dynamic student-ID watermark above illustrates how paid lecture access can deter screen recording visually. Full token-gated video URLs and advanced DRM can be configured in the production deployment; this prototype does not implement real DRM.
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Personal Bookmarks */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <Bookmark className="h-4 w-4 text-[#4F46E5]" />
                  Personal Timestamp Bookmarks ({lectureBookmarks.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <form onSubmit={handleAddBookmark} className="flex gap-2">
                  <Input
                    placeholder={`Add note at ${formatTime(currentTime)} (e.g., Important formula)`}
                    value={bookmarkLabel}
                    onChange={(e) => setBookmarkLabel(e.target.value)}
                  />
                  <Button type="submit" variant="default" size="sm" className="shrink-0">
                    <Plus className="h-4 w-4" />
                    Bookmark
                  </Button>
                </form>

                {lectureBookmarks.length === 0 ? (
                  <p className="text-xs text-slate-500 py-2">
                    No bookmarks added for this lecture yet. Pause at any timestamp and save a quick revision marker.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {lectureBookmarks.map((bm) => (
                      <div
                        key={bm.id}
                        className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 text-xs"
                      >
                        <button
                          type="button"
                          onClick={() => setCurrentTime(bm.timeSeconds)}
                          className="flex items-center gap-2.5 text-left hover:text-[#4F46E5] cursor-pointer"
                        >
                          <span className="rounded bg-indigo-50 px-2 py-0.5 font-mono font-bold text-[#4F46E5]">
                            {formatTime(bm.timeSeconds)}
                          </span>
                          <span className="font-medium text-slate-800">{bm.label}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setBookmarks((prev) =>
                              prev.filter((item) => item.id !== bm.id)
                            )
                          }
                          aria-label="Delete bookmark"
                          className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar: Progress & Chapter List */}
          <div className="lg:col-span-4 space-y-5">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Module Learning Progress</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">
                    {completedIds.length} of {recordedLecturesData.length} lectures completed
                  </span>
                  <span className="font-bold text-[#14213D]">
                    {overallCompletionPercent}%
                  </span>
                </div>
                <Progress value={overallCompletionPercent} />
                <p className="text-[11px] text-slate-500">
                  Current video position: {progressPercent}%
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Chapter Lecture Playlist</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {recordedLecturesData.map((lec, idx) => {
                  const isActive = idx === activeIndex;
                  const isDone = completedIds.includes(lec.id);
                  return (
                    <button
                      key={lec.id}
                      type="button"
                      onClick={() => handleSelectLecture(idx)}
                      className={`w-full text-left rounded-xl border p-3.5 transition-all cursor-pointer ${
                        isActive
                          ? "border-[#4F46E5] bg-indigo-50/70"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[11px] font-semibold text-[#4F46E5]">
                              {lec.subject}
                            </span>
                            {!lec.freePreview && (
                              <Lock className="h-3 w-3 text-amber-600" />
                            )}
                          </div>
                          <p className="text-xs font-bold text-[#14213D] leading-snug">
                            {idx + 1}. {lec.title}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {lec.chapter} · {lec.duration}
                          </p>
                        </div>
                        {isDone && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <SiteFooter />
      <FloatingProposalButton />
    </div>
  );
}
