export type InventoryPlatform = "meesho" | "amazon" | "flipkart";
export type InventoryStatus = "in_stock" | "low_stock" | "out_of_stock";
export type InventoryCategory =
  | "Ethnic Wear"
  | "Western Wear"
  | "Kids Wear"
  | "Accessories"
  | "Home Decor";

export type InventoryItem = {
  id: string;
  sku: string;
  productName: string;
  category: InventoryCategory;
  platform: InventoryPlatform;
  availableQty: number;
  reservedQty: number;
  reorderPoint: number;
  status: InventoryStatus;
  updatedAt: string;
};

export const INVENTORY_ITEMS: InventoryItem[] = [
  { id: "inv-001", sku: "ETH-001", productName: "Women Rayon Kurti Set", category: "Ethnic Wear", platform: "meesho", availableQty: 182, reservedQty: 14, reorderPoint: 40, status: "in_stock", updatedAt: "08 Jul 2025, 10:32 AM" },
  { id: "inv-002", sku: "ETH-014", productName: "Cotton Printed Saree", category: "Ethnic Wear", platform: "meesho", availableQty: 21, reservedQty: 9, reorderPoint: 30, status: "low_stock", updatedAt: "08 Jul 2025, 09:12 AM" },
  { id: "inv-003", sku: "WES-008", productName: "Women Ribbed Top", category: "Western Wear", platform: "amazon", availableQty: 96, reservedQty: 11, reorderPoint: 25, status: "in_stock", updatedAt: "08 Jul 2025, 08:48 AM" },
  { id: "inv-004", sku: "WES-019", productName: "Palazzo Pants Combo", category: "Western Wear", platform: "amazon", availableQty: 0, reservedQty: 6, reorderPoint: 20, status: "out_of_stock", updatedAt: "08 Jul 2025, 11:20 AM" },
  { id: "inv-005", sku: "KID-011", productName: "Kids Frock Set", category: "Kids Wear", platform: "flipkart", availableQty: 144, reservedQty: 17, reorderPoint: 35, status: "in_stock", updatedAt: "08 Jul 2025, 10:01 AM" },
  { id: "inv-006", sku: "KID-028", productName: "Boys Cotton Shorts Pack", category: "Kids Wear", platform: "flipkart", availableQty: 27, reservedQty: 8, reorderPoint: 28, status: "low_stock", updatedAt: "08 Jul 2025, 07:42 AM" },
  { id: "inv-007", sku: "ACC-004", productName: "Embroidered Dupatta", category: "Accessories", platform: "flipkart", availableQty: 63, reservedQty: 5, reorderPoint: 18, status: "in_stock", updatedAt: "07 Jul 2025, 05:10 PM" },
  { id: "inv-008", sku: "ACC-017", productName: "Statement Earrings Combo", category: "Accessories", platform: "amazon", availableQty: 12, reservedQty: 4, reorderPoint: 20, status: "low_stock", updatedAt: "07 Jul 2025, 04:35 PM" },
  { id: "inv-009", sku: "HOM-002", productName: "Boho Cushion Cover Set", category: "Home Decor", platform: "meesho", availableQty: 88, reservedQty: 7, reorderPoint: 22, status: "in_stock", updatedAt: "07 Jul 2025, 06:28 PM" },
  { id: "inv-010", sku: "HOM-015", productName: "Wall Hanging Decor", category: "Home Decor", platform: "amazon", availableQty: 0, reservedQty: 0, reorderPoint: 15, status: "out_of_stock", updatedAt: "07 Jul 2025, 02:14 PM" },
  { id: "inv-011", sku: "ETH-031", productName: "Floral Anarkali Kurta", category: "Ethnic Wear", platform: "amazon", availableQty: 134, reservedQty: 12, reorderPoint: 32, status: "in_stock", updatedAt: "08 Jul 2025, 12:02 PM" },
  { id: "inv-012", sku: "WES-041", productName: "Denim Jacket Crop Fit", category: "Western Wear", platform: "flipkart", availableQty: 39, reservedQty: 10, reorderPoint: 25, status: "in_stock", updatedAt: "08 Jul 2025, 01:18 PM" },
  { id: "inv-013", sku: "ETH-044", productName: "Festive Lehenga Choli", category: "Ethnic Wear", platform: "flipkart", availableQty: 16, reservedQty: 6, reorderPoint: 24, status: "low_stock", updatedAt: "08 Jul 2025, 11:03 AM" },
  { id: "inv-014", sku: "ACC-052", productName: "Potli Bag Mirror Work", category: "Accessories", platform: "meesho", availableQty: 54, reservedQty: 4, reorderPoint: 16, status: "in_stock", updatedAt: "07 Jul 2025, 09:52 PM" },
  { id: "inv-015", sku: "KID-066", productName: "Girls Night Suit Set", category: "Kids Wear", platform: "amazon", availableQty: 9, reservedQty: 3, reorderPoint: 18, status: "low_stock", updatedAt: "08 Jul 2025, 08:09 AM" },
  { id: "inv-016", sku: "HOM-022", productName: "Table Runner Premium", category: "Home Decor", platform: "flipkart", availableQty: 48, reservedQty: 5, reorderPoint: 14, status: "in_stock", updatedAt: "06 Jul 2025, 03:40 PM" },
  { id: "inv-017", sku: "WES-055", productName: "Pleated Midi Dress", category: "Western Wear", platform: "meesho", availableQty: 0, reservedQty: 2, reorderPoint: 18, status: "out_of_stock", updatedAt: "08 Jul 2025, 09:47 AM" },
  { id: "inv-018", sku: "ETH-063", productName: "Designer Silk Kurta", category: "Ethnic Wear", platform: "amazon", availableQty: 72, reservedQty: 9, reorderPoint: 20, status: "in_stock", updatedAt: "08 Jul 2025, 01:55 PM" },
];

