"use client";

import { IndianRupee } from "lucide-react";

export function ProfitHeader() {
  return (
    <div className="rounded-3xl border bg-card p-8 shadow-sm">
      <div className="flex items-center gap-4">

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-900/20">
          <IndianRupee className="h-8 w-8 text-emerald-600" />
        </div>

        <div>
          <h1 className="text-4xl font-bold">
            Profit AI Calculator
          </h1>

          <p className="mt-2 text-muted-foreground">
            Calculate profit, margin, ROI and get AI-powered business insights.
          </p>
        </div>

      </div>
    </div>
  );
}

export default ProfitHeader;