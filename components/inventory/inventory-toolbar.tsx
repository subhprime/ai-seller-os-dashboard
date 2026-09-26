"use client";

import { Download, Filter, Plus, Search, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CATEGORY_OPTIONS,
  PLATFORM_LABELS,
  PLATFORM_OPTIONS,
  STATUS_LABELS,
  STATUS_OPTIONS,
  type InventoryCategory,
  type InventoryPlatform,
  type InventoryStatus,
} from "@/lib/inventory-data";
import { Input } from "@/components/ui/input";

export function InventoryToolbar({
  searchQuery,
  onSearchChange,
  platformFilter,
  onPlatformChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  addOpen,
onAddOpenChange,
onImportClick,
}: {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  platformFilter: InventoryPlatform | "all";
  onPlatformChange: (value: InventoryPlatform | "all") => void;
  categoryFilter: InventoryCategory | "all";
  onCategoryChange: (value: InventoryCategory | "all") => void;
  statusFilter: InventoryStatus | "all";
  onStatusChange: (value: InventoryStatus | "all") => void;
  addOpen: boolean;
onAddOpenChange: (open: boolean) => void;
onImportClick: () => void;
}) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardContent className="p-4 md:p-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="grid flex-1 gap-3 md:grid-cols-2 xl:grid-cols-[minmax(280px,1.2fr)_repeat(3,minmax(160px,.7fr))]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search by SKU, product, category..."
                className="h-10 rounded-xl border-border/60 bg-muted/30 pl-9"
              />
            </div>

            <select
              value={platformFilter}
              onChange={(e) => onPlatformChange(e.target.value as InventoryPlatform | "all")}
              className="h-10 rounded-xl border border-border/60 bg-background px-3 text-sm focus:outline-none"
            >
              <option value="all">All Platforms</option>
              {PLATFORM_OPTIONS.map((platform) => (
                <option key={platform} value={platform}>
                  {PLATFORM_LABELS[platform]}
                </option>
              ))}
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => onCategoryChange(e.target.value as InventoryCategory | "all")}
              className="h-10 rounded-xl border border-border/60 bg-background px-3 text-sm focus:outline-none"
            >
              <option value="all">All Categories</option>
              {CATEGORY_OPTIONS.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => onStatusChange(e.target.value as InventoryStatus | "all")}
              className="h-10 rounded-xl border border-border/60 bg-background px-3 text-sm focus:outline-none"
            >
              <option value="all">All Status</option>
              {STATUS_OPTIONS.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button
  variant="outline"
  className="rounded-xl"
  onClick={onImportClick}
>
              <Upload className="mr-2 h-4 w-4" />
              Bulk Import
            </Button>
            <Button
  variant="outline"
  className="rounded-xl"
  onClick={onImportClick}
>
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button
  variant="outline"
  className="rounded-xl"
  onClick={onImportClick}
>
              <Filter className="mr-2 h-4 w-4" />
              Filters
            </Button>
            <Button
  variant="gradient"
  className="rounded-xl"
  onClick={() => onAddOpenChange(true)}
>
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

