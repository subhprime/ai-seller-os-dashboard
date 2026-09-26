"use client";

import { useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { type DateRange, DATE_RANGES } from "@/lib/upload-data";

const PRESET_COLORS: Record<DateRange, string> = {
  today:     "ring-emerald-400/40",
  yesterday: "ring-blue-400/40",
  "7days":   "ring-violet-400/40",
  "30days":  "ring-amber-400/40",
  custom:    "ring-pink-400/40",
};

export function DateRangeSelector({
  value,
  onChange,
}: {
  value: DateRange;
  onChange: (v: DateRange) => void;
}) {
  const [customFrom, setCustomFrom] = useState("");
  const [customTo, setCustomTo] = useState("");

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
            <CalendarDays className="h-4 w-4" />
          </div>
          <div>
            <CardTitle className="text-base">Date Range</CardTitle>
            <CardDescription>Filter upload history by date period.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {DATE_RANGES.map((range) => {
            const selected = value === range.value;
            return (
              <button
                key={range.value}
                onClick={() => onChange(range.value)}
                className={cn(
                  "rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-150 hover:border-primary hover:bg-primary/5",
                  selected
                    ? `border-primary bg-primary/10 text-primary ring-2 ${PRESET_COLORS[range.value]} shadow-sm`
                    : "border-border/60 bg-background text-muted-foreground",
                )}
              >
                {range.label}
              </button>
            );
          })}
        </div>

        {value === "custom" && (
          <div className="grid gap-4 rounded-2xl border border-border/60 bg-muted/30 p-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="date-from" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                From Date
              </Label>
              <Input
                id="date-from"
                type="date"
                value={customFrom}
                onChange={(e) => setCustomFrom(e.target.value)}
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="date-to" className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                To Date
              </Label>
              <Input
                id="date-to"
                type="date"
                value={customTo}
                onChange={(e) => setCustomTo(e.target.value)}
                className="rounded-xl"
              />
            </div>
            {customFrom && customTo && (
              <div className="sm:col-span-2">
                <p className="text-sm text-muted-foreground">
                  Showing uploads from{" "}
                  <span className="font-semibold text-foreground">{customFrom}</span> to{" "}
                  <span className="font-semibold text-foreground">{customTo}</span>
                </p>
              </div>
            )}
          </div>
        )}

        <div className="flex items-center gap-2 rounded-xl bg-muted/50 px-3 py-2.5 text-xs text-muted-foreground">
          <CalendarDays className="h-3.5 w-3.5 shrink-0" />
          <span>
            Active filter:{" "}
            <span className="font-semibold text-foreground">
              {DATE_RANGES.find((r) => r.value === value)?.label ?? "Custom"}
            </span>
            {value === "custom" && customFrom && customTo && ` (${customFrom} to ${customTo})`}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

