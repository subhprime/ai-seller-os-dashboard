"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Sparkles, CheckCircle2 } from "lucide-react";

type AISEOInsightsProps = {
  seoResult: any;
};

export default function AISEOInsights({
  seoResult,
}: AISEOInsightsProps) {

  const insights: string[] = seoResult?.insights ?? [];

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI SEO Insights
        </CardTitle>
      </CardHeader>

      <CardContent>

        {insights.length === 0 ? (

          <div className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
            Analyze a product to generate AI SEO insights.
          </div>

        ) : (

          <div className="space-y-4">

            {insights.map((item, index) => (

              <div
                key={index}
                className="flex items-start gap-3 rounded-xl border p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-600" />

                <p className="text-sm leading-6">
                  {item}
                </p>

              </div>

            ))}

          </div>

        )}

      </CardContent>
    </Card>
  );
}