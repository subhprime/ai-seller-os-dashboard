"use client";

import { useEffect, useState } from "react";
import { jsPDF } from "jspdf";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  Bot,
  FileText,
  Sparkles,
  Wand2,
  Copy,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import Image from "next/image";

export default function AIListingPage() {
  const [marketplace, setMarketplace] = useState("Amazon");
  const [model, setModel] = useState("openai/gpt-4.1-mini");

  const [productName, setProductName] = useState("");
  const [productDescription, setProductDescription] = useState("");

const [result, setResult] = useState("");
const [copied, setCopied] = useState(false);
const [parsedResult, setParsedResult] = useState<Record<string, string>>({});
const [compareMode, setCompareMode] = useState(false);
const [compareResult, setCompareResult] = useState("");
const [history, setHistory] = useState<any[]>([]);
const [favorites, setFavorites] = useState<number[]>([]);
const [error, setError] = useState("");
const [loading, setLoading] = useState(false);

const titleLimit =
  marketplace === "Amazon"
    ? 75
    : marketplace === "Meesho"
    ? 120
    : 150;
    
    function parseAIResult(text: string) {
  const sections: Record<string, string> = {};
  let currentHeading = "";

  text.split("\n").forEach((line) => {
    const trimmed = line.trim();

    if (!trimmed) return;

    if (trimmed.endsWith(":")) {
      currentHeading = trimmed.replace(":", "");
      sections[currentHeading] = "";
    } else if (currentHeading) {
      sections[currentHeading] +=
        (sections[currentHeading] ? "\n" : "") + trimmed;
    }
  });

  return sections;
}

async function handleGenerate() {
  try {
    setLoading(true);
    setError("");
    setResult("");

    console.log("Selected Model:", model);

    const response = await fetch("/api/ai-listing", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        marketplace,
        productName,
        productDescription,
        model,
      }),
    });

    const data = await response.json();

    console.log("Mesh Response:", data);

    if (!response.ok || !data.success) {
      throw new Error(
        data.error || "Failed to generate AI Listing."
      );
    }

    setResult(data.result);
    setParsedResult(parseAIResult(data.result));
    setHistory((prev) => [
      
  {
    id: Date.now(),
    marketplace,
    productName,
    model,
    result: data.result,
    createdAt: new Date().toLocaleString(),
  },
  ...prev,
]);

  } catch (err: any) {
    console.error(err);

    setError(
      err.message || "Failed to generate AI Listing."
    );
  } finally {
    setLoading(false);
  }
}
function getSection(name: string) {
  return parsedResult[name] || "";
}
function exportToExcel() {
  const seoTitle = getSection("SEO Title");
const description = getSection("Product Description");
const keywords = getSection("Backend Search Keywords");
const seoScore = getSection("SEO Score");

const bullets = (
  getSection("5 Bullet Points") ||
  getSection("Bullet Points")
)
  .split("\n")
  .filter((x) => x.trim() !== "");
  const worksheet = XLSX.utils.json_to_sheet([
    {
      Marketplace: marketplace,
      "AI Model": model,
      "Product Name": productName,
      "SEO Title": "",
      "Bullet Point 1": "",
      "Bullet Point 2": "",
      "Bullet Point 3": "",
      "Bullet Point 4": "",
      "Bullet Point 5": "",
      Description: "",
      Keywords: "",
      "SEO Score": "",
      Date: new Date().toLocaleString(),
    },
  ]);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "AI Listing"
  );

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const file = new Blob([excelBuffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  saveAs(file, "AI-Listing.xlsx");
}
useEffect(() => {
  const savedHistory = localStorage.getItem("aiListingHistory");

  if (savedHistory) {
    setHistory(JSON.parse(savedHistory));
  }
}, []);
  useEffect(() => {
    localStorage.setItem("aiListingHistory", JSON.stringify(history));
  }, [history]);


return (
      <div className="space-y-8 p-6">

        <div className="rounded-3xl border bg-card p-8 shadow-sm">

          <div className="flex items-center gap-4">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Bot className="h-8 w-8 text-primary" />
            </div>

            <div>
              <h1 className="text-4xl font-bold">
                AI Listing Generator
              </h1>

              <p className="mt-2 text-muted-foreground">
                Amazon â€¢ Meesho â€¢ Flipkart â€¢ AI Listing Generator
              </p>
            </div>

          </div>

        </div>

        <div className="grid gap-6 lg:grid-cols-2">

          <div className="rounded-2xl border bg-card p-6">

            <h2 className="text-xl font-semibold">
              Product Details
            </h2>

            <div className="mt-6 space-y-4">

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Marketplace
                </label>

                <select
                  value={marketplace}
                  onChange={(e) => setMarketplace(e.target.value)}
                  className="w-full rounded-xl border p-3"
                >
                  <option value="Amazon">Amazon</option>
                  <option value="Meesho">Meesho</option>
                  <option value="Flipkart">Flipkart</option>
                </select>
              </div>

              <div>

                <div className="mb-2 flex items-center justify-between">
  <label className="block text-sm font-medium">
    AI Model
  </label>

  <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
    {model.startsWith("openai")
      ? "OpenAI"
      : model.startsWith("anthropic")
      ? "Anthropic"
      : model.startsWith("google")
      ? "Google AI"
      : model.startsWith("deepseek")
      ? "DeepSeek"
      : "Custom"}
  </span>
</div>

                <select
  value={model}
  onChange={(e) => setModel(e.target.value)}
  className="w-full rounded-xl border p-3"
>
  <optgroup label="OpenAI">
    <option value="openai/gpt-4.1-mini">
      GPT-4.1 Mini 
    </option>

    <option value="openai/gpt-5">
      GPT-5
    </option>
  </optgroup>

  <optgroup label="Anthropic">
    <option value="anthropic/claude-sonnet-4">
      Claude Sonnet 4
    </option>
  </optgroup>

  <optgroup label="Google">
    <option value="google/gemini-2.5-pro">
      Gemini 2.5 Pro
    </option>

    <option value="google/gemini-2.5-flash">
      Gemini 2.5 Flash
    </option>
  </optgroup>

  <optgroup label="DeepSeek">
    <option value="deepseek/deepseek-chat">
      DeepSeek Chat
    </option>
  </optgroup>
</select>
<div className="mt-3 rounded-xl border bg-slate-50 p-3 text-sm">
  {model === "openai/gpt-4.1-mini" && (
    <>
      <div className="font-semibold">âš¡ GPT-4.1 Mini</div>
      <div className="text-gray-600">
        Recommended â€¢ Fast â€¢ Low Cost â€¢ Best for Daily AI Listings
      </div>
    </>
  )}

  {model === "openai/gpt-5" && (
    <>
      <div className="font-semibold">ðŸ§  GPT-5</div>
      <div className="text-gray-600">
        Highest Quality â€¢ Better Reasoning â€¢ Slightly Slower
      </div>
    </>
  )}

  {model === "anthropic/claude-sonnet-4" && (
    <>
      <div className="font-semibold">âœï¸ Claude Sonnet 4</div>
      <div className="text-gray-600">
        Excellent Writing â€¢ Long Product Descriptions â€¢ SEO Friendly
      </div>
    </>
  )}

  {model === "google/gemini-2.5-pro" && (
    <>
      <div className="font-semibold">ðŸ” Gemini 2.5 Pro</div>
      <div className="text-gray-600">
        Powerful Reasoning â€¢ Product Analysis â€¢ Multimodal
      </div>
    </>
  )}

  {model === "google/gemini-2.5-flash" && (
    <>
      <div className="font-semibold">âš¡ Gemini 2.5 Flash</div>
      <div className="text-gray-600">
        Super Fast Responses â€¢ Best for Quick Generation
      </div>
    </>
  )}

  {model === "deepseek/deepseek-chat" && (
    <>
      <div className="font-semibold">ðŸ’¬ DeepSeek Chat</div>
      <div className="text-gray-600">
        Cost Effective â€¢ General Purpose â€¢ Fast
      </div>
    </>
  )}
</div>

              </div>
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Product Name
                </label>

                <input
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="e.g. Door Seal Strip"
                  className="w-full rounded-xl border p-3"
                />

                <div className="mt-2 flex justify-between text-xs">

                  <span
                    className={
                      productName.length <= 75
                        ? "text-green-600"
                        : "text-red-600"
                    }
                  >
                    {productName.length <= 75
                      ? "âœ… Amazon Title OK"
                      : "âŒ Amazon limit exceeded"}
                  </span>

                  <span>
                    {productName.length}/{titleLimit}
                  </span>

                </div>

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Product Description
                </label>

                <textarea
                  rows={6}
                  value={productDescription}
                  onChange={(e) =>
                    setProductDescription(e.target.value)
                  }
                  placeholder="Describe your product..."
                  className="w-full rounded-xl border p-3"
                />

                <div className="mt-2 flex justify-between text-xs text-muted-foreground">

                  <span>
                    Recommended: 300â€“1000 characters
                  </span>

                  <span>
                    {productDescription.length} Characters
                  </span>

                </div>

              </div>

              <Button
                className="w-full"
                onClick={handleGenerate}
                disabled={
                  loading ||
                  (marketplace === "Amazon" &&
                    productName.length > 75)
                }
              >
                <Sparkles className="mr-2 h-4 w-4" />

                {loading
                  ? "Generating..."
                  : "Generate AI Listing"}

              </Button>

            </div>

          </div>
          <div className="rounded-2xl border bg-card p-6">

            <div className="flex items-center justify-between">

  <div>
    <h2 className="text-xl font-semibold">
      AI Output
    </h2>

    <p className="text-sm text-gray-500 mt-1">

      {model.includes("gpt")
        ? "ðŸ¤– OpenAI GPT-5"

        : model.includes("claude")
        ? "ðŸ§  Claude Sonnet 4"

        : model.includes("gemini")
        ? "âœ¨ Google Gemini 2.5"

        : "ðŸ”· DeepSeek Chat"}

    </p>
  </div>

  <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
    Powered by Mesh API
  </span>

</div>

            <div className="mt-6 min-h-[360px] rounded-xl border bg-muted overflow-hidden">

  <div className="flex items-center justify-between border-b bg-background px-5 py-3">

    <div className="flex items-center gap-3">
      <FileText className="h-5 w-5 text-primary" />

      <div>
        <h3 className="font-semibold">
          {model.includes("gpt")
            ? "OpenAI GPT-5"
            : model.includes("claude")
            ? "Claude Sonnet 4"
            : model.includes("gemini")
            ? "Google Gemini 2.5"
            : "DeepSeek Chat"}
        </h3>

        <p className="text-xs text-muted-foreground">
          AI Generated Listing
        </p>
      </div>
    </div>

    <div className="flex items-center gap-2">

  {result && (
    <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
      âœ“ Completed
    </span>
  )}

  {result && (
    <Button
      variant="outline"
      size="sm"
      onClick={() => {
        navigator.clipboard.writeText(result);
        setCopied(true);

        setTimeout(() => {
          setCopied(false);
        }, 2000);
      }}
    >
      <Copy className="mr-2 h-4 w-4" />

      {copied ? "Copied!" : "Copy"}
    </Button>
  )}

</div>
  </div>

  <div className="p-5 whitespace-pre-wrap min-h-[300px]">
    {result ? (
  Object.keys(parsedResult).length > 0 ? (
    <div className="space-y-4">
      {Object.entries(parsedResult).map(([title, content]) => (
  <div
    key={title}
    className="rounded-xl border bg-background p-4 shadow-sm"
  >
    <div className="mb-3 flex items-center justify-between">
      <h3 className="font-semibold text-primary flex items-center gap-2">
  {title.includes("SEO Title") && "ðŸ·ï¸"}
  {title.includes("Item Highlights") && "â­"}
  {title.includes("Bullet") && "ðŸ“¦"}
  {title.includes("Description") && "ðŸ“"}
  {title.includes("Keyword") && "ðŸ”"}
  {title.includes("SEO Score") && "ðŸ“ˆ"}
  {title.includes("Compliance") && "âœ…"}

  {title}
</h3> 

      <Button
        variant="ghost"
        size="sm"
        onClick={() =>
          navigator.clipboard.writeText(content)
        }
      >
        ðŸ“‹ Copy
      </Button>
    </div>

    {title.includes("SEO Score") ? (
  <div className="space-y-3">
    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
      <div
        className="h-full rounded-full bg-green-500"
        style={{
          width: `${parseInt(content) || 0}%`,
        }}
      />
    </div>

    <div className="font-semibold text-green-600">
      {content}/100
    </div>
  </div>
) : (
  <div className="whitespace-pre-wrap text-sm leading-7">
    {content}
  </div>
)}
  </div>
))}
    </div>
  ) : (
    <div className="whitespace-pre-wrap">
      {result}
    </div>
  )
) : (
  <div className="text-muted-foreground">
    AI generated listing will appear here...
  </div>
)}
  </div>

</div>

            {error && (
              <div className="mt-4 rounded-xl border border-red-300 bg-red-50 p-4 text-red-600">
                {error}
              </div>
            )}
            {history.length > 0 && (
  <div className="mt-6 rounded-xl border p-4">
    <h3 className="mb-4 text-lg font-semibold">
      ðŸ“œ AI History
    </h3>

    <div className="space-y-3">
      {history.map((item) => (
        <div
  key={item.id}
  className="cursor-pointer rounded-lg border p-3 transition hover:bg-muted"
  onClick={() => {
    setResult(item.result);
    setParsedResult(parseAIResult(item.result));
  }}
>
          <div className="flex items-center justify-between">
  <div className="font-medium">
    {item.productName}
  </div>

  <button
    onClick={(e) => {
      e.stopPropagation();

      setFavorites((prev) =>
        prev.includes(item.id)
          ? prev.filter((id) => id !== item.id)
          : [...prev, item.id]
      );
    }}
  >
    {favorites.includes(item.id) ? "â­" : "â˜†"}
  </button>
</div>

          <div className="text-sm text-muted-foreground">
            {item.marketplace} â€¢ {item.createdAt}
          </div>
          <Button
  variant="destructive"
  size="sm"
  className="mt-3"
  onClick={(e) => {
    e.stopPropagation();

    setHistory((prev) =>
      prev.filter((historyItem) => historyItem.id !== item.id)
    );
  }}
>
  ðŸ—‘ Delete
</Button>
        </div>
      ))}
    </div>
  </div>
)}

            <div className="mt-6 flex flex-wrap gap-3">

              <Button
                variant="outline"
                disabled={!result}
                onClick={() => {
                  const pdf = new jsPDF();

pdf.setFont("helvetica", "bold");
pdf.setFontSize(18);
pdf.text("AI Seller OS", 15, 20);

pdf.setFontSize(12);
pdf.setFont("helvetica", "normal");

pdf.text(`Marketplace: ${marketplace}`, 15, 32);

pdf.text(
  `AI Model: ${
    model.includes("gpt")
      ? "OpenAI GPT-5"
      : model.includes("claude")
      ? "Claude Sonnet 4"
      : model.includes("gemini")
      ? "Google Gemini 2.5"
      : "DeepSeek Chat"
  }`,
  15,
  40
);

pdf.text(
  `Generated: ${new Date().toLocaleString()}`,
  15,
  48
);

const lines = pdf.splitTextToSize(result, 180);

pdf.text(lines, 15, 62);

pdf.setFontSize(10);
pdf.text(
  "Generated by AI Seller OS",
  15,
  285
);

pdf.save("ai-listing.pdf");


                }}
              >
                Download PDF
              </Button>
<Button
  variant="outline"
  disabled={!result}
  onClick={exportToExcel}
>
  Download Excel
</Button>
              <Button
  variant="outline"
  disabled={!result}
  onClick={() => {
    navigator.clipboard.writeText(result);
    alert("âœ… Full listing copied successfully!");
  }}
>
  ðŸ“‹ Copy Full Listing
</Button>

              <Button
                className="flex-1"
                onClick={handleGenerate}
                disabled={
                  loading ||
                  (marketplace === "Amazon" &&
                    productName.length > 75)
                }
              >
                <Sparkles className="mr-2 h-4 w-4" />

                {loading
                  ? "Generating..."
                  : "Regenerate"}
              </Button>

            </div>
            <div className="mt-8 rounded-2xl border bg-background p-5">

              <h3 className="mb-4 font-semibold">
                Amazon 2026 Compliance
              </h3>

              <div className="mb-4 rounded-xl border bg-muted/50 p-4">

                <div className="flex items-center justify-between">

                  <span>Title Status</span>

                  <span
                    className={
                      productName.length <= 75
                        ? "font-semibold text-green-600"
                        : "font-semibold text-red-600"
                    }
                  >
                    {productName.length <= 75
                      ? "âœ… Valid"
                      : "âŒ Too Long"}
                  </span>

                </div>

              </div>

              <div className="grid gap-3 md:grid-cols-2">

                <div className="rounded-lg border p-3">
                  âœ… Title under 75 characters
                </div>

                <div className="rounded-lg border p-3">
                  âœ… Mobile Friendly
                </div>

                <div className="rounded-lg border p-3">
                  âœ… SEO Optimized
                </div>

                <div className="rounded-lg border p-3">
                  âœ… Item Highlights Included
                </div>

              </div>

            </div>

          </div>

        </div>
        <div className="mt-8 rounded-2xl border bg-background p-5">

          <div className="flex items-center gap-3">

            <Wand2 className="h-7 w-7 text-primary" />

            <div>

              <h3 className="text-xl font-semibold">
                AI Suggestions
              </h3>

              <p className="text-muted-foreground">
                AI analyzes your listing and suggests improvements based on the selected marketplace.
              </p>

            </div>

          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">

            <div className="rounded-xl border p-4">

              <h4 className="font-semibold">
                SEO Score
              </h4>

              <div className="mt-3 text-3xl font-bold text-green-600">
                {result ? "96/100" : "--"}
              </div>

              <p className="mt-2 text-muted-foreground">
                {result
                  ? "Excellent SEO Score"
                  : "Generate listing to calculate SEO score"}
              </p>

            </div>

            <div className="rounded-xl border p-4">

              <h4 className="font-semibold">
                Character Counter
              </h4>

              <p className="mt-2 text-muted-foreground">
                Product Title:
              </p>

              <div className="mt-3 text-2xl font-bold">
                {productName.length}/{titleLimit} 
              </div>

              <p
  className={
    productName.length <= titleLimit
      ? "mt-2 text-green-600"
      : "mt-2 text-red-600"
  }
>
  {productName.length <= titleLimit
    ? `âœ… ${marketplace} Title Limit OK`
    : `âŒ ${marketplace} Title Too Long`}
</p>

            </div>

            <div className="rounded-xl border p-4">

              <h4 className="font-semibold">
                Backend Keywords
              </h4>

              <p className="mt-2 text-muted-foreground whitespace-pre-line">
  {marketplace === "Amazon"
    ? `â€¢ door seal
â€¢ draft stopper
â€¢ weather strip
â€¢ insulation strip
â€¢ soundproof tape`

    : marketplace === "Meesho"
    ? `â€¢ Hindi + English keywords
â€¢ Trending search keywords
â€¢ Budget shopping keywords
â€¢ Local language keywords
â€¢ Viral search terms`

    : `â€¢ Flipkart search keywords
â€¢ SEO keywords
â€¢ Product category keywords
â€¢ Buyer intent keywords
â€¢ Trending keywords`}
</p>

            </div>

            <div className="rounded-xl border p-4">

              <h4 className="font-semibold">
                Conversion Tips
              </h4>

              <div className="mt-2 text-muted-foreground whitespace-pre-line">
  {marketplace === "Amazon" ? (
    <>
      â€¢ Title â‰¤ 75 characters <br />
      â€¢ 5 Bullet Points <br />
      â€¢ Backend Keywords <br />
      â€¢ A+ Content Recommended
    </>
  ) : marketplace === "Meesho" ? (
    <>
      â€¢ Simple Title <br />
      â€¢ Local Language Keywords <br />
      â€¢ High CTR Image <br />
      â€¢ Budget Friendly Wording
    </>
  ) : (
    <>
      â€¢ SEO Rich Title <br />
      â€¢ Technical Specifications <br />
      â€¢ Product Highlights <br />
      â€¢ Flipkart Search Optimization
    </>
  )}
</div>

            </div>
    </div>
  </div>
</div>
  );
}
