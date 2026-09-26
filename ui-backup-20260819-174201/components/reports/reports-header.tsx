"use client";

import { BarChart3 } from "lucide-react";

export function ReportsHeader() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10">
          <BarChart3 className="h-7 w-7 text-blue-600" />
        </div>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Reports Dashboard
          </h1>

          <p className="mt-1 text-muted-foreground">
            View sales reports, export analytics and marketplace performance.
          </p>
        </div>
      </div>
    </div>
  );
}

export default ReportsHeader;