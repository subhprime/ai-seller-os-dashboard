"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { fmtCompact, SALES_DATA } from "@/lib/ai-analysis";

const CHANNELS = [
  { key: "meesho",   label: "Meesho",   color: "#f43f5e" },
  { key: "amazon",   label: "Amazon",   color: "#f59e0b" },
  { key: "flipkart", label: "Flipkart", color: "#3b82f6" },
];

const totalSales   = SALES_DATA.reduce((s, d) => s + d.total, 0);
const latestDay    = SALES_DATA[SALES_DATA.length - 1];
const prevDay      = SALES_DATA[SALES_DATA.length - 2];
const dayGrowth    = (((latestDay.total - prevDay.total) / prevDay.total) * 100).toFixed(1);
const bestPlatform = "Meesho";

export function SalesAnalysisCard() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle className="text-base">Sales Analysis</CardTitle>
            <CardDescription>Daily channel-wise sales performance — 01 to 08 Jul 2025</CardDescription>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Period Sales</p>
              <p className="mt-0.5 text-lg font-bold">{fmtCompact(totalSales)}</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Day-on-Day</p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="h-4 w-4" />+{dayGrowth}%
              </p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Best Channel</p>
              <p className="mt-0.5 text-lg font-bold">{bestPlatform}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          {CHANNELS.map((ch) => (
            <div key={ch.key} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: ch.color }} />
              <span className="text-xs text-muted-foreground">{ch.label}</span>
            </div>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={SALES_DATA} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
            <defs>
              {CHANNELS.map((ch) => (
                <linearGradient key={ch.key} id={`sg-${ch.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={ch.color} stopOpacity={0.18} />
                  <stop offset="95%" stopColor={ch.color} stopOpacity={0}    />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
            <XAxis dataKey="day" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval={1} />
            <YAxis tickFormatter={(v) => fmtCompact(v as number)} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: "12px", border: "1px solid hsl(var(--border))", background: "hsl(var(--popover))", color: "hsl(var(--popover-foreground))", fontSize: 12 }}
              formatter={(v: number, name: string) => [fmtCompact(v), name.charAt(0).toUpperCase() + name.slice(1)]}
            />
            {CHANNELS.map((ch) => (
              <Area
                key={ch.key}
                type="monotone"
                dataKey={ch.key}
                stroke={ch.color}
                strokeWidth={2}
                fill={`url(#sg-${ch.key})`}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

