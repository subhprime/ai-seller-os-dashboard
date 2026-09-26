import { generateAI } from "./engine";

type ListingInput = {
  marketplace: string;
  productName: string;
  productDescription: string;
  model?: string;
};

export async function generateAIListing({
  marketplace,
  productName,
  productDescription,
  model = "openai/gpt-4.1-mini",
}: ListingInput) {
  const prompt = `
Marketplace:
${marketplace}

Product Name:
${productName}

Product Description:
${productDescription}

Generate a marketplace-specific listing.

If Marketplace is Amazon:

Amazon Product Title Rules (Effective July 27, 2026)

- Product Title MUST be 75 characters or less including spaces.
- Do NOT include promotional words.
- Keep only the most important product information in the title.
- Move extra features into Item Highlights.
- Generate 5 Bullet Points.
- Generate Backend Search Keywords.
- Follow Amazon SEO best practices.

If Marketplace is Meesho:

Generate:
- Product Title
- Short Description
- Long Description
- Trending Keywords
- SEO Score
- Compliance
- Conversion Tips

If Marketplace is Flipkart:

Generate:
- SEO Title
- Product Highlights
- Specifications
- Search Keywords
- SEO Score
- Compliance
- Conversion Tips

Return clean markdown only.
`;

const result = await generateAI({
  task: "listing",
  prompt,
  model,
});

return result;
}