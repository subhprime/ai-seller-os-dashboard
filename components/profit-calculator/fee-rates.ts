export type Marketplace =
  | "amazon"
  | "flipkart"
  | "meesho"
  | "d2c";

export type ShippingZone =
  | "local"
  | "regional"
  | "national";

export const MARKETPLACE_RATES = {
  amazon: {
    commissionRate: 0.09,
    closingFee: {
      upTo250: 5,
      upTo500: 9,
      upTo1000: 30,
      above1000: 61,
    },
    shipping: {
      local: 45,
      regional: 55,
      national: 70,
    },
    storageFee: 0.45,
  },

  flipkart: {
    commissionRate: 0.10,
    closingFee: {
      upTo500: 12,
      above500: 24,
    },
    shipping: {
      local: 45,
      regional: 55,
      national: 70,
    },
    storageFee: 0,
  },

  meesho: {
    commissionRate: 0,
    closingFee: {
      upTo500: 0,
      above500: 0,
    },
    shipping: {
      local: 40,
      regional: 50,
      national: 65,
    },
    storageFee: 0,
  },

  d2c: {
    commissionRate: 0.02,
    closingFee: {
      upTo500: 0,
      above500: 0,
    },
    shipping: {
      local: 40,
      regional: 55,
      national: 75,
    },
    storageFee: 0,
  },
} as const;

export const GST_RATE = 0.18;

export const COD_RATE = 0.018;

export const MIN_COD_FEE = 35;

export const RTO_MULTIPLIER = 1.5;