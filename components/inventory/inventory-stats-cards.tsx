import { Boxes, CheckCircle2, AlertTriangle, PackageX, TrendingUp, TrendingDown } from "lucide-react";
import { INVENTORY_STATS } from "@/lib/inventory-data";
import { cn } from "@/lib/utils";

function MiniSparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 80;
  const h = 32;
  const pts = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((v - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="overflow-visible">
      <polyline
        points={pts}
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={positive ? "stroke-emerald-500" : "stroke-rose-500"}
      />
    </svg>
  );
}

const ICONS = [Boxes, CheckCircle2, AlertTriangle, PackageX];

export function InventoryStatsCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {INVENTORY_STATS.map((card, index) => {
        const Icon = ICONS[index] ?? Boxes;
        return (
          <div
            key={card.title}
            className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-primary/5 blur-2xl" />
            <div className="flex items-start justify-between">
              <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl", card.iconBg)}>
                <Icon className={cn("h-5 w-5", card.iconColor)} />
              </div>
              <MiniSparkline data={[...card.sparkline]} positive={card.positive} />
            </div>
            <div className="mt-3">
              <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
                {card.title}
              </p>
              <p className="mt-1 text-2xl font-bold tracking-tight">{card.value}</p>
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              {card.positive ? (
                <TrendingUp className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              ) : (
                <TrendingDown className="h-3.5 w-3.5 shrink-0 text-rose-500" />
              )}
              <span className={cn("text-xs font-semibold", card.color)}>{card.change}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

