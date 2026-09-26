export const IMAGE_PROMPTS = {
  amazon: `
Create an Amazon-ready main image.

Requirements:

- Pure white background (#FFFFFF)
- Preserve original product
- Professional studio lighting
- Soft natural shadow
- Ultra realistic
- 8K quality
- No text
- No logo
- No watermark
`,

  lifestyle: `
Create a premium lifestyle image.

Preserve the uploaded product exactly.

Generate a modern premium environment.

Ultra realistic DSLR quality.
`,

  enhancement: `
Enhance the uploaded product image.

Improve:

- Lighting
- Sharpness
- Colors
- Contrast

Do NOT change the product.
`,

  removeBackground: `
Remove the background.

Keep the product exactly the same.

Transparent PNG.
`,

  infographic: `
Create an Amazon infographic.

Preserve the product.

Add feature callouts.

Premium ecommerce style.
`,
} as const;