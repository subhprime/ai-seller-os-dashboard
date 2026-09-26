"use client";

import { ProfitHeader } from "@/components/profit-ai/profit-header";
import { ProfitStatsCards } from "@/components/profit-ai/profit-stats-cards";
import { ProfitCalculatorForm } from "@/components/profit-ai/profit-calculator-form";
import { ProfitSummary } from "@/components/profit-ai/profit-summary";
import { ProfitChart } from "@/components/profit-ai/profit-chart";
import { AIProfitInsights } from "@/components/profit-ai/ai-profit-insights";

export default function ProfitAIPage() {
  return (
    <div className="space-y-6 p-6">
      <ProfitHeader />

      <ProfitStatsCards />

      <div className="grid gap-6 lg:grid-cols-2">
        <ProfitCalculatorForm />
        <ProfitSummary />
      </div>

      <ProfitChart />

      <AIProfitInsights />
    </div>
  );
}