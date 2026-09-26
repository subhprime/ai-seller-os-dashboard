export const RATE_CARDS = {
  amazon: {
    commission: {
      "Home & Kitchen": 0.09,
      Fashion: 0.12,
      Electronics: 0.10,
      Beauty: 0.08,
      default: 0.10,
    },

    closingFee: {
      under250: 5,
      under500: 9,
      under1000: 30,
      above1000: 61,
    },

    shipping: {
      local: 40,
      regional: 50,
      national: 70,
    },
  },

  flipkart: {
    commission: {
      "Home & Kitchen": 0.11,
      Fashion: 0.12,
      Electronics: 0.10,
      Beauty: 0.08,
      default: 0.10,
    },

    closingFee: {
      under500: 12,
      above500: 24,
    },

    shipping: {
      local: 44,
      regional: 53,
      national: 69,
    },

    sellerTierMultiplier: {
      bronze: 1,
      silver: 0.95,
      gold: 0.90,
      platinum: 0.85,
    },
  },

  meesho: {
    commission: 0,

    shipping: {
      local: 45,
      regional: 55,
      national: 65,
    },
  },

  d2c: {
    shipping: {
      local: 40,
      regional: 55,
      national: 75,
    },

    codFlat: 35,
    codPercent: 0.018,
  },

  gstRate: 0.18,

  volumetricDivisor: 5000,

  weightSlab: 500,
};