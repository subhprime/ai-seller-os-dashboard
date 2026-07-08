import { ArrowUpRight, Sparkles } from "lucide-react";
import { KpiCards } from "@/components/dashboard/kpi-cards";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { MarketplaceBreakdown } from "@/components/dashboard/marketplace-breakdown";
import { AiSuggestionsCard } from "@/components/dashboard/ai-suggestions";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-brand-500/10 via-background to-cyan-500/5 p-6 shadow-sm md:p-7">
        <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-24 w-24 rounded-full bg-cyan-500/10 blur-2xl" />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Badge variant="secondary" className="mb-3 rounded-full px-3 py-1 text-xs font-semibold">
              Seller Growth Command Center
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              Welcome back, Seller Admin
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
              Monitor your complete business across Meesho, Amazon, and Flipkart from one modern dashboard.
              Track performance, spot risks, and prepare for AI-powered seller workflows.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[360px]">
            <div className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Live Orders</p>
              <p className="mt-1 text-2xl font-bold">247</p>
              <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">+13% active today</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Catalog Health</p>
              <p className="mt-1 text-2xl font-bold">92%</p>
              <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Healthy listings</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">AI Insights</p>
              <p className="mt-1 text-2xl font-bold">5</p>
              <p className="mt-1 text-xs text-amber-600 dark:text-amber-400">Needs review</p>
            </div>
          </div>
        </div>
      </section>

      <KpiCards />

      <div className="grid gap-6 xl:grid-cols-[1.55fr_.95fr]">
        <RevenueChart />
        <MarketplaceBreakdown />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_.8fr]">
        <AiSuggestionsCard />
        <div className="space-y-6">
          <QuickActions />
          <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-5 text-white shadow-sm dark:from-slate-900 dark:via-slate-950 dark:to-black">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="mb-2 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                  <Sparkles className="h-5 w-5 text-brand-300" />
                </div>
                <h3 className="text-lg font-semibold">AI workspace coming next</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Your dashboard is ready with seller metrics and operations modules. AI generation features will be added in the next phase through Mesh API only.
                </p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-slate-400" />
            </div>
            <Button variant="secondary" className="mt-4 bg-white text-slate-900 hover:bg-slate-100">
              Explore Modules
            </Button>
          </div>
        </div>
      </div>

      <RecentActivity />
    </div>
  );
}
