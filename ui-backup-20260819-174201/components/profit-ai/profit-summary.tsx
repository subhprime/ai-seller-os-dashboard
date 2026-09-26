"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  TrendingUp,
  Wallet,
  IndianRupee,
  Percent,
} from "lucide-react";

export function ProfitSummary() {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle>Profit Summary</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">

        <div className="flex items-center justify-between rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <IndianRupee className="h-6 w-6 text-emerald-600" />
            <span>Total Revenue</span>
          </div>

          <span className="text-xl font-bold">
            ₹9,85,420
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <Wallet className="h-6 w-6 text-blue-600" />
            <span>Total Expenses</span>
          </div>

          <span className="text-xl font-bold">
            ₹7,02,800
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-6 w-6 text-emerald-600" />
            <span>Net Profit</span>
          </div>

          <span className="text-xl font-bold text-emerald-600">
            ₹2,82,620
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border p-4">
          <div className="flex items-center gap-3">
            <Percent className="h-6 w-6 text-violet-600" />
            <span>Profit Margin</span>
          </div>

          <span className="text-xl font-bold">
            28.68%
          </span>
        </div>

      </CardContent>
    </Card>
  );
}

export default ProfitSummary;   