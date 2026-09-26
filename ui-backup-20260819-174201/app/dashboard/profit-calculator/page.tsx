"use client";
import {
  MARKETPLACE_RATES,
  GST_RATE,
  COD_RATE,
  MIN_COD_FEE,
  RTO_MULTIPLIER,
} from "@/components/profit-calculator/fee-rates";
import { useState } from "react";

import ProfitCalculatorForm, {
  type CalculatorFormData,
} from "@/components/profit-calculator/profit-form";

import FeeBreakdown, {
  type FeeBreakdownData,
} from "@/components/profit-calculator/fee-breakdown";

import ProfitResults, {
  type ProfitResultsData,
} from "@/components/profit-calculator/profit-results";

import ProfitChart from "@/components/profit-calculator/profit-chart";

type CalculationState = {
  fees: FeeBreakdownData;
  results: ProfitResultsData;
};

function calculateProfit(
  data: CalculatorFormData
): CalculationState {
  const {
    marketplace,
    sellingPrice,
    costPrice,
    packagingCost,
    weightGrams,
    lengthCm,
    widthCm,
    heightCm,
    shippingZone,
    paymentType,
    includeRto,
    rtoRate,
  } = data;

  // 1. Volumetric Weight
  const volumetricWeight =
    lengthCm > 0 &&
    widthCm > 0 &&
    heightCm > 0
      ? (lengthCm * widthCm * heightCm) / 5
      : 0;

  const billableWeight = Math.max(
    weightGrams,
    volumetricWeight
  );

  // 2. Shipping
  const shippingBase =
    shippingZone === "local"
      ? 45
      : shippingZone === "regional"
        ? 55
        : 70;

  const weightMultiplier = Math.max(
    1,
    Math.ceil(billableWeight / 500)
  );

  let shippingFee =
    shippingBase * weightMultiplier;

  if (marketplace === "d2c") {
    shippingFee =
      shippingZone === "local"
        ? 40 * weightMultiplier
        : shippingZone === "regional"
          ? 55 * weightMultiplier
          : 75 * weightMultiplier;
  }

  // 3. Commission
  let commissionFee = 0;

  if (marketplace === "amazon") {
    commissionFee = sellingPrice * 0.09;
  }

  if (marketplace === "flipkart") {
    commissionFee = sellingPrice * 0.10;
  }

  if (marketplace === "meesho") {
    commissionFee = 0;
  }

  if (marketplace === "d2c") {
    commissionFee = sellingPrice * 0.02;
  }

  // 4. Closing / Fixed Fee
  let closingFee = 0;

  if (marketplace === "amazon") {
    if (sellingPrice <= 250) {
      closingFee = 5;
    } else if (sellingPrice <= 500) {
      closingFee = 9;
    } else if (sellingPrice <= 1000) {
      closingFee = 30;
    } else {
      closingFee = 61;
    }
  }

  if (marketplace === "flipkart") {
    closingFee =
      sellingPrice <= 500 ? 12 : 24;
  }

  // 5. COD
  let codFee = 0;

  if (paymentType === "cod") {
    codFee = Math.max(
      35,
      sellingPrice * 0.018
    );
  }

  // 6. Storage
  let storageFee = 0;

  if (marketplace === "amazon") {
    storageFee = 0.45;
  }

  // 7. GST
  const feeBeforeGst =
    commissionFee +
    closingFee +
    shippingFee +
    storageFee +
    codFee;

  const gstOnFees =
    feeBeforeGst * 0.18;

  // 8. RTO
  const rtoLoss = includeRto
    ? shippingFee *
      1.5 *
      (rtoRate / 100)
    : 0;

  // 9. Total Platform Fees
  const totalPlatformFees =
    feeBeforeGst +
    gstOnFees +
    rtoLoss;

  // 10. Total Cost
  const totalCost =
    costPrice +
    packagingCost +
    totalPlatformFees;

  // 11. Net Payout
  const netPayout =
    sellingPrice -
    (
      commissionFee +
      closingFee +
      shippingFee +
      storageFee +
      codFee +
      gstOnFees
    );

  // 12. True Profit
  const netProfit =
    sellingPrice - totalCost;

  // 13. Profit Margin
  const profitMarginPct =
    sellingPrice > 0
      ? (netProfit / sellingPrice) * 100
      : 0;

  // 14. ROI
  const roiBase =
    costPrice + packagingCost;

  const roiPct =
    roiBase > 0
      ? (netProfit / roiBase) * 100
      : 0;

  // 15. Break-even
  const breakEvenPrice =
    totalCost;

  return {
    fees: {
      commissionFee:
        Number(commissionFee.toFixed(2)),

      closingFee:
        Number(closingFee.toFixed(2)),

      shippingFee:
        Number(shippingFee.toFixed(2)),

      storageFee:
        Number(storageFee.toFixed(2)),

      codFee:
        Number(codFee.toFixed(2)),

      gstOnFees:
        Number(gstOnFees.toFixed(2)),

      rtoLoss:
        Number(rtoLoss.toFixed(2)),

      totalPlatformFees:
        Number(totalPlatformFees.toFixed(2)),
    },

    results: {
      sellingPrice:
        Number(sellingPrice.toFixed(2)),

      totalCost:
        Number(totalCost.toFixed(2)),

      netPayout:
        Number(netPayout.toFixed(2)),

      netProfit:
        Number(netProfit.toFixed(2)),

      profitMarginPct:
        Number(profitMarginPct.toFixed(2)),

      roiPct:
        Number(roiPct.toFixed(2)),

      breakEvenPrice:
        Number(breakEvenPrice.toFixed(2)),

      isProfitable:
        netProfit > 0,
    },
  };
}

export default function ProfitCalculatorPage() {
  const [calculation, setCalculation] =
    useState<CalculationState | null>(null);

  const handleCalculate = (
    data: CalculatorFormData
  ) => {
    const result =
      calculateProfit(data);

    setCalculation(result);
  };

  return (
    <div className="min-h-screen space-y-8 p-6">

      {/* Header */}
      <div className="rounded-3xl border bg-card p-8 shadow-sm">

        <p className="text-sm font-medium text-primary">
          AI SELLER OS
        </p>

        <h1 className="mt-2 text-3xl font-bold">
          Universal Profit Calculator
        </h1>

        <p className="mt-2 max-w-2xl text-muted-foreground">
          Calculate marketplace fees, shipping,
          COD, RTO risk, true profit and profit
          margin for Amazon, Flipkart, Meesho
          and D2C orders.
        </p>

      </div>

      {/* Main */}
      <div className="grid gap-6 xl:grid-cols-2">

        {/* Calculator */}
        <div className="rounded-3xl border bg-card p-6 shadow-sm">

          <div className="mb-6">
            <h2 className="text-xl font-semibold">
              Calculator
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Enter your product and order details.
            </p>
          </div>

          <ProfitCalculatorForm
            onCalculate={handleCalculate}
          />

        </div>

        {/* Results */}
        <div className="space-y-6">

          <FeeBreakdown
            data={calculation?.fees}
          />

          <ProfitResults
            data={calculation?.results}
          />

          <ProfitChart
            sellingPrice={
              calculation?.results
                .sellingPrice ?? 0
            }
            totalCost={
              calculation?.results
                .totalCost ?? 0
            }
            netProfit={
              calculation?.results
                .netProfit ?? 0
            }
          />

        </div>

      </div>

    </div>
  );
}