"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const data = [
  { month: "Jan", profit: 12000 },
  { month: "Feb", profit: 16500 },
  { month: "Mar", profit: 18200 },
  { month: "Apr", profit: 22100 },
  { month: "May", profit: 25400 },
  { month: "Jun", profit: 30100 },
  { month: "Jul", profit: 34800 },
];

export function ProfitChart() {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader>
        <CardTitle>Monthly Profit Trend</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-[340px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <AreaChart data={data}>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="profit"
                stroke="#10b981"
                fill="#10b981"
                fillOpacity={0.18}
              />

            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProfitChart;