"use client";

import { useState } from "react";
import { AlertCircle, RefreshCw, TrendingUp } from "lucide-react";
import { formatINR, formatNumberIN } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";

interface RevenueCalculatorProps {
  syncedAnnualTechCost: number;
}

export function RevenueCalculator({
  syncedAnnualTechCost,
}: RevenueCalculatorProps) {
  const [payingStudents, setPayingStudents] = useState(100);
  const [avgAnnualFee, setAvgAnnualFee] = useState(12000);
  const [annualTechExpense, setAnnualTechExpense] = useState(188473);

  const grossRevenue = Math.max(0, payingStudents) * Math.max(0, avgAnnualFee);
  // Razorpay 2% + 18% GST on fee = 2.36%
  const gatewayCharges = grossRevenue * 0.0236;
  const remainingAfterTechAndGateway =
    grossRevenue - gatewayCharges - Math.max(0, annualTechExpense);

  return (
    <section id="revenue-calculator" className="scroll-mt-20 space-y-6">
      <div className="space-y-1.5 max-w-2xl">
        <Badge variant="amber">
          <TrendingUp className="h-3 w-3" />
          Illustrative Revenue Scenario
        </Badge>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14213D]">
          Understand Your Platform&apos;s Revenue Potential
        </h2>
        <p className="text-sm text-slate-600">
          Model how student enrolments and average course fees compare against payment gateway charges and annual platform technology costs.
        </p>
      </div>

      <Card>
        <CardHeader className="pb-4 border-b border-slate-100 flex flex-row flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base">
            Illustrative Revenue Scenario Inputs
          </CardTitle>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setAnnualTechExpense(syncedAnnualTechCost)}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Sync Tech Cost ({formatINR(syncedAnnualTechCost)})
          </Button>
        </CardHeader>

        <CardContent className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <Label htmlFor="rev-students">Number of Paying Students</Label>
              <Input
                id="rev-students"
                type="number"
                min={0}
                value={payingStudents}
                onChange={(e) => setPayingStudents(Number(e.target.value) || 0)}
              />
              <p className="text-[11px] text-slate-500">
                Annual enrolled cohort size
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="rev-fee">Average Annual Course Fee (₹)</Label>
              <Input
                id="rev-fee"
                type="number"
                min={0}
                step={500}
                value={avgAnnualFee}
                onChange={(e) => setAvgAnnualFee(Number(e.target.value) || 0)}
              />
              <p className="text-[11px] text-slate-500">
                Average fee paid per student per year
              </p>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="rev-tech">
                Est. Annual Infra & Maintenance Expenses (₹)
              </Label>
              <Input
                id="rev-tech"
                type="number"
                min={0}
                step={1000}
                value={annualTechExpense}
                onChange={(e) =>
                  setAnnualTechExpense(Number(e.target.value) || 0)
                }
              />
              <p className="text-[11px] text-slate-500">
                Annual hosting, video, live & maintenance cost
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <span className="text-xs text-slate-500 block">
                Estimated Gross Course Revenue
              </span>
              <strong className="font-display text-xl font-extrabold text-[#14213D] mt-1 block">
                {formatINR(grossRevenue)}
              </strong>
              <span className="text-[11px] text-slate-500">
                {formatNumberIN(payingStudents)} × {formatINR(avgAnnualFee)}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <span className="text-xs text-slate-500 block">
                Payment Gateway Charges
              </span>
              <strong className="font-display text-xl font-extrabold text-slate-800 mt-1 block">
                {formatINR(gatewayCharges)}
              </strong>
              <span className="text-[11px] text-slate-500">
                Razorpay 2% + 18% GST on fee (2.36%)
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <span className="text-xs text-slate-500 block">
                Annual Technology Expenses
              </span>
              <strong className="font-display text-xl font-extrabold text-slate-800 mt-1 block">
                {formatINR(annualTechExpense)}
              </strong>
              <span className="text-[11px] text-slate-500">
                Infrastructure + maintenance
              </span>
            </div>

            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
              <span className="text-xs font-semibold text-[#4F46E5] block">
                Revenue Remaining After Tech & Payment Costs
              </span>
              <strong
                className={`font-display text-xl font-extrabold mt-1 block ${
                  remainingAfterTechAndGateway >= 0
                    ? "text-[#14213D]"
                    : "text-rose-600"
                }`}
              >
                {formatINR(remainingAfterTechAndGateway)}
              </strong>
              <span className="text-[11px] text-slate-600">
                Before faculty, marketing & taxes
              </span>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-2.5 text-xs text-amber-950">
            <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Illustrative Scenario Disclaimer:</strong> These figures represent an illustrative revenue scenario for planning purposes only and are <strong>not</strong> a guaranteed profit forecast. The remaining figure shown is <strong>not net profit</strong>, as faculty salaries, content production, marketing, GST/income taxes, office rent, and other institute operating expenses are excluded.
            </span>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
