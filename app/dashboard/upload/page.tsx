"use client";
import { UploadDropzone } from "@/components/upload/upload-dropzone";
import { FileSpreadsheet, FileText } from "lucide-react";

export default function UploadPage() {
  return (
    <div className="space-y-8 p-6">

      <div className="rounded-3xl border bg-card p-8 shadow-sm">

        <h1 className="text-4xl font-bold">
          Upload Data Center
        </h1>

        <p className="mt-2 text-muted-foreground">
          Upload Excel, CSV and PDF reports for AI processing.
        </p>

      </div>

      <UploadDropzone />

      <div className="grid gap-6 md:grid-cols-2">

        <div className="rounded-2xl border p-6">

          <FileSpreadsheet className="h-10 w-10 text-primary" />

          <h2 className="mt-4 text-xl font-semibold">
            Excel Processing
          </h2>

          <p className="mt-2 text-muted-foreground">
            AI automatically reads Excel reports.
          </p>

        </div>

        <div className="rounded-2xl border p-6">

          <FileText className="h-10 w-10 text-primary" />

          <h2 className="mt-4 text-xl font-semibold">
            PDF Processing
          </h2>

          <p className="mt-2 text-muted-foreground">
            AI extracts data from PDF reports.
          </p>

        </div>

      </div>

    </div>
  );
}