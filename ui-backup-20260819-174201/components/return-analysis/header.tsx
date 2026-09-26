"use client";

import { RotateCcw } from "lucide-react";

export function ReturnAnalysisHeader() {
  return (
    <div className="rounded-3xl border bg-card p-8">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 dark:bg-red-900/20">
          <RotateCcw className="h-8 w-8 text-red-600" />
        </div>

        <div>
          <h1 className="text-4xl font-bold">
            Return Analysis
          </h1>

          <p className="mt-2 text-muted-foreground">
            Analyze return reasons, platform performance and AI recommendations.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ReturnAnalysisHeader;