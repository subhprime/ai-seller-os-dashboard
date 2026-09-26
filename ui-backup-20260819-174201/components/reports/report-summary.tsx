"use client";

import {
  DollarSign,
  ShoppingBag,
  TrendingUp,
  RotateCcw,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    title: "Total Revenue",
    value: "₹8,42,650",
    change: "+18.4%",
    icon: DollarSign,
    color: "text-emerald-600",
    bg: "bg-emerald-100 dark:bg-emerald-900/20",
  },
  {
    title: "Orders",
    value: "3,248",
    change: "+12.8%",
    icon: ShoppingBag,
    color: "text-blue-600",
    bg: "bg-blue-100 dark:bg-blue-900/20",
  },
  {
    title: "Profit",
    value: "₹2,14,830",
    change: "+9.6%",
    icon: TrendingUp,
    color: "text-violet-600",
    bg: "bg-violet-100 dark:bg-violet-900/20",
  },
  {
    title: "Returns",
    value: "82",
    change: "-2.1%",
    icon: RotateCcw,
    color: "text-amber-600",
    bg: "bg-amber-100 dark:bg-amber-900/20",
  },
];

export function ReportSummary() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className="rounded-2xl border border-border/60 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">

                <div>
                  <p className="text-sm text-muted-foreground">
                    {item.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    {item.value}
                  </h2>

                  <p className={`mt-2 text-sm font-semibold ${item.color}`}>
                    {item.change}
                  </p>
                </div>

                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg}`}
                >
                  <Icon className={`h-7 w-7 ${item.color}`} />
                </div>

              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export default ReportSummary;