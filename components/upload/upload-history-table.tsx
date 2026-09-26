import { Download, Eye, MoreHorizontal, RefreshCw, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  CATEGORY_LABEL,
  DUMMY_UPLOADS,
  FILE_TYPE_STYLE,
  PLATFORM_LABEL,
  PLATFORM_STYLE,
  STATUS_STYLE,
} from "@/lib/upload-data";
import { cn } from "@/lib/utils";

const actionButtons = [
  { label: "View", icon: Eye },
  { label: "Reprocess", icon: RefreshCw },
  { label: "Download", icon: Download },
  { label: "Delete", icon: Trash2 },
];

function statusLabel(status: string) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export function UploadHistoryTable() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle className="text-base">Upload History</CardTitle>
          <CardDescription>
            Previously uploaded reports across Meesho, Amazon, and Flipkart.
          </CardDescription>
        </div>
        <Badge variant="secondary" className="w-fit rounded-full px-3 py-1 text-xs font-semibold">
          {DUMMY_UPLOADS.length} files
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="min-w-full border-separate border-spacing-y-3">
            <thead>
              <tr className="text-left text-xs uppercase tracking-widest text-muted-foreground">
                <th className="px-4 py-2 font-semibold">File Name</th>
                <th className="px-4 py-2 font-semibold">Platform</th>
                <th className="px-4 py-2 font-semibold">Category</th>
                <th className="px-4 py-2 font-semibold">Upload Date</th>
                <th className="px-4 py-2 font-semibold">Status</th>
                <th className="px-4 py-2 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {DUMMY_UPLOADS.map((upload) => (
                <tr key={upload.id} className="rounded-2xl border border-border/60 bg-background shadow-sm">
                  <td className="rounded-l-2xl border-y border-l border-border/60 px-4 py-4 align-top">
                    <div className="flex items-start gap-3">
                      <div className={cn("mt-0.5 rounded-lg px-2 py-1 text-[10px] font-bold uppercase", FILE_TYPE_STYLE[upload.fileType])}>
                        {upload.fileType}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{upload.fileName}</p>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {upload.fileSize}
                          {upload.rows ? ` | ${upload.rows.toLocaleString()} rows` : ""}
                        </p>
                        {upload.errorMsg ? (
                          <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">{upload.errorMsg}</p>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  <td className="border-y border-border/60 px-4 py-4 align-top">
                    <Badge className={cn("border-0 text-xs font-semibold", PLATFORM_STYLE[upload.platform])}>
                      {PLATFORM_LABEL[upload.platform]}
                    </Badge>
                  </td>
                  <td className="border-y border-border/60 px-4 py-4 align-top">
                    <p className="text-sm font-medium">{CATEGORY_LABEL[upload.category]}</p>
                  </td>
                  <td className="border-y border-border/60 px-4 py-4 align-top">
                    <p className="text-sm font-medium">{upload.uploadDate}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{upload.uploadTime}</p>
                  </td>
                  <td className="border-y border-border/60 px-4 py-4 align-top">
                    <Badge className={cn("border-0 text-xs font-semibold", STATUS_STYLE[upload.status])}>
                      {statusLabel(upload.status)}
                    </Badge>
                  </td>
                  <td className="rounded-r-2xl border-y border-r border-border/60 px-4 py-4 align-top">
                    <div className="flex flex-wrap justify-end gap-2">
                      {actionButtons.slice(0, 3).map((action) => {
                        const Icon = action.icon;
                        return (
                          <Button key={`${upload.id}-${action.label}`} variant="outline" size="sm" className="h-8 rounded-lg px-3 text-xs">
                            <Icon className="mr-1 h-3.5 w-3.5" />
                            {action.label}
                          </Button>
                        );
                      })}
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

