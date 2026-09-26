"use client";

import { useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, FileSpreadsheet, FileText, LoaderCircle, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { ACCEPTED_EXTENSIONS, MAX_FILE_SIZE_BYTES, MAX_FILE_SIZE_MB } from "@/lib/upload-data";

export type UploadState = "idle" | "uploading" | "success" | "error";

export type UploadFileItem = {
  id: string;
  file: File;
  progress: number;
  state: UploadState;
  error?: string;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileExtension(name: string) {
  const parts = name.toLowerCase().split(".");
  return parts.length > 1 ? `.${parts.pop()}` : "";
}

function getFileIcon(name: string) {
  const ext = getFileExtension(name);
  if (ext === ".pdf") return FileText;
  return FileSpreadsheet;
}

function validateFile(file: File) {
  const ext = getFileExtension(file.name);
  if (!ACCEPTED_EXTENSIONS.includes(ext)) {
    return `Unsupported file type. Only ${ACCEPTED_EXTENSIONS.join(", ")} are allowed.`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `File size exceeds ${MAX_FILE_SIZE_MB} MB limit.`;
  }
  return null;
}

export function UploadDropzone() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [files, setFiles] = useState<UploadFileItem[]>([]);

  const summary = useMemo(() => {
    return {
      total: files.length,
      success: files.filter((f) => f.state === "success").length,
      error: files.filter((f) => f.state === "error").length,
      uploading: files.filter((f) => f.state === "uploading").length,
    };
  }, [files]);

  const simulateUpload = (fileItem: UploadFileItem) => {
    const validationError = validateFile(fileItem.file);

    if (validationError) {
      setFiles((prev) =>
        prev.map((item) =>
          item.id === fileItem.id
            ? { ...item, state: "error", progress: 100, error: validationError }
            : item,
        ),
      );
      return;
    }

    let current = 0;
    const timer = setInterval(() => {
      current += Math.floor(Math.random() * 22) + 10;
      if (current >= 100) {
        clearInterval(timer);
        const shouldFail = fileItem.file.name.toLowerCase().includes("broken");
        setFiles((prev) =>
          prev.map((item) =>
            item.id === fileItem.id
              ? {
                  ...item,
                  progress: 100,
                  state: shouldFail ? "error" : "success",
                  error: shouldFail ? "File parsing failed due to invalid sheet structure." : undefined,
                }
              : item,
          ),
        );
        return;
      }

      setFiles((prev) =>
        prev.map((item) =>
          item.id === fileItem.id ? { ...item, progress: current, state: "uploading" } : item,
        ),
      );
    }, 220);
  };

  const handleFiles = (fileList: FileList | null) => {
    if (!fileList?.length) return;

    const incoming = Array.from(fileList).map((file, index) => ({
      id: `${file.name}-${file.size}-${Date.now()}-${index}`,
      file,
      progress: 0,
      state: "uploading" as UploadState,
      error: undefined,
    }));

    setFiles((prev) => [...incoming, ...prev]);
    incoming.forEach(simulateUpload);
  };

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">Drag and Drop Upload Area</CardTitle>
        <CardDescription>
          Upload Excel, CSV, or PDF business files. Maximum size: {MAX_FILE_SIZE_MB} MB per file.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            handleFiles(e.dataTransfer.files);
          }}
          className={cn(
            "relative rounded-3xl border-2 border-dashed p-8 text-center transition-all duration-200",
            isDragging
              ? "border-primary bg-primary/5 shadow-inner"
              : "border-border/70 bg-muted/20 hover:border-primary/40 hover:bg-primary/5",
          )}
        >
          <input
            ref={inputRef}
            type="file"
            multiple
            accept=".xlsx,.xls,.csv,.pdf"
            className="hidden"
            onChange={(e) => handleFiles(e.target.files)}
          />

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-lg shadow-brand-500/20">
            <UploadCloud className="h-7 w-7" />
          </div>
          <h3 className="mt-4 text-lg font-semibold">Drop files here or browse your device</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Supported formats: .xlsx, .csv, .pdf
          </p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="gradient" onClick={() => inputRef.current?.click()}>
              Choose Files
            </Button>
            <Button variant="outline" onClick={() => setFiles([])}>
              Clear Queue
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-border/60 bg-background p-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Queued</p>
            <p className="mt-1 text-2xl font-bold">{summary.total}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-background p-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Uploading</p>
            <p className="mt-1 text-2xl font-bold text-blue-600 dark:text-blue-400">{summary.uploading}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-background p-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Successful</p>
            <p className="mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">{summary.success}</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-background p-4">
            <p className="text-xs uppercase tracking-widest text-muted-foreground">Errors</p>
            <p className="mt-1 text-2xl font-bold text-rose-600 dark:text-rose-400">{summary.error}</p>
          </div>
        </div>

        {files.length > 0 && (
          <div className="space-y-3">
            {files.map((item) => {
              const Icon = getFileIcon(item.file.name);
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-border/60 bg-background p-4 shadow-sm"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="truncate text-sm font-semibold">{item.file.name}</p>
                        {item.state === "uploading" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-semibold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                            <LoaderCircle className="h-3 w-3 animate-spin" /> Uploading
                          </span>
                        )}
                        {item.state === "success" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" /> Success
                          </span>
                        )}
                        {item.state === "error" && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-semibold text-rose-700 dark:bg-rose-900/30 dark:text-rose-300">
                            <AlertCircle className="h-3 w-3" /> Error
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {formatFileSize(item.file.size)} � {getFileExtension(item.file.name).replace(".", "").toUpperCase()}
                      </p>
                      <div className="mt-3 space-y-2">
                        <Progress value={item.progress} className="h-2.5" />
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{item.progress}% complete</span>
                          <span>
                            {item.state === "error"
                              ? item.error
                              : item.state === "success"
                              ? "Upload completed"
                              : "Validating and processing file"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
