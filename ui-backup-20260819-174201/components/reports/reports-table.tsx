"use client";

import {
  Eye,
  Download,
  FileText,
  MoreHorizontal,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import { Button } from "@/components/ui/button";

const reports = [
  {
    id: "RPT-001",
    report: "Sales Report",
    platform: "Meesho",
    revenue: "₹1,24,560",
    orders: 420,
    profit: "₹34,250",
    status: "Completed",
    date: "12 Jul 2026",
  },
  {
    id: "RPT-002",
    report: "Inventory Report",
    platform: "Amazon",
    revenue: "₹82,900",
    orders: 236,
    profit: "₹21,430",
    status: "Processing",
    date: "11 Jul 2026",
  },
  {
    id: "RPT-003",
    report: "Profit Analysis",
    platform: "Flipkart",
    revenue: "₹94,700",
    orders: 310,
    profit: "₹28,920",
    status: "Completed",
    date: "10 Jul 2026",
  },
  {
    id: "RPT-004",
    report: "Return Analysis",
    platform: "Meesho",
    revenue: "₹73,400",
    orders: 198,
    profit: "₹16,850",
    status: "Completed",
    date: "09 Jul 2026",
  },
  {
    id: "RPT-005",
    report: "Customer Report",
    platform: "Amazon",
    revenue: "₹1,52,900",
    orders: 510,
    profit: "₹42,110",
    status: "Pending",
    date: "08 Jul 2026",
  },
];

export function ReportsTable() {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Reports History</CardTitle>

        <Button size="sm">
          <FileText className="mr-2 h-4 w-4" />
          Generate Report
        </Button>
      </CardHeader>

      <CardContent className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b">
            <tr className="text-left text-sm text-muted-foreground">
              <th className="py-3">ID</th>
              <th>Report</th>
              <th>Platform</th>
              <th>Revenue</th>
              <th>Orders</th>
              <th>Profit</th>
              <th>Status</th>
              <th>Date</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((item) => (
              <tr
                key={item.id}
                className="border-b transition hover:bg-muted/40"
              >
                <td className="py-4 font-medium">{item.id}</td>

                <td>{item.report}</td>

                <td>{item.platform}</td>

                <td className="font-semibold text-emerald-600">
                  {item.revenue}
                </td>

                <td>{item.orders}</td>

                <td className="font-semibold">
                  {item.profit}
                </td>

                <td>
                  <Badge
                    variant={
                      item.status === "Completed"
                        ? "default"
                        : item.status === "Processing"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {item.status}
                  </Badge>
                </td>

                <td>{item.date}</td>

                <td className="text-right">
                                      <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>

                    <Button variant="ghost" size="icon">
                      <Download className="h-4 w-4" />
                    </Button>

                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-6 flex items-center justify-between border-t pt-4">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-semibold">5</span> reports
          </p>

          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Previous
            </Button>

            <Button size="sm">
              Next
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ReportsTable;