import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, Radio, Users } from "lucide-react";
import { liveClassesData } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function LiveClassesSection() {
  return (
    <section
      id="live-classes"
      className="py-16 lg:py-20 bg-[#F8FAFC] border-y border-slate-200/80"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-2xl">
            <Badge variant="danger">
              <Radio className="h-3 w-3" />
              Interactive Live Schedule
            </Badge>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
              Upcoming & Live Demo Classes
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Experience how students join live faculty sessions, raise hands, ask doubts, and view class notes in real time.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/demo/live-class">Open Full Live Classroom Demo</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {liveClassesData.map((item) => (
            <Card key={item.id} className="flex flex-col justify-between bg-white">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="accent">{item.subject}</Badge>
                  {item.status === "Live" ? (
                    <Badge variant="danger">
                      <span className="h-2 w-2 rounded-full bg-rose-600 animate-pulse" />
                      Live Now (Demo)
                    </Badge>
                  ) : (
                    <Badge variant="secondary">Upcoming</Badge>
                  )}
                </div>

                <h3 className="font-display text-lg font-bold text-[#14213D] leading-snug">
                  {item.topic}
                </h3>

                <div className="flex items-center gap-3 pt-1">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-slate-200">
                    <Image
                      src={item.teacherImage}
                      alt={item.teacherName}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#14213D] truncate">
                      {item.teacherName}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{item.teacherRole}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200/70 p-3.5 space-y-2 text-xs text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                      <CalendarDays className="h-3.5 w-3.5 text-[#4F46E5]" />
                      {item.scheduledDate} · {item.scheduledTime}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-slate-400" />
                      Duration: {item.duration}
                    </span>
                    {item.status === "Live" && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <Users className="h-3.5 w-3.5" />
                        {item.studentsWatching} watching (sim.)
                      </span>
                    )}
                  </div>
                </div>

                <Button
                  asChild
                  variant={item.status === "Live" ? "accent" : "default"}
                  className="w-full"
                >
                  <Link href="/demo/live-class">Join Demo Class</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
