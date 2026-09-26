"use client";

import { useEffect, useMemo, useState } from "react";

import { InventoryItem, INVENTORY_ITEMS } from "@/lib/inventory-data";

import { InventoryRow } from "./inventory-row";
import { InventoryPagination } from "./inventory-pagination";

import AddProductDialog from "./add-product-dialog";
import EditProductDialog from "./edit-product-dialog";
import DeleteProductDialog from "./delete-product-dialog";
import ViewProductDialog from "./view-product-dialog";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STORAGE_KEY = "inventory-items";

interface InventoryTableProps {
  searchQuery: string;
  platformFilter: any;
  categoryFilter: any;
  statusFilter: any;
  addOpen: boolean;
  onAddOpenChange: (open: boolean) => void;
}

export function InventoryTable({
  searchQuery,
  platformFilter,
  categoryFilter,
  statusFilter,
  addOpen,
  onAddOpenChange,
}: InventoryTableProps) {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [page, setPage] = useState(1);

  const pageSize = 10;

  const [selectedItem, setSelectedItem] =
    useState<InventoryItem | null>(null);
    const [viewOpen, setViewOpen] = useState(false);

  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      setItems(JSON.parse(saved));
    } else {
      setItems(INVENTORY_ITEMS);
    }
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(items)
      );
    }
  }, [items]);

  const filteredItems = useMemo(() => {
    const keyword = searchQuery.toLowerCase().trim();

    if (!keyword) return items;

    return items.filter((item) => {
      return (
        item.sku.toLowerCase().includes(keyword) ||
        item.productName.toLowerCase().includes(keyword) ||
        item.category.toLowerCase().includes(keyword) ||
        item.platform.toLowerCase().includes(keyword)
      );
    });
  }, [items, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredItems.length / pageSize)
  );

  const paginatedItems = useMemo(() => {
    const start = (page - 1) * pageSize;

    return filteredItems.slice(
      start,
      start + pageSize
    );
  }, [filteredItems, page]);

  function handleView(item: InventoryItem) {
  setSelectedItem(item);
  setViewOpen(true);
}

  function handleEdit(item: InventoryItem) {
    setSelectedItem(item);
    setEditOpen(true);
  }

  function handleDelete(item: InventoryItem) {
    setSelectedItem(item);
    setDeleteOpen(true);
  }

  return (
    <>
      <Table>

        <TableHeader>
          <TableRow>
            <TableHead>SKU</TableHead>
            <TableHead>Product</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Platform</TableHead>
            <TableHead>Available</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
  {paginatedItems.map((item) => (
    <InventoryRow
      key={item.id}
      item={item}
      onView={handleView}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  ))}
</TableBody>
      </Table>

      <InventoryPagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />

      <EditProductDialog
  open={editOpen}
  onOpenChange={setEditOpen}
  product={selectedItem}
  onSave={(updatedProduct) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === updatedProduct.id
          ? updatedProduct
          : item
      )
    );

    setSelectedItem(updatedProduct);
  }}
/>

      <DeleteProductDialog
  open={deleteOpen}
  onOpenChange={setDeleteOpen}
  product={selectedItem}
  onDelete={() => {
    if (!selectedItem) return;

    setItems((prev) =>
      prev.filter(
        (item) => item.id !== selectedItem.id
      )
    );

    setDeleteOpen(false);
    setSelectedItem(null);
  }}
/>
<ViewProductDialog
  open={viewOpen}
  onOpenChange={setViewOpen}
  product={selectedItem}
/>
            <AddProductDialog
        open={addOpen}
        onOpenChange={onAddOpenChange}
        onAdd={(newItem) => {
          setItems((prev) => [newItem, ...prev]);
        }}
      />
    </>
  );
}