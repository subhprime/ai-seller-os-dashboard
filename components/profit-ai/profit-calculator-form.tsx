"use client";

import { useMemo, useState } from "react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

type Marketplace = "amazon" | "flipkart" | "meesho" | "d2c";
type Zone = "local" | "regional" | "national";
type Fulfillment = "fba" | "easy_ship" | "self_ship" | "fbf" | "non_fbf" | "meesho";
type PaymentType = "prepaid" | "cod";

const INR = (value: number) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export function ProfitCalculatorForm() {
  const [marketplace, setMarketplace] =
    useState<Marketplace>("meesho");

  const [sellingPrice, setSellingPrice] = useState("");
  const [costPrice, setCostPrice] = useState("");
  const [packaging, setPackaging] = useState("0");
  const [weight, setWeight] = useState("");

  const [length, setLength] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");

  const [category, setCategory] = useState("Home & Kitchen");
  const [zone, setZone] = useState<Zone>("local");

  const [fulfillment, setFulfillment] =
    useState<Fulfillment>("meesho");

  const [paymentType, setPaymentType] =
    useState<PaymentType>("prepaid");

  const [includeRto, setIncludeRto] = useState(false);
  const [rtoRate, setRtoRate] = useState("10");

  const [codCharges, setCodCharges] = useState("35");

  const [calculated, setCalculated] = useState(false);

  const result = useMemo(() => {
    const price = Number(sellingPrice);
    const cogs = Number(costPrice) || 0;
    const pack = Number(packaging) || 0;
    const weightGrams = Number(weight) || 0;

    if (price <= 0 || weightGrams <= 0) {
      return null;
    }

    /*
     * ---------------------------------------------------------
     * 1. VOLUMETRIC WEIGHT
     * ---------------------------------------------------------
     */

    const l = Number(length) || 0;
    const w = Number(width) || 0;
    const h = Number(height) || 0;

    const volumetricKg =
      l > 0 && w > 0 && h > 0
        ? (l * w * h) / 5000
        : 0;

    const actualKg = weightGrams / 1000;

    const billableKg = Math.max(actualKg, volumetricKg);

    const billable500gSlabs = Math.max(
      1,
      Math.ceil((billableKg * 1000) / 500)
    );

    /*
     * ---------------------------------------------------------
     * 2. SHIPPING
     * ---------------------------------------------------------
     */

    const zoneMultiplier =
      zone === "local"
        ? 1
        : zone === "regional"
        ? 1.25
        : 1.6;

    let shippingFee = 0;

    if (marketplace === "amazon") {
      const base =
        fulfillment === "fba"
          ? 45
          : fulfillment === "easy_ship"
          ? 40
          : 35;

      const extra = 25;

      shippingFee =
        (base + (billable500gSlabs - 1) * extra) *
        zoneMultiplier;
    }

    if (marketplace === "flipkart") {
      const base =
        fulfillment === "fbf"
          ? 44
          : 40;

      const extra = 28;

      shippingFee =
        (base + (billable500gSlabs - 1) * extra) *
        zoneMultiplier;
    }

    if (marketplace === "meesho") {
      const base = 45;
      const extra = 25;

      shippingFee =
        (base + (billable500gSlabs - 1) * extra) *
        zoneMultiplier;
    }

    /*
     * D2C / SHIPROCKET STYLE
     */

    if (marketplace === "d2c") {
      const base =
        zone === "local"
          ? 40
          : zone === "regional"
          ? 55
          : 70;

      const extra = 30;

      shippingFee =
        (base + (billable500gSlabs - 1) * extra) *
        zoneMultiplier;
    }

    /*
     * ---------------------------------------------------------
     * 3. MARKETPLACE COMMISSION
     * ---------------------------------------------------------
     */

    let commissionRate = 0;

    if (marketplace === "amazon") {
      /*
       * IMPORTANT:
       * Keep these rates configurable.
       * Marketplace fees can change by category.
       */

      if (category === "Home & Kitchen") {
        commissionRate = 0.09;
      } else if (category === "Electronics") {
        commissionRate = 0.08;
      } else if (category === "Fashion") {
        commissionRate = 0.15;
      } else {
        commissionRate = 0.10;
      }
    }

    if (marketplace === "flipkart") {
      if (category === "Fashion") {
        commissionRate = 0.15;
      } else if (category === "Electronics") {
        commissionRate = 0.10;
      } else {
        commissionRate = 0.09;
      }
    }

    if (marketplace === "meesho") {
      commissionRate = 0;
    }

    if (marketplace === "d2c") {
      commissionRate = 0.02;
    }

    const commission = price * commissionRate;

    /*
     * ---------------------------------------------------------
     * 4. FIXED / CLOSING FEE
     * ---------------------------------------------------------
     */

    let fixedFee = 0;

    if (marketplace === "amazon") {
      if (price <= 250) fixedFee = 5;
      else if (price <= 500) fixedFee = 9;
      else if (price <= 1000) fixedFee = 30;
      else fixedFee = 61;
    }

    if (marketplace === "flipkart") {
      if (price <= 500) fixedFee = 12;
      else fixedFee = 24;
    }

    /*
     * Meesho = 0
     * D2C = 0
     */

    /*
     * ---------------------------------------------------------
     * 5. COD
     * ---------------------------------------------------------
     */

    const codFee =
      paymentType === "cod"
        ? Math.max(Number(codCharges) || 35, price * 0.018)
        : 0;

    /*
     * ---------------------------------------------------------
     * 6. GST ON PLATFORM / SHIPPING FEES
     * ---------------------------------------------------------
     */

    const feeBeforeGST =
      shippingFee +
      commission +
      fixedFee +
      codFee;

    const gstOnFees = feeBeforeGST * 0.18;

    /*
     * ---------------------------------------------------------
     * 7. RTO RISK BUFFER
     * ---------------------------------------------------------
     */

    const rtoRisk =
      includeRto
        ? shippingFee * (Number(rtoRate) / 100)
        : 0;

    /*
     * ---------------------------------------------------------
     * 8. TOTAL PLATFORM COST
     * ---------------------------------------------------------
     */

    const totalPlatformFees =
      feeBeforeGST +
      gstOnFees +
      rtoRisk;

    /*
     * ---------------------------------------------------------
     * 9. TRUE PROFIT
     * ---------------------------------------------------------
     */

    const totalCost =
      cogs +
      pack +
      totalPlatformFees;

    const profit = price - totalCost;

    const margin =
      price > 0
        ? (profit / price) * 100
        : 0;

    const netPayout =
      price -
      totalPlatformFees;

    /*
     * ---------------------------------------------------------
     * 10. BREAK EVEN
     * ---------------------------------------------------------
     */

    const breakEven =
      cogs +
      pack +
      totalPlatformFees;

    return {
      price,
      cogs,
      packaging: pack,

      actualWeightGrams: weightGrams,
      volumetricWeightGrams: volumetricKg * 1000,
      billableWeightGrams: billableKg * 1000,

      shippingFee,
      commission,
      commissionRate,
      fixedFee,
      codFee,
      gstOnFees,
      rtoRisk,

      totalPlatformFees,
      totalCost,

      netPayout,
      profit,
      margin,

      breakEven,
    };
  }, [
    sellingPrice,
    costPrice,
    packaging,
    weight,
    length,
    width,
    height,
    category,
    zone,
    marketplace,
    fulfillment,
    paymentType,
    includeRto,
    rtoRate,
    codCharges,
  ]);

  const handleCalculate = () => {
    setCalculated(true);
  };

  const resetCalculator = () => {
    setSellingPrice("");
    setCostPrice("");
    setPackaging("0");
    setWeight("");
    setLength("");
    setWidth("");
    setHeight("");
    setCalculated(false);
  };

  const showResult =
    calculated && result !== null;

  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle className="text-2xl">
          Universal Profit Calculator
        </CardTitle>

        <p className="text-sm text-muted-foreground">
          Calculate marketplace fees, shipping and true profit.
        </p>
      </CardHeader>

      <CardContent className="space-y-6">

        {/* MARKETPLACE */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Marketplace
          </label>

          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">

            {[
              ["amazon", "Amazon"],
              ["flipkart", "Flipkart"],
              ["meesho", "Meesho"],
              ["d2c", "D2C / Shiprocket"],
            ].map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setMarketplace(value as Marketplace);

                  if (value === "amazon") {
                    setFulfillment("easy_ship");
                  }

                  if (value === "flipkart") {
                    setFulfillment("fbf");
                  }

                  if (value === "meesho") {
                    setFulfillment("meesho");
                  }

                  if (value === "d2c") {
                    setFulfillment("self_ship");
                  }
                }}
                className={`rounded-xl border px-3 py-3 text-sm font-medium transition ${
                  marketplace === value
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background hover:bg-muted"
                }`}
              >
                {label}
              </button>
            ))}

          </div>
        </div>

        {/* SELLING PRICE */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Selling Price *
          </label>

          <input
            type="number"
            min="0"
            value={sellingPrice}
            onChange={(e) => {
              setSellingPrice(e.target.value);
              setCalculated(false);
            }}
            placeholder="Enter selling price"
            className="w-full rounded-xl border p-3"
          />
        </div>

        {/* COGS */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Product Cost / COGS (₹)
          </label>

          <input
            type="number"
            min="0"
            value={costPrice}
            onChange={(e) => {
              setCostPrice(e.target.value);
              setCalculated(false);
            }}
            placeholder="Enter product cost"
            className="w-full rounded-xl border p-3"
          />
        </div>

        {/* CATEGORY */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Category *
          </label>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border bg-background p-3"
          >
            <option>Home & Kitchen</option>
            <option>Fashion</option>
            <option>Electronics</option>
            <option>Beauty</option>
            <option>Pet Supplies</option>
            <option>Sports</option>
            <option>Automotive</option>
            <option>Other</option>
          </select>
        </div>

        {/* WEIGHT */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Weight (grams) *
          </label>

          <input
            type="number"
            min="0"
            value={weight}
            onChange={(e) => {
              setWeight(e.target.value);
              setCalculated(false);
            }}
            placeholder="Enter weight"
            className="w-full rounded-xl border p-3"
          />
        </div>

        {/* DIMENSIONS */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Package Dimensions (cm)
          </label>

          <div className="grid grid-cols-3 gap-2">

            <input
              type="number"
              min="0"
              value={length}
              onChange={(e) => setLength(e.target.value)}
              placeholder="Length"
              className="rounded-xl border p-3"
            />

            <input
              type="number"
              min="0"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              placeholder="Width"
              className="rounded-xl border p-3"
            />

            <input
              type="number"
              min="0"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder="Height"
              className="rounded-xl border p-3"
            />

          </div>
        </div>

        {/* ZONE */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Shipping Zone
          </label>

          <select
            value={zone}
            onChange={(e) =>
              setZone(e.target.value as Zone)
            }
            className="w-full rounded-xl border bg-background p-3"
          >
            <option value="local">Local</option>
            <option value="regional">Regional</option>
            <option value="national">National</option>
          </select>
        </div>

        {/* FULFILLMENT */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Fulfillment Type
          </label>

          <select
            value={fulfillment}
            onChange={(e) =>
              setFulfillment(e.target.value as Fulfillment)
            }
            className="w-full rounded-xl border bg-background p-3"
          >

            {marketplace === "amazon" && (
              <>
                <option value="fba">Amazon FBA</option>
                <option value="easy_ship">
                  Amazon Easy Ship
                </option>
                <option value="self_ship">
                  Amazon Self Ship
                </option>
              </>
            )}

            {marketplace === "flipkart" && (
              <>
                <option value="fbf">
                  Flipkart FBF
                </option>
                <option value="non_fbf">
                  Flipkart Non-FBF
                </option>
              </>
            )}

            {marketplace === "meesho" && (
              <option value="meesho">
                Meesho Logistics
              </option>
            )}

            {marketplace === "d2c" && (
              <option value="self_ship">
                Shiprocket / D2C
              </option>
            )}

          </select>
        </div>

        {/* PAYMENT */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Payment Type
          </label>

          <div className="flex gap-3">

            <button
              type="button"
              onClick={() => setPaymentType("prepaid")}
              className={`rounded-xl border px-5 py-3 ${
                paymentType === "prepaid"
                  ? "border-primary bg-primary text-primary-foreground"
                  : ""
              }`}
            >
              Prepaid
            </button>

            <button
              type="button"
              onClick={() => setPaymentType("cod")}
              className={`rounded-xl border px-5 py-3 ${
                paymentType === "cod"
                  ? "border-primary bg-primary text-primary-foreground"
                  : ""
              }`}
            >
              COD
            </button>

          </div>
        </div>

        {/* COD CHARGES */}

        {paymentType === "cod" && (
          <div>
            <label className="mb-2 block text-sm font-medium">
              COD Minimum Charge (₹)
            </label>

            <input
              type="number"
              value={codCharges}
              onChange={(e) =>
                setCodCharges(e.target.value)
              }
              className="w-full rounded-xl border p-3"
            />
          </div>
        )}

        {/* PACKAGING */}

        <div>
          <label className="mb-2 block text-sm font-medium">
            Packaging Cost (₹)
          </label>

          <input
            type="number"
            min="0"
            value={packaging}
            onChange={(e) =>
              setPackaging(e.target.value)
            }
            className="w-full rounded-xl border p-3"
          />
        </div>

        {/* RTO */}

        <div className="rounded-xl bg-muted p-4">

          <div className="flex items-center justify-between">

            <div>
              <p className="font-medium">
                Include RTO Risk
              </p>

              <p className="text-sm text-muted-foreground">
                Add expected RTO loss to true profit.
              </p>
            </div>

            <input
              type="checkbox"
              checked={includeRto}
              onChange={(e) =>
                setIncludeRto(e.target.checked)
              }
              className="h-5 w-5"
            />

          </div>

          {includeRto && (
            <div className="mt-3">

              <label className="mb-2 block text-sm">
                Expected RTO Rate (%)
              </label>

              <input
                type="number"
                min="0"
                max="100"
                value={rtoRate}
                onChange={(e) =>
                  setRtoRate(e.target.value)
                }
                className="w-full rounded-xl border p-3"
              />

            </div>
          )}

        </div>

        {/* ACTIONS */}

        <div className="flex gap-2">

          <Button
            type="button"
            onClick={handleCalculate}
            className="flex-1"
          >
            Calculate Profit
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={resetCalculator}
          >
            Reset
          </Button>

        </div>

        {/* RESULT */}

        {showResult && result && (
          <div className="space-y-4">

            {/* TOP CARDS */}

            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

              <div className="rounded-xl bg-muted p-4">
                <p className="text-xs text-muted-foreground">
                  Net Payout
                </p>

                <p className="mt-1 text-xl font-bold">
                  {INR(result.netPayout)}
                </p>
              </div>

              <div className="rounded-xl bg-muted p-4">
                <p className="text-xs text-muted-foreground">
                  Total Fees
                </p>

                <p className="mt-1 text-xl font-bold">
                  {INR(result.totalPlatformFees)}
                </p>
              </div>

              <div className="rounded-xl bg-muted p-4">
                <p className="text-xs text-muted-foreground">
                  True Profit
                </p>

                <p
                  className={`mt-1 text-xl font-bold ${
                    result.profit >= 0
                      ? "text-emerald-600"
                      : "text-red-600"
                  }`}
                >
                  {INR(result.profit)}
                </p>
              </div>

              <div className="rounded-xl bg-muted p-4">
                <p className="text-xs text-muted-foreground">
                  Profit %
                </p>

                <p
                  className={`mt-1 text-xl font-bold ${
                    result.margin >= 0
                      ? "text-emerald-600"
                      : "text-red-600"
                  }`}
                >
                  {result.margin.toFixed(2)}%
                </p>
              </div>

            </div>

            {/* BREAKDOWN */}

            <div className="rounded-2xl border p-5">

              <h3 className="mb-4 text-lg font-semibold">
                Detailed Breakdown
              </h3>

              <div className="space-y-3">

                <Row
                  label="Selling Price"
                  value={INR(result.price)}
                />

                <Row
                  label="Product Cost / COGS"
                  value={INR(result.cogs)}
                />

                <Row
                  label="Packaging Cost"
                  value={INR(result.packaging)}
                />

                <Row
                  label="Shipping Fee"
                  value={INR(result.shippingFee)}
                />

                <Row
                  label={`Commission (${(
                    result.commissionRate * 100
                  ).toFixed(2)}%)`}
                  value={INR(result.commission)}
                />

                <Row
                  label="Fixed / Closing Fee"
                  value={INR(result.fixedFee)}
                />

                <Row
                  label="COD Charges"
                  value={INR(result.codFee)}
                />

                <Row
                  label="GST on Fees"
                  value={INR(result.gstOnFees)}
                />

                {includeRto && (
                  <Row
                    label="RTO Risk Buffer"
                    value={INR(result.rtoRisk)}
                  />
                )}

                <div className="my-2 border-t" />

                <Row
                  label="Total Platform Fees"
                  value={INR(result.totalPlatformFees)}
                  bold
                />

                <Row
                  label="Total Cost"
                  value={INR(result.totalCost)}
                  bold
                />

                <Row
                  label="Break-even Price"
                  value={INR(result.breakEven)}
                  bold
                />

                <div className="my-2 border-t" />

                <Row
                  label="TRUE PROFIT"
                  value={INR(result.profit)}
                  bold
                  highlight={result.profit >= 0}
                />

              </div>
            </div>

            {/* WEIGHT */}

            <div className="rounded-2xl border p-5">

              <h3 className="mb-4 text-lg font-semibold">
                Shipping Weight Analysis
              </h3>

              <div className="grid grid-cols-3 gap-3">

                <Stat
                  label="Actual Weight"
                  value={`${result.actualWeightGrams.toFixed(
                    0
                  )} g`}
                />

                <Stat
                  label="Volumetric Weight"
                  value={`${result.volumetricWeightGrams.toFixed(
                    0
                  )} g`}
                />

                <Stat
                  label="Billable Weight"
                  value={`${result.billableWeightGrams.toFixed(
                    0
                  )} g`}
                />

              </div>

            </div>

          </div>
        )}

      </CardContent>
    </Card>
  );
}

function Row({
  label,
  value,
  bold = false,
  highlight = false,
}: {
  label: string;
  value: string;
  bold?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between ${
        bold ? "font-semibold" : ""
      }`}
    >
      <span>{label}</span>

      <span
        className={
          highlight
            ? "text-emerald-600"
            : ""
        }
      >
        {value}
      </span>
    </div>
  );
}

function Stat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-muted p-4">
      <p className="text-xs text-muted-foreground">
        {label}
      </p>

      <p className="mt-1 font-semibold">
        {value}
      </p>
    </div>
  );
}

export default ProfitCalculatorForm;