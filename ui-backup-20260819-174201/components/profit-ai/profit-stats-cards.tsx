"use client";

import {
  IndianRupee,
  TrendingUp,
  Percent,
  Wallet,
} from "lucide-react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

const stats = [
  {
    title: "Today's Profit",
    value: "₹24,580",
    change: "+12.5%",
    icon: IndianRupee,
    color: "text-emerald-600",
    bg: "bg-emerald-100 dark:bg-emerald-900/20",
  },
  {
    title: "Profit Margin",
    value: "28.4%",
    change: "+2.1%",
    icon: Percent,
    color: "text-blue-600",
    bg: "bg-blue-100 dark:bg-blue-900/20",
  },
  {
    title: "ROI",
    value: "41.8%",
    change: "+3.8%",
    icon: TrendingUp,
    color: "text-violet-600",
    bg: "bg-violet-100 dark:bg-violet-900/20",
  },
  {
    title: "Net Earnings",
    value: "₹1,84,320",
    change: "+18%",
    icon: Wallet,
    color: "text-orange-600",
    bg: "bg-orange-100 dark:bg-orange-900/20",
  },
];

export function ProfitStatsCards() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className="rounded-2xl border shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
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

export default ProfitStatsCards;