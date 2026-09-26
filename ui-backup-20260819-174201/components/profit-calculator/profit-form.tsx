"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

import type {
  Marketplace,
  PaymentType,
  ShippingZone,
  FulfillmentType,
} from "@/lib/calculator/types";

export type CalculatorFormData = {
  marketplace: Marketplace;
  sellingPrice: number;
  costPrice: number;
  packagingCost: number;
  category: string;
  weightGrams: number;
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  shippingZone: ShippingZone;
  fulfillmentType: FulfillmentType;
  paymentType: PaymentType;
  includeRto: boolean;
  rtoRate: number;
};

type ProfitFormProps = {
  onCalculate: (data: CalculatorFormData) => void;
};

const categories = [
  "Home & Kitchen",
  "Clothing & Apparel",
  "Footwear",
  "Fashion Accessories",
  "Jewellery & Watches",
  "Bags & Luggage",
  "Electronics",
  "Mobiles & Smartphones",
  "Laptops & Computers",
  "Large Appliances",
  "Small Appliances",
  "Consumer Electronics",
  "Cameras & Photography",
  "Audio & Headphones",
  "Furniture & Decor",
  "Tools & Hardware",
  "Garden & Outdoors",
  "Beauty & Skincare",
  "Health & Wellness",
  "Personal Care",
  "Baby Products",
  "Grocery & Staples",
  "Pet Supplies",
  "Sports & Fitness",
  "Toys & Games",
  "Books & Stationery",
  "Automotive Accessories",
];

const marketplaceOptions: {
  id: Marketplace;
  name: string;
  description: string;
}[] = [
  {
    id: "amazon",
    name: "Amazon",
    description: "FBA / Easy Ship / Self Ship",
  },
  {
    id: "flipkart",
    name: "Flipkart",
    description: "FBF / Non-FBF",
  },
  {
    id: "meesho",
    name: "Meesho",
    description: "Meesho Logistics",
  },
  {
    id: "d2c",
    name: "D2C / Shiprocket",
    description: "Courier & Shipping",
  },
];

