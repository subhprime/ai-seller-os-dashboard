"use client";

import {
  TrendingUp,
  IndianRupee,
  ShoppingCart,
  Users,
} from "lucide-react";

const stats = [
  {
    title: "Revenue",
    value: "₹8.4L",
    icon: IndianRupee,
  },
  {
    title: "Orders",
    value: "3248",
    icon: ShoppingCart,
  },
  {
    title: "Customers",
    value: "2140",
    icon: Users,
  },
  {
    title: "Growth",
    value: "+18%",
    icon: TrendingUp,
  },
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 p-6">

      <h1 className="text-3xl font-bold">
        Analytics Dashboard
      </h1>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => {

          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border bg-card p-6 shadow-sm"
            >

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-muted-foreground">
                    {item.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold">
                    {item.value}
                  </h2>

                </div>

                <Icon className="h-8 w-8 text-primary" />

              </div>

            </div>
          );

        })}

      </div>

    </div>
  );
}