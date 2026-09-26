import { meshChat } from "./client";
import { AI_TASK_MODELS } from "./tasks";
import { AI_PROMPTS } from "./prompts";

export type AITask =
  | "listing"
  | "seo"
  | "reply"
  | "inventory"
  | "profit"
  | "returns"
  | "excel"
  | "chat";

type AIEngineInput = {
  task: AITask;
  prompt: string;
  model?: string;
};

export async function generateAI({
  task,
  prompt,
  model,
}: AIEngineInput) {

  const config = AI_PROMPTS[task];

  const finalModel =
    model ||
    AI_TASK_MODELS[task as keyof typeof AI_TASK_MODELS];

  console.log("========== AI ENGINE ==========");
  console.log("Task :", task);
  console.log("Model:", finalModel);
  console.log("===============================");

  const response = await meshChat({
    model: finalModel,
    temperature: config.temperature,
    max_tokens: config.maxTokens,
    messages: [
      {
        role: "system",
        content: config.system,
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response?.choices?.[0]?.message?.content ?? "";
}