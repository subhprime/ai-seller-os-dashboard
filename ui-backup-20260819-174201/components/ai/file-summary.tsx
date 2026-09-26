import { CheckCircle2, Clock, FileSpreadsheet, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  DUMMY_FILES,
  FILE_TYPE_STYLE_MAP,
  PLATFORM_LABEL_MAP,
  PLATFORM_STYLE_MAP,
} from "@/lib/ai-analysis";

function FileIcon({ type }: { type: string }) {
  if (type === "pdf") return <FileText className="h-5 w-5" />;
  return <FileSpreadsheet className="h-5 w-5" />;
}

export function FileSummary() {
  const processed = DUMMY_FILES.filter((f) => f.status === "processed").length;
  const totalRows = DUMMY_FILES.filter((f) => f.status === "processed").reduce((s, f) => s + f.rows, 0);

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
        <div>
          <CardTitle className="text-base">Uploaded Files in Analysis</CardTitle>
          <CardDescription>
            {processed} of {DUMMY_FILES.length} files processed &mdash; {totalRows.toLocaleString()} total rows analysed
          </CardDescription>
        </div>
        <Badge variant="secondary" className="shrink-0 rounded-full px-3 py-1 text-xs">
          {DUMMY_FILES.length} files
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {DUMMY_FILES.map((file) => {
            const isProcessed = file.status === "processed";
            return (
              <div
                key={file.id}
                className={cn(
                  "relative flex flex-col gap-3 rounded-2xl border p-4 transition-all",
                  isProcessed
                    ? "border-border/60 bg-background hover:border-primary/40 hover:shadow-md"
                    : "border-dashed border-amber-300/50 bg-amber-50/40 dark:bg-amber-900/10",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", FILE_TYPE_STYLE_MAP[file.fileType])}>
                    <FileIcon type={file.fileType} />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-bold uppercase", FILE_TYPE_STYLE_MAP[file.fileType])}>
                      {file.fileType}
                    </span>
                    {isProcessed ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    ) : (
                      <Clock className="h-4 w-4 text-amber-500" />
                    )}
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold leading-tight" title={file.name}>
                    {file.name}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">{file.category}</p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", PLATFORM_STYLE_MAP[file.platform])}>
                    {PLATFORM_LABEL_MAP[file.platform]}
                  </span>
                  {isProcessed && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                      {file.rows.toLocaleString()} rows
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-[10px] text-muted-foreground">{file.uploadDate}</p>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      isProcessed
                        ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300"
                        : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
                    )}
                  >
                    {isProcessed ? "Processed" : "Queued"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

