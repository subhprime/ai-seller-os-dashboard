/**
 * AI Models Configuration
 * AI Seller OS
 */

export const AI_MODELS = {
  title: "openai/gpt-5",

  description: "anthropic/claude-sonnet-4",

  seo: "anthropic/claude-sonnet-4",

  keywords: "google/gemini-2.5-pro",

  image: "google/gemini-2.5-pro",

  competitor: "openai/gpt-5",

  excel: "deepseek/deepseek-chat",

  quality: "openai/gpt-5",

  customerReply: "openai/gpt-5",

  inventory: "openai/gpt-5",

  returns: "openai/gpt-5",

  profit: "openai/gpt-5",
} as const;

export type AIModelKey = keyof typeof AI_MODELS;