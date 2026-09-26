export type Marketplace =
  | "amazon"
  | "flipkart"
  | "meesho"
  | "d2c";

export type ShippingZone =
  | "local"
  | "regional"
  | "national";

export type PaymentType =
  | "prepaid"
  | "cod";

export type MarketplaceCalculationInput = {
  marketplace: Marketplace;
  sellingPrice: number;
  weightGrams: number;
  shippingZone: ShippingZone;
  paymentType: PaymentType;
};

export type MarketplaceFeeResult = {
  commissionFee: number;
  closingFee: number;
  shippingFee: number;
  storageFee: number;
  codFee: number;
  gstOnFees: number;
  totalFees: number;
  netPayout: number;
};

const GST_RATE = 0.18;
const COD_RATE = 0.018;
const MIN_COD_FEE = 35;

function round(value: number): number {
  return Number(value.toFixed(2));
}

function getShippingBase(
  marketplace: Marketplace,
  shippingZone: ShippingZone
): number {
  if (marketplace === "d2c") {
    if (shippingZone === "local") return 40;
    if (shippingZone === "regional") return 55;
    return 75;
  }

  if (shippingZone === "local") return 45;
  if (shippingZone === "regional") return 55;
  return 70;
}

function getCommissionRate(
  marketplace: Marketplace
): number {
  switch (marketplace) {
    case "amazon":
      return 0.09;

    case "flipkart":
      return 0.11;

    case "meesho":
      return 0;

    case "d2c":
      return 0.02;

    default:
      return 0;
  }
}

function getClosingFee(
  marketplace: Marketplace,
  sellingPrice: number
): number {
  if (marketplace === "amazon") {
    if (sellingPrice <= 250) return 5;
    if (sellingPrice <= 500) return 9;
    if (sellingPrice <= 1000) return 30;

    return 61;
  }

  if (marketplace === "flipkart") {
    return sellingPrice <= 500 ? 12 : 24;
  }

  return 0;
}

function getStorageFee(
  marketplace: Marketplace
): number {
  if (marketplace === "amazon") {
    return 0.45;
  }

  return 0;
}

export function calculateMarketplaceFees(
  data: MarketplaceCalculationInput
): MarketplaceFeeResult {
  const {
    marketplace,
    sellingPrice,
    weightGrams,
    shippingZone,
    paymentType,
  } = data;

  const safePrice = Math.max(0, sellingPrice);
  const safeWeight = Math.max(0, weightGrams);

  // -----------------------------------------
  // Commission
  // -----------------------------------------

  const commissionRate =
    getCommissionRate(marketplace);

  const commissionFee =
    safePrice * commissionRate;

  // -----------------------------------------
  // Closing / Fixed Fee
  // -----------------------------------------

  const closingFee =
    getClosingFee(
      marketplace,
      safePrice
    );

  // -----------------------------------------
  // Shipping
  // -----------------------------------------

  const shippingBase =
    getShippingBase(
      marketplace,
      shippingZone
    );

  const weightMultiplier =
    Math.max(
      1,
      Math.ceil(safeWeight / 500)
    );

  const shippingFee =
    shippingBase * weightMultiplier;

  // -----------------------------------------
  // Storage
  // -----------------------------------------

  const storageFee =
    getStorageFee(marketplace);

  // -----------------------------------------
  // COD
  // -----------------------------------------

  let codFee = 0;

  if (paymentType === "cod") {
    codFee = Math.max(
      MIN_COD_FEE,
      safePrice * COD_RATE
    );
  }

  // -----------------------------------------
  // GST
  // -----------------------------------------

  const taxableFees =
    commissionFee +
    closingFee +
    shippingFee +
    storageFee +
    codFee;

  const gstOnFees =
    taxableFees * GST_RATE;

  // -----------------------------------------
  // Total Fees
  // -----------------------------------------

  const totalFees =
    taxableFees +
    gstOnFees;

  // -----------------------------------------
  // Net Payout
  // -----------------------------------------

  const netPayout =
    safePrice - totalFees;

  return {
    commissionFee: round(
      commissionFee
    ),

    closingFee: round(
      closingFee
    ),

    shippingFee: round(
      shippingFee
    ),

    storageFee: round(
      storageFee
    ),

    codFee: round(
      codFee
    ),

    gstOnFees: round(
      gstOnFees
    ),

    totalFees: round(
      totalFees
    ),

    netPayout: round(
      netPayout
    ),
  };
}

// Alias
// Kuch components agar is naam se function call karein
// to bhi calculator work karega.
export const calculateMarketplaceFee =
  calculateMarketplaceFees;