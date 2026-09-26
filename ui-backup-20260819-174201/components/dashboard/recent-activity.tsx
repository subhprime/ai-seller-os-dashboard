import { Clock3, FileSpreadsheet, Package, RotateCcw, ShoppingCart, Sparkles, Warehouse } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const activities = [
  {
    title: "New order received",
    description: "Order #MS-28491 placed for Women Rayon Kurti Set on Meesho.",
    time: "2 min ago",
    icon: ShoppingCart,
    status: "New",
    tone: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  },
  {
    title: "Inventory updated",
    description: "Stock synced for 14 SKUs after warehouse reconciliation.",
    time: "18 min ago",
    icon: Warehouse,
    status: "Updated",
    tone: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  },
  {
    title: "Product added",
    description: "Floral Printed Saree was added to the products catalog.",
    time: "36 min ago",
    icon: Package,
    status: "Catalog",
    tone: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
  },
  {
    title: "Return flagged",
    description: "Return request #RT-1093 marked with reason: Size issue.",
    time: "1 hr ago",
    icon: RotateCcw,
    status: "Review",
    tone: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  },
  {
    title: "Excel sheet exported",
    description: "Weekly product performance report downloaded successfully.",
    time: "3 hr ago",
    icon: FileSpreadsheet,
    status: "Exported",
    tone: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  },
  {
    title: "AI suggestion refreshed",
    description: "New growth recommendations are available for 5 listings.",
    time: "Today, 9:12 AM",
    icon: Sparkles,
    status: "Insight",
    tone: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300",
  },
];

export function RecentActivity() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-4">
        <div>
          <CardTitle className="text-base">Recent Activity</CardTitle>
          <p className="mt-1 text-sm text-muted-foreground">
            Latest events across operations, inventory, and listing workflows.
          </p>
        </div>
        <div className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
          <Clock3 className="h-3.5 w-3.5" />
          Live feed
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => {
          const Icon = activity.icon;
          return (
            <div key={`${activity.title}-${activity.time}`} className="flex gap-4 rounded-2xl border border-border/50 p-4 transition-colors hover:bg-muted/30">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-semibold">{activity.title}</p>
                  <Badge className={cn("border-0 text-[10px] font-semibold", activity.tone)}>{activity.status}</Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{activity.description}</p>
                <p className="mt-2 text-xs text-muted-foreground/70">{activity.time}</p>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

