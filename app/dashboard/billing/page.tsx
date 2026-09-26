"use client";

import { useState } from "react";
import { Save, RotateCcw, ArrowUpRight } from "lucide-react";
import { toast } from "@/hooks/use-toast";

import {
  CreditCard,
  Wallet,
  Receipt,
  Calendar,
  TrendingUp,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

export default function BillingPage() {

  const [plan] = useState("Pro Lifetime");
  const [credits] = useState(25000);
  const [usedCredits] = useState(8200);

  const remainingCredits = credits - usedCredits;

  return (

    <div className="space-y-8 p-6">

      {/* Header */}

      <Card>

        <CardHeader>

          <CardTitle className="text-4xl">
            Billing & Subscription
          </CardTitle>

          <p className="text-muted-foreground">
            Manage your AI Seller OS subscription,
            Mesh API credits and invoices.
          </p>

        </CardHeader>

      </Card>

      {/* Summary */}

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

        <Card>

          <CardContent className="pt-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-muted-foreground">
                  Current Plan
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {plan}
                </h2>

              </div>

              <CreditCard className="h-8 w-8 text-primary" />

            </div>

          </CardContent>

        </Card>

        <Card>

          <CardContent className="pt-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-muted-foreground">
                  Total Credits
                </p>

                <h2 className="mt-2 text-3xl font-bold">
                  {credits.toLocaleString()}
                </h2>

              </div>

              <Wallet className="h-8 w-8 text-primary" />

            </div>

          </CardContent>

        </Card>

        <Card>

          <CardContent className="pt-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-muted-foreground">
                  Used Credits
                </p>

                <h2 className="mt-2 text-3xl font-bold text-red-600">
                  {usedCredits.toLocaleString()}
                </h2>

              </div>

              <TrendingUp className="h-8 w-8 text-red-500" />

            </div>

          </CardContent>

        </Card>

        <Card>

          <CardContent className="pt-6">

            <div className="flex items-center justify-between">

              <div>

                <p className="text-muted-foreground">
                  Remaining
                </p>

                <h2 className="mt-2 text-3xl font-bold text-green-600">
                  {remainingCredits.toLocaleString()}
                </h2>

              </div>

              <Calendar className="h-8 w-8 text-green-600" />

            </div>

          </CardContent>

        </Card>

      </div>

      {/* Credit Usage */}

      <Card>

        <CardHeader>

          <CardTitle>
            Credit Usage
          </CardTitle>

        </CardHeader>

        <CardContent>

          <div className="mb-3 flex justify-between">

            <span>Used</span>

            <span>

              {usedCredits.toLocaleString()} / {credits.toLocaleString()}

            </span>

          </div>

          <div className="h-3 overflow-hidden rounded-full bg-muted">

            <div
              className="h-full rounded-full bg-primary"
              style={{
                width: `${(usedCredits / credits) * 100}%`,
              }}
            />

          </div>

        </CardContent>

      </Card>

            {/* Monthly Usage */}

      <Card>

        <CardHeader>

          <CardTitle>
            Monthly AI Usage
          </CardTitle>

        </CardHeader>

        <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">

          <div className="rounded-xl border p-4">

            <p className="text-sm text-muted-foreground">
              GPT Requests
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              4,230
            </h3>

          </div>

          <div className="rounded-xl border p-4">

            <p className="text-sm text-muted-foreground">
              Claude Requests
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              2,145
            </h3>

          </div>

          <div className="rounded-xl border p-4">

            <p className="text-sm text-muted-foreground">
              Gemini Requests
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              1,825
            </h3>

          </div>

          <div className="rounded-xl border p-4">

            <p className="text-sm text-muted-foreground">
              Mesh API Calls
            </p>

            <h3 className="mt-2 text-2xl font-bold text-primary">
              8,200
            </h3>

          </div>

        </CardContent>

      </Card>

      {/* Invoice History */}

      <Card>

        <CardHeader>

          <CardTitle>
            Recent Invoices
          </CardTitle>

        </CardHeader>

        <CardContent>

          <div className="space-y-3">

            {[
              {
                id: "INV-001",
                date: "01 Jul 2026",
                amount: "₹0",
                status: "Paid",
              },
              {
                id: "INV-002",
                date: "01 Jun 2026",
                amount: "₹0",
                status: "Paid",
              },
              {
                id: "INV-003",
                date: "01 May 2026",
                amount: "₹0",
                status: "Paid",
              },
            ].map((invoice) => (

              <div
                key={invoice.id}
                className="flex flex-col gap-4 rounded-xl border p-4 md:flex-row md:items-center md:justify-between"
              >

                <div>

                  <h4 className="font-semibold">
                    {invoice.id}
                  </h4>

                  <p className="text-sm text-muted-foreground">
                    {invoice.date}
                  </p>

                </div>

                <div className="font-semibold">
                  {invoice.amount}
                </div>

                <div className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
                  {invoice.status}
                </div>

                <Button variant="outline" size="sm">
                  <Receipt className="mr-2 h-4 w-4" />
                  Download
                </Button>

              </div>

            ))}

          </div>

        </CardContent>

      </Card>

            {/* Billing Actions */}

      <Card>

        <CardHeader>
          <CardTitle>Billing Actions</CardTitle>
        </CardHeader>

        <CardContent className="space-y-6">

          <div className="grid gap-4 md:grid-cols-3">

            <Button
              variant="outline"
              onClick={() =>
                toast({
                  title: "Invoice Download",
                  description: "Invoice download will be available soon.",
                })
              }
            >
              <Receipt className="mr-2 h-4 w-4" />
              Download Invoice
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                toast({
                  title: "Buy Credits",
                  description: "Credits purchase module coming soon.",
                })
              }
            >
              <Wallet className="mr-2 h-4 w-4" />
              Buy Credits
            </Button>

            <Button
              onClick={() =>
                toast({
                  title: "Upgrade Plan",
                  description: "Plan upgrade module coming soon.",
                  variant: "success",
                })
              }
            >
              Upgrade Plan
              <ArrowUpRight className="ml-2 h-4 w-4" />
            </Button>

          </div>

          <div>

            <label className="text-sm font-medium">
              Promo Code
            </label>

            <div className="mt-2 flex gap-3">

              <input
                placeholder="Enter promo code"
                className="h-10 flex-1 rounded-lg border bg-background px-3 text-sm"
              />

              <Button
                variant="outline"
                onClick={() =>
                  toast({
                    title: "Promo Code",
                    description: "Promo validation coming soon.",
                  })
                }
              >
                Apply
              </Button>

            </div>

          </div>

          <div className="flex flex-wrap gap-4">

            <Button
              onClick={() =>
                toast({
                  title: "Billing Saved",
                  description: "Billing preferences saved successfully.",
                  variant: "success",
                })
              }
            >
              <Save className="mr-2 h-4 w-4" />
              Save
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                toast({
                  title: "Reset Complete",
                  description: "Billing settings restored.",
                })
              }
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Reset
            </Button>

          </div>

        </CardContent>

      </Card>

    </div>

  );

}