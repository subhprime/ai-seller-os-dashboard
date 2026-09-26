"use client";

import { SearchCheck } from "lucide-react";

export function SEOHeader() {
  return (
    <div className="rounded-3xl border bg-card p-8 shadow-sm">

      <div className="flex items-center gap-4">

        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 dark:bg-blue-900/20">
          <SearchCheck className="h-8 w-8 text-blue-600" />
        </div>

        <div>

          <h1 className="text-4xl font-bold">
            AI SEO Optimizer
          </h1>

          <p className="mt-2 text-muted-foreground">
            Optimize titles, descriptions and keywords for
            Meesho, Amazon and Flipkart using AI.
          </p>

        </div>

      </div>

    </div>
  );
}

export default SEOHeader;