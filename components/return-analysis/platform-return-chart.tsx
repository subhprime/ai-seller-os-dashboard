"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const data = [
  {
    platform: "Meesho",
    returns: 148,
  },
  {
    platform: "Amazon",
    returns: 96,
  },
  {
    platform: "Flipkart",
    returns: 80,
  },
];

export function PlatformReturnChart() {
  return (
    <Card className="rounded-2xl">
      <CardHeader>
        <CardTitle>Platform-wise Returns</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis dataKey="platform" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="returns"
                radius={[8, 8, 0, 0]}
                fill="#2563eb"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export default PlatformReturnChart;