"use client";

import {
  Bot,
  TrendingDown,
  AlertTriangle,
  BadgeCheck,
  Lightbulb,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function AIInsights() {
  return (
    <Card className="rounded-2xl border shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10">
            <Bot className="h-6 w-6 text-primary" />
          </div>

          <div>
            <CardTitle>AI Insights</CardTitle>
            <p className="text-sm text-muted-foreground">
              AI-powered recommendations based on return analysis.
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">

        <div className="rounded-xl border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <TrendingDown className="h-5 w-5 text-emerald-600" />

            <div>
              <h3 className="font-semibold">
                Return Rate Improved
              </h3>

              <p className="text-sm text-muted-foreground">
                Overall return rate has decreased by
                <strong> 0.8% </strong>
                compared to last month.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-orange-600" />

            <div>
              <h3 className="font-semibold">
                High Return Product
              </h3>

              <p className="text-sm text-muted-foreground">
                Mosquito Net 5x5 ft has the highest return rate.
                Review listing images and size chart.
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <BadgeCheck className="h-5 w-5 text-blue-600" />

            <div>
              <h3 className="font-semibold">
                Packaging Quality
              </h3>

              <p className="text-sm text-muted-foreground">
                Damage returns reduced after using improved packaging.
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
                Improve product images, add installation video,
                and optimize title to reduce customer confusion.
              </p>
            </div>
          </div>
        </div>

      </CardContent>
    </Card>
  );
}

export default AIInsights;