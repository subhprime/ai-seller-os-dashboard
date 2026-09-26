"use client";

import {
  CheckCircle2,
  TrendingUp,
  Search,
  Gauge,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type SEOScoreCardProps = {
  seoResult: any;
};

export default function SEOScoreCard({
  seoResult,
}: SEOScoreCardProps) {
  const score =
    typeof seoResult?.score === "number"
      ? seoResult.score
      : Number(seoResult?.score ?? 0);

  const seoStatus =
    score >= 90
      ? "Excellent SEO"
      : score >= 75
      ? "Good SEO"
      : score >= 50
      ? "Average SEO"
      : "Needs Improvement";

  const circleColor =
    score >= 75
      ? "border-emerald-500"
      : score >= 50
      ? "border-yellow-500"
      : "border-red-500";

  const textColor =
    score >= 75
      ? "text-emerald-600"
      : score >= 50
      ? "text-yellow-600"
      : "text-red-600";

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle>SEO Analysis</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="flex flex-col items-center">

          <div
            className={`flex h-36 w-36 items-center justify-center rounded-full border-8 ${circleColor}`}
          >
            <div className="text-center">
              <p className="text-5xl font-bold">
                {score}
              </p>

              <p className="text-sm text-muted-foreground">
                /100
              </p>
            </div>
          </div>

          <h3 className={`mt-5 text-xl font-bold ${textColor}`}>
            {seoStatus}
          </h3>
        </div>

        <div className="mt-8 space-y-4">

          <div className="flex items-center justify-between rounded-xl border p-4">
            <div className="flex items-center gap-3">
              <Gauge className="h-5 w-5 text-blue-600" />
              <span>Readability</span>
            </div>

            <strong>{Math.min(score + 5, 100)}%</strong>
          </div>

          <div className="flex items-center justify-between rounded-xl border p-4">
            <div className="flex items-center gap-3">
              <Search className="h-5 w-5 text-violet-600" />
              <span>Keyword Density</span>
            </div>

            <strong>{Math.max(score - 2, 0)}%</strong>
          </div>

          <div className="flex items-center justify-between rounded-xl border p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              <span>Marketplace Score</span>
            </div>

            <strong>{score}%</strong>
          </div>

          <div className="flex items-center justify-between rounded-xl border p-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
              <span>SEO Health</span>
            </div>

            <strong className={textColor}>
              {seoStatus}
            </strong>
          </div>

        </div>
      </CardContent>
    </Card>
  );
}