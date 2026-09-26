"use client";

interface ProfitChartProps {
  sellingPrice?: number;
  totalCost?: number;
  netProfit?: number;
}

export function ProfitChart({
  sellingPrice = 0,
  totalCost = 0,
  netProfit = 0,
}: ProfitChartProps) {
  const safeSellingPrice = Math.max(sellingPrice, 0);
  const safeCost = Math.max(totalCost, 0);
  const safeProfit = Math.max(netProfit, 0);

  const maxValue = Math.max(
    safeSellingPrice,
    safeCost,
    safeProfit,
    1
  );

  const getWidth = (value: number) =>
    `${Math.min((value / maxValue) * 100, 100)}%`;

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-lg font-semibold">
          Profit Breakdown
        </h2>

        <p className="text-sm text-muted-foreground">
          Visual comparison of your selling price,
          total cost and profit.
        </p>
      </div>

      <div className="space-y-5">
        {/* Selling Price */}

        <ChartRow
          label="Selling Price"
          value={safeSellingPrice}
          width={getWidth(safeSellingPrice)}
          type="selling"
        />

        {/* Total Cost */}

        <ChartRow
          label="Total Cost"
          value={safeCost}
          width={getWidth(safeCost)}
          type="cost"
        />

        {/* Profit */}

        <ChartRow
          label="Net Profit"
          value={safeProfit}
          width={getWidth(safeProfit)}
          type="profit"
        />
      </div>

      {sellingPrice > 0 && (
        <div className="mt-6 rounded-xl bg-muted/50 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Cost
            </span>

            <span className="font-semibold">
              ₹{safeCost.toFixed(2)}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Profit
            </span>

            <span className="font-semibold text-emerald-600">
              ₹{safeProfit.toFixed(2)}
            </span>
          </div>

          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">
              Selling Price
            </span>

            <span className="font-semibold">
              ₹{safeSellingPrice.toFixed(2)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function ChartRow({
  label,
  value,
  width,
  type,
}: {
  label: string;
  value: number;
  width: string;
  type: "selling" | "cost" | "profit";
}) {
  const barClass =
    type === "profit"
      ? "bg-emerald-500"
      : type === "cost"
        ? "bg-orange-500"
        : "bg-primary";

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-medium">
          {label}
        </span>

        <span className="text-sm font-semibold">
          ₹{value.toFixed(2)}
        </span>
      </div>

      <div className="h-3 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barClass}`}
          style={{ width }}
        />
      </div>
    </div>
  );
}

export default ProfitChart;