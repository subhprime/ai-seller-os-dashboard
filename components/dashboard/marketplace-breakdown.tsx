"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Platform = {
  name: string;
  orders: number;
  revenue: string;
  rawRevenue: number;
  returns: number;
  color: string;
  bg: string;
  initial: string;
};

const PLATFORMS: Platform[] = [
  { name: "Meesho", orders: 142, revenue: "Rs 1,84,200", rawRevenue: 184200, returns: 8.2, color: "#f43f5e", bg: "bg-rose-500", initial: "M" },
  { name: "Amazon", orders: 68, revenue: "Rs 2,12,000", rawRevenue: 212000, returns: 4.1, color: "#f59e0b", bg: "bg-amber-500", initial: "A" },
  { name: "Flipkart", orders: 37, revenue: "Rs 86,110", rawRevenue: 86110, returns: 6.7, color: "#3b82f6", bg: "bg-blue-500", initial: "F" },
];

const TOTAL = PLATFORMS.reduce((s, p) => s + p.rawRevenue, 0);

export function MarketplaceBreakdown() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Marketplace Breakdown</CardTitle>
        <p className="text-sm text-muted-foreground">Today&apos;s performance across all platforms.</p>
      </CardHeader>
      <CardContent className="space-y-5">
        {PLATFORMS.map((p) => {
          const pct = Math.round((p.rawRevenue / TOTAL) * 100);
          return (
            <div key={p.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className={cn("flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white", p.bg)}>
                    {p.initial}
                  </div>
                  <span className="text-sm font-semibold">{p.name}</span>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{p.revenue}</p>
                  <p className="text-[10px] text-muted-foreground">{p.orders} orders</p>
                </div>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${pct}%`, backgroundColor: p.color }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                <span>{pct}% of total revenue</span>
                <span className={cn("font-medium", p.returns > 7 ? "text-rose-500" : "text-emerald-600 dark:text-emerald-400")}>
                  {p.returns}% return rate
                </span>
              </div>
            </div>
          );
        })}

        <div className="mt-2 rounded-xl bg-muted/50 p-3">
          <div className="flex flex-wrap gap-3">
            {PLATFORMS.map((p) => {
              const pct = Math.round((p.rawRevenue / TOTAL) * 100);
              return (
                <div key={p.name} className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                  <span className="text-xs text-muted-foreground">{p.name} {pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

