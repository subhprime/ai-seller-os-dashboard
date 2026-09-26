"use client";

import { ReturnAnalysisHeader } from "@/components/return-analysis/header";
import { ReturnStatsCards } from "@/components/return-analysis/return-stats-cards";
import { ReturnReasonsChart } from "@/components/return-analysis/return-reasons-chart";
import { PlatformReturnChart } from "@/components/return-analysis/platform-return-chart";
import { AIInsights } from "@/components/return-analysis/ai-insights";
import { ReturnProductsTable } from "@/components/return-analysis/return-products-table";

export default function ReturnAnalysisPage() {
  return (
    <div className="space-y-6 p-6">
      <ReturnAnalysisHeader />

      <ReturnStatsCards />

      <div className="grid gap-6 lg:grid-cols-2">
        <ReturnReasonsChart />
        <PlatformReturnChart />
      </div>

      <AIInsights />

      <ReturnProductsTable />
    </div>
  );
}