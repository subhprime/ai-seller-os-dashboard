"use client";
import { useEffect, useState } from "react";

import SEOHeader from "@/components/seo-optimizer/seo-header";
import SEOForm from "@/components/seo-optimizer/seo-form";
import SEOScoreCard from "@/components/seo-optimizer/seo-score-card";
import KeywordSuggestions from "@/components/seo-optimizer/keyword-suggestions";
import TitleOptimizer from "@/components/seo-optimizer/title-optimizer";
import DescriptionOptimizer from "@/components/seo-optimizer/description-optimizer";
import AISEOInsights from "@/components/seo-optimizer/ai-seo-insights";

export default function SeoOptimizerPage() {

  const [seoResult, setSeoResult] = useState<any>(null);
  useEffect(() => {
  console.log("SEO Result State:", seoResult);
}, [seoResult]);
  

  return (
    <div className="space-y-6 p-6">

      <SEOHeader />

      <div className="grid gap-6 lg:grid-cols-2">
        <SEOForm setSeoResult={setSeoResult} />
        <SEOScoreCard seoResult={seoResult} />
      </div>

      <KeywordSuggestions seoResult={seoResult} />

      <TitleOptimizer seoResult={seoResult} />

      <DescriptionOptimizer seoResult={seoResult} />

      <AISEOInsights seoResult={seoResult} />

    </div>
  );
}