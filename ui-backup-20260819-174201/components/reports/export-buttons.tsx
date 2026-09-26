"use client";

import {
  Download,
  FileSpreadsheet,
  FileText,
  Printer,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function ExportButtons() {
  return (
    <Card className="rounded-2xl border border-border/60 shadow-sm">
      <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
        <div>
          <h3 className="text-lg font-semibold">
            Export Reports
          </h3>

          <p className="text-sm text-muted-foreground">
            Download reports in your preferred format.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">

          <Button variant="outline" className="rounded-xl">
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Excel
          </Button>

          <Button variant="outline" className="rounded-xl">
            <FileText className="mr-2 h-4 w-4" />
            PDF
          </Button>

          <Button variant="outline" className="rounded-xl">
            <Printer className="mr-2 h-4 w-4" />
            Print
          </Button>

          <Button variant="gradient" className="rounded-xl">
            <Download className="mr-2 h-4 w-4" />
            Export All
          </Button>

        </div>
      </CardContent>
    </Card>
  );
}

export default ExportButtons;