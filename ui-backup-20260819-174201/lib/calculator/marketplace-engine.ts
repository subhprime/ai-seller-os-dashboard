import {
  CalculatorInput,
  CalculatorResult,
} from "./types";

import { RATE_CARDS } from "./rate-cards";

function round(value: number) {
  return Number(value.toFixed(2));
}

function getCommissionRate(
  marketplace: CalculatorInput["marketplace"],
  category: string
) {
  if (marketplace === "amazon") {
    return (
      RATE_CARDS.amazon.commission[
        category as keyof typeof RATE_CARDS.amazon.commission
      ] ??
      RATE_CARDS.amazon.commission.default
    );
  }

  if (marketplace === "flipkart") {
    return (
      RATE_CARDS.flipkart.commission[
        category as keyof typeof RATE_CARDS.flipkart.commission
      ] ??
      RATE_CARDS.flipkart.commission.default
    );
  }

  return 0;
}

function getClosingFee(
  marketplace: CalculatorInput["marketplace"],
  sellingPrice: number
) {
  if (marketplace === "amazon") {
    if (sellingPrice <= 250) {
      return RATE_CARDS.amazon.closingFee.under250;
    }

    if (sellingPrice <= 500) {
      return RATE_CARDS.amazon.closingFee.under500;
    }

    if (sellingPrice <= 1000) {
      return RATE_CARDS.amazon.closingFee.under1000;
    }

    return RATE_CARDS.amazon.closingFee.above1000;
  }

  if (marketplace === "flipkart") {
    return sellingPrice <= 500
      ? RATE_CARDS.flipkart.closingFee.under500
      : RATE_CARDS.flipkart.closingFee.above500;
  }

  return 0;
}

function getShippingFee(input: CalculatorInput) {
  const zone = input.shippingZone;

  if (input.marketplace === "amazon") {
    return RATE_CARDS.amazon.shipping[zone];
  }

  if (input.marketplace === "flipkart") {
    return RATE_CARDS.flipkart.shipping[zone];
  }

  if (input.marketplace === "meesho") {
    return RATE_CARDS.meesho.shipping[zone];
  }

  return RATE_CARDS.d2c.shipping[zone];
}

export function calculateMarketplaceProfit(
  input: CalculatorInput
): CalculatorResult {
  // --------------------------------
  // 1. Volumetric Weight
  // --------------------------------

  const volumetricWeightGrams =
    (input.lengthCm *
      input.widthCm *
      input.heightCm) /
    RATE_CARDS.volumetricDivisor *
    1000;

  const billableWeightGrams = Math.max(
    input.weightGrams,
    volumetricWeightGrams
  );

  // --------------------------------
  // 2. Commission
  // --------------------------------

  const commissionRate = getCommissionRate(
    input.marketplace,
    input.category
  );

  const commissionFee =
    input.sellingPrice * commissionRate;

  // --------------------------------
  // 3. Closing Fee
  // --------------------------------

  const closingFee = getClosingFee(
    input.marketplace,
    input.sellingPrice
  );

  // --------------------------------
  // 4. Shipping
  // --------------------------------

  const shippingFee = getShippingFee(input);

  // --------------------------------
  // 5. COD
  // --------------------------------

  let codFee = 0;

  if (
    input.paymentType === "cod" &&
    input.marketplace === "d2c"
  ) {
    codFee = Math.max(
      RATE_CARDS.d2c.codFlat,
      input.sellingPrice *
        RATE_CARDS.d2c.codPercent
    );
  }

  // --------------------------------
  // 6. GST
  // --------------------------------

  const feeBeforeGst =
    commissionFee +
    closingFee +
    shippingFee +
    codFee;

  const gstOnFees =
    feeBeforeGst *
    RATE_CARDS.gstRate;

  // --------------------------------
  // 7. RTO Risk
  // --------------------------------

  let rtoCost = 0;

  if (input.includeRtoRisk) {
    rtoCost =
      shippingFee *
      1.5 *
      (input.rtoRatePct / 100);
  }

  // --------------------------------
  // 8. Platform Fees
  // --------------------------------

  const totalPlatformFees =
    commissionFee +
    closingFee +
    shippingFee +
    codFee +
    gstOnFees;

  // --------------------------------
  // 9. Total Cost
  // --------------------------------

  const totalCost =
    input.productCost +
    input.packagingCost +
    totalPlatformFees +
    rtoCost;

  // --------------------------------
  // 10. Profit
  // --------------------------------

  const trueProfit =
    input.sellingPrice -
    totalCost;

  const profitMarginPct =
    input.sellingPrice > 0
      ? (trueProfit /
          input.sellingPrice) *
        100
      : 0;

  // --------------------------------
  // 11. ROI
  // --------------------------------

  const investment =
    input.productCost +
    input.packagingCost;

  const roiPct =
    investment > 0
      ? (trueProfit / investment) *
        100
      : 0;

  // --------------------------------
  // 12. Break-even
  // --------------------------------

  const variableRate =
    commissionRate +
    RATE_CARDS.gstRate *
      commissionRate;

  const breakEvenPrice =
    (input.productCost +
      input.packagingCost +
      shippingFee +
      closingFee +
      codFee +
      rtoCost) /
    (1 - variableRate);

  // --------------------------------
  // 13. Net Payout
  // --------------------------------

  const netPayout =
    input.sellingPrice -
    totalPlatformFees;

  return {
    sellingPrice: round(input.sellingPrice),

    actualWeightGrams:
      round(input.weightGrams),

    volumetricWeightGrams:
      round(volumetricWeightGrams),

    billableWeightGrams:
      round(billableWeightGrams),

    totalPlatformFees:
      round(totalPlatformFees),

    totalCost:
      round(totalCost),

    netPayout:
      round(netPayout),

    trueProfit:
      round(trueProfit),

    profitMarginPct:
      round(profitMarginPct),

    roiPct:
      round(roiPct),

    breakEvenPrice:
      round(breakEvenPrice),

    breakdown: {
      commissionFee:
        round(commissionFee),

      closingFee:
        round(closingFee),

      shippingFee:
        round(shippingFee),

      codFee:
        round(codFee),

      gstOnFees:
        round(gstOnFees),

      rtoCost:
        round(rtoCost),

      packagingCost:
        round(input.packagingCost),
    },
  };
}