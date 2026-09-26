"use client";

import { CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { type Platform, PLATFORMS } from "@/lib/upload-data";

const PLATFORM_META: Record<
  Platform,
  { initial: string; gradient: string; description: string }
> = {
  meesho:   { initial: "M", gradient: "from-rose-500 to-pink-600",   description: "Meesho marketplace orders, returns, and settlements" },
  amazon:   { initial: "A", gradient: "from-amber-500 to-orange-600", description: "Amazon seller central reports and inventory files"     },
  flipkart: { initial: "F", gradient: "from-sky-500 to-blue-600",    description: "Flipkart seller hub exports and payout reports"        },
  all:      { initial: "*", gradient: "from-violet-500 to-purple-600", description: "Platform-agnostic files covering all channels"        },
};

export function PlatformSelector({
  value,
  onChange,
}: {
  value: Platform | null;
  onChange: (v: Platform) => void;
}) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">Platform</CardTitle>
        <CardDescription>Which marketplace does this file belong to?</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {PLATFORMS.map((p) => {
            const meta = PLATFORM_META[p.value];
            const selected = value === p.value;

            return (
              <button
                key={p.value}
                onClick={() => onChange(p.value)}
                className={cn(
                  "group relative flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
                  selected
                    ? `border-primary bg-primary/5 ring-2 ${p.ring} shadow-md`
                    : "border-border/60 bg-background hover:border-primary/40",
                )}
              >
                <div
                  className={cn(
                    "flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-lg font-bold text-white shadow-md transition-transform",
                    meta.gradient,
                    selected && "scale-105",
                  )}
                >
                  {meta.initial}
                </div>
                <div className="min-w-0 flex-1">
                  <p className={cn("text-sm font-semibold", selected && "text-primary")}>{p.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground leading-snug">{meta.description}</p>
                </div>
                {selected && (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" />
                )}
              </button>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

