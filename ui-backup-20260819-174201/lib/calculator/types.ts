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

export type FulfillmentType =
  | "fba"
  | "easy-ship"
  | "self-ship"
  | "fbf"
  | "non-fbf"
  | "valmo"
  | "shiprocket";

export interface CalculatorInput {
  marketplace: Marketplace;

  sellingPrice: number;
  productCost: number;
  packagingCost: number;

  category: string;

  weightGrams: number;

  lengthCm: number;
  widthCm: number;
  heightCm: number;

  shippingZone: ShippingZone;

  fulfillmentType: FulfillmentType;

  paymentType: PaymentType;

  includeRtoRisk: boolean;
  rtoRatePct: number;
}

export interface FeeBreakdown {
  commissionFee: number;
  closingFee: number;
  shippingFee: number;
  codFee: number;
  gstOnFees: number;
  rtoCost: number;
  packagingCost: number;
}

export interface CalculatorResult {
  sellingPrice: number;

  actualWeightGrams: number;
  volumetricWeightGrams: number;
  billableWeightGrams: number;

  totalPlatformFees: number;
  totalCost: number;

  netPayout: number;
  trueProfit: number;

  profitMarginPct: number;
  roiPct: number;

  breakEvenPrice: number;

  breakdown: FeeBreakdown;
}