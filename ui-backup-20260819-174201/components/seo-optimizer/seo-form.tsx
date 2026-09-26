"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

type SEOFormProps = {
  setSeoResult: (data: any) => void;
};

export default function SEOForm({ setSeoResult }: SEOFormProps) {
  const [platform, setPlatform] = useState("Meesho");
  const [productTitle, setProductTitle] = useState("");
  const [description, setDescription] = useState("");
  const [keywords, setKeywords] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAnalyze() {
    try {
      setLoading(true);

      const response = await fetch("/api/seo-optimizer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          platform,
          productTitle,
          description,
          keywords,
        }),
      });

      const data = await response.json();

      console.log("SEO API Response:", data);

      if (!response.ok || !data.success) {
        throw new Error(data.error || "SEO analysis failed.");
      }

      // API returns:
      // {
      //   success: true,
      //   data: { score, optimizedTitle, optimizedDescription, keywords, insights }
      // }

      setSeoResult(data.data);

      console.log("SEO Result State:", data.data);
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle>Product Information</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium">
            Marketplace
          </label>

          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            className="w-full rounded-xl border p-3"
          >
            <option>Meesho</option>
            <option>Amazon</option>
            <option>Flipkart</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Product Title
          </label>

          <input
            type="text"
            value={productTitle}
            onChange={(e) => setProductTitle(e.target.value)}
            placeholder="Enter product title..."
            className="w-full rounded-xl border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Product Description
          </label>

          <textarea
            rows={6}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter product description..."
            className="w-full rounded-xl border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium">
            Target Keywords
          </label>

          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="mosquito net, magnetic net..."
            className="w-full rounded-xl border p-3"
          />
        </div>

        <Button
          onClick={handleAnalyze}
          disabled={loading}
          className="w-full"
        >
          <Sparkles className="mr-2 h-4 w-4" />
          {loading ? "Analyzing..." : "Analyze SEO"}
        </Button>
      </CardContent>
    </Card>
  );
}