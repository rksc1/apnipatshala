"use client";

import { useEffect, useState } from "react";
import { useIsClient } from "@/lib/useIsClient";
import { AlertTriangle, Calculator, Info, RotateCcw } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { formatINR, formatNumberIN } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/input";

type VideoQualityKey = "low" | "medium" | "high";

const qualityOptions: Record<
  VideoQualityKey,
  { label: string; gbPerHour: number; hint: string }
> = {
  low: { label: "Low (480p)", gbPerHour: 0.4, hint: "0.4 GB / hr" },
  medium: { label: "Medium (720p HD)", gbPerHour: 0.75, hint: "0.75 GB / hr" },
  high: { label: "High (1080p Full HD)", gbPerHour: 1.5, hint: "1.5 GB / hr" },
};

interface BudgetCalculatorProps {
  onAnnualTechExpenseChange?: (annualTechExpense: number) => void;
}

export function BudgetCalculator({
  onAnnualTechExpenseChange,
}: BudgetCalculatorProps) {
  const [activeStudents, setActiveStudents] = useState(100);
  const [viewingHours, setViewingHours] = useState(10);
  const [storedGb, setStoredGb] = useState(100);
  const [quality, setQuality] = useState<VideoQualityKey>("medium");
  const [hostLicences, setHostLicences] = useState(1);
  const [contingencyPct, setContingencyPct] = useState(18);
  const mounted = useIsClient();

  // Exact calculation formulas per specification
  const gbPerHour = qualityOptions[quality].gbPerHour;
  const monthlyVideoBandwidth = activeStudents * viewingHours * gbPerHour;
  const monthlyVideoDelivery = monthlyVideoBandwidth * 2.79;
  const monthlyVideoStorage = storedGb * 0.93;

  const monthlyFixedInfra = 1860 + 2325 + 150; // Vercel + Supabase + Business email = ₹4,335
  const liveClassCost = hostLicences * 1580;

  const monthlyInfraCost =
    monthlyFixedInfra +
    liveClassCost +
    monthlyVideoStorage +
    monthlyVideoDelivery;

  const monthlyMaintenance = 6000;
  const totalMonthlyRunning = monthlyInfraCost + monthlyMaintenance;

  const annualDomain = 1500;
  const oneTimeDevelopment = 33000;
  const annualMaintenance = 72000;

  const annualInfraSubtotal = monthlyInfraCost * 12 + annualDomain;
  const infraContingency = annualInfraSubtotal * (contingencyPct / 100);
  const estimatedAnnualInfraWithContingency =
    annualInfraSubtotal + infraContingency;

  const firstYearInvestment =
    oneTimeDevelopment +
    annualInfraSubtotal +
    infraContingency +
    annualMaintenance;

  const secondYearInvestment =
    annualInfraSubtotal + infraContingency + annualMaintenance;

  const infraCostPerStudent = monthlyInfraCost / activeStudents;

  useEffect(() => {
    onAnnualTechExpenseChange?.(Math.round(secondYearInvestment));
  }, [secondYearInvestment, onAnnualTechExpenseChange]);

  const resetDefaults = () => {
    setActiveStudents(100);
    setViewingHours(10);
    setStoredGb(100);
    setQuality("medium");
    setHostLicences(1);
    setContingencyPct(18);
  };

  const chartData = [
    { name: "Fixed Cloud (Vercel/Supabase/Email)", value: Math.round(monthlyFixedInfra), color: "#14213D" },
    { name: "Live Class (Zoom Pro)", value: Math.round(liveClassCost), color: "#4F46E5" },
    { name: "Video Delivery & Storage", value: Math.round(monthlyVideoDelivery + monthlyVideoStorage), color: "#FFB703" },
    { name: "Monthly Maintenance", value: monthlyMaintenance, color: "#10B981" },
  ];

  // Zoom Pro standard meeting capacity is 100 participants per session
  const singleMeetingCapacity = 100;
  const exceedsMeetingCapacity = activeStudents > singleMeetingCapacity;

  return (
    <section id="budget-calculator" className="scroll-mt-20 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <Badge variant="accent">
            <Calculator className="h-3 w-3" />
            Interactive Planning Tool
          </Badge>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
            Interactive Infrastructure & Budget Calculator
          </h2>
          <p className="text-sm text-slate-600">
            Adjust student volume, lecture hours, video quality, and contingency to model your institute&apos;s exact monthly and annual technology outlay.
          </p>
        </div>

        <Button type="button" variant="outline" size="sm" onClick={resetDefaults}>
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Default Assumptions
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls Column */}
        <Card className="lg:col-span-5">
          <CardHeader className="pb-4">
            <CardTitle className="text-base">Usage & Scale Assumptions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Active Students */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <Label>Monthly Active Students</Label>
                <span className="font-display font-bold text-[#4F46E5]">
                  {formatNumberIN(activeStudents)}
                </span>
              </div>
              <Slider
                min={25}
                max={5000}
                step={25}
                value={[activeStudents]}
                onValueChange={([v]) => setActiveStudents(v)}
                aria-label="Monthly active students"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>25</span>
                <span>2,500</span>
                <span>5,000</span>
              </div>
            </div>

            {/* Viewing Hours */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <Label>Recorded Video Consumption / Student</Label>
                <span className="font-display font-bold text-[#4F46E5]">
                  {viewingHours} hrs / mo
                </span>
              </div>
              <Slider
                min={1}
                max={60}
                step={1}
                value={[viewingHours]}
                onValueChange={([v]) => setViewingHours(v)}
                aria-label="Recorded video consumption hours per student"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>1 hr</span>
                <span>30 hrs</span>
                <span>60 hrs</span>
              </div>
            </div>

            {/* Stored Video Data */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <Label>Stored Video Data Library</Label>
                <span className="font-display font-bold text-[#4F46E5]">
                  {formatNumberIN(storedGb)} GB
                </span>
              </div>
              <Slider
                min={25}
                max={1000}
                step={25}
                value={[storedGb]}
                onValueChange={([v]) => setStoredGb(v)}
                aria-label="Stored video data in GB"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>25 GB</span>
                <span>500 GB</span>
                <span>1,000 GB</span>
              </div>
            </div>

            {/* Video Quality */}
            <div className="space-y-2">
              <Label>Streaming Video Quality</Label>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(qualityOptions) as VideoQualityKey[]).map((key) => {
                  const opt = qualityOptions[key];
                  const selected = quality === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setQuality(key)}
                      className={`rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                        selected
                          ? "border-[#4F46E5] bg-indigo-50/70 ring-1 ring-[#4F46E5]"
                          : "border-slate-200 bg-white hover:bg-slate-50"
                      }`}
                    >
                      <p className="text-xs font-bold text-[#14213D]">
                        {opt.label.split(" ")[0]}
                      </p>
                      <p className="text-[11px] text-slate-500">{opt.hint}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Zoom Host Licences */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <Label>Zoom Pro Host Licences</Label>
                <span className="font-display font-bold text-[#4F46E5]">
                  {hostLicences} {hostLicences === 1 ? "licence" : "licences"}
                </span>
              </div>
              <Slider
                min={1}
                max={10}
                step={1}
                value={[hostLicences]}
                onValueChange={([v]) => setHostLicences(v)}
                aria-label="Number of Zoom host licences"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>1 host</span>
                <span>5 hosts</span>
                <span>10 hosts</span>
              </div>
            </div>

            {/* Contingency */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-sm">
                <Label>Infrastructure Contingency</Label>
                <span className="font-display font-bold text-[#4F46E5]">
                  {contingencyPct}%
                </span>
              </div>
              <Slider
                min={0}
                max={35}
                step={1}
                value={[contingencyPct]}
                onValueChange={([v]) => setContingencyPct(v)}
                aria-label="Infrastructure contingency percentage"
              />
              <div className="flex justify-between text-[11px] text-slate-400">
                <span>0%</span>
                <span>18% (Default)</span>
                <span>35%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Outputs & Chart Column */}
        <div className="lg:col-span-7 space-y-5">
          {exceedsMeetingCapacity && (
            <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-xs text-amber-950">
              <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-bold">
                  Live-Class Audience Exceeds Standard 100-Participant Meeting Capacity
                </p>
                <p className="leading-relaxed">
                  You selected {formatNumberIN(activeStudents)} monthly active students, which exceeds a single standard Zoom Pro room&apos;s 100-participant limit if all students join one live session simultaneously. Note that adding Zoom host licences enables parallel batch classes by different teachers — it does <strong>not</strong> increase single-meeting participant capacity (which requires a Large Meeting or Webinar add-on).
                </p>
              </div>
            </div>
          )}

          {/* Metric Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card className="border-indigo-200 bg-indigo-50/40">
              <CardContent className="p-5">
                <span className="text-xs font-medium text-slate-600">
                  Estimated Monthly Infrastructure Cost
                </span>
                <p className="font-display text-2xl font-extrabold text-[#4F46E5] mt-1">
                  {formatINR(monthlyInfraCost)}
                </p>
                <span className="text-[11px] text-slate-500">
                  Fixed ₹4,335 + Zoom {formatINR(liveClassCost)} + Video{" "}
                  {formatINR(monthlyVideoStorage + monthlyVideoDelivery)}
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <span className="text-xs font-medium text-slate-600">
                  Monthly Maintenance
                </span>
                <p className="font-display text-2xl font-extrabold text-[#14213D] mt-1">
                  {formatINR(monthlyMaintenance)}
                </p>
                <span className="text-[11px] text-slate-500">
                  Up to 8 support hrs/mo · begins post-launch
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <span className="text-xs font-medium text-slate-600">
                  Total Monthly Running Cost
                </span>
                <p className="font-display text-2xl font-extrabold text-[#14213D] mt-1">
                  {formatINR(totalMonthlyRunning)}
                </p>
                <span className="text-[11px] text-slate-500">
                  Monthly infrastructure + maintenance
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <span className="text-xs font-medium text-slate-600">
                  Est. Annual Infrastructure Cost (incl. {contingencyPct}% contingency)
                </span>
                <p className="font-display text-2xl font-extrabold text-[#14213D] mt-1">
                  {formatINR(estimatedAnnualInfraWithContingency)}
                </p>
                <span className="text-[11px] text-slate-500">
                  Subtotal {formatINR(annualInfraSubtotal)} + Contingency{" "}
                  {formatINR(infraContingency)}
                </span>
              </CardContent>
            </Card>

            <Card className="bg-[#14213D] text-white border-0">
              <CardContent className="p-5">
                <span className="text-xs font-medium text-slate-300">
                  First-Year Project Investment
                </span>
                <p className="font-display text-2xl font-extrabold text-[#FFB703] mt-1">
                  {formatINR(firstYearInvestment)}
                </p>
                <span className="text-[11px] text-slate-300">
                  Incl. ₹33,000 dev + annual infra + ₹72,000 maintenance
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <span className="text-xs font-medium text-slate-600">
                  Second-Year Project Investment
                </span>
                <p className="font-display text-2xl font-extrabold text-[#14213D] mt-1">
                  {formatINR(secondYearInvestment)}
                </p>
                <span className="text-[11px] text-slate-500">
                  Ongoing infra, domain, contingency & maintenance
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <span className="text-xs font-medium text-slate-600">
                  Infrastructure Cost Per Student
                </span>
                <p className="font-display text-2xl font-extrabold text-[#14213D] mt-1">
                  {formatINR(infraCostPerStudent, 2)} / mo
                </p>
                <span className="text-[11px] text-slate-500">
                  Monthly infra ÷ {formatNumberIN(activeStudents)} students
                </span>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-5">
                <span className="text-xs font-medium text-slate-600">
                  Estimated Video Bandwidth
                </span>
                <p className="font-display text-2xl font-extrabold text-[#4F46E5] mt-1">
                  {formatNumberIN(monthlyVideoBandwidth)} GB / mo
                </p>
                <span className="text-[11px] text-slate-500">
                  Delivery {formatINR(monthlyVideoDelivery)} + Storage{" "}
                  {formatINR(monthlyVideoStorage)}
                </span>
              </CardContent>
            </Card>
          </div>

          {/* Breakdown Chart */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">
                Monthly Running Cost Breakdown ({formatINR(totalMonthlyRunning)}/mo)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 w-full">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={56}
                        outerRadius={86}
                        paddingAngle={3}
                      >
                        {chartData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(val) => formatINR(Number(val))} />
                      <Legend wrapperStyle={{ fontSize: "12px" }} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full rounded-xl bg-slate-50 animate-pulse" />
                )}
              </div>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex items-start gap-2.5 text-xs text-slate-600">
                <Info className="h-4 w-4 text-[#4F46E5] shrink-0 mt-0.5" />
                <span>
                  <strong>Formula Transparency Note:</strong> This calculator computes live values directly from the per-unit rates above (at default inputs, exact formula output is {formatINR(221473)} for Year 1 vs. the published rounded planning estimate of <strong>₹2,23,455</strong> in the quotation summary, which includes minor rounding buffer for variable third-party billing).
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
