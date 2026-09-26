"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { useMemo, useState } from "react";

type Marketplace = "all" | "meesho" | "amazon" | "flipkart";
type Period = "7D" | "30D" | "3M" | "6M" | "12M";

type RevenuePoint = {
  month: string;
  meesho: number;
  amazon: number;
  flipkart: number;
};

/*
 * IMPORTANT:
 * This dashboard currently has no real seller sales data.
 * Keep this array empty until data comes from:
 * - Upload Center
 * - Supabase/database
 * - Marketplace APIs
 */
const REVENUE_DATA: RevenuePoint[] = [];

const MARKETPLACES = [
  { key: "all" as Marketplace, label: "All" },
  { key: "meesho" as Marketplace, label: "Meesho" },
  { key: "amazon" as Marketplace, label: "Amazon" },
  { key: "flipkart" as Marketplace, label: "Flipkart" },
];

const PERIODS: Period[] = ["7D", "30D", "3M", "6M", "12M"];

const SERIES = [
  {
    key: "meesho" as const,
    label: "Meesho",
    color: "#f43f5e",
  },
  {
    key: "amazon" as const,
    label: "Amazon",
    color: "#f59e0b",
  },
  {
    key: "flipkart" as const,
    label: "Flipkart",
    color: "#3b82f6",
  },
];

const formatCurrency = (value: number) => {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(1)}L`;
  }

  if (value >= 1000) {
    return `₹${(value / 1000).toFixed(0)}K`;
  }

  return `₹${value}`;
};

export function RevenueChart() {
  const [marketplace, setMarketplace] =
    useState<Marketplace>("all");

  const [period, setPeriod] = useState<Period>("6M");

  const visibleSeries = useMemo(() => {
    if (marketplace === "all") {
      return SERIES;
    }

    return SERIES.filter(
      (item) => item.key === marketplace
    );
  }, [marketplace]);

  const hasData = REVENUE_DATA.length > 0;

  return (
    <Card className="border-border bg-card shadow-sm">
      <CardHeader className="gap-4 pb-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <CardTitle className="text-base font-semibold">
              Revenue Trend
            </CardTitle>

            <p className="mt-1 text-sm text-muted-foreground">
              Track marketplace revenue performance
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Marketplace Filter */}
            <div className="flex items-center rounded-xl border border-border bg-muted/30 p-1">
              {MARKETPLACES.map((item) => {
                const active = marketplace === item.key;

                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setMarketplace(item.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "bg-background text-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Period Filter */}
            <div className="flex items-center rounded-xl border border-border bg-muted/30 p-1">
              {PERIODS.map((item) => {
                const active = period === item;

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setPeriod(item)}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4">
          {visibleSeries.map((item) => (
            <div
              key={item.key}
              className="flex items-center gap-2"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span className="text-xs text-muted-foreground">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </CardHeader>

      <CardContent>
        {!hasData ? (
          <div className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/20 px-6 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
              <svg
                viewBox="0 0 24 24"
                className="h-7 w-7 text-primary"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path
                  d="M4 19V5"
                  strokeLinecap="round"
                />
                <path
                  d="M4 19h16"
                  strokeLinecap="round"
                />
                <path
                  d="m7 15 3-4 3 2 5-6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <h3 className="text-sm font-semibold text-foreground">
              No sales data yet
            </h3>

            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              Upload your marketplace sales report from Upload
              Data Center to see your real revenue trends here.
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-background px-3 py-1 text-xs text-muted-foreground ring-1 ring-border">
                {marketplace === "all"
                  ? "All marketplaces"
                  : MARKETPLACES.find(
                      (item) => item.key === marketplace
                    )?.label}
              </span>

              <span className="rounded-full bg-background px-3 py-1 text-xs text-muted-foreground ring-1 ring-border">
                {period}
              </span>
            </div>
          </div>
        ) : (
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={REVENUE_DATA}
                margin={{
                  top: 8,
                  right: 8,
                  left: -12,
                  bottom: 0,
                }}
              >
                <defs>
                  {visibleSeries.map((item) => (
                    <linearGradient
                      key={`gradient-${item.key}`}
                      id={`gradient-${item.key}`}
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor={item.color}
                        stopOpacity={0.18}
                      />

                      <stop
                        offset="95%"
                        stopColor={item.color}
                        stopOpacity={0}
                      />
                    </linearGradient>
                  ))}
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  className="stroke-border/50"
                />

                <XAxis
                  dataKey="month"
                  tick={{
                    fontSize: 11,
                  }}
                  tickLine={false}
                  axisLine={false}
                />

                <YAxis
                  tickFormatter={formatCurrency}
                  tick={{
                    fontSize: 11,
                  }}
                  tickLine={false}
                  axisLine={false}
                  width={52}
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "1px solid hsl(var(--border))",
                    background: "hsl(var(--popover))",
                    color: "hsl(var(--popover-foreground))",
                    fontSize: 12,
                  }}
                  formatter={(value, name) => [
                    `₹${Number(value).toLocaleString("en-IN")}`,
                    String(name)
                      .charAt(0)
                      .toUpperCase() +
                      String(name).slice(1),
                  ]}
                />

                {visibleSeries.map((item) => (
                  <Area
                    key={item.key}
                    type="monotone"
                    dataKey={item.key}
                    name={item.label}
                    stroke={item.color}
                    strokeWidth={2}
                    fill={`url(#gradient-${item.key})`}
                  />
                ))}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}