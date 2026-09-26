"use client";

import {
  ShoppingCart,
  RotateCcw,
  TrendingUp,
  Warehouse,
  Package,
  Star,
  IndianRupee,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { type UploadCategory, UPLOAD_CATEGORIES } from "@/lib/upload-data";

const ICON_MAP: Record<string, React.ElementType> = {
  ShoppingCart,
  RotateCcw,
  TrendingUp,
  Warehouse,
  Package,
  Star,
  IndianRupee,
};

const CARD_COLORS: Record<UploadCategory, { icon: string; ring: string; glow: string }> = {
  orders:     { icon: "bg-blue-500/10 text-blue-600 dark:text-blue-400",    ring: "ring-blue-400/40",    glow: "group-hover:shadow-blue-500/10"    },
  returns:    { icon: "bg-rose-500/10 text-rose-600 dark:text-rose-400",    ring: "ring-rose-400/40",    glow: "group-hover:shadow-rose-500/10"    },
  profit:     { icon: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400", ring: "ring-emerald-400/40", glow: "group-hover:shadow-emerald-500/10" },
  inventory:  { icon: "bg-amber-500/10 text-amber-600 dark:text-amber-400", ring: "ring-amber-400/40",   glow: "group-hover:shadow-amber-500/10"   },
  catalog:    { icon: "bg-violet-500/10 text-violet-600 dark:text-violet-400", ring: "ring-violet-400/40", glow: "group-hover:shadow-violet-500/10"  },
  reviews:    { icon: "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400", ring: "ring-yellow-400/40", glow: "group-hover:shadow-yellow-500/10"  },
  settlement: { icon: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400",    ring: "ring-cyan-400/40",    glow: "group-hover:shadow-cyan-500/10"    },
};

export function CategorySelector({
  value,
  onChange,
}: {
  value: UploadCategory | null;
  onChange: (v: UploadCategory) => void;
}) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">Upload Category</CardTitle>
        <CardDescription>Select the type of report you are uploading.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {UPLOAD_CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] ?? Package;
            const colors = CARD_COLORS[cat.value];
            const selected = value === cat.value;

            return (
              <button
                key={cat.value}
                onClick={() => onChange(cat.value)}
                className={cn(
                  "group relative flex flex-col items-center gap-3 rounded-2xl border p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg",
                  selected
                    ? `border-primary bg-primary/5 ring-2 ${colors.ring} shadow-md`
                    : "border-border/60 bg-background hover:border-primary/40",
                  colors.glow,
                )}
                title={cat.description}
              >
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl transition-all", colors.icon, selected && "scale-110")}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className={cn("text-xs font-semibold leading-tight", selected && "text-primary")}>
                    {cat.label}
                  </p>
                </div>
                {selected && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow">
                    &#10003;
                  </span>
                )}
              </button>
            );
          })}
        </div>
        {value && (
          <div className="mt-4 rounded-xl bg-muted/50 px-4 py-2.5 text-sm text-muted-foreground">
            Selected: <span className="font-semibold text-foreground">{UPLOAD_CATEGORIES.find((c) => c.value === value)?.label}</span>
            {" "}&mdash; {UPLOAD_CATEGORIES.find((c) => c.value === value)?.description}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

