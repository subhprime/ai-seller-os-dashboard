"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { AlertCircle, Boxes, PackageCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { INVENTORY_DATA } from "@/lib/ai-analysis";

const totals = INVENTORY_DATA.reduce(
  (acc, item) => {
    acc.inStock += item.inStock;
    acc.lowStock += item.lowStock;
    acc.outOfStock += item.outOfStock;
    return acc;
  },
  { inStock: 0, lowStock: 0, outOfStock: 0 },
);

const highestRisk = INVENTORY_DATA.reduce((max, item) =>
  item.lowStock + item.outOfStock > max.lowStock + max.outOfStock ? item : max,
);

export function InventoryAnalysisCard() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <CardTitle className="text-base">Inventory Analysis</CardTitle>
            <CardDescription>Stock coverage across your major product categories</CardDescription>
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">In Stock</p>
              <p className="mt-0.5 text-lg font-bold text-emerald-600 dark:text-emerald-400">{totals.inStock}</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Low Stock</p>
              <p className="mt-0.5 text-lg font-bold text-amber-600 dark:text-amber-400">{totals.lowStock}</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background px-4 py-2.5 text-center">
              <p className="text-xs text-muted-foreground">Out of Stock</p>
              <p className="mt-0.5 text-lg font-bold text-rose-600 dark:text-rose-400">{totals.outOfStock}</p>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={INVENTORY_DATA} margin={{ top: 4, right: 4, left: -10, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border/50" />
            <XAxis dataKey="category" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval={0} />
            <YAxis tick={{ fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: "12px", border: "1px solid hsl(var(--border))", background: "hsl(var(--popover))", color: "hsl(var(--popover-foreground))", fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 11, paddingTop: 12 }} />
            <Bar dataKey="inStock" name="In Stock" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="lowStock" name="Low Stock" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="outOfStock" name="Out of Stock" fill="#f43f5e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border/60 bg-background p-4">
            <div className="flex items-start gap-3">
              <PackageCheck className="mt-0.5 h-5 w-5 text-emerald-500" />
              <div>
                <p className="text-sm font-semibold">Healthy stock coverage</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Most categories are well stocked, but replenishment planning is needed for fast-moving SKUs.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-amber-300/50 bg-amber-50/60 p-4 dark:bg-amber-900/10">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 text-amber-600 dark:text-amber-400" />
              <div>
                <p className="text-sm font-semibold">Highest risk category</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  <span className="font-semibold text-foreground">{highestRisk.category}</span> has the highest combined
                  low-stock and out-of-stock count. Prioritise procurement and allocation here first.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl border border-border/60 bg-muted/40 p-4">
            <div className="flex items-start gap-3">
              <Boxes className="mt-0.5 h-5 w-5 text-primary" />
              <div>
                <p className="text-sm font-semibold">Restock suggestion</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Allocate replenishment budget first to Ethnic Wear, Western Wear, and Kids Wear to avoid missed sales.
                </p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