export default function ProfitForm({
  onCalculate,
}: ProfitFormProps) {
  const [marketplace, setMarketplace] =
    useState<Marketplace>("flipkart");

  const [sellingPrice, setSellingPrice] =
    useState(299);

  const [costPrice, setCostPrice] =
    useState(100);

  const [category, setCategory] =
    useState("Home & Kitchen");

  const [weightGrams, setWeightGrams] =
    useState(450);

  const [lengthCm, setLengthCm] =
    useState(20);

  const [widthCm, setWidthCm] =
    useState(20);

  const [heightCm, setHeightCm] =
    useState(5);

  const [shippingZone, setShippingZone] =
    useState<ShippingZone>("local");

  const [fulfillmentType, setFulfillmentType] =
    useState<FulfillmentType>("fbf");

  const [paymentType, setPaymentType] =
    useState<PaymentType>("prepaid");

  const [packagingCost, setPackagingCost] =
    useState(8);

  const [includeRto, setIncludeRto] =
    useState(false);

  const [rtoRate, setRtoRate] =
    useState(10);

  const changeMarketplace = (
    value: Marketplace
  ) => {
    setMarketplace(value);

    if (value === "amazon") {
      setFulfillmentType("fba");
    } else if (value === "flipkart") {
      setFulfillmentType("fbf");
    } else if (value === "meesho") {
      setFulfillmentType("valmo");
    } else {
      setFulfillmentType("shiprocket");
    }
  };

  const handleCalculate = () => {
    const formData: CalculatorFormData = {
      marketplace,
      sellingPrice,
      costPrice,
      packagingCost,
      category,
      weightGrams,
      lengthCm,
      widthCm,
      heightCm,
      shippingZone,
      fulfillmentType,
      paymentType,
      includeRto,
      rtoRate,
    };

    onCalculate(formData);
  };

  const handleReset = () => {
    setSellingPrice(299);
    setCostPrice(100);
    setCategory("Home & Kitchen");
    setWeightGrams(450);
    setLengthCm(20);
    setWidthCm(20);
    setHeightCm(5);
    setShippingZone("local");
    setPaymentType("prepaid");
    setPackagingCost(8);
    setIncludeRto(false);
    setRtoRate(10);

    if (marketplace === "amazon") {
      setFulfillmentType("fba");
    } else if (marketplace === "flipkart") {
      setFulfillmentType("fbf");
    } else if (marketplace === "meesho") {
      setFulfillmentType("valmo");
    } else {
      setFulfillmentType("shiprocket");
    }
  };

  return (
    <div className="space-y-5">

      {/* Marketplace */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Marketplace
        </label>

        <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
          {marketplaceOptions.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                changeMarketplace(item.id)
              }
              className={`rounded-xl border p-3 text-left transition ${
                marketplace === item.id
                  ? "border-primary bg-primary text-primary-foreground"
                  : "bg-background hover:bg-muted"
              }`}
            >
              <div className="text-sm font-semibold">
                {item.name}
              </div>

              <div
                className={`mt-1 text-[11px] ${
                  marketplace === item.id
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground"
                }`}
              >
                {item.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Selling Price */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Selling Price *
        </label>

        <div className="flex overflow-hidden rounded-xl border">
          <span className="flex items-center bg-muted px-4">
            ₹
          </span>

          <input
            type="number"
            min="0"
            value={sellingPrice}
            onChange={(e) =>
              setSellingPrice(
                Number(e.target.value)
              )
            }
            className="w-full p-3 outline-none"
            placeholder="Enter selling price"
          />
        </div>
      </div>

      {/* Product Cost */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Product Cost / COGS (₹)
        </label>

        <input
          type="number"
          min="0"
          value={costPrice}
          onChange={(e) =>
            setCostPrice(
              Number(e.target.value)
            )
          }
          className="w-full rounded-xl border p-3"
          placeholder="Enter product cost"
        />
      </div>

      {/* Category */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Category *
        </label>

        <select
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
          className="w-full rounded-xl border bg-background p-3"
        >
          <option value="">
            Select Category
          </option>

          {categories.map((item) => (
            <option
              key={item}
              value={item}
            >
              {item}
            </option>
          ))}
        </select>
      </div>

      {/* Weight */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Weight (grams) *
        </label>

        <input
          type="number"
          min="0"
          value={weightGrams}
          onChange={(e) =>
            setWeightGrams(
              Number(e.target.value)
            )
          }
          className="w-full rounded-xl border p-3"
          placeholder="Enter weight"
        />
      </div>

      {/* Dimensions */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Package Dimensions (cm)
        </label>

        <div className="grid grid-cols-3 gap-2">

          <input
            type="number"
            min="0"
            value={lengthCm}
            onChange={(e) =>
              setLengthCm(
                Number(e.target.value)
              )
            }
            className="rounded-xl border p-3"
            placeholder="Length"
          />

          <input
            type="number"
            min="0"
            value={widthCm}
            onChange={(e) =>
              setWidthCm(
                Number(e.target.value)
              )
            }
            className="rounded-xl border p-3"
            placeholder="Width"
          />

          <input
            type="number"
            min="0"
            value={heightCm}
            onChange={(e) =>
              setHeightCm(
                Number(e.target.value)
              )
            }
            className="rounded-xl border p-3"
            placeholder="Height"
          />

        </div>

        <p className="mt-1 text-xs text-muted-foreground">
          Used for volumetric-weight calculation.
        </p>
      </div>

      {/* Shipping Zone */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Shipping Zone *
        </label>

        <select
          value={shippingZone}
          onChange={(e) =>
            setShippingZone(
              e.target.value as ShippingZone
            )
          }
          className="w-full rounded-xl border bg-background p-3"
        >
          <option value="local">
            Local
          </option>

          <option value="regional">
            Regional
          </option>

          <option value="national">
            National
          </option>
        </select>
      </div>

      {/* Fulfillment */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Fulfillment Type
        </label>

        <select
          value={fulfillmentType}
          onChange={(e) =>
            setFulfillmentType(
              e.target.value as FulfillmentType
            )
          }
          className="w-full rounded-xl border bg-background p-3"
        >
          {marketplace === "amazon" && (
            <>
              <option value="fba">
                Amazon FBA
              </option>

              <option value="easy-ship">
                Amazon Easy Ship
              </option>

              <option value="self-ship">
                Amazon Self Ship
              </option>
            </>
          )}

          {marketplace === "flipkart" && (
            <>
              <option value="fbf">
                Flipkart FBF
              </option>

              <option value="non-fbf">
                Flipkart Non-FBF
              </option>
            </>
          )}

          {marketplace === "meesho" && (
            <option value="valmo">
              Meesho Logistics (Valmo)
            </option>
          )}

          {marketplace === "d2c" && (
            <option value="shiprocket">
              Shiprocket / Courier
            </option>
          )}
        </select>
      </div>

      {/* Payment Type */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Payment Type
        </label>

        <div className="grid grid-cols-2 gap-2">

          <button
            type="button"
            onClick={() =>
              setPaymentType("prepaid")
            }
            className={`rounded-xl border p-3 ${
              paymentType === "prepaid"
                ? "bg-primary text-primary-foreground"
                : ""
            }`}
          >
            Prepaid
          </button>

          <button
            type="button"
            onClick={() =>
              setPaymentType("cod")
            }
            className={`rounded-xl border p-3 ${
              paymentType === "cod"
                ? "bg-primary text-primary-foreground"
                : ""
            }`}
          >
            COD
          </button>

        </div>
      </div>

      {/* Packaging Cost */}
      <div>
        <label className="mb-2 block text-sm font-medium">
          Packaging Cost (₹)
        </label>

        <input
          type="number"
          min="0"
          value={packagingCost}
          onChange={(e) =>
            setPackagingCost(
              Number(e.target.value)
            )
          }
          className="w-full rounded-xl border p-3"
          placeholder="e.g. 10"
        />
      </div>

      {/* RTO Risk */}
      <div className="rounded-xl border bg-muted/40 p-4">

        <div className="flex items-center justify-between">

          <div>
            <div className="font-medium">
              Include RTO Risk
            </div>

            <div className="text-xs text-muted-foreground">
              Add expected RTO loss to true profit.
            </div>
          </div>

          <input
            type="checkbox"
            checked={includeRto}
            onChange={(e) =>
              setIncludeRto(
                e.target.checked
              )
            }
            className="h-5 w-5"
          />

        </div>

        {includeRto && (
          <div className="mt-3">

            <label className="mb-2 block text-xs font-medium">
              Expected RTO Rate (%)
            </label>

            <input
              type="number"
              min="0"
              max="100"
              value={rtoRate}
              onChange={(e) =>
                setRtoRate(
                  Number(e.target.value)
                )
              }
              className="w-full rounded-xl border bg-background p-3"
            />

          </div>
        )}

      </div>

      {/* Buttons */}
      <div className="grid grid-cols-[1fr_auto] gap-2">

        <Button
          type="button"
          className="w-full"
          onClick={handleCalculate}
        >
          Calculate True Profit
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
        >
          Reset
        </Button>

      </div>

    </div>
  );
}