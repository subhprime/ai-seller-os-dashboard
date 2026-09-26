import { IMAGE_PROMPTS } from "./image-prompts";
import { IMAGE_TASKS } from "./image-tasks";

const MESH_API_URL = process.env.NEXT_PUBLIC_MESH_API_URL!;
const MESH_API_KEY = process.env.MESH_API_KEY!;

export type ImageTask =
  | "amazon"
  | "enhancement"
  | "lifestyle"
  | "removeBackground"
  | "infographic";

type ImageEngineInput = {
  task: ImageTask;
  image?: File;
  product: string;
  style?: string;
  model?: string;
};

export async function generateImage({
  task,
  image,
  product,
  style = "",
  model,
}: ImageEngineInput) {
  const config = IMAGE_TASKS[task];

  const finalModel = model || config.model;

  const prompt = `
${IMAGE_PROMPTS[task]}

Product:
${product}

Style:
${style}
`;

  console.log("========== IMAGE ENGINE ==========");
  console.log("Task :", task);
  console.log("Model:", finalModel);
  console.log("==================================");

  // IMAGE EDITS
  if (config.endpoint === "edits") {
    if (!image) {
      throw new Error("Image file is required.");
    }

    const formData = new FormData();

    formData.append("image", image);
    formData.append("model", finalModel);
    formData.append("prompt", prompt);
    formData.append("operation", config.operation);
    formData.append("response_format", "url");
    formData.append("output_format", "webp");

    const response = await fetch(
      `${MESH_API_URL}/images/edits`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${MESH_API_KEY}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(await response.text());
    }

    const json = await response.json();

    return {
      imageUrl: json.data?.[0]?.url || null,
      revisedPrompt: json.data?.[0]?.revised_prompt || prompt,
    };
  }

  // IMAGE GENERATION
  const response = await fetch(
    `${MESH_API_URL}/images/generations`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${MESH_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: finalModel,
        prompt,
        n: 1,
        size: "1024x1024",
        quality: "high",
        response_format: "url",
        output_format: "webp",
      }),
    }
  );

  if (!response.ok) {
    throw new Error(await response.text());
  }

  const json = await response.json();

  return {
    imageUrl: json.data?.[0]?.url || null,
    revisedPrompt: json.data?.[0]?.revised_prompt || prompt,
  };
}