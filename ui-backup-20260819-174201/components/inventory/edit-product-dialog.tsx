"use client";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { InventoryItem } from "@/lib/inventory-data";

interface EditProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: InventoryItem | null;
  onSave: (product: InventoryItem) => void;
}

export default function EditProductDialog({
  open,
  onOpenChange,
  product,
  onSave,
}: EditProductDialogProps) {
  const [productName, setProductName] = useState("");
const [sku, setSku] = useState("");
const [availableQty, setAvailableQty] = useState(0);

useEffect(() => {
  if (!product) return;

  setProductName(product.productName);
  setSku(product.sku);
  setAvailableQty(product.availableQty);
}, [product]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>

        <DialogHeader>
          <DialogTitle>Edit Product</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">

  <div>
    <Label>Product Name</Label>
    <Input
      value={productName}
      onChange={(e) => setProductName(e.target.value)}
    />
  </div>

  <div>
    <Label>SKU</Label>
    <Input
      value={sku}
      onChange={(e) => setSku(e.target.value)}
    />
  </div>

  <div>
    <Label>Available Quantity</Label>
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
    onClick={() => onOpenChange(false)}
  >
    Cancel
  </Button>

  <Button
    onClick={() => {
      if (!product) return;

      onSave({
        ...product,
        productName,
        sku,
        availableQty,
      });

      onOpenChange(false);
    }}
  >
    Save Changes
  </Button>

</DialogFooter>

      </DialogContent>
    </Dialog>
  );
}