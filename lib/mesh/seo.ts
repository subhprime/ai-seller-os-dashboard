import { meshChat } from "./client";

type SEOInput = {
  platform: string;
  productTitle: string;
  description: string;
  keywords: string;
  model?: string;
};

export async function generateSEO({
  platform,
  productTitle,
  description,
  keywords,
  model = "openai/gpt-4.1-mini",
}: SEOInput) {
  const response = await meshChat({
    model,
    temperature: 0.5,
    max_tokens: 2000,
    messages: [
      {
        role: "system",
        content:
          "You are an AI SEO optimizer for Amazon, Meesho and Flipkart.",
      },
      {
        role: "user",
        content: `
Marketplace:
${platform}

Product Title:
${productTitle}

Product Description:
${description}

Target Keywords:
${keywords}

Return ONLY valid JSON in this format:

{
  "score": 0,
  "optimizedTitle": "",
  "optimizedDescription": "",
  "keywords": [],
  "insights": []
}
`,
      },
    ],
  });

  const content = response?.choices?.[0]?.message?.content;

  if (!content) {
    throw new Error("No response received from Mesh API.");
  }

  try {
    return JSON.parse(content);
  } catch {
    throw new Error("Mesh API returned invalid JSON.");
  }
}