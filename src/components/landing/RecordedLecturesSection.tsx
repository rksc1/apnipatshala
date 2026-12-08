"use client";

import { useState } from "react";
import Link from "next/link";
import { Play, Clock, LockOpen, Lock, Pause, Volume2 } from "lucide-react";
import { recordedLecturesData, type RecordedLectureItem } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export function RecordedLecturesSection() {
  const [previewLecture, setPreviewLecture] = useState<RecordedLectureItem | null>(
    null
  );
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <section id="recorded-lectures" className="py-16 lg:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <Badge variant="amber">Anytime Revision Library</Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
              Recorded Video Lectures
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              HD chapter-wise recorded lectures with playback speed control, annotated notes, bookmarks, and student progress tracking.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/demo/lecture">Open Full Lecture Player Demo</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recordedLecturesData.map((lec) => (
            <Card
              key={lec.id}
              className="overflow-hidden flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div>
                {/* Simulated Crisp Video Thumbnail */}
                <div className="relative h-40 bg-[#14213D] p-4 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-semibold">
                      {lec.subject}
                    </span>
                    {lec.freePreview ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-300/40 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                        <LockOpen className="h-3 w-3" />
                        Free Preview
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#FFB703]/20 border border-[#FFB703]/40 px-2 py-0.5 text-[10px] font-semibold text-[#FFB703]">
                        <Lock className="h-3 w-3" />
                        Enrolled Preview
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(true);
                      setPreviewLecture(lec);
                    }}
                    aria-label={`Play preview for ${lec.title}`}
                    className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-[#14213D] shadow-lg transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Play className="h-5 w-5 fill-[#4F46E5] text-[#4F46E5] ml-0.5" />
                  </button>

                  <div className="flex items-center justify-between text-[11px] text-slate-200">
                    <span className="truncate">{lec.chapter}</span>
                    <span className="inline-flex items-center gap-1 shrink-0 font-mono">
                      <Clock className="h-3 w-3" />
                      {lec.duration}
                    </span>
                  </div>
                </div>

                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#14213D] leading-snug line-clamp-2">
                      {lec.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">{lec.instructor}</p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-600">
                      <span>Sample Progress</span>
                      <span className="font-semibold text-[#14213D]">
                        {lec.progress}%
                      </span>
                    </div>
                    <Progress value={lec.progress} />
                  </div>
                </CardContent>
              </div>

              <div className="p-4 pt-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    setIsPlaying(true);
                    setPreviewLecture(lec);
                  }}
                >
                  <Play className="h-3.5 w-3.5 text-[#4F46E5]" />
                  Watch Preview
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Simulated Video Preview Dialog */}
      <Dialog
        open={previewLecture !== null}
        onOpenChange={(o) => !o && setPreviewLecture(null)}
      >
        <DialogContent className="max-w-2xl">
          {previewLecture && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <Badge variant="accent">{previewLecture.subject}</Badge>
                  <Badge variant="secondary">{previewLecture.chapter}</Badge>
                </div>
                <DialogTitle>{previewLecture.title}</DialogTitle>
                <DialogDescription>
                  Simulated lecture player preview · {previewLecture.instructor}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#14213D] text-white flex flex-col justify-between p-5 border border-slate-800">
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <span>{previewLecture.chapter}</span>
                    <span className="rounded bg-white/10 px-2 py-0.5 font-mono">
                      1080p HD · Simulated Player
                    </span>
                  </div>

                  <div className="text-center space-y-2 my-auto px-4">
                    <p className="text-xs uppercase tracking-widest text-[#FFB703] font-semibold">
                      {isPlaying ? "Playing Concept Walkthrough" : "Paused"}
                    </p>
                    <p className="font-display text-lg sm:text-xl font-bold">
                      {previewLecture.title}
                    </p>
                    <p className="text-xs text-slate-300 max-w-md mx-auto">
                      {previewLecture.summary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                      <div
                        className="h-full bg-[#FFB703] transition-all duration-300"
                        style={{ width: isPlaying ? "42%" : "40%" }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2.5 py-1 hover:bg-white/25 cursor-pointer"
                        >
                          {isPlaying ? (
                            <>
                              <Pause className="h-3.5 w-3.5" /> Pause
                            </>
                          ) : (
                            <>
                              <Play className="h-3.5 w-3.5" /> Play
                            </>
                          )}
                        </button>
                        <span className="inline-flex items-center gap-1 text-slate-300">
                          <Volume2 className="h-3.5 w-3.5" /> 100%
                        </span>
                      </div>
                      <span className="font-mono text-slate-300">
                        18:45 / {previewLecture.duration}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-500">
                    Open the full player demo to test speed selector, bookmarks, notes download, and watermark preview.
                  </p>
                  <Button asChild variant="accent">
                    <Link
                      href="/demo/lecture"
                      onClick={() => setPreviewLecture(null)}
                    >
                      Open Full Lecture Player
                    </Link>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
