"use client";

export interface ProfitResultsData {
  sellingPrice: number;
  totalCost: number;
  netPayout: number;
  netProfit: number;
  profitMarginPct: number;
  roiPct: number;
  breakEvenPrice: number;
  isProfitable: boolean;
}

interface ProfitResultsProps {
  data?: ProfitResultsData;
}

function money(value: number) {
  return `₹${value.toFixed(2)}`;
}

export function ProfitResults({
  data,
}: ProfitResultsProps) {
  if (!data) {
    return (
      <div className="rounded-2xl border bg-card p-5 shadow-sm">
        <h2 className="text-lg font-semibold">
          Profit Summary
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Enter your product details and calculate
          profit to see the results.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Main Profit Card */}

      <div className="rounded-2xl border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">
              True Profit
            </p>

            <p
              className={`mt-1 text-3xl font-bold ${
                data.isProfitable
                  ? "text-emerald-600"
                  : "text-red-600"
              }`}
            >
              {money(data.netProfit)}
            </p>
          </div>

          <div
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              data.isProfitable
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {data.isProfitable
              ? "PROFITABLE"
              : "LOSS"}
          </div>
        </div>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-2 gap-3">
        <StatCard
          label="Net Payout"
          value={money(data.netPayout)}
        />

        <StatCard
          label="Total Cost"
          value={money(data.totalCost)}
        />

        <StatCard
          label="Profit Margin"
          value={`${data.profitMarginPct.toFixed(2)}%`}
        />

        <StatCard
          label="ROI"
          value={`${data.roiPct.toFixed(2)}%`}
        />
      </div>

      {/* Break Even */}

      <div className="rounded-2xl border bg-card p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">
              Break-even Price
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Minimum selling price required to
              recover your calculated costs.
            </p>
          </div>

          <p className="text-xl font-bold">
            {money(data.breakEvenPrice)}
          </p>
        </div>
      </div>

      {/* Selling Price */}

      <div className="rounded-2xl border bg-muted/40 p-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Selling Price
          </span>

          <span className="font-semibold">
            {money(data.sellingPrice)}
          </span>
        </div>

        <div className="mt-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Total Cost
          </span>

          <span className="font-semibold">
            {money(data.totalCost)}
          </span>
        </div>

        <div className="my-3 border-t" />

        <div className="flex items-center justify-between">
          <span className="font-semibold">
            Final Profit
          </span>

          <span
            className={`font-bold ${
              data.isProfitable
                ? "text-emerald-600"
                : "text-red-600"
            }`}
          >
            {money(data.netProfit)}
          </span>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-2xl border bg-card p-4 shadow-sm">
      <p className="text-xs text-muted-foreground">
        {label}
      </p>

      <p className="mt-1 text-lg font-bold">
        {value}
      </p>
    </div>
  );
}

export default ProfitResults;