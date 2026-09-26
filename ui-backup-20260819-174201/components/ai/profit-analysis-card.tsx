"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { fmtCompact, PROFIT_DATA } from "@/lib/ai-analysis";

const BARS = [
  { key: "revenue",   label: "Revenue",    color: "#2c87f6" },
  { key: "cogs",      label: "COGS",       color: "#f59e0b" },
  { key: "fees",      label: "Fees",       color: "#8b5cf6" },
  { key: "ads",       label: "Ad Spend",   color: "#f43f5e" },
  { key: "netProfit", label: "Net Profit", color: "#10b981" },
];

const latest = PROFIT_DATA[PROFIT_DATA.length - 1];
const prev    = PROFIT_DATA[PROFIT_DATA.length - 2];
const profitGrowth = (((latest.netProfit - prev.netProfit) / prev.netProfit) * 100).toFixed(1);
const margin = ((latest.netProfit / latest.revenue) * 100).toFixed(1);

export function ProfitAnalysisCard() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle className="text-base">Profit Analysis</CardTitle>
            <CardDescription>Revenue, costs, fees, ad spend and net profit — Feb to Jul 2025</CardDescription>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Net Profit (Jul)</p>
              <p className="mt-0.5 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {fmtCompact(latest.netProfit)}
              </p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Net Margin</p>
              <p className="mt-0.5 text-lg font-bold">{margin}%</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">MoM Growth</p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                <TrendingUp className="h-4 w-4" />+{profitGrowth}%
              </p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={PROFIT_DATA} margin={{ top: 4, right: 4, left: -10, bottom: 0 }} barCategoryGap="28%">
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={(v) => fmtCompact(v as number)} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: "12px", border: "1px solid hsl(var(--border))", background: "hsl(var(--popover))", color: "hsl(var(--popover-foreground))", fontSize: 12 }}
              formatter={(v: number, name: string) => [fmtCompact(v), name]}
            />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} />
            {BARS.map((b) => (
              <Bar key={b.key} dataKey={b.key} name={b.label} fill={b.color} radius={[4, 4, 0, 0]} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

