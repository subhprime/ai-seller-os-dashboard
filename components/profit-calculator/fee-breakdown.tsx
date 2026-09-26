"use client";

export interface FeeBreakdownData {
  commissionFee: number;
  closingFee: number;
  shippingFee: number;
  storageFee: number;
  codFee: number;
  gstOnFees: number;
  rtoLoss: number;
  totalPlatformFees: number;
}

interface FeeBreakdownProps {
  data?: FeeBreakdownData;
}

function money(value: number) {
  return `₹${value.toFixed(2)}`;
}

export function FeeBreakdown({
  data,
}: FeeBreakdownProps) {
  if (!data) {
    return (
      <div className="rounded-2xl border bg-card p-5">
        <h2 className="text-lg font-semibold">
          Fee Breakdown
        </h2>

        <p className="mt-2 text-sm text-muted-foreground">
          Calculate your profit to see marketplace
          charges.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-semibold">
          Fee Breakdown
        </h2>

        <p className="text-sm text-muted-foreground">
          Detailed marketplace and logistics charges
        </p>
      </div>

      <div className="space-y-3">
        <FeeRow
          label="Commission Fee"
          value={data.commissionFee}
        />

        <FeeRow
          label="Closing / Fixed Fee"
          value={data.closingFee}
        />

        <FeeRow
          label="Shipping Fee"
          value={data.shippingFee}
        />

        {data.storageFee > 0 && (
          <FeeRow
            label="Storage Fee"
            value={data.storageFee}
          />
        )}

        {data.codFee > 0 && (
          <FeeRow
            label="COD Charges"
            value={data.codFee}
          />
        )}

        <FeeRow
          label="GST on Marketplace Fees"
          value={data.gstOnFees}
        />

        {data.rtoLoss > 0 && (
          <FeeRow
            label="Expected RTO Loss"
            value={data.rtoLoss}
          />
        )}

        <div className="my-2 border-t" />

        <div className="flex items-center justify-between">
          <span className="font-semibold">
            Total Fees
          </span>

          <span className="text-lg font-bold">
            {money(data.totalPlatformFees)}
          </span>
        </div>
      </div>
    </div>
  );
}

function FeeRow({
  label,
  value,
}: {
  label: string;
  value: number;
}) {
  return (
    <div className="flex items-center justify-between gap-4 text-sm">
      <span className="text-muted-foreground">
        {label}
      </span>

      <span className="font-medium">
        ₹{value.toFixed(2)}
      </span>
    </div>
  );
}

export default FeeBreakdown;