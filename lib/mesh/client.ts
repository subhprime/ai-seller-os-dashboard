const meshApiUrl = process.env.NEXT_PUBLIC_MESH_API_URL;
const meshApiKey = process.env.MESH_API_KEY;

export type MeshMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

export type MeshChatRequest = {
  model: string;
  messages: MeshMessage[];
  temperature?: number;
  max_tokens?: number;
};

export async function meshChat(request: MeshChatRequest) {
  if (!meshApiUrl || !meshApiKey) {
    throw new Error("Mesh API environment variables are missing.");
  }

  const response = await fetch(`${meshApiUrl}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${meshApiKey}`,
      "X-App-Name": "AI Seller OS",
    },
    body: JSON.stringify(request),
    cache: "no-store",
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Mesh API error: ${response.status} ${errorText}`);
  }

  return response.json();
}
