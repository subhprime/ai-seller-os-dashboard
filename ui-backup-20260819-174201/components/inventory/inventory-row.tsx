"use client";

import { Badge } from "@/components/ui/badge";
import { TableCell, TableRow } from "@/components/ui/table";
import { InventoryItem } from "@/lib/inventory-data";
import { InventoryActions } from "./inventory-actions";

interface InventoryRowProps {
  item: InventoryItem;
  onView: (item: InventoryItem) => void;
  onEdit: (item: InventoryItem) => void;
  onDelete: (item: InventoryItem) => void;
}

export function InventoryRow({
  item,
  onView,
  onEdit,
  onDelete,
}: InventoryRowProps) {
  return (
    <TableRow>

      <TableCell className="px-4 py-3 font-medium">
        {item.sku}
      </TableCell>

      <TableCell className="px-4 py-3">
        {item.productName}
      </TableCell>

      <TableCell className="px-4 py-3">
        {item.category}
      </TableCell>

      <TableCell className="px-4 py-3">
        {item.platform}
      </TableCell>

      <TableCell className="px-4 py-3 text-center">
        {item.availableQty}
      </TableCell>

      <TableCell className="px-4 py-3">
        <Badge>{item.status}</Badge>
      </TableCell>

      <TableCell className="px-4 py-3 text-right">
        <InventoryActions
          item={item}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </TableCell>

    </TableRow>
  );
}