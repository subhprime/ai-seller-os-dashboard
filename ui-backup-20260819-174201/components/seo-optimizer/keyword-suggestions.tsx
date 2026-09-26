"use client";

import { Sparkles, Copy, Tag } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

type KeywordSuggestionsProps = {
  seoResult: any;
};

export default function KeywordSuggestions({
  seoResult,
}: KeywordSuggestionsProps) {

  const keywords: string[] = seoResult?.keywords ?? [];

  const copyKeyword = (keyword: string) => {
    navigator.clipboard.writeText(keyword);
  };

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">

        <CardTitle>
          AI Keyword Suggestions
        </CardTitle>

        <Button size="sm">
          <Sparkles className="mr-2 h-4 w-4" />
          Generate More
        </Button>

      </CardHeader>

      <CardContent>

        {keywords.length === 0 ? (

          <div className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
            Analyze a product to generate AI keywords.
          </div>

        ) : (

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">

            {keywords.map((keyword, index) => (

              <div
                key={index}
                className="rounded-2xl border p-4 transition hover:shadow-md"
              >

                <div className="flex items-center gap-2">

                  <Tag className="h-5 w-5 text-primary" />

                  <h3 className="font-semibold">
                    {keyword}
                  </h3>

                </div>

                <div className="mt-4 text-sm text-muted-foreground">
                  AI Suggested Keyword
                </div>

                <Button
                  variant="outline"
                  className="mt-5 w-full"
                  onClick={() => copyKeyword(keyword)}
                >
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Keyword
                </Button>

              </div>

            ))}

          </div>

        )}

      </CardContent>
    </Card>
  );
}