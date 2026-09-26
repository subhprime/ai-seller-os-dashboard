// lib/mesh/models.ts

export const MESH_MODELS = {
  // ==========================
  // OpenAI
  // ==========================
  GPT_5: "openai/gpt-5",
  GPT_5_MINI: "openai/gpt-5-mini",
  GPT_41: "openai/gpt-4.1",
  GPT_41_MINI: "openai/gpt-4.1-mini",

  GPT_IMAGE: "openai/gpt-image-1",

  // ==========================
  // Google
  // ==========================
  GEMINI_PRO: "google/gemini-2.5-pro",
  GEMINI_FLASH: "google/gemini-2.5-flash",

  GEMINI_FLASH_IMAGE: "google/gemini-2.5-flash-image",
  IMAGEN_4: "google/imagen-4",

  // ==========================
  // Anthropic
  // ==========================
  CLAUDE_4: "anthropic/claude-4",

  // ==========================
  // DeepSeek
  // ==========================
  DEEPSEEK: "deepseek/deepseek-chat",

  // ==========================
  // Image Models
  // ==========================
  FLUX_PRO: "black-forest-labs/flux-pro",
  BRIA: "bria/bria-3.2",
  QWEN_IMAGE: "qwen/qwen-image",
  SEEDREAM: "bytedance/seedream-4",
} as const;

export type MeshModel =
  (typeof MESH_MODELS)[keyof typeof MESH_MODELS];