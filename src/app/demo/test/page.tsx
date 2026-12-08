"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useIsClient } from "@/lib/useIsClient";
import {
  Award,
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  XCircle,
  AlertTriangle,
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
import { DualModeBar, FloatingProposalButton } from "@/components/layout/DualModeBar";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { demoExamQuestions } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const EXAM_DURATION_SECONDS = 15 * 60; // 15 minutes

export default function OnlineTestDemoPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [markedForReview, setMarkedForReview] = useState<number[]>([]);
  const [visitedIds, setVisitedIds] = useState<number[]>([demoExamQuestions[0].id]);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const mounted = useIsClient();

  useEffect(() => {
    if (isSubmitted) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted]);

  const currentQuestion = demoExamQuestions[currentIdx];

  const goToQuestion = (idx: number) => {
    setCurrentIdx(idx);
    const qId = demoExamQuestions[idx].id;
    setVisitedIds((prev) => (prev.includes(qId) ? prev : [...prev, qId]));
  };

  const selectOption = (optionIdx: number) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIdx,
    }));
  };

  const clearResponse = () => {
    setAnswers((prev) => {
      const copy = { ...prev };
      delete copy[currentQuestion.id];
      return copy;
    });
  };

  const toggleMarkReview = () => {
    setMarkedForReview((prev) =>
      prev.includes(currentQuestion.id)
        ? prev.filter((id) => id !== currentQuestion.id)
        : [...prev, currentQuestion.id]
    );
  };

  const saveAndNext = () => {
    if (currentIdx < demoExamQuestions.length - 1) {
      goToQuestion(currentIdx + 1);
    } else {
      setConfirmOpen(true);
    }
  };

  const resetTest = () => {
    setCurrentIdx(0);
    setAnswers({});
    setMarkedForReview([]);
    setVisitedIds([demoExamQuestions[0].id]);
    setSecondsLeft(EXAM_DURATION_SECONDS);
    setIsSubmitted(false);
    setConfirmOpen(false);
  };

  // Compute Results locally
  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;
  let totalScore = 0;
  const maxScore = demoExamQuestions.reduce((sum, q) => sum + q.marks, 0);

  demoExamQuestions.forEach((q) => {
    const selected = answers[q.id];
    if (selected === undefined) {
      unattemptedCount += 1;
    } else if (selected === q.correctIndex) {
      correctCount += 1;
      totalScore += q.marks;
    } else {
      incorrectCount += 1;
      totalScore -= q.negativeMarks;
    }
  });

  const attemptedCount = correctCount + incorrectCount;
  const accuracy =
    attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const timeFormatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(
    2,
    "0"
  )}`;

  const chartData = [
    { name: "Correct", count: correctCount },
    { name: "Incorrect", count: incorrectCount },
    { name: "Unattempted", count: unattemptedCount },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <DualModeBar />
      <SiteHeader />

      {/* Exam Top Bar */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3">
        <div className="mx-auto max-w-7xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Badge variant="accent">Online CBT Test Series Demo</Badge>
            <h1 className="font-display text-sm sm:text-base font-bold text-[#14213D]">
              PCM Practice Mock Examination (5 Questions · +4 / -1 Marking)
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {!isSubmitted && (
              <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-mono font-bold text-[#14213D]">
                <Clock className="h-4 w-4 text-[#4F46E5]" />
                {timeFormatted}
              </div>
            )}
            <Link
              href="/demo/student"
              className="text-xs font-semibold text-[#4F46E5] hover:underline"
            >
              Student Portal
            </Link>
          </div>
        </div>
      </div>

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        {!isSubmitted ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Question Panel */}
            <Card className="lg:col-span-8">
              <CardHeader className="border-b border-slate-100 pb-4 flex flex-row flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="default">Question {currentIdx + 1} of 5</Badge>
                  <Badge variant="secondary">{currentQuestion.subject}</Badge>
                  <span className="text-xs text-slate-500 hidden sm:inline">
                    {currentQuestion.topic}
                  </span>
                </div>
                <span className="text-xs font-semibold text-emerald-700">
                  +{currentQuestion.marks} / -{currentQuestion.negativeMarks} Marks
                </span>
              </CardHeader>

              <CardContent className="p-6 space-y-6">
                <p className="text-base sm:text-lg font-medium text-[#14213D] leading-relaxed">
                  {currentQuestion.question}
                </p>

                <div className="space-y-3">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = answers[currentQuestion.id] === idx;
                    const optionLabel = ["A", "B", "C", "D"][idx];
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => selectOption(idx)}
                        className={`w-full flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#4F46E5] bg-indigo-50/70 ring-1 ring-[#4F46E5]"
                            : "border-slate-200 bg-white hover:bg-slate-50"
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                            isSelected
                              ? "bg-[#4F46E5] text-white"
                              : "bg-slate-100 text-slate-700"
                          }`}
                        >
                          {optionLabel}
                        </span>
                        <span className="text-sm font-medium text-slate-800">
                          {opt}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Action Footer */}
                <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant={
                        markedForReview.includes(currentQuestion.id)
                          ? "amber"
                          : "outline"
                      }
                      size="sm"
                      onClick={toggleMarkReview}
                    >
                      <Flag className="h-4 w-4" />
                      {markedForReview.includes(currentQuestion.id)
                        ? "Marked for Review"
                        : "Mark for Review"}
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={clearResponse}
                    >
                      Clear Response
                    </Button>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={currentIdx === 0}
                      onClick={() => goToQuestion(currentIdx - 1)}
                    >
                      Previous
                    </Button>
                    <Button
                      type="button"
                      variant="accent"
                      size="sm"
                      onClick={saveAndNext}
                    >
                      {currentIdx === demoExamQuestions.length - 1
                        ? "Save & Review Submit"
                        : "Save & Next"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Right: Question Navigation Palette */}
            <Card className="lg:col-span-4">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Question Palette</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid grid-cols-5 gap-2.5">
                  {demoExamQuestions.map((q, idx) => {
                    const isAnswered = answers[q.id] !== undefined;
                    const isMarked = markedForReview.includes(q.id);
                    const isVisited = visitedIds.includes(q.id);
                    const isCurrent = idx === currentIdx;

                    let style = "bg-slate-100 text-slate-700 border-slate-200";
                    if (isAnswered && isMarked) {
                      style = "bg-purple-600 text-white border-purple-700";
                    } else if (isMarked) {
                      style = "bg-[#FFB703] text-[#14213D] border-amber-400";
                    } else if (isAnswered) {
                      style = "bg-emerald-600 text-white border-emerald-700";
                    } else if (isVisited) {
                      style = "bg-rose-50 text-rose-700 border-rose-200";
                    }

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => goToQuestion(idx)}
                        className={`h-10 rounded-lg border font-bold text-sm transition-all cursor-pointer ${style} ${
                          isCurrent ? "ring-2 ring-[#4F46E5] ring-offset-2" : ""
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>

                {/* Legend */}
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 pt-2 border-t border-slate-100">
                  <span className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded bg-emerald-600" /> Answered
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded bg-[#FFB703]" /> Marked Review
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded bg-rose-100 border border-rose-300" />{" "}
                    Skipped
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded bg-slate-100 border border-slate-300" />{" "}
                    Not Visited
                  </span>
                </div>

                <Button
                  type="button"
                  variant="default"
                  className="w-full"
                  onClick={() => setConfirmOpen(true)}
                >
                  Submit Test
                </Button>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Result Dashboard & Answer Analysis */
          <div className="space-y-6">
            <Card className="bg-[#14213D] text-white border-0">
              <CardContent className="p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <Badge variant="amber">Examination Result Summary</Badge>
                  <h2 className="font-display text-2xl font-bold">
                    Test Submitted — Local Automatic Evaluation Complete
                  </h2>
                  <p className="text-sm text-slate-300">
                    All scoring and answer explanations below are calculated locally in your browser.
                  </p>
                </div>
                <Button type="button" variant="amber" onClick={resetTest}>
                  <RotateCcw className="h-4 w-4" />
                  Retake Demo Test
                </Button>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-5">
                  <span className="text-xs text-slate-500">Total Score</span>
                  <p className="font-display text-2xl font-extrabold text-[#4F46E5] mt-1">
                    {totalScore} / {maxScore}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <span className="text-xs text-slate-500">Accuracy</span>
                  <p className="font-display text-2xl font-extrabold text-[#14213D] mt-1">
                    {accuracy}%
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <span className="text-xs text-slate-500">Correct Answers</span>
                  <p className="font-display text-2xl font-extrabold text-emerald-600 mt-1">
                    {correctCount} / {demoExamQuestions.length}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <span className="text-xs text-slate-500">Incorrect / Skipped</span>
                  <p className="font-display text-2xl font-extrabold text-rose-600 mt-1">
                    {incorrectCount} / {unattemptedCount}
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Card className="lg:col-span-5">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Award className="h-4 w-4 text-[#4F46E5]" />
                    Attempt Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-60 w-full">
                    {mounted ? (
                      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                        <BarChart data={chartData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                          <XAxis dataKey="name" stroke="#64748B" fontSize={12} />
                          <YAxis allowDecimals={false} stroke="#64748B" fontSize={12} />
                          <Tooltip />
                          <Bar dataKey="count" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="h-full w-full rounded-xl bg-slate-50 animate-pulse" />
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-7">
                <CardHeader>
                  <CardTitle className="text-base">
                    Question-by-Question Answer Analysis
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {demoExamQuestions.map((q, idx) => {
                    const userChoice = answers[q.id];
                    const isCorrect = userChoice === q.correctIndex;
                    const isSkipped = userChoice === undefined;

                    return (
                      <div
                        key={q.id}
                        className="rounded-xl border border-slate-200 p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#14213D]">
                            Q{idx + 1} · {q.subject}
                          </span>
                          {isSkipped ? (
                            <Badge variant="secondary">Unattempted (0)</Badge>
                          ) : isCorrect ? (
                            <Badge variant="success">
                              <CheckCircle2 className="h-3 w-3" /> Correct (+{q.marks})
                            </Badge>
                          ) : (
                            <Badge variant="danger">
                              <XCircle className="h-3 w-3" /> Incorrect (-
                              {q.negativeMarks})
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm font-medium text-slate-800">
                          {q.question}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                          <div className="rounded-lg bg-slate-50 p-2.5">
                            <span className="text-slate-500">Your Answer: </span>
                            <strong className="text-slate-800">
                              {isSkipped ? "Not Answered" : q.options[userChoice]}
                            </strong>
                          </div>
                          <div className="rounded-lg bg-emerald-50 p-2.5">
                            <span className="text-emerald-700">Correct Answer: </span>
                            <strong className="text-emerald-900">
                              {q.options[q.correctIndex]}
                            </strong>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 bg-indigo-50/50 rounded-lg p-2.5">
                          <strong>Explanation:</strong> {q.explanation}
                        </p>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>

      {/* Submit Confirmation Modal */}
      <Dialog open={confirmOpen} onOpenChange={setConfirmOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-[#FFB703]" />
              Confirm Test Submission
            </DialogTitle>
            <DialogDescription>
              Review your attempt summary before calculating your final score.
            </DialogDescription>
          </DialogHeader>
          <div className="grid grid-cols-3 gap-2 text-center py-2 text-xs">
            <div className="rounded-lg bg-emerald-50 p-3">
              <strong className="block text-lg text-emerald-700">
                {Object.keys(answers).length}
              </strong>
              Answered
            </div>
            <div className="rounded-lg bg-amber-50 p-3">
              <strong className="block text-lg text-amber-700">
                {markedForReview.length}
              </strong>
              Review
            </div>
            <div className="rounded-lg bg-slate-100 p-3">
              <strong className="block text-lg text-slate-700">
                {demoExamQuestions.length - Object.keys(answers).length}
              </strong>
              Unattempted
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => setConfirmOpen(false)}
            >
              Back to Exam
            </Button>
            <Button
              variant="accent"
              className="flex-1"
              onClick={() => {
                setConfirmOpen(false);
                setIsSubmitted(true);
              }}
            >
              Submit & View Result
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      <SiteFooter />
      <FloatingProposalButton />
    </div>
  );
}
