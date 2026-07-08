// Types

export type UploadStatus = "success" | "processing" | "failed" | "pending";
export type Platform = "meesho" | "amazon" | "flipkart" | "all";
export type UploadCategory =
  | "orders"
  | "returns"
  | "profit"
  | "inventory"
  | "catalog"
  | "reviews"
  | "settlement";
export type DateRange = "today" | "yesterday" | "7days" | "30days" | "custom";

export type UploadRecord = {
  id: string;
  fileName: string;
  fileSize: string;
  fileType: "xlsx" | "csv" | "pdf";
  platform: Platform;
  category: UploadCategory;
  uploadDate: string;
  uploadTime: string;
  status: UploadStatus;
  rows?: number;
  errorMsg?: string;
};

// Constants

export const UPLOAD_CATEGORIES: {
  value: UploadCategory;
  label: string;
  description: string;
  icon: string;
}[] = [
  { value: "orders",     label: "Orders Report",     description: "Daily / weekly order summaries",       icon: "ShoppingCart" },
  { value: "returns",    label: "Returns Report",     description: "Customer returns and refund data",     icon: "RotateCcw"    },
  { value: "profit",     label: "Profit Report",      description: "Net margin and fee breakdowns",        icon: "TrendingUp"   },
  { value: "inventory",  label: "Inventory Report",   description: "Stock levels across warehouses",       icon: "Warehouse"    },
  { value: "catalog",    label: "Product Catalog",    description: "SKU list, pricing and descriptions",   icon: "Package"      },
  { value: "reviews",    label: "Customer Reviews",   description: "Ratings and review export files",      icon: "Star"         },
  { value: "settlement", label: "Settlement Report",  description: "Marketplace payment settlements",      icon: "IndianRupee"  },
];

export const PLATFORMS: {
  value: Platform;
  label: string;
  color: string;
  bg: string;
  ring: string;
}[] = [
  { value: "meesho",   label: "Meesho",   color: "text-rose-600 dark:text-rose-400",   bg: "bg-rose-500/10",  ring: "ring-rose-400/40"  },
  { value: "amazon",   label: "Amazon",   color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10", ring: "ring-amber-400/40" },
  { value: "flipkart", label: "Flipkart", color: "text-sky-600 dark:text-sky-400",     bg: "bg-sky-500/10",   ring: "ring-sky-400/40"   },
];

export const DATE_RANGES: { value: DateRange; label: string }[] = [
  { value: "today",     label: "Today"        },
  { value: "yesterday", label: "Yesterday"    },
  { value: "7days",     label: "Last 7 Days"  },
  { value: "30days",    label: "Last 30 Days" },
  { value: "custom",    label: "Custom Range" },
];

// Dummy Upload History

export const DUMMY_UPLOADS: UploadRecord[] = [
  {
    id: "u001",
    fileName: "meesho_orders_july_2025.xlsx",
    fileSize: "2.4 MB",
    fileType: "xlsx",
    platform: "meesho",
    category: "orders",
    uploadDate: "08 Jul 2025",
    uploadTime: "10:42 AM",
    status: "success",
    rows: 1284,
  },
  {
    id: "u002",
    fileName: "amazon_returns_june_2025.csv",
    fileSize: "840 KB",
    fileType: "csv",
    platform: "amazon",
    category: "returns",
    uploadDate: "07 Jul 2025",
    uploadTime: "03:18 PM",
    status: "success",
    rows: 342,
  },
  {
    id: "u003",
    fileName: "flipkart_settlement_q2.pdf",
    fileSize: "1.1 MB",
    fileType: "pdf",
    platform: "flipkart",
    category: "settlement",
    uploadDate: "06 Jul 2025",
    uploadTime: "11:05 AM",
    status: "processing",
  },
  {
    id: "u004",
    fileName: "inventory_all_platforms_jul.xlsx",
    fileSize: "3.7 MB",
    fileType: "xlsx",
    platform: "all",
    category: "inventory",
    uploadDate: "05 Jul 2025",
    uploadTime: "09:22 AM",
    status: "success",
    rows: 2107,
  },
  {
    id: "u005",
    fileName: "product_catalog_v4.xlsx",
    fileSize: "5.2 MB",
    fileType: "xlsx",
    platform: "amazon",
    category: "catalog",
    uploadDate: "04 Jul 2025",
    uploadTime: "02:50 PM",
    status: "failed",
    errorMsg: "Column mismatch: missing ASIN header",
  },
  {
    id: "u006",
    fileName: "meesho_profit_may_june.csv",
    fileSize: "620 KB",
    fileType: "csv",
    platform: "meesho",
    category: "profit",
    uploadDate: "03 Jul 2025",
    uploadTime: "04:10 PM",
    status: "success",
    rows: 890,
  },
  {
    id: "u007",
    fileName: "customer_reviews_amazon_jul.xlsx",
    fileSize: "1.8 MB",
    fileType: "xlsx",
    platform: "amazon",
    category: "reviews",
    uploadDate: "02 Jul 2025",
    uploadTime: "12:30 PM",
    status: "success",
    rows: 644,
  },
  {
    id: "u008",
    fileName: "flipkart_orders_june_2025.csv",
    fileSize: "1.3 MB",
    fileType: "csv",
    platform: "flipkart",
    category: "orders",
    uploadDate: "01 Jul 2025",
    uploadTime: "08:55 AM",
    status: "success",
    rows: 778,
  },
  {
    id: "u009",
    fileName: "returns_analysis_q2_all.pdf",
    fileSize: "2.0 MB",
    fileType: "pdf",
    platform: "all",
    category: "returns",
    uploadDate: "30 Jun 2025",
    uploadTime: "06:40 PM",
    status: "pending",
  },
  {
    id: "u010",
    fileName: "meesho_inventory_jun.xlsx",
    fileSize: "980 KB",
    fileType: "xlsx",
    platform: "meesho",
    category: "inventory",
    uploadDate: "28 Jun 2025",
    uploadTime: "01:15 PM",
    status: "success",
    rows: 512,
  },
];

// Helpers

export const CATEGORY_LABEL: Record<UploadCategory, string> = Object.fromEntries(
  UPLOAD_CATEGORIES.map((c) => [c.value, c.label]),
) as Record<UploadCategory, string>;

export const PLATFORM_LABEL: Record<Platform, string> = {
  meesho: "Meesho",
  amazon: "Amazon",
  flipkart: "Flipkart",
  all: "All Platforms",
};

export const PLATFORM_STYLE: Record<Platform, string> = {
  meesho:   "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  amazon:   "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  flipkart: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  all:      "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
};

export const STATUS_STYLE: Record<UploadStatus, string> = {
  success:    "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  processing: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  failed:     "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  pending:    "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
};

export const FILE_TYPE_STYLE: Record<string, string> = {
  xlsx: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  csv:  "bg-blue-500/10 text-blue-700 dark:text-blue-400",
  pdf:  "bg-rose-500/10 text-rose-700 dark:text-rose-400",
};

export const ACCEPTED_EXTENSIONS = [".xlsx", ".xls", ".csv", ".pdf"];
export const MAX_FILE_SIZE_MB = 20;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
