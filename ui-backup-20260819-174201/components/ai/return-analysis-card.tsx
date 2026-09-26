"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { AlertTriangle, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { RETURN_DATA, RETURN_REASONS } from "@/lib/ai-analysis";

const CHANNELS = [
  { key: "meesho", label: "Meesho", color: "#f43f5e" },
  { key: "amazon", label: "Amazon", color: "#f59e0b" },
  { key: "flipkart", label: "Flipkart", color: "#3b82f6" },
] as const;

const latest = RETURN_DATA[RETURN_DATA.length - 1];
const previous = RETURN_DATA[RETURN_DATA.length - 2];
const avgReturnRate = ((latest.meesho + latest.amazon + latest.flipkart) / 3).toFixed(1);
const avgPrev = (previous.meesho + previous.amazon + previous.flipkart) / 3;
const avgLatest = (latest.meesho + latest.amazon + latest.flipkart) / 3;
const returnImprovement = (((avgPrev - avgLatest) / avgPrev) * 100).toFixed(1);
const topReason = RETURN_REASONS[0];

export function ReturnAnalysisCard() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle className="text-base">Return Analysis</CardTitle>
            <CardDescription>Channel-wise return trends and top return reasons</CardDescription>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Avg Return Rate</p>
              <p className="mt-0.5 text-lg font-bold">{avgReturnRate}%</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Improvement</p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-lg font-bold text-emerald-600 dark:text-emerald-400">
                <TrendingDown className="h-4 w-4" />-{returnImprovement}%
              </p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Top Issue</p>
              <p className="mt-0.5 text-lg font-bold">Size / Fit</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6 xl:grid-cols-[1.3fr_.7fr]">
        <div>
          <div className="mb-3 flex flex-wrap gap-3">
            {CHANNELS.map((ch) => (
              <div key={ch.key} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: ch.color }} />
                <span className="text-xs text-muted-foreground">{ch.label}</span>
              </div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={RETURN_DATA} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <YAxis tickFormatter={(v) => `${v}%`} tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: "12px", border: "1px solid hsl(var(--border))", background: "hsl(var(--popover))", color: "hsl(var(--popover-foreground))", fontSize: 12 }}
                formatter={(v: number, name: string) => [`${v}%`, name.charAt(0).toUpperCase() + name.slice(1)]}
              />
              {CHANNELS.map((ch) => (
                <Line
                  key={ch.key}
                  type="monotone"
                  dataKey={ch.key}
                  stroke={ch.color}
                  strokeWidth={2.5}
                  dot={{ r: 3 }}
                  activeDot={{ r: 5 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/60 bg-background p-4">
            <p className="mb-3 text-sm font-semibold">Top Return Reasons</p>
            <div className="mx-auto h-[160px] w-full max-w-[220px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={RETURN_REASONS} dataKey="count" nameKey="reason" innerRadius={42} outerRadius={68} paddingAngle={3}>
                    {RETURN_REASONS.map((reason) => (
                      <Cell key={reason.reason} fill={reason.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => [v, "Returns"]} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 space-y-2">
              {RETURN_REASONS.map((reason) => (
                <div key={reason.reason} className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: reason.color }} />
                    <span className="truncate text-muted-foreground">{reason.reason}</span>
                  </div>
                  <span className="font-semibold">{reason.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-amber-300/50 bg-amber-50/60 p-4 dark:bg-amber-900/10">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-4 w-4 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="text-sm font-semibold">Most impactful issue</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {topReason.reason} contributes to {topReason.pct}% of returns. Prioritise size-chart updates,
                  better product visuals, and supplier QC checks to reduce losses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

