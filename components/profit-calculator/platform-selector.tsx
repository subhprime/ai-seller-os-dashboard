"use client";

import type { Marketplace } from "./marketplace-engine";

interface PlatformSelectorProps {
  value: Marketplace;
  onChange: (value: Marketplace) => void;
}

const platforms: {
  value: Marketplace;
  label: string;
  description: string;
}[] = [
  {
    value: "amazon",
    label: "Amazon",
    description: "FBA / Easy Ship / Self Ship",
  },
  {
    value: "flipkart",
    label: "Flipkart",
    description: "FBF / Non-FBF",
  },
  {
    value: "meesho",
    label: "Meesho",
    description: "Meesho Logistics",
  },
  {
    value: "d2c",
    label: "D2C / Shiprocket",
    description: "Courier & shipping",
  },
];

export function PlatformSelector({
  value,
  onChange,
}: PlatformSelectorProps) {
  return (
    <div className="space-y-3">
      <div>
        <h3 className="text-sm font-semibold">
          Marketplace
        </h3>

        <p className="text-xs text-muted-foreground">
          Select where you sell this product
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        {platforms.map((platform) => {
          const active = value === platform.value;

          return (
            <button
              key={platform.value}
              type="button"
              onClick={() => onChange(platform.value)}
              className={[
                "rounded-xl border p-3 text-left transition-all",
                "hover:border-primary/50 hover:bg-muted/50",
                active
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "bg-background",
              ].join(" ")}
            >
              <div className="text-sm font-semibold">
                {platform.label}
              </div>

              <div
                className={[
                  "mt-1 text-[11px]",
                  active
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground",
                ].join(" ")}
              >
                {platform.description}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default PlatformSelector;