"use client";

import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Download,
  Eye,
  MoreHorizontal,
  Pencil,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CATEGORY_OPTIONS,
  INVENTORY_ITEMS,
  PLATFORM_LABELS,
  PLATFORM_OPTIONS,
  PLATFORM_STYLES,
  STATUS_LABELS,
  STATUS_OPTIONS,
  STATUS_STYLES,
  type InventoryCategory,
  type InventoryPlatform,
  type InventoryStatus,
} from "@/lib/inventory-data";
import { cn } from "@/lib/utils";

const PAGE_SIZES = [5, 10, 15, 20] as const;

function StockBar({ available, reserved, reorderPoint }: { available: number; reserved: number; reorderPoint: number }) {
  const total = available + reserved;
  const pct = total === 0 ? 0 : Math.min(100, Math.round((available / Math.max(total, reorderPoint)) * 100));
  const barColor =
    available === 0
      ? "bg-rose-500"
      : available <= reorderPoint
      ? "bg-amber-500"
      : "bg-emerald-500";

  return (
    <div className="space-y-1">
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div className={cn("h-full rounded-full transition-all", barColor)} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export function InventoryTable({
  searchQuery,
  platformFilter,
  categoryFilter,
  statusFilter,
}: {
  searchQuery: string;
  platformFilter: InventoryPlatform | "all";
  categoryFilter: InventoryCategory | "all";
  statusFilter: InventoryStatus | "all";
}) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState<(typeof PAGE_SIZES)[number]>(10);
  const [openActions, setOpenActions] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return INVENTORY_ITEMS.filter((item) => {
      const matchSearch =
        !q ||
        item.productName.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      const matchPlatform = platformFilter === "all" || item.platform === platformFilter;
      const matchCategory = categoryFilter === "all" || item.category === categoryFilter;
      const matchStatus = statusFilter === "all" || item.status === statusFilter;
      return matchSearch && matchPlatform && matchCategory && matchStatus;
    });
  }, [searchQuery, platformFilter, categoryFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safeCurrentPage = Math.min(page, totalPages);
  const paginated = filtered.slice(
    (safeCurrentPage - 1) * pageSize,
    safeCurrentPage * pageSize,
  );

  const start = filtered.length === 0 ? 0 : (safeCurrentPage - 1) * pageSize + 1;
  const end = Math.min(safeCurrentPage * pageSize, filtered.length);

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between pb-4">
        <div>
          <CardTitle className="text-base">Inventory Table</CardTitle>
          <CardDescription>
            {filtered.length} product{filtered.length !== 1 ? "s" : ""} found
            {searchQuery || platformFilter !== "all" || categoryFilter !== "all" || statusFilter !== "all"
              ? " (filtered)"
              : ""}
          </CardDescription>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Rows per page:</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value) as (typeof PAGE_SIZES)[number]);
              setPage(1);
            }}
            className="rounded-lg border border-border/60 bg-background px-2 py-1 text-xs focus:outline-none"
          >
            {PAGE_SIZES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </CardHeader>

      <CardContent>
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-2">
            <thead>
              <tr className="text-left text-xs uppercase tracking-widest text-muted-foreground">
                <th className="px-4 py-2 font-semibold">SKU</th>
                <th className="px-4 py-2 font-semibold">Product Name</th>
                <th className="px-4 py-2 font-semibold">Category</th>
                <th className="px-4 py-2 font-semibold">Platform</th>
                <th className="px-4 py-2 font-semibold text-right">Available</th>
                <th className="px-4 py-2 font-semibold text-right">Reserved</th>
                <th className="px-4 py-2 font-semibold text-center">Stock Level</th>
                <th className="px-4 py-2 font-semibold">Status</th>
                <th className="px-4 py-2 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 && (
                <tr>
                  <td colSpan={9} className="rounded-2xl border border-border/60 bg-background px-4 py-12 text-center text-sm text-muted-foreground">
                    No products match the current filters.
                  </td>
                </tr>
              )}
              {paginated.map((item) => (
                <tr key={item.id} className="group">
                  <td className="rounded-l-2xl border-y border-l border-border/60 bg-background px-4 py-3.5 align-middle">
                    <span className="rounded-lg bg-muted px-2.5 py-1 text-xs font-mono font-semibold">
                      {item.sku}
                    </span>
                  </td>
                  <td className="border-y border-border/60 bg-background px-4 py-3.5 align-middle min-w-[200px]">
                    <p className="text-sm font-semibold leading-tight">{item.productName}</p>
                    <p className="mt-1 text-[10px] text-muted-foreground">{item.updatedAt}</p>
                  </td>
                  <td className="border-y border-border/60 bg-background px-4 py-3.5 align-middle whitespace-nowrap">
                    <span className="text-sm text-muted-foreground">{item.category}</span>
                  </td>
                  <td className="border-y border-border/60 bg-background px-4 py-3.5 align-middle">
                    <Badge className={cn("border-0 text-xs font-semibold", PLATFORM_STYLES[item.platform])}>
                      {PLATFORM_LABELS[item.platform]}
                    </Badge>
                  </td>
                  <td className="border-y border-border/60 bg-background px-4 py-3.5 align-middle text-right">
                    <span className={cn(
                      "text-sm font-bold",
                      item.availableQty === 0
                        ? "text-rose-600 dark:text-rose-400"
                        : item.availableQty <= item.reorderPoint
                        ? "text-amber-600 dark:text-amber-400"
                        : "text-foreground",
                    )}>
                      {item.availableQty}
                    </span>
                  </td>
                  <td className="border-y border-border/60 bg-background px-4 py-3.5 align-middle text-right">
                    <span className="text-sm text-muted-foreground">{item.reservedQty}</span>
                  </td>
                  <td className="border-y border-border/60 bg-background px-4 py-3.5 align-middle">
                    <div className="w-28">
                      <StockBar
                        available={item.availableQty}
                        reserved={item.reservedQty}
                        reorderPoint={item.reorderPoint}
                      />
                      <p className="mt-1 text-[10px] text-muted-foreground text-center">
                        Reorder @ {item.reorderPoint}
                      </p>
                    </div>
                  </td>
                  <td className="border-y border-border/60 bg-background px-4 py-3.5 align-middle">
                    <Badge className={cn("border-0 text-xs font-semibold whitespace-nowrap", STATUS_STYLES[item.status])}>
                      {STATUS_LABELS[item.status]}
                    </Badge>
                  </td>
                  <td className="rounded-r-2xl border-y border-r border-border/60 bg-background px-4 py-3.5 align-middle">
                    <div className="relative flex items-center justify-end gap-1.5">
                      <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg opacity-60 hover:opacity-100">
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-7 w-7 rounded-lg opacity-60 hover:opacity-100">
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <div className="relative">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 rounded-lg opacity-60 hover:opacity-100"
                          onClick={() => setOpenActions(openActions === item.id ? null : item.id)}
                        >
                          <MoreHorizontal className="h-3.5 w-3.5" />
                        </Button>
                        {openActions === item.id && (
                          <>
                            <div className="fixed inset-0 z-30" onClick={() => setOpenActions(null)} />
                            <div className="absolute right-0 top-8 z-40 w-44 rounded-2xl border border-border/60 bg-popover shadow-xl shadow-black/10">
                              <div className="p-1.5">
                                {[
                                  { label: "Download Details", icon: Download },
                                  { label: "Delete Product", icon: Trash2, danger: true },
                                ].map(({ label, icon: Icon, danger }) => (
                                  <button
                                    key={label}
                                    className={cn(
                                      "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm transition-colors",
                                      danger
                                        ? "text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                                    )}
                                    onClick={() => setOpenActions(null)}
                                  >
                                    <Icon className="h-3.5 w-3.5" />
                                    {label}
                                  </button>
                                ))}
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length > 0 && (
          <div className="mt-5 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <p className="text-xs text-muted-foreground">
              Showing <span className="font-semibold">{start}�{end}</span> of{" "}
              <span className="font-semibold">{filtered.length}</span> products
            </p>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-lg"
                onClick={() => setPage(1)}
                disabled={safeCurrentPage === 1}
              >
                <ChevronsLeft className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-lg"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={safeCurrentPage === 1}
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </Button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - safeCurrentPage) <= 1)
                .reduce<(number | "...")[]>((acc, p, i, arr) => {
                  if (i > 0 && (p as number) - (arr[i - 1] as number) > 1) acc.push("...");
                  acc.push(p);
                  return acc;
                }, [])
                .map((p, i) =>
                  p === "..." ? (
                    <span key={`ellipsis-${i}`} className="px-1 text-xs text-muted-foreground">�</span>
                  ) : (
                    <Button
                      key={p}
                      variant={p === safeCurrentPage ? "default" : "outline"}
                      size="icon"
                      className="h-8 w-8 rounded-lg text-xs"
                      onClick={() => setPage(p as number)}
                    >
                      {p}
                    </Button>
                  ),
                )}
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-lg"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={safeCurrentPage === totalPages}
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8 rounded-lg"
                onClick={() => setPage(totalPages)}
                disabled={safeCurrentPage === totalPages}
              >
                <ChevronsRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
