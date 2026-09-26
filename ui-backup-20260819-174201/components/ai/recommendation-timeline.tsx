import { CheckCircle2, CircleDashed, Clock3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PLATFORM_LABEL_MAP, PLATFORM_STYLE_MAP, RECOMMENDATIONS } from "@/lib/ai-analysis";
import { cn } from "@/lib/utils";

const STATUS_META = {
  pending: {
    label: "Pending",
    icon: Clock3,
    style: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    dot: "bg-amber-500",
  },
  in_progress: {
    label: "In Progress",
    icon: CircleDashed,
    style: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
    dot: "bg-blue-500",
  },
  completed: {
    label: "Completed",
    icon: CheckCircle2,
    style: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    dot: "bg-emerald-500",
  },
} as const;

const PRIORITY_STYLE = {
  high: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  medium: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  low: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300",
} as const;

export function RecommendationTimeline() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">Recommendation Timeline</CardTitle>
        <CardDescription>Prioritised next steps generated from the latest analysis</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {RECOMMENDATIONS.map((item, index) => {
            const statusMeta = STATUS_META[item.status];
            const StatusIcon = statusMeta.icon;
            const platform = item.platform === "all" ? "All Platforms" : PLATFORM_LABEL_MAP[item.platform];
            const platformStyle = item.platform === "all"
              ? "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300"
              : PLATFORM_STYLE_MAP[item.platform];

            return (
              <div key={item.id} className="relative pl-8">
                {index !== RECOMMENDATIONS.length - 1 && (
                  <span className="absolute left-[11px] top-7 h-[calc(100%+14px)] w-px bg-border" />
                )}
                <span className={cn("absolute left-0 top-1.5 flex h-6 w-6 items-center justify-center rounded-full text-white", statusMeta.dot)}>
                  <StatusIcon className="h-3.5 w-3.5" />
                </span>

                <div className="rounded-2xl border border-border/60 bg-background p-4 transition-all hover:border-primary/40 hover:shadow-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge className={cn("border-0 text-[10px] font-semibold", statusMeta.style)}>
                      {statusMeta.label}
                    </Badge>
                    <Badge className={cn("border-0 text-[10px] font-semibold", PRIORITY_STYLE[item.priority])}>
                      {item.priority.toUpperCase()} PRIORITY
                    </Badge>
                    <Badge className={cn("border-0 text-[10px] font-semibold", platformStyle)}>
                      {platform}
                    </Badge>
                    <Badge variant="secondary" className="border-0 text-[10px] font-semibold">
                      {item.category}
                    </Badge>
                  </div>

                  <p className="mt-2 text-sm font-semibold leading-snug">{item.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Due by <span className="font-semibold text-foreground">{item.dueDate}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

