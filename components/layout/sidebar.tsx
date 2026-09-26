"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import {
  LayoutDashboard,
  UploadCloud,
  Package,
  Wand2,
  ImagePlay,
  SearchCheck,
  FileSpreadsheet,
  Warehouse,
  RotateCcw,
  Calculator,
  MessageSquareHeart,
  BarChart2,
  Settings2,
  ChevronLeft,
  ChevronRight,
  Bot,
  Sparkles,
  Zap,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_GROUPS = [
  {
    label: "Main",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { label: "Upload Data Center", href: "/dashboard/upload", icon: UploadCloud },
      { label: "Products", href: "/dashboard/products", icon: Package },
    ],
  },
  {
    label: "AI Intelligence",
    items: [
      { label: "AI Listing", href: "/dashboard/ai-listing", icon: Wand2 },
      { label: "AI Image Studio", href: "/dashboard/ai-image-studio", icon: ImagePlay },
      { label: "SEO Optimizer", href: "/dashboard/seo-optimizer", icon: SearchCheck },
      { label: "Excel Generator", href: "/dashboard/excel-generator", icon: FileSpreadsheet },
      { label: "Customer Reply AI", href: "/dashboard/customer-reply", icon: MessageSquareHeart },
    ],
  },
  {
    label: "Operations",
    items: [
      { label: "Inventory", href: "/dashboard/inventory", icon: Warehouse },
      { label: "Return Analysis", href: "/dashboard/return-analysis", icon: RotateCcw },
      { label: "Profit Calculator", href: "/dashboard/profit-calculator", icon: Calculator },
      { label: "Reports", href: "/dashboard/reports", icon: BarChart2 },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Settings", href: "/dashboard/settings", icon: Settings2 },
    ],
  },
];

const AI_BADGE_ITEMS = new Set([
  "/dashboard/ai-listing",
  "/dashboard/ai-image-studio",
  "/dashboard/seo-optimizer",
  "/dashboard/customer-reply",
]);

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "relative hidden h-screen shrink-0 flex-col border-r border-slate-200/70 bg-white/80 backdrop-blur-2xl transition-all duration-300 dark:border-white/10 dark:bg-[#090d16]/90 md:flex",
        collapsed ? "w-[72px]" : "w-[258px]"
      )}
    >
      {/* Brand */}
      <div
        className={cn(
          "flex h-[72px] shrink-0 items-center border-b border-slate-200/70 px-4 dark:border-white/10",
          collapsed && "justify-center px-0"
        )}
      >
        {collapsed ? (
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 text-white shadow-lg shadow-blue-500/25">
            <Bot className="h-5 w-5" />
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 text-white shadow-lg shadow-blue-500/25">
              <Bot className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-white bg-emerald-400 dark:border-[#090d16]" />
            </div>

            <div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold tracking-tight">
                  AI Seller OS
                </span>
                <Sparkles className="h-3.5 w-3.5 text-violet-500" />
              </div>

              <p className="mt-0.5 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                Intelligent Seller Platform
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Collapse */}
      <Button
        variant="outline"
        size="icon"
        onClick={() => setCollapsed((v) => !v)}
        className="absolute -right-3.5 top-5 z-30 h-7 w-7 rounded-full border-slate-200 bg-white shadow-md dark:border-white/10 dark:bg-[#111827]"
      >
        {collapsed ? (
          <ChevronRight className="h-3.5 w-3.5" />
        ) : (
          <ChevronLeft className="h-3.5 w-3.5" />
        )}
      </Button>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        {NAV_GROUPS.map((group) => (
          <div key={group.label} className="mb-5">
            {!collapsed && (
              <div className="mb-2 px-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400 dark:text-slate-500">
                {group.label}
              </div>
            )}

            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                pathname === item.href ||
                (item.href !== "/dashboard" &&
                  pathname.startsWith(item.href));

              const hasAI = AI_BADGE_ITEMS.has(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    "group relative mb-1 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-gradient-to-r from-blue-500/10 to-violet-500/10 text-blue-600 shadow-sm dark:from-blue-500/15 dark:to-violet-500/10 dark:text-blue-400"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white",
                    collapsed && "justify-center px-2"
                  )}
                >
                  {isActive && (
                    <span className="absolute left-0 h-6 w-1 rounded-r-full bg-gradient-to-b from-blue-500 to-violet-500" />
                  )}

                  <span
                    className={cn(
                      "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all",
                      isActive
                        ? "bg-blue-500/10"
                        : "group-hover:bg-white dark:group-hover:bg-white/5"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-[17px] w-[17px]",
                        isActive
                          ? "text-blue-600 dark:text-blue-400"
                          : "text-slate-500 dark:text-slate-400"
                      )}
                    />
                  </span>

                  {!collapsed && (
                    <>
                      <span className="flex-1 truncate">{item.label}</span>

                      {hasAI && (
                        <span className="rounded-md bg-gradient-to-r from-violet-500/10 to-blue-500/10 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-violet-600 dark:text-violet-400">
                          AI
                        </span>
                      )}
                    </>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* Mesh Status */}
      <div className="border-t border-slate-200/70 p-3 dark:border-white/10">
        <div
          className={cn(
            "rounded-2xl border border-emerald-200/70 bg-gradient-to-br from-emerald-50 to-teal-50 p-3 dark:border-emerald-500/10 dark:from-emerald-500/10 dark:to-teal-500/5",
            collapsed && "flex justify-center"
          )}
        >
          {collapsed ? (
            <div className="relative">
              <Zap className="h-5 w-5 text-emerald-500" />
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/10">
                <Zap className="h-4 w-4 text-emerald-500" />
                <span className="absolute right-0.5 top-0.5 h-2 w-2 rounded-full bg-emerald-500" />
              </div>

              <div>
                <p className="text-xs font-bold">Mesh API</p>
                <p className="text-[10px] text-emerald-600 dark:text-emerald-400">
                  AI Routing Connected
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
