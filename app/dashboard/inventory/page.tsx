"use client";

import { useState } from "react";
import { InventoryStatsCards } from "@/components/inventory/inventory-stats-cards";
import { LowStockAlerts } from "@/components/inventory/low-stock-alerts";
import { InventoryToolbar } from "@/components/inventory/inventory-toolbar";
import { InventoryTable } from "@/components/inventory/inventory-table";
import { Badge } from "@/components/ui/badge";
import {
  type InventoryCategory,
  type InventoryPlatform,
  type InventoryStatus,
  INVENTORY_ITEMS,
} from "@/lib/inventory-data";

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [platformFilter, setPlatformFilter] = useState<InventoryPlatform | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<InventoryCategory | "all">("all");
  const [statusFilter, setStatusFilter] = useState<InventoryStatus | "all">("all");

  const outOfStockCount = INVENTORY_ITEMS.filter((i) => i.status === "out_of_stock").length;
  const lowStockCount = INVENTORY_ITEMS.filter((i) => i.status === "low_stock").length;

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-emerald-500/10 via-background to-brand-500/5 p-6 shadow-sm md:p-7">
        <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-28 w-28 rounded-full bg-brand-500/10 blur-2xl" />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="rounded-full px-3 py-1 text-xs font-semibold">
                Inventory Management
              </Badge>
              {outOfStockCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
                  {outOfStockCount} out of stock
                </span>
              )}
              {lowStockCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-300">
                  {lowStockCount} low stock
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              Manage your full inventory across Meesho, Amazon and Flipkart
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
              Track available and reserved quantities, monitor stock health, get low-stock alerts,
              and control your complete product catalog from one centralised workspace.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[380px]">
            <div className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Total SKUs</p>
              <p className="mt-1 text-2xl font-bold">{INVENTORY_ITEMS.length}</p>
              <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Active products</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Platforms</p>
              <p className="mt-1 text-2xl font-bold">3</p>
              <p className="mt-1 text-xs text-muted-foreground">Meesho, Amazon, Flipkart</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Alerts</p>
              <p className="mt-1 text-2xl font-bold text-rose-600 dark:text-rose-400">{outOfStockCount + lowStockCount}</p>
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">Need attention</p>
            </div>
          </div>
        </div>
      </section>

      <InventoryStatsCards />

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          <InventoryToolbar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            platformFilter={platformFilter}
            onPlatformChange={setPlatformFilter}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />
          <InventoryTable
            searchQuery={searchQuery}
            platformFilter={platformFilter}
            categoryFilter={categoryFilter}
            statusFilter={statusFilter}
          />
        </div>

        <LowStockAlerts />
      </div>
    </div>
  );
}
