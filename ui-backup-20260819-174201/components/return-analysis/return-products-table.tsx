"use client";

import { Eye, Package, AlertTriangle } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const products = [
  {
    sku: "WL-MN-001",
    product: "Mosquito Net 5x5 ft",
    platform: "Meesho",
    returns: 42,
    rate: "8.2%",
    reason: "Wrong Size",
    status: "High",
  },
  {
    sku: "WL-MN-002",
    product: "Door Mosquito Net",
    platform: "Amazon",
    returns: 18,
    rate: "3.6%",
    reason: "Damaged",
    status: "Medium",
  },
  {
    sku: "WL-MN-003",
    product: "Window Mosquito Net",
    platform: "Flipkart",
    returns: 11,
    rate: "2.1%",
    reason: "Wrong Product",
    status: "Low",
  },
  {
    sku: "WL-MN-004",
    product: "Repair Tape",
    platform: "Amazon",
    returns: 7,
    rate: "1.2%",
    reason: "Quality Issue",
    status: "Low",
  },
];

export function ReturnProductsTable() {
  return (
    <Card className="rounded-2xl shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>High Return Products</CardTitle>

        <Button size="sm">
          Export Report
        </Button>
      </CardHeader>

      <CardContent className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b text-left text-sm text-muted-foreground">
              <th className="py-3">SKU</th>
              <th>Product</th>
              <th>Platform</th>
              <th>Returns</th>
              <th>Rate</th>
              <th>Reason</th>
              <th>Priority</th>
              <th className="text-right">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.map((item) => (
              <tr
                key={item.sku}
                className="border-b hover:bg-muted/40 transition"
              >
                <td className="py-4 font-medium">
                  {item.sku}
                </td>

                <td>{item.product}</td>

                <td>{item.platform}</td>

                <td>{item.returns}</td>

                <td className="font-semibold text-red-600">
                  {item.rate}
                </td>

                <td>{item.reason}</td>

                <td>
                  <Badge
                    variant={
                      item.status === "High"
                        ? "destructive"
                        : item.status === "Medium"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {item.status}
                  </Badge>
                </td>

                <td className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                    >
                      <Eye className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                    >
                      <Package className="h-4 w-4" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                    >
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-5 flex items-center justify-between border-t pt-4">
          <p className="text-sm text-muted-foreground">
            Showing <strong>4</strong> products with highest returns
          </p>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
            >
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

export default ReturnProductsTable;