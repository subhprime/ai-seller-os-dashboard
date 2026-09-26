"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

type TitleOptimizerProps = {
  seoResult: any;
};

export default function TitleOptimizer({
  seoResult,
}: TitleOptimizerProps) {

  const title = seoResult?.optimizedTitle ?? "";

  const copyTitle = () => {
    navigator.clipboard.writeText(title);
  };

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">

        <CardTitle>
          AI Optimized Title
        </CardTitle>

        {title && (
          <Button
            size="sm"
            variant="outline"
            onClick={copyTitle}
          >
            <Copy className="mr-2 h-4 w-4" />
            Copy
          </Button>
        )}

      </CardHeader>

      <CardContent>

        {title ? (

          <div className="rounded-xl border bg-muted/30 p-4">
            <p className="leading-7">
              {title}
            </p>
          </div>

        ) : (

          <div className="rounded-xl border border-dashed p-8 text-center text-muted-foreground">
            Analyze a product to generate an AI optimized title.
          </div>

        )}

      </CardContent>
    </Card>
  );
}