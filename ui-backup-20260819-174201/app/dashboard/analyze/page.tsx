import { AnalysisHeader } from "@/components/ai/analysis-header";
import { FileSummary } from "@/components/ai/file-summary";
import { ProfitAnalysisCard } from "@/components/ai/profit-analysis-card";
import { SalesAnalysisCard } from "@/components/ai/sales-analysis-card";
import { ReturnAnalysisCard } from "@/components/ai/return-analysis-card";
import { InventoryAnalysisCard } from "@/components/ai/inventory-analysis-card";
import { ProductPerformanceCard } from "@/components/ai/product-performance-card";
import { AiInsightsPanel } from "@/components/ai/ai-insights-panel";
import { RecommendationTimeline } from "@/components/ai/recommendation-timeline";

export default function AnalyzePage() {
  return (
    <div className="space-y-6">
      <AnalysisHeader />
      <FileSummary />

      <div className="grid gap-6 xl:grid-cols-2">
        <ProfitAnalysisCard />
        <SalesAnalysisCard />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <ReturnAnalysisCard />
        <InventoryAnalysisCard />
      </div>

      <ProductPerformanceCard />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
        <AiInsightsPanel />
        <RecommendationTimeline />
      </div>
    </div>
  );
}

