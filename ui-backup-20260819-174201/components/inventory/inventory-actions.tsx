"use client";

import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InventoryItem } from "@/lib/inventory-data";

interface InventoryActionsProps {
  item: InventoryItem;
  onView: (item: InventoryItem) => void;
  onEdit: (item: InventoryItem) => void;
  onDelete: (item: InventoryItem) => void;
}

export function InventoryActions({
  item,
  onView,
  onEdit,
  onDelete,
}: InventoryActionsProps) {
  return (
    <div className="flex items-center justify-end gap-1">

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onView(item)}
      >
        <Eye className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onEdit(item)}
      >
        <Pencil className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onDelete(item)}
      >
        <Trash2 className="h-4 w-4 text-red-500" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
      >
        <MoreHorizontal className="h-4 w-4" />
      </Button>

    </div>
  );
}