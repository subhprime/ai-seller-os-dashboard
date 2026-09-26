"use client";

import {
  RotateCcw,
  PackageCheck,
  AlertTriangle,
  TrendingDown,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

const stats = [
  {
    title: "Total Returns",
    value: "324",
    change: "+8.2%",
    icon: RotateCcw,
    color: "text-red-600",
    bg: "bg-red-100 dark:bg-red-900/20",
  },
  {
    title: "Return Rate",
    value: "4.8%",
    change: "-0.7%",
    icon: TrendingDown,
    color: "text-emerald-600",
    bg: "bg-emerald-100 dark:bg-emerald-900/20",
  },
  {
    title: "Approved Returns",
    value: "289",
    change: "+12%",
    icon: PackageCheck,
    color: "text-blue-600",
    bg: "bg-blue-100 dark:bg-blue-900/20",
  },
  {
    title: "High Risk Products",
    value: "18",
    change: "+3",
    icon: AlertTriangle,
    color: "text-orange-600",
    bg: "bg-orange-100 dark:bg-orange-900/20",
  },
];

export function ReturnStatsCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className="rounded-2xl border shadow-sm hover:shadow-lg transition-all"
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

export default ReturnStatsCards;