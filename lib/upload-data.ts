/* ================================
   Upload Data Center
================================ */

export const ACCEPTED_EXTENSIONS = [
  ".xlsx",
  ".xls",
  ".csv",
  ".pdf",
] as const;

export const MAX_FILE_SIZE_MB = 50;

export const MAX_FILE_SIZE_BYTES =
  MAX_FILE_SIZE_MB * 1024 * 1024;

/* ================================
   Types
================================ */

export type Platform =
  | "meesho"
  | "amazon"
  | "flipkart"
  | "all";

export type UploadCategory =
  | "orders"
  | "returns"
  | "profit"
  | "inventory"
  | "catalog"
  | "reviews"
  | "settlement";

export type DateRange =
  | "today"
  | "yesterday"
  | "7days"
  | "30days"
  | "custom";

export type UploadStatus =
  | "completed"
  | "processing"
  | "failed";

export type FileType =
  | "xlsx"
  | "xls"
  | "csv"
  | "pdf";

/* ================================
   Interfaces
================================ */

export interface PlatformItem {
  value: Platform;
  label: string;
  ring: string;
}

export interface UploadCategoryItem {
  value: UploadCategory;
  label: string;
  description: string;
  icon: string;
}

export interface DateRangeItem {
  value: DateRange;
  label: string;
}

export interface UploadHistoryItem {
  id: number;
  fileName: string;
  fileSize: string;
  fileType: FileType;
  rows?: number;
  platform: Platform;
  category: UploadCategory;
  uploadDate: string;
  uploadTime: string;
  status: UploadStatus;
  errorMsg?: string;
}

/* ================================
   Platforms
================================ */

export const PLATFORMS: PlatformItem[] = [
  {
    value: "meesho",
    label: "Meesho",
    ring: "ring-rose-500/30",
  },
  {
    value: "amazon",
    label: "Amazon",
    ring: "ring-amber-500/30",
  },
  {
    value: "flipkart",
    label: "Flipkart",
    ring: "ring-sky-500/30",
  },
  {
    value: "all",
    label: "All",
    ring: "ring-violet-500/30",
  },
];

/* ================================
   Upload Categories
================================ */

export const UPLOAD_CATEGORIES: UploadCategoryItem[] = [
  {
    value: "orders",
    label: "Orders",
    description: "Order Reports",
    icon: "ShoppingCart",
  },
  {
    value: "returns",
    label: "Returns",
    description: "Return Reports",
    icon: "RotateCcw",
  },
  {
    value: "profit",
    label: "Profit",
    description: "Profit Reports",
    icon: "TrendingUp",
  },
  {
    value: "inventory",
    label: "Inventory",
    description: "Inventory Reports",
    icon: "Warehouse",
  },
  {
    value: "catalog",
    label: "Catalog",
    description: "Catalog Files",
    icon: "Package",
  },
  {
    value: "reviews",
    label: "Reviews",
    description: "Customer Reviews",
    icon: "Star",
  },
  {
    value: "settlement",
    label: "Settlement",
    description: "Settlement Reports",
    icon: "IndianRupee",
  },
];

/* ================================
   Date Ranges
================================ */

export const DATE_RANGES: DateRangeItem[] = [
  {
    value: "today",
    label: "Today",
  },
  {
    value: "yesterday",
    label: "Yesterday",
  },
  {
    value: "7days",
    label: "Last 7 Days",
  },
  {
    value: "30days",
    label: "Last 30 Days",
  },
  {
    value: "custom",
    label: "Custom",
  },
];

/* ================================
   Labels
================================ */

export const CATEGORY_LABEL: Record<UploadCategory, string> = {
  orders: "Orders",
  returns: "Returns",
  profit: "Profit",
  inventory: "Inventory",
  catalog: "Catalog",
  reviews: "Reviews",
  settlement: "Settlement",
};

export const PLATFORM_LABEL: Record<Platform, string> = {
  meesho: "Meesho",
  amazon: "Amazon",
  flipkart: "Flipkart",
  all: "All",
};

/* ================================
   File Type Colors
================================ */

export const FILE_TYPE_STYLE: Record<
  FileType,
  {
    bg: string;
    text: string;
  }
> = {
  pdf: {
    bg: "bg-red-100 dark:bg-red-900/30",
    text: "text-red-600 dark:text-red-400",
  },
  csv: {
    bg: "bg-green-100 dark:bg-green-900/30",
    text: "text-green-600 dark:text-green-400",
  },
  xlsx: {
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
    text: "text-emerald-600 dark:text-emerald-400",
  },
  xls: {
    bg: "bg-emerald-100 dark:bg-emerald-900/30",
    text: "text-emerald-600 dark:text-emerald-400",
  },
};

/* ================================
   Dummy Upload History
================================ */

export const DUMMY_UPLOADS: UploadHistoryItem[] = [
  {
    id: 1,
    fileName: "orders-july.xlsx",
    fileSize: "2.4 MB",
    fileType: "xlsx",
    rows: 1250,
    platform: "meesho",
    category: "orders",
    uploadDate: "12 Jul 2026",
    uploadTime: "10:30 AM",
    status: "completed",
  },
  {
    id: 2,
    fileName: "inventory.csv",
    fileSize: "890 KB",
    fileType: "csv",
    rows: 840,
    platform: "amazon",
    category: "inventory",
    uploadDate: "11 Jul 2026",
    uploadTime: "08:15 PM",
    status: "processing",
  },
  {
    id: 3,
    fileName: "profit-report.pdf",
    fileSize: "4.2 MB",
    fileType: "pdf",
    platform: "flipkart",
    category: "profit",
    uploadDate: "10 Jul 2026",
    uploadTime: "01:45 PM",
    status: "failed",
    errorMsg: "Unable to parse PDF.",
  },
];
/* ================================
   Platform Colors
================================ */

export const PLATFORM_STYLE: Record<
  Platform,
  {
    bg: string;
    text: string;
  }
> = {
  meesho: {
    bg: "bg-pink-100 dark:bg-pink-900/30",
    text: "text-pink-600 dark:text-pink-400",
  },
  amazon: {
    bg: "bg-orange-100 dark:bg-orange-900/30",
    text: "text-orange-600 dark:text-orange-400",
  },
  flipkart: {
    bg: "bg-blue-100 dark:bg-blue-900/30",
    text: "text-blue-600 dark:text-blue-400",
  },
  all: {
    bg: "bg-gray-100 dark:bg-gray-900/30",
    text: "text-gray-600 dark:text-gray-400",
  },
};

/* ================================
   Status Colors
================================ */

export const STATUS_STYLE: Record<
  UploadStatus,
  {
    bg: string;
    text: string;
  }
> = {
  completed: {
    bg: "bg-green-100 dark:bg-green-900/30",
    text: "text-green-600 dark:text-green-400",
  },
  processing: {
    bg: "bg-yellow-100 dark:bg-yellow-900/30",
    text: "text-yellow-600 dark:text-yellow-400",
  },
  failed: {
    bg: "bg-red-100 dark:bg-red-900/30",
    text: "text-red-600 dark:text-red-400",
  },
};