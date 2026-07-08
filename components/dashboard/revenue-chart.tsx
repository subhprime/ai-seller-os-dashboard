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
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const REVENUE_DATA = [
  { month: "Jan", meesho: 84000, amazon: 62000, flipkart: 38000 },
  { month: "Feb", meesho: 92000, amazon: 71000, flipkart: 44000 },
  { month: "Mar", meesho: 78000, amazon: 65000, flipkart: 51000 },
  { month: "Apr", meesho: 105000, amazon: 88000, flipkart: 60000 },
  { month: "May", meesho: 118000, amazon: 95000, flipkart: 55000 },
  { month: "Jun", meesho: 131000, amazon: 108000, flipkart: 69000 },
  { month: "Jul", meesho: 142000, amazon: 121000, flipkart: 72000 },
];

const fmt = (v: number) =>
  v >= 100000
    ? `${(v / 100000).toFixed(1)}L`
    : v >= 1000
    ? `${(v / 1000).toFixed(0)}K`
    : String(v);

const LEGEND = [
  { key: "meesho", label: "Meesho", color: "#f43f5e" },
  { key: "amazon", label: "Amazon", color: "#f59e0b" },
  { key: "flipkart", label: "Flipkart", color: "#3b82f6" },
];

export function RevenueChart() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-base">Revenue Trend</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">Monthly channel-wise revenue — last 7 months</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {LEGEND.map((l) => (
            <div key={l.key} className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: l.color }} />
              <span className="text-xs text-muted-foreground">{l.label}</span>
            </div>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={REVENUE_DATA} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
            <defs>
              {LEGEND.map((l) => (
                <linearGradient key={l.key} id={`grad-${l.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={l.color} stopOpacity={0.18} />
                  <stop offset="95%" stopColor={l.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <YAxis tickFormatter={fmt} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: "12px", border: "1px solid hsl(var(--border))", background: "hsl(var(--popover))", color: "hsl(var(--popover-foreground))", fontSize: 12 }}
              formatter={(v: number, name: string) => [`Rs ${(v).toLocaleString("en-IN")}`, name.charAt(0).toUpperCase() + name.slice(1)]}
            />
            {LEGEND.map((l) => (
              <Area
                key={l.key}
                type="monotone"
                dataKey={l.key}
                stroke={l.color}
                strokeWidth={2}
                fill={`url(#grad-${l.key})`}
              />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
