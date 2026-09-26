"use client";

import {
  IndianRupee,
  ShoppingCart,
  TrendingUp,
  RotateCcw,
  Boxes,
  Package,
  Star,
  Bot,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

const stats = [
  {
    title: "Today's Revenue",
    value: "₹0",
    change: "+0%",
    changeType: "positive",
    icon: IndianRupee,
    iconColor: "text-green-600",
    iconBg: "bg-green-50",
  },
  {
    title: "Orders",
    value: "0",
    change: "+0%",
    changeType: "positive",
    icon: ShoppingCart,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    title: "Net Profit",
    value: "₹0",
    change: "+0%",
    changeType: "positive",
    icon: TrendingUp,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
  },
  {
    title: "Returns",
    value: "0",
    change: "0%",
    changeType: "neutral",
    icon: RotateCcw,
    iconColor: "text-red-600",
    iconBg: "bg-red-50",
  },
  {
    title: "Inventory",
    value: "0 SKU",
    change: "Healthy",
    changeType: "positive",
    icon: Boxes,
    iconColor: "text-orange-600",
    iconBg: "bg-orange-50",
  },
  {
    title: "Products",
    value: "0",
    change: "0 Active",
    changeType: "neutral",
    icon: Package,
    iconColor: "text-violet-600",
    iconBg: "bg-violet-50",
  },
  {
    title: "Catalog Health",
    value: "100%",
    change: "Excellent",
    changeType: "positive",
    icon: Star,
    iconColor: "text-yellow-600",
    iconBg: "bg-yellow-50",
  },
  {
    title: "AI Status",
    value: "Ready",
    change: "Online",
    changeType: "positive",
    icon: Bot,
    iconColor: "text-cyan-600",
    iconBg: "bg-cyan-50",
  },
];

export default function DashboardStats() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        const isPositive = item.changeType === "positive";
        const isNegative = item.changeType === "negative";

        return (
          <div
            key={item.title}
            className="
              group
              rounded-2xl
              border
              border-border
              bg-card
              p-5
              shadow-sm
              transition-all
              duration-200
              hover:-translate-y-1
              hover:shadow-md
            "
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-medium text-muted-foreground">
                  {item.title}
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  {item.value}
                </h2>

                <div
                  className={`mt-2 inline-flex items-center gap-1 text-sm font-semibold ${
                    isPositive
                      ? "text-emerald-600"
                      : isNegative
                        ? "text-red-600"
                        : "text-muted-foreground"
                  }`}
                >
                  {isPositive && <ArrowUpRight className="h-4 w-4" />}
                  {isNegative && <ArrowDownRight className="h-4 w-4" />}
                  <span>{item.change}</span>
                </div>
              </div>

              <div
                className={`
                  flex h-12 w-12 shrink-0 items-center justify-center
                  rounded-xl
                  ${item.iconBg}
                  transition-transform
                  duration-200
                  group-hover:scale-105
                `}
              >
                <Icon className={`h-6 w-6 ${item.iconColor}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}