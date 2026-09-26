import Link from "next/link";
import {
  ArrowRight,
  FileUp,
  PackagePlus,
  Wand2,
  RotateCcw,
} from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const actions = [
  {
    title: "Upload Data",
    description:
      "Import order, inventory, and payout sheets into your data center.",
    href: "/dashboard/upload",
    icon: FileUp,
    color: "from-blue-500 to-cyan-600",
  },
  {
    title: "Add Product",
    description:
      "Create a new product entry and prepare it for marketplace listing.",
    href: "/dashboard/products",
    icon: PackagePlus,
    color: "from-violet-500 to-fuchsia-600",
  },
  {
    title: "Generate Listing",
    description:
      "Prepare AI-assisted titles, bullets, and descriptions using Mesh AI.",
    href: "/dashboard/ai-listing",
    icon: Wand2,
    color: "from-emerald-500 to-teal-600",
  },
  {
    title: "Analyze Returns",
    description:
      "Review top return reasons and identify product-level issues.",
    href: "/dashboard/return-analysis",
    icon: RotateCcw,
    color: "from-amber-500 to-orange-600",
  },
];

export function QuickActions() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="pb-4">
        <CardTitle className="text-base">Quick Actions</CardTitle>

        <p className="text-sm text-muted-foreground">
          Jump into the most-used workflows to run your seller operations
          faster.
        </p>
      </CardHeader>

      <CardContent className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.title}
              href={action.href}
              className="group rounded-2xl border border-border/60 bg-background p-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <div
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg",
                  action.color
                )}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="mt-4">
                <h3 className="text-sm font-semibold">{action.title}</h3>

                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {action.description}
                </p>
              </div>

              <div className="mt-4 flex items-center text-xs font-semibold text-primary">
                Open Action

                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </CardContent>
    </Card>
  );
}