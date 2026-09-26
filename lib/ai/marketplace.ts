/**
 * Marketplace Configuration
 * AI Seller OS
 */

export type Marketplace =
  | "meesho"
  | "amazon"
  | "flipkart";

export const MARKETPLACE_RULES = {
  meesho: {
    name: "Meesho",
    maxTitleLength: 120,
    maxDescriptionLength: 4000,
    seoPriority: "High",
    keywordLimit: 15,
  },

  amazon: {
    name: "Amazon",
    maxTitleLength: 200,
    maxDescriptionLength: 5000,
    seoPriority: "Very High",
    keywordLimit: 25,
  },

  flipkart: {
    name: "Flipkart",
    maxTitleLength: 150,
    maxDescriptionLength: 4500,
    seoPriority: "High",
    keywordLimit: 20,
  },
} as const;

export function getMarketplaceRules(
  marketplace: Marketplace
) {
  return MARKETPLACE_RULES[marketplace];
}