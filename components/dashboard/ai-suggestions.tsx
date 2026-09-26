"use client";

import { Sparkles, TrendingUp, AlertCircle, Package, Tag, RefreshCcw, ChevronRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Suggestion = {
  id: number;
  type: "opportunity" | "warning" | "action";
  title: string;
  body: string;
  platform: string;
  impact: string;
  icon: React.ElementType;
};

const SUGGESTIONS: Suggestion[] = [
  {
    id: 1,
    type: "opportunity",
    title: "Boost your Cotton Kurti listing",
    body: "This product has a 4.8 rating but ranks on page 3. Adding 3 trending keywords can push it to page 1 on Meesho.",
    platform: "Meesho",
    impact: "+22% visibility",
    icon: TrendingUp,
  },
  {
    id: 2,
    type: "warning",
    title: "High return rate detected: Red Saree",
    body: "Returns jumped 34% this week. Primary reason: size mismatch. Update the size chart and add measurement images.",
    platform: "Flipkart",
    impact: "Reduce returns -30%",
    icon: AlertCircle,
  },
  {
    id: 3,
    type: "action",
    title: "Restock before Diwali rush",
    body: "Festive season demand forecast shows 3x order spike. 12 of your SKUs have less than 15 units in stock.",
    platform: "All Platforms",
    impact: "Avoid stockout loss",
    icon: Package,
  },
  {
    id: 4,
    type: "opportunity",
    title: "Price drop opportunity on Ethnic Wear",
    body: "Competitors dropped prices by 8-12%. A small price adjustment can recover your lost Buy Box share on Amazon.",
    platform: "Amazon",
    impact: "+18% Buy Box",
    icon: Tag,
  },
  {
    id: 5,
    type: "action",
    title: "Pending return requests need reply",
    body: "7 return requests are older than 48 hours. Use Customer Reply AI to auto-generate polite resolution responses.",
    platform: "Meesho",
    impact: "7 pending replies",
    icon: RefreshCcw,
  },
];

const typeConfig = {
  opportunity: {
    badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    bar: "bg-emerald-500",
    label: "Opportunity",
  },
  warning: {
    badge: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
    bar: "bg-rose-500",
    label: "Warning",
  },
  action: {
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    bar: "bg-amber-500",
    label: "Action",
  },
};

const platformColor: Record<string, string> = {
  Meesho: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  Amazon: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  Flipkart: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  "All Platforms": "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
};

export function AiSuggestionsCard() {
  return (
    <Card className="flex flex-col border-border/60 shadow-sm">
      <CardHeader className="flex flex-row items-center gap-3 border-b border-border/60 pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-md shadow-brand-500/30">
          <Sparkles className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <CardTitle className="text-base">AI Suggestions</CardTitle>
          <p className="text-xs text-muted-foreground">Powered by Mesh API - Updated just now</p>
        </div>
        <Badge variant="secondary" className="shrink-0 text-xs">
          {SUGGESTIONS.length} insights
        </Badge>
      </CardHeader>

      <CardContent className="flex-1 p-0">
        <div className="divide-y divide-border/50">
          {SUGGESTIONS.map((s) => {
            const cfg = typeConfig[s.type];
            const Icon = s.icon;
            return (
              <div
                key={s.id}
                className="group relative flex cursor-pointer gap-4 p-4 transition-colors hover:bg-muted/40"
              >
                {/* Left color bar */}
                <div className={cn("absolute left-0 top-1/2 h-8 w-0.5 -translate-y-1/2 rounded-full", cfg.bar)} />

                <div className={cn("mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl", `${cfg.badge.split(" ")[0]}`)}>
                  <Icon className={cn("h-4 w-4", cfg.badge.split(" ").slice(1).join(" "))} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide", cfg.badge)}>
                      {cfg.label}
                    </span>
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-medium", platformColor[s.platform] ?? platformColor["All Platforms"])}>
                      {s.platform}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold leading-snug">{s.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{s.body}</p>
                  <p className="mt-2 text-xs font-semibold text-primary">{s.impact}</p>
                </div>

                <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-muted-foreground/40 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

