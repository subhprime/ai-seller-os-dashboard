import { AlertTriangle, BrainCircuit, Info, Sparkles, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AI_INSIGHTS, PLATFORM_LABEL_MAP, PLATFORM_STYLE_MAP } from "@/lib/ai-analysis";
import { cn } from "@/lib/utils";

const TYPE_META = {
  opportunity: {
    label: "Opportunity",
    icon: TrendingUp,
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    border: "bg-emerald-500",
  },
  warning: {
    label: "Warning",
    icon: AlertTriangle,
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    border: "bg-amber-500",
  },
  critical: {
    label: "Critical",
    icon: BrainCircuit,
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    border: "bg-rose-500",
  },
  info: {
    label: "Info",
    icon: Info,
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    border: "bg-blue-500",
  },
} as const;

export function AiInsightsPanel() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="flex flex-row items-center gap-3 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violet-600 text-white shadow-md">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <CardTitle className="text-base">AI Insights Panel</CardTitle>
          <CardDescription>Automatically generated observations from uploaded seller data</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {AI_INSIGHTS.map((insight) => {
          const meta = TYPE_META[insight.type];
          const Icon = meta.icon;
          const platform = insight.platform === "all" ? "All Platforms" : PLATFORM_LABEL_MAP[insight.platform];
          const platformStyle = insight.platform === "all"
            ? "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300"
            : PLATFORM_STYLE_MAP[insight.platform];

          return (
            <div
              key={insight.id}
              className="relative rounded-2xl border border-border/60 bg-background p-4 transition-all hover:border-primary/40 hover:shadow-sm"
            >
              <span className={cn("absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full", meta.border)} />
              <div className="flex items-start gap-3">
                <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl", meta.badge)}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className={cn("border-0 text-[10px] font-semibold uppercase tracking-wide", meta.badge)}>
                      {meta.label}
                    </Badge>
                    <Badge className={cn("border-0 text-[10px] font-semibold", platformStyle)}>
                      {platform}
                    </Badge>
                    <Badge variant="secondary" className="border-0 text-[10px] font-semibold">
                      {insight.category}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm font-semibold leading-snug">{insight.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{insight.body}</p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-semibold text-primary">Impact: {insight.impact}</span>
                    <span className="text-muted-foreground">Confidence: {insight.confidence}%</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

