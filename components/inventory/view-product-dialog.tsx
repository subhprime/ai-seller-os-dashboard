"use client";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";

import { InventoryItem } from "@/lib/inventory-data";

interface ViewProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: InventoryItem | null;
}

export default function ViewProductDialog({
  open,
  onOpenChange,
  product,
}: ViewProductDialogProps) {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">

        <DialogHeader>
          <DialogTitle>Product Details</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4">

          <div>
            <p className="text-sm text-muted-foreground">
              Product Name
            </p>
            <p className="font-medium">
              {product.productName}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              SKU
            </p>
            <p className="font-medium">
              {product.sku}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Category
            </p>
            <p className="font-medium">
              {product.category}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Platform
            </p>
            <p className="font-medium">
              {product.platform}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Available Qty
            </p>
            <p className="font-medium">
              {product.availableQty}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Reserved Qty
            </p>
            <p className="font-medium">
              {product.reservedQty}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Reorder Point
            </p>
            <p className="font-medium">
              {product.reorderPoint}
            </p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Status
            </p>
            <p className="font-medium">
              {product.status}
            </p>
          </div>

          <div className="col-span-2">
            <p className="text-sm text-muted-foreground">
              Last Updated
            </p>
            <p className="font-medium">
              {product.updatedAt}
            </p>
          </div>

        </div>

        <DialogFooter>
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Close
          </Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  );
}