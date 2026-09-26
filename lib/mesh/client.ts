import "server-only";

const MESH_API_URL = process.env.NEXT_PUBLIC_MESH_API_URL;
const MESH_API_KEY = process.env.MESH_API_KEY;

type MeshMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type MeshChatInput = {
  model?: string;
  messages: MeshMessage[];
  temperature?: number;
  max_tokens?: number;
};

export async function meshChat({
  model = "openai/gpt-4.1-mini",
  messages,
  temperature = 0.7,
  max_tokens = 2000,
}: MeshChatInput) {
  if (!MESH_API_URL) {
    throw new Error("MESH_API_URL is not configured.");
  }

  if (!MESH_API_KEY) {
    throw new Error("MESH_API_KEY is not configured.");
  }

  const response = await fetch(`${MESH_API_URL}/chat/completions`, {
    method: "POST",

    headers: {
      Authorization: `Bearer ${MESH_API_KEY}`,
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      model,
      messages,
      temperature,
      max_completion_tokens: max_tokens,
    }),
  });

  if (!response.ok) {
    const error = await response.text();

    console.error("Mesh Error Response:", error);

    throw new Error(`Mesh API error: ${response.status} ${error}`);
  }

  const json = await response.json();

  console.log("========== RAW MESH RESPONSE ==========");
  console.log(JSON.stringify(json, null, 2));
  console.log("=======================================");

  return json;
}