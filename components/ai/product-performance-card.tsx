"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import {
  PRODUCT_PERFORMANCE,
  PLATFORM_LABEL_MAP,
  PLATFORM_STYLE_MAP,
  fmtCompact,
  fmtCurrency,
} from "@/lib/ai-analysis";
import { cn } from "@/lib/utils";

function Sparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 90;
  const h = 30;
  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * w;
      const y = h - ((value - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline
        points={points}
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={positive ? "stroke-emerald-500" : "stroke-rose-500"}
      />
    </svg>
  );
}

const STATUS_STYLE = {
  top: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  declining: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  risky: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  stable: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
} as const;

const STATUS_LABEL = {
  top: "Top Seller",
  declining: "Declining",
  risky: "Risky",
  stable: "Stable",
} as const;

export function ProductPerformanceCard() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Product Performance</CardTitle>
        <CardDescription>
          Top, stable, declining, and risky products across marketplaces.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-left text-xs uppercase tracking-widest text-muted-foreground">
                <th className="px-4 py-2 font-semibold">Product</th>
                <th className="px-4 py-2 font-semibold">Platform</th>
                <th className="px-4 py-2 font-semibold">Sales</th>
                <th className="px-4 py-2 font-semibold">Revenue</th>
                <th className="px-4 py-2 font-semibold">Return Rate</th>
                <th className="px-4 py-2 font-semibold">Profit</th>
                <th className="px-4 py-2 font-semibold">Trend</th>
                <th className="px-4 py-2 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {PRODUCT_PERFORMANCE.map((product) => {
                const isPositive = product.status === "top" || product.status === "stable";
                return (
                  <tr key={product.id} className="rounded-2xl border border-border/60 bg-background shadow-sm">
                    <td className="rounded-l-2xl border-y border-l border-border/60 px-4 py-4 align-top">
                      <div>
                        <p className="text-sm font-semibold">{product.name}</p>
                        <p className="mt-1 text-xs text-muted-foreground">SKU: {product.sku}</p>
                      </div>
                    </td>
                    <td className="border-y border-border/60 px-4 py-4 align-top">
                      <Badge className={cn("border-0 text-xs font-semibold", PLATFORM_STYLE_MAP[product.platform])}>
                        {PLATFORM_LABEL_MAP[product.platform]}
                      </Badge>
                    </td>
                    <td className="border-y border-border/60 px-4 py-4 align-top">
                      <p className="text-sm font-semibold">{fmtCompact(product.sales)}</p>
                    </td>
                    <td className="border-y border-border/60 px-4 py-4 align-top">
                      <p className="text-sm font-semibold">{fmtCurrency(product.revenue)}</p>
                    </td>
                    <td className="border-y border-border/60 px-4 py-4 align-top">
                      <p className={cn(
                        "text-sm font-semibold",
                        product.returnRate >= 10
                          ? "text-rose-600 dark:text-rose-400"
                          : "text-emerald-600 dark:text-emerald-400",
                      )}>
                        {product.returnRate}%
                      </p>
                    </td>
                    <td className="border-y border-border/60 px-4 py-4 align-top">
                      <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                        {fmtCurrency(product.profit)}
                      </p>
                    </td>
                    <td className="border-y border-border/60 px-4 py-4 align-top">
                      <Sparkline data={product.trend} positive={isPositive} />
                    </td>
                    <td className="rounded-r-2xl border-y border-r border-border/60 px-4 py-4 align-top">
                      <Badge className={cn("border-0 text-xs font-semibold", STATUS_STYLE[product.status])}>
                        {STATUS_LABEL[product.status]}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

