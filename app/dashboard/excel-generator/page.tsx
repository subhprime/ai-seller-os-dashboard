"use client";

import {
  FileSpreadsheet,
  Upload,
  Sparkles,
  Download,
  CheckCircle2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ExcelGeneratorPage() {
  return (
    <div className="space-y-6 p-6">

      <div className="rounded-3xl border bg-card p-8 shadow-sm">
        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 dark:bg-emerald-900/20">
            <FileSpreadsheet className="h-8 w-8 text-emerald-600" />
          </div>

          <div>
            <h1 className="text-4xl font-bold">
              AI Excel Generator
            </h1>

            <p className="mt-2 text-muted-foreground">
              Upload product data and generate marketplace-ready Excel sheets using AI.
            </p>
          </div>

        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <div className="rounded-2xl border bg-card p-6">

          <h2 className="text-xl font-semibold">
            Upload Product File
          </h2>

          <div className="mt-6 rounded-2xl border-2 border-dashed p-10 text-center">

            <Upload className="mx-auto h-12 w-12 text-muted-foreground" />

            <p className="mt-4 text-lg font-medium">
              Drag & Drop Excel File
            </p>

            <p className="text-sm text-muted-foreground">
              Supports XLSX & CSV
            </p>

            <Button className="mt-6">
              Choose File
            </Button>

          </div>

        </div>

        <div className="rounded-2xl border bg-card p-6">

          <h2 className="text-xl font-semibold">
            AI Processing
          </h2>

          <div className="mt-6 space-y-4">

            <div className="rounded-xl border p-4 flex items-center gap-3">
              <Sparkles className="h-5 w-5 text-primary" />
              AI Column Mapping
            </div>

            <div className="rounded-xl border p-4 flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              Data Validation
            </div>

            <div className="rounded-xl border p-4 flex items-center gap-3">
              <FileSpreadsheet className="h-5 w-5 text-blue-600" />
              Marketplace Formatting
            </div>

            <Button className="w-full mt-4">
              <Sparkles className="mr-2 h-4 w-4" />
              Generate Excel
            </Button>

          </div>

        </div>

      </div>

      <div className="rounded-2xl border bg-card p-6">

        <div className="flex items-center justify-between">

          <div>

            <h2 className="text-xl font-semibold">
              Generated Excel
            </h2>

            <p className="text-muted-foreground">
              AI generated marketplace-ready sheet.
            </p>

          </div>

          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download
          </Button>

        </div>

      </div>

    </div>
  );
}