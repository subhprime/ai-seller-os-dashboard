import { meshChat } from "@/lib/mesh";
import { AI_MODELS, type AIModelKey } from "./models";
import { PROMPTS } from "./prompts";
import { parseAIResponse } from "./parser";
import { validateAIOutput } from "./validators";

export type AIRequest = {
  task: AIModelKey;
  input: string;
};

export async function runAI(request: AIRequest) {
  const model = AI_MODELS[request.task];

  const systemPrompt =
    PROMPTS[request.task as keyof typeof PROMPTS] ??
    "You are an AI assistant.";

  const response = await meshChat({
    model,
    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      {
        role: "user",
        content: request.input,
      },
    ],
  });

  const parsed = parseAIResponse<string>(response);

  if (!parsed.success) {
    throw new Error(parsed.error ?? "AI response parsing failed.");
  }

  return {
    model,
    output: parsed.data,
  };
}

export async function generateListing(input: string) {
  return runAI({
    task: "title",
    input,
  });
}

export async function generateDescription(input: string) {
  return runAI({
    task: "description",
    input,
  });
}

export async function analyzeSEO(input: string) {
  return runAI({
    task: "seo",
    input,
  });
}

export async function generateKeywords(input: string) {
  return runAI({
    task: "keywords",
    input,
  });
}

export async function analyzeImage(input: string) {
  return runAI({
    task: "image",
    input,
  });
}

export async function generateExcel(input: string) {
  return runAI({
    task: "excel",
    input,
  });
}