/**
 * AI Output Validators
 * AI Seller OS
 */

export function validateTitle(title: string): boolean {
  if (!title) return false;

  const length = title.trim().length;

  return length >= 20 && length <= 200;
}

export function validateDescription(description: string): boolean {
  if (!description) return false;

  return description.trim().length >= 100;
}

export function validateKeywords(keywords: string[]): boolean {
  if (!Array.isArray(keywords)) return false;

  return keywords.length > 0;
}

export function validateSEOScore(score: number): boolean {
  return score >= 0 && score <= 100;
}

export function validateAIOutput(data: {
  title?: string;
  description?: string;
  keywords?: string[];
  seoScore?: number;
}) {
  return {
    title: validateTitle(data.title ?? ""),
    description: validateDescription(data.description ?? ""),
    keywords: validateKeywords(data.keywords ?? []),
    seoScore: validateSEOScore(data.seoScore ?? 0),
  };
}