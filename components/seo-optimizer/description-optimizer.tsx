"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Copy } from "lucide-react";

type DescriptionOptimizerProps = {
  seoResult: any;
};

export default function DescriptionOptimizer({
  seoResult,
}: DescriptionOptimizerProps) {
  const description = seoResult?.optimizedDescription ?? "";

  const copyDescription = () => {
    navigator.clipboard.writeText(description);
  };

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>AI Optimized Description</CardTitle>

        {description && (
          <Button
            size="sm"
            variant="outline"
            onClick={copyDescription}
          >
            <Copy className="mr-2 h-4 w-4" />
            Copy
          </Button>
        )}
      </CardHeader>

      <CardContent>
        {description ? (
          <div className="rounded-xl border bg-muted/30 p-4">
            <p className="whitespace-pre-wrap leading-7">
              {description}
            </p>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
            Analyze a product to generate an AI optimized description.
          </div>
        )}
      </CardContent>
    </Card>
  );
}