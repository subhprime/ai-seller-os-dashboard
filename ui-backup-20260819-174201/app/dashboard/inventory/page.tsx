"use client";

import { useRef, useState } from "react";
import { readExcelFile } from "@/lib/excel-utils";

import { InventoryStatsCards } from "@/components/inventory/inventory-stats-cards";
import { InventoryToolbar } from "@/components/inventory/inventory-toolbar";
import { InventoryTable } from "@/components/inventory/inventory-table";
import { LowStockAlerts } from "@/components/inventory/low-stock-alerts";

export default function InventoryPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const [platformFilter, setPlatformFilter] = useState<"all" | any>("all");

  const [categoryFilter, setCategoryFilter] = useState<"all" | any>("all");

  const [statusFilter, setStatusFilter] = useState<"all" | any>("all");
const [addOpen, setAddOpen] = useState(false);
const fileInputRef = useRef<HTMLInputElement>(null);
const handleImportClick = () => {
  fileInputRef.current?.click();
};
  return (
    <div className="space-y-6 p-6">
      <InventoryStatsCards />

      <InventoryToolbar
  searchQuery={searchQuery}
  onSearchChange={setSearchQuery}
  platformFilter={platformFilter}
  onPlatformChange={setPlatformFilter}
  categoryFilter={categoryFilter}
  onCategoryChange={setCategoryFilter}
  statusFilter={statusFilter}
  onStatusChange={setStatusFilter}
  addOpen={addOpen}
  onAddOpenChange={setAddOpen}
  onImportClick={handleImportClick}
/>

      <InventoryTable
  searchQuery={searchQuery}
  platformFilter={platformFilter}
  categoryFilter={categoryFilter}
  statusFilter={statusFilter}
  addOpen={addOpen}
  onAddOpenChange={setAddOpen}
/>

      <LowStockAlerts />
      <input
  ref={fileInputRef}
  type="file"
  accept=".xlsx,.xls,.csv"
  className="hidden"
/>
    </div>
  );
}