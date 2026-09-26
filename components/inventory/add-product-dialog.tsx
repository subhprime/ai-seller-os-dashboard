"use client";

import { useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  InventoryCategory,
  InventoryPlatform,
  InventoryStatus,
  InventoryItem,
  CATEGORY_OPTIONS,
  PLATFORM_OPTIONS,
} from "@/lib/inventory-data";

interface AddProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (item: InventoryItem) => void;
}

export default function AddProductDialog({
  open,
  onOpenChange,
  onAdd,
}: AddProductDialogProps) {
  const [productName, setProductName] = useState("");
  const [sku, setSku] = useState("");

  const [category, setCategory] =
    useState<InventoryCategory>("Accessories");

  const [platform, setPlatform] =
    useState<InventoryPlatform>("amazon");

  const [availableQty, setAvailableQty] = useState(0);

  function handleSave() {
    if (!productName.trim()) {
  alert("Please enter Product Name");
  return;
}

if (!sku.trim()) {
  alert("Please enter SKU");
  return;
}
    const item: InventoryItem = {
      id: crypto.randomUUID(),
      sku,
      productName,
      category,
      platform,
      availableQty,
      reservedQty: 0,
      reorderPoint: 10,
      status:
        availableQty === 0
          ? "out_of_stock"
          : availableQty <= 10
          ? "low_stock"
          : "in_stock",
      updatedAt: new Date().toLocaleString(),
    };

    onAdd(item);

    setProductName("");
    setSku("");
    setAvailableQty(0);

    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>

        <DialogHeader>
          <DialogTitle>
            Add Product
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">

          <div>
            <Label>Product Name</Label>

            <Input
              value={productName}
              onChange={(e) =>
                setProductName(e.target.value)
              }
            />
          </div>

          <div>
            <Label>SKU</Label>

            <Input
              value={sku}
              onChange={(e) =>
                setSku(e.target.value)
              }
            />
          </div>

          <div>
            <Label>Category</Label>

            <select
              className="w-full rounded-md border p-2"
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value as InventoryCategory
                )
              }
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label>Platform</Label>

            <select
              className="w-full rounded-md border p-2"
              value={platform}
              onChange={(e) =>
                setPlatform(
                  e.target.value as InventoryPlatform
                )
              }
            >
              {PLATFORM_OPTIONS.map((p) => (
                <option key={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label>Available Qty</Label>

            <Input
              type="number"
              value={availableQty}
              onChange={(e) =>
                setAvailableQty(Number(e.target.value))
              }
            />
          </div>

        </div>

        <DialogFooter>

          <Button
            variant="outline"
            onClick={() =>
              onOpenChange(false)
            }
          >
            Cancel
          </Button>

          <Button onClick={handleSave}>
            Add Product
          </Button>

        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}