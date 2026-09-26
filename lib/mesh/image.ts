const MESH_API_URL = process.env.NEXT_PUBLIC_MESH_API_URL!;
const MESH_API_KEY = process.env.MESH_API_KEY!;

type ImageInput = {
  image: File;
  product: string;
  style: string;
  model: string;
};

export async function meshImageStudio(input: ImageInput) {
  const prompt = `
You are an expert eCommerce product photographer.

IMPORTANT:
Use the uploaded image as the ONLY product reference.

Do NOT redesign it.
Do NOT replace it.
Do NOT change its colour.
Do NOT change its shape.
Do NOT create a different product.

Preserve exactly:

- Product shape
- Product colour
- Product material
- Product size
- Product texture
- Product branding
- Product design

Only improve:

- Lighting
- Shadow
- White background
- Sharpness
- Professional studio quality

Product:
${input.product}

Style:
${input.style}

Create an Amazon-ready product photo.

Ultra realistic.

8K quality.

Professional DSLR product photography.

Soft studio lighting.

Perfect product edges.

Natural shadow.

Pure white background (#FFFFFF).

No watermark.

No logo.

No text.

No extra objects.

The uploaded product must remain exactly the same as in the uploaded image.
`;

  const formData = new FormData();

  formData.append("image", input.image);
formData.append("model", input.model);
formData.append("prompt", prompt);
formData.append("operation", "edit");
formData.append("response_format", "url");
formData.append("output_format", "webp");

console.log("Using model:", input.model);

const response = await fetch(`${MESH_API_URL}/images/edits`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${MESH_API_KEY}`,
  },
  body: formData,
});

  if (!response.ok) {
    const err = await response.text();
    throw new Error(err);
  }

  const json = await response.json();

  console.log("========== IMAGE RESPONSE ==========");
  console.log(JSON.stringify(json, null, 2));
  console.log("===================================");

  return {
    imageUrl: json.data?.[0]?.url || null,
    revisedPrompt: json.data?.[0]?.revised_prompt || prompt,
  };
}