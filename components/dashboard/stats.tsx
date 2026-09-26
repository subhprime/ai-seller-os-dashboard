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
} from "lucide-react";

const stats = [
  {
    title: "Today's Revenue",
    value: "₹0",
    change: "+0%",
    icon: IndianRupee,
    color: "from-emerald-500 to-teal-500",
  },
  {
    title: "Orders",
    value: "0",
    change: "+0%",
    icon: ShoppingCart,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Net Profit",
    value: "₹0",
    change: "+0%",
    icon: TrendingUp,
    color: "from-violet-500 to-indigo-500",
  },
  {
    title: "Returns",
    value: "0",
    change: "0%",
    icon: RotateCcw,
    color: "from-rose-500 to-pink-500",
  },
  {
    title: "Inventory",
    value: "0 SKU",
    change: "Healthy",
    icon: Boxes,
    color: "from-orange-500 to-amber-500",
  },
  {
    title: "Products",
    value: "0",
    change: "0 Active",
    icon: Package,
    color: "from-purple-500 to-fuchsia-500",
  },
  {
    title: "Catalog Health",
    value: "100%",
    change: "Excellent",
    icon: Star,
    color: "from-yellow-500 to-orange-500",
  },
  {
    title: "AI Status",
    value: "Ready",
    change: "Online",
    icon: Bot,
    color: "from-cyan-500 to-blue-500",
  },
];

export default function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group relative overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 dark:border-white/10 dark:bg-white/[0.035] dark:hover:shadow-black/20"
          >
            <div
              className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${item.color} opacity-[0.08] blur-2xl transition-opacity group-hover:opacity-20`}
            />

            <div className="relative flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {item.title}
                </p>

                <h2 className="mt-3 text-2xl font-black tracking-tight text-slate-950 dark:text-white">
                  {item.value}
                </h2>

                <div className="mt-2 flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                  {item.change}
                </div>
              </div>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
              >
                <Icon className="h-5 w-5" />
              </div>
            </div>

            <div className="mt-5 h-1 overflow-hidden rounded-full bg-slate-100 dark:bg-white/5">
              <div
                className={`h-full w-2/3 rounded-full bg-gradient-to-r ${item.color} opacity-60`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
