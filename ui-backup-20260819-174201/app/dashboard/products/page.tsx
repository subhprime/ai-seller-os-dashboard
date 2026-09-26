"use client";

import {
  Package,
  Plus,
  Search,
  Filter,
  Sparkles,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "Door Seal Strip",
    sku: "WL-001",
    platform: "Meesho",
    stock: 125,
    price: "₹299",
    status: "Active",
  },
  {
    id: 2,
    name: "Mosquito Net",
    sku: "WL-002",
    platform: "Amazon",
    stock: 58,
    price: "₹499",
    status: "Active",
  },
  {
    id: 3,
    name: "Window Mesh",
    sku: "WL-003",
    platform: "Flipkart",
    stock: 12,
    price: "₹399",
    status: "Low Stock",
  },
];

export default function ProductsPage() {
  return (
    <div className="space-y-6 p-6">

      <div className="rounded-3xl border bg-card p-8 shadow-sm">

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="flex items-center gap-4">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Package className="h-8 w-8 text-primary" />
            </div>

            <div>
              <h1 className="text-4xl font-bold">
                Products
              </h1>

              <p className="mt-2 text-muted-foreground">
                Manage products across Meesho, Amazon and Flipkart.
              </p>
            </div>

          </div>

          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Product
          </Button>

        </div>

      </div>

      <div className="rounded-2xl border bg-card p-6">

        <div className="grid gap-4 md:grid-cols-3">

          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <input
              placeholder="Search product..."
              className="w-full rounded-xl border py-3 pl-10 pr-4"
            />
          </div>

          <select className="rounded-xl border p-3">
            <option>All Platforms</option>
            <option>Meesho</option>
            <option>Amazon</option>
            <option>Flipkart</option>
          </select>

          <Button variant="outline">
            <Filter className="mr-2 h-4 w-4" />
            Filter
          </Button>

        </div>

      </div>

      <div className="rounded-2xl border bg-card overflow-hidden">

        <table className="w-full">

          <thead className="bg-muted">

            <tr>

              <th className="p-4 text-left">Product</th>
              <th className="p-4 text-left">SKU</th>
              <th className="p-4 text-left">Platform</th>
              <th className="p-4 text-left">Stock</th>
              <th className="p-4 text-left">Price</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Actions</th>

            </tr>

          </thead>

          <tbody>

            {products.map((product) => (

              <tr key={product.id} className="border-t">

                <td className="p-4 font-medium">
                  {product.name}
                </td>

                <td className="p-4">
                  {product.sku}
                </td>

                <td className="p-4">
                  {product.platform}
                </td>

                <td className="p-4">
                  {product.stock}
                </td>

                <td className="p-4">
                  {product.price}
                </td>

                <td className="p-4">
                  {product.status}
                </td>

                <td className="p-4">

                  <div className="flex gap-2">

                    <Button size="icon" variant="outline">
                      <Eye className="h-4 w-4" />
                    </Button>

                    <Button size="icon" variant="outline">
                      <Pencil className="h-4 w-4" />
                    </Button>

                    <Button size="icon" variant="outline">
                      <Trash2 className="h-4 w-4" />
                    </Button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      <div className="rounded-2xl border bg-card p-6">

        <div className="flex items-center gap-3">

          <Sparkles className="h-6 w-6 text-primary" />

          <div>

            <h2 className="text-xl font-semibold">
              AI Product Insights
            </h2>

            <p className="text-muted-foreground">
              AI will recommend title improvements, SEO score, pricing suggestions,
              inventory alerts and marketplace optimization.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}