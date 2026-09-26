/**
 * AI Response Parser
 * AI Seller OS
 */

export type AIResponse<T = unknown> = {
  success: boolean;
  data: T | null;
  error?: string;
};

export function parseAIResponse<T = unknown>(
  response: unknown
): AIResponse<T> {
  try {
    if (response == null) {
      return {
        success: false,
        data: null,
        error: "Empty AI response",
      };
    }

    // Agar Mesh API ka standard format ho
    if (
      typeof response === "object" &&
      response !== null &&
      "choices" in response
    ) {
      const result = response as {
        choices?: Array<{
          message?: {
            content?: string;
          };
        }>;
      };

      const content =
        result.choices?.[0]?.message?.content ?? "";

      return {
        success: true,
        data: content as T,
      };
    }

    // Agar direct JSON/object return hua ho
    return {
      success: true,
      data: response as T,
    };
  } catch (error) {
    return {
      success: false,
      data: null,
      error:
        error instanceof Error
          ? error.message
          : "Unknown parser error",
    };
  }
}