"use client";

import DashboardStats from "@/components/dashboard/stats";
import DashboardHero from "@/components/dashboard/hero";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { AiSuggestionsCard } from "@/components/dashboard/ai-suggestions";
import { MarketplaceBreakdown } from "@/components/dashboard/marketplace-breakdown";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { QuickActions } from "@/components/dashboard/quick-actions";

export default function DashboardPage() {
  return (
    <main className="min-h-full bg-background">
      <div className="mx-auto w-full max-w-[1600px] space-y-6 p-4 sm:p-6 lg:p-8">

        {/* Premium Hero */}
        <section className="overflow-hidden rounded-[28px]">
          <DashboardHero />
        </section>

        {/* KPI Overview */}
        <section>
          <DashboardStats />
        </section>

        {/* Revenue Intelligence */}
        <section className="overflow-hidden rounded-[24px] border bg-card shadow-sm">
          <RevenueChart />
        </section>

        {/* AI Intelligence */}
        <section className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)]">
          <div className="min-w-0">
            <AiSuggestionsCard />
          </div>

          <div className="min-w-0">
            <QuickActions />
          </div>
        </section>

        {/* Marketplace & Activity */}
        <section className="grid gap-6 xl:grid-cols-[minmax(300px,1fr)_minmax(0,2fr)]">
          <div className="min-w-0">
            <MarketplaceBreakdown />
          </div>

          <div className="min-w-0">
            <RecentActivity />
          </div>
        </section>

        {/* Bottom AI Status */}
        <section className="relative overflow-hidden rounded-[24px] border bg-card p-6 shadow-sm sm:p-8">
          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-blue-500/10 blur-3xl" />

          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                AI Seller Intelligence
              </p>

              <h2 className="mt-2 text-xl font-bold tracking-tight sm:text-2xl">
                Your seller workspace is ready
              </h2>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                Manage products, inventory, marketplace performance, returns,
                profitability and AI workflows from one workspace.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-2xl border bg-background/70 px-4 py-3 backdrop-blur">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.7)]" />
              <div>
                <p className="text-sm font-semibold">AI Online</p>
                <p className="text-xs text-muted-foreground">Mesh API routing active</p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
