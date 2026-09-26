  "use client";

import { useMemo, useState } from "react";
import { Database, FileUp, Filter, UploadCloud } from "lucide-react";
import { UploadDropzone } from "@/components/upload/upload-dropzone";
import { CategorySelector } from "@/components/upload/category-selector";
import { PlatformSelector } from "@/components/upload/platform-selector";
import { DateRangeSelector } from "@/components/upload/date-range-selector";
import { UploadHistoryTable } from "@/components/upload/upload-history-table";
import { UploadQuickActions } from "@/components/upload/upload-quick-actions";
import { Badge } from "@/components/ui/badge";
import { type DateRange, type Platform, type UploadCategory } from "@/lib/upload-data";

export default function UploadDataCenterPage() {
  const [selectedCategory, setSelectedCategory] = useState<UploadCategory | null>("orders");
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>("meesho");
  const [selectedDateRange, setSelectedDateRange] = useState<DateRange>("7days");

  const activeFiltersCount = useMemo(() => {
    let total = 0;
    if (selectedCategory) total += 1;
    if (selectedPlatform) total += 1;
    if (selectedDateRange) total += 1;
    return total;
  }, [selectedCategory, selectedPlatform, selectedDateRange]);

  return (
    <div className="space-y-6">
      <section className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-brand-500/10 via-background to-cyan-500/5 p-6 shadow-sm md:p-7">
        <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-brand-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-24 w-24 rounded-full bg-cyan-500/10 blur-2xl" />

        <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-3 rounded-full px-3 py-1 text-xs font-semibold">
              Upload Data Center
            </Badge>
            <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
              Centralize your seller business files in one smart upload workspace
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
              Upload orders, returns, inventory, settlement, and catalog reports from Meesho, Amazon,
              and Flipkart. Validate files, track upload status, and prepare them for analytics and AI workflows later.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:min-w-[380px]">
            <div className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Accepted Types</p>
              <p className="mt-1 text-2xl font-bold">3</p>
              <p className="mt-1 text-xs text-muted-foreground">XLSX, CSV, PDF</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Platforms</p>
              <p className="mt-1 text-2xl font-bold">3</p>
              <p className="mt-1 text-xs text-muted-foreground">Meesho, Amazon, Flipkart</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/80 p-4 backdrop-blur">
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Active Filters</p>
              <p className="mt-1 text-2xl font-bold">{activeFiltersCount}</p>
              <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">Ready for upload review</p>
            </div>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[1.35fr_.65fr]">
        <UploadDropzone />

        <div className="space-y-6">
          <div className="rounded-2xl border border-border/60 bg-card p-5 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <FileUp className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-base font-semibold">Upload Guidance</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Select the correct marketplace and report category before uploading for better data organization.
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <UploadCloud className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p>Use clean export files directly from seller panels for the best future parsing accuracy.</p>
              </div>
              <div className="flex items-start gap-2">
                <Filter className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p>Filter upload history by platform and date to quickly locate previous business documents.</p>
              </div>
              <div className="flex items-start gap-2">
                <Database className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <p>Uploaded data can later power analytics, AI suggestions, and automated reports.</p>
              </div>
            </div>
          </div>

          <PlatformSelector value={selectedPlatform} onChange={setSelectedPlatform} />
          <DateRangeSelector value={selectedDateRange} onChange={setSelectedDateRange} />
        </div>
      </div>

      <CategorySelector value={selectedCategory} onChange={setSelectedCategory} />

      <UploadQuickActions />

      <UploadHistoryTable />
    </div>
  );
}

