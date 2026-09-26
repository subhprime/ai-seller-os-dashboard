"use client";

import {
  TrendingUp,
  TrendingDown,
  IndianRupee,
  ShoppingCart,
  Wallet,
  BadgePercent,
  RotateCcw,
  AlertTriangle,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type KpiCardData = {
  title: string;
  value: string;
  change: string;
  changeLabel: string;
  positive: boolean;
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  sparkline: number[];
};

export const KPI_CARDS: KpiCardData[] = [
  {
    title: "Today's Sales",
    value: "Rs 48,320",
    change: "+12.4%",
    changeLabel: "vs yesterday",
    positive: true,
    icon: IndianRupee,
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600 dark:text-blue-400",
    sparkline: [30, 42, 38, 55, 47, 60, 65, 58, 72, 68, 80, 85],
  },
  {
    title: "Orders",
    value: "247",
    change: "+32",
    changeLabel: "from yesterday",
    positive: true,
    icon: ShoppingCart,
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600 dark:text-violet-400",
    sparkline: [50, 55, 48, 62, 57, 70, 68, 75, 80, 72, 88, 90],
  },
  {
    title: "Revenue",
    value: "Rs 4,82,310",
    change: "+18.2%",
    changeLabel: "this month",
    positive: true,
    icon: Wallet,
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    sparkline: [40, 55, 50, 65, 70, 68, 80, 78, 85, 90, 95, 100],
  },
  {
    title: "Net Profit",
    value: "Rs 1,12,480",
    change: "+8.7%",
    changeLabel: "vs last month",
    positive: true,
    icon: BadgePercent,
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-600 dark:text-cyan-400",
    sparkline: [35, 40, 38, 52, 48, 55, 60, 58, 65, 70, 68, 75],
  },
  {
    title: "Return Rate",
    value: "6.2%",
    change: "-1.3%",
    changeLabel: "vs last month",
    positive: true,
    icon: RotateCcw,
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600 dark:text-amber-400",
    sparkline: [12, 10, 11, 9, 8, 10, 7, 9, 8, 6, 7, 6],
  },
  {
    title: "Low Stock Products",
    value: "18",
    change: "+5",
    changeLabel: "since yesterday",
    positive: false,
    icon: AlertTriangle,
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-600 dark:text-rose-400",
    sparkline: [5, 6, 4, 7, 8, 9, 11, 10, 13, 14, 16, 18],
  },
];

function MiniSparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 32;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline
        points={pts}
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={positive ? "stroke-emerald-500" : "stroke-rose-500"}
      />
    </svg>
  );
}

export function KpiCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {KPI_CARDS.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            {/* subtle corner glow */}
            <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-primary/5 blur-2xl" />

            <div className="flex items-start justify-between">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", card.iconBg)}>
                <Icon className={cn("h-5 w-5", card.iconColor)} />
              </div>
              <MiniSparkline data={card.sparkline} positive={card.positive} />
            </div>

            <div className="mt-3">
              <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                {card.title}
              </p>
              <p className="mt-1 text-2xl font-bold tracking-tight">{card.value}</p>
            </div>

            <div className="mt-3 flex items-center gap-1.5">
              {card.positive ? (
                <TrendingUp className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 shrink-0 text-rose-500" />
              )}
              <span
                className={cn(
                  "text-xs font-semibold",
                  card.positive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
                )}
              >
                {card.change}
              </span>
              <span className="text-xs text-muted-foreground">{card.changeLabel}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

