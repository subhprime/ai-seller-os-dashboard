import { BrainCircuit, RefreshCw, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AI_INSIGHTS,
  DUMMY_FILES,
  PRODUCT_PERFORMANCE,
  RECOMMENDATIONS,
} from "@/lib/ai-analysis";

const criticalCount = AI_INSIGHTS.filter((i) => i.type === "critical").length;
const opportunityCount = AI_INSIGHTS.filter((i) => i.type === "opportunity").length;
const processedFiles = DUMMY_FILES.filter((f) => f.status === "processed").length;
const totalRows = DUMMY_FILES.reduce((s, f) => s + f.rows, 0);
const pendingRecs = RECOMMENDATIONS.filter((r) => r.status === "pending").length;
const topProducts = PRODUCT_PERFORMANCE.filter((p) => p.status === "top").length;

export function AnalysisHeader() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-violet-500/10 via-background to-brand-500/5 p-6 shadow-sm md:p-7">
      <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-violet-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl" />

      <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">
              AI Analysis Engine
            </Badge>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/40 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-700 dark:text-violet-300">
              <Sparkles className="h-3 w-3" />
              Powered by Mesh API
            </span>
            {criticalCount > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
                {criticalCount} critical alert{criticalCount > 1 ? "s" : ""}
              </span>
            )}
          </div>

          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            AI-powered analysis across all your uploaded seller data
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
            The analysis engine has processed {processedFiles} files and {totalRows.toLocaleString()} data rows. Review
            profit trends, sales velocity, return patterns, and inventory health with AI-generated insights
            and a prioritised action timeline.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            <Button variant="gradient" size="sm">
              <BrainCircuit className="mr-1.5 h-4 w-4" />
              Re-run Analysis
            </Button>
            <Button variant="outline" size="sm">
              <RefreshCw className="mr-1.5 h-4 w-4" />
              Refresh Data
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 lg:min-w-[300px] xl:grid-cols-4 xl:min-w-[520px]">
          {[
            { label: "Files Analysed", value: processedFiles,                   sub: `${totalRows.toLocaleString()} rows`, color: "text-brand-600 dark:text-brand-400" },
            { label: "AI Insights",    value: AI_INSIGHTS.length,               sub: `${opportunityCount} opportunities`,  color: "text-emerald-600 dark:text-emerald-400" },
            { label: "Action Items",   value: pendingRecs,                       sub: "pending review",                    color: "text-amber-600 dark:text-amber-400" },
            { label: "Top Sellers",    value: topProducts,                       sub: "performing well",                   color: "text-violet-600 dark:text-violet-400" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur"
            >
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </p>
              <p className={`mt-1 text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              <p className="mt-1 text-xs text-muted-foreground">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