export const PLATFORM_LABELS: Record<InventoryPlatform, string> = {
  meesho: "Meesho",
  amazon: "Amazon",
  flipkart: "Flipkart",
};

export const PLATFORM_STYLES: Record<InventoryPlatform, string> = {
  meesho: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  amazon: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  flipkart: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
};

export const STATUS_LABELS: Record<InventoryStatus, string> = {
  in_stock: "In Stock",
  low_stock: "Low Stock",
  out_of_stock: "Out of Stock",
};

export const STATUS_STYLES: Record<InventoryStatus, string> = {
  in_stock: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  low_stock: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  out_of_stock: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
};

export const CATEGORY_OPTIONS: InventoryCategory[] = [
  "Ethnic Wear",
  "Western Wear",
  "Kids Wear",
  "Accessories",
  "Home Decor",
];

export const PLATFORM_OPTIONS: InventoryPlatform[] = ["meesho", "amazon", "flipkart"];
export const STATUS_OPTIONS: InventoryStatus[] = ["in_stock", "low_stock", "out_of_stock"];

export const INVENTORY_STATS = [
  {
    title: "Total SKUs",
    value: "18",
    change: "+3 this week",
    positive: true,
    color: "text-brand-600 dark:text-brand-400",
    iconBg: "bg-brand-500/10",
    iconColor: "text-brand-600 dark:text-brand-400",
    sparkline: [9, 10, 11, 12, 13, 14, 15, 16, 16, 17, 18, 18],
  },
  {
    title: "In Stock",
    value: "11",
    change: "+2 restored",
    positive: true,
    color: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600 dark:text-emerald-400",
    sparkline: [5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 11, 11],
  },
  {
    title: "Low Stock",
    value: "5",
    change: "Needs action",
    positive: false,
    color: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600 dark:text-amber-400",
    sparkline: [2, 2, 3, 3, 4, 4, 5, 4, 5, 5, 5, 5],
  },
  {
    title: "Out of Stock",
    value: "3",
    change: "Urgent restock",
    positive: false,
    color: "text-rose-600 dark:text-rose-400",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-600 dark:text-rose-400",
    sparkline: [0, 1, 1, 1, 2, 2, 2, 3, 2, 3, 3, 3],
  },
] as const;

