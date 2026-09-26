"use client";

import DashboardStats from "@/components/dashboard/stats";
import DashboardHero from "@/components/dashboard/hero";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { AiSuggestionsCard } from "@/components/dashboard/ai-suggestions";
import { MarketplaceBreakdown } from "@/components/dashboard/marketplace-breakdown";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { QuickActions } from "@/components/dashboard/quick-actions";

import Link from "next/link";

import {
  Boxes,
  BarChart3,
  Upload,
  Bot,
  TrendingUp,
  ArrowRight,
} from "lucide-react";

const cards = [
  {
    title: "Inventory",
    description: "Manage stock and products",
    href: "/dashboard/inventory",
    icon: Boxes,
  },
  {
    title: "Reports",
    description: "Sales & business reports",
    href: "/dashboard/reports",
    icon: BarChart3,
  },
  {
    title: "Upload Center",
    description: "Upload Excel, CSV & PDF",
    href: "/dashboard/upload",
    icon: Upload,
  },
  {
    title: "AI Workspace",
    description: "AI tools powered by Mesh API",
    href: "/dashboard/ai",
    icon: Bot,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8 p-6">

      {/* Hero */}
      <DashboardHero />

      {/* KPI Stats */}
      <DashboardStats />

      {/* Revenue Chart */}
      <RevenueChart />

      {/* AI Suggestions + Quick Actions */}
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <AiSuggestionsCard />
        </div>

        <div>
          <QuickActions />
        </div>
      </div>

      {/* Marketplace + Recent Activity */}
      <div className="grid gap-6 xl:grid-cols-3">
        <div>
          <MarketplaceBreakdown />
        </div>

        <div className="xl:col-span-2">
          <RecentActivity />
        </div>
      </div>

      {/* Quick Navigation */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="rounded-2xl border bg-card p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Icon className="h-7 w-7 text-primary" />
              </div>

              <h2 className="mt-5 text-xl font-semibold">
                {item.title}
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                {item.description}
              </p>

              <div className="mt-6 flex items-center gap-2 font-medium text-primary">
                Open
                <ArrowRight className="h-4 w-4" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* Performance */}
      <div className="rounded-3xl border bg-card p-8">
        <div className="flex items-center gap-3">
          <TrendingUp className="h-8 w-8 text-emerald-600" />

          <div>
            <h2 className="text-2xl font-bold">
              Today's Performance
            </h2>

            <p className="text-muted-foreground">
              Sales, reports and AI insights will appear here.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}