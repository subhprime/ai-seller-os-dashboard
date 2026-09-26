"use client";

import {
  Bot,
  TrendingUp,
  TrendingDown,
  Lightbulb,
  AlertTriangle,
  BadgeCheck,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AIProfitInsights() {
  return (
    <Card className="rounded-2xl shadow-sm border">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
            <Bot className="h-6 w-6 text-primary" />
          </div>

          <div>
            <CardTitle>AI Profit Insights</CardTitle>

            <p className="text-sm text-muted-foreground">
              Smart recommendations to improve profitability.
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">

        <div className="rounded-xl border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-5 w-5 text-emerald-600" />

            <div>
              <h3 className="font-semibold">
                Increase Selling Price
              </h3>

              <p className="text-sm text-muted-foreground">
                Increasing the selling price by just ₹30 can improve
                your profit margin by approximately 6%.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <TrendingDown className="h-5 w-5 text-blue-600" />

            <div>
              <h3 className="font-semibold">
                Reduce Shipping Cost
              </h3>

              <p className="text-sm text-muted-foreground">
                Using a lower shipping slab could save around ₹12 per
                order.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-orange-600" />

            <div>
              <h3 className="font-semibold">
                High Marketplace Fee
              </h3>

              <p className="text-sm text-muted-foreground">
                Marketplace charges are consuming nearly 18% of revenue.
                Consider revising pricing.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <BadgeCheck className="h-5 w-5 text-emerald-600" />

            <div>
              <h3 className="font-semibold">
                Best Performing Product
              </h3>

              <p className="text-sm text-muted-foreground">
                Door Mosquito Net has the highest ROI this month.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-primary/5 p-4">
          <div className="flex items-center gap-3">
            <Lightbulb className="h-5 w-5 text-primary" />

            <div>
              <h3 className="font-semibold">
                AI Recommendation
              </h3>

              <p className="text-sm text-muted-foreground">
                Bundle slow-moving products with best sellers, optimize
                marketplace fees, and reduce return rates to increase
                overall profit.
              </p>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}

export default AIProfitInsights;