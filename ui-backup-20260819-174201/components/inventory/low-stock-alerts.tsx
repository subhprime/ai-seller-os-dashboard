import { AlertTriangle, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { INVENTORY_ITEMS, PLATFORM_LABELS, PLATFORM_STYLES } from "@/lib/inventory-data";
import { cn } from "@/lib/utils";

const alerts = INVENTORY_ITEMS.filter((item) => item.status !== "in_stock").slice(0, 6);

export function LowStockAlerts() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-base">Low Stock Alerts</CardTitle>
            <CardDescription>Products needing immediate restock attention.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {alerts.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-border/60 bg-background p-4 transition-all hover:border-primary/40 hover:shadow-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{item.productName}</p>
                <p className="mt-1 text-xs text-muted-foreground">SKU: {item.sku}</p>
              </div>
              <Badge className={cn("border-0 text-xs font-semibold", PLATFORM_STYLES[item.platform])}>
                {PLATFORM_LABELS[item.platform]}
              </Badge>
            </div>
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>Available: <span className="font-semibold text-foreground">{item.availableQty}</span></span>
              <span>Reserved: <span className="font-semibold text-foreground">{item.reservedQty}</span></span>
              <span>Reorder: <span className="font-semibold text-foreground">{item.reorderPoint}</span></span>
            </div>
          </div>
        ))}
        <Button variant="outline" className="w-full rounded-xl">
          View All Alerts
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  );
}

