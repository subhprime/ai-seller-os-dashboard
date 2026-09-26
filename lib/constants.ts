export const PLATFORM_BADGES: Record<string, { label: string; class: string }> = {
  meesho: { label: "Meesho", class: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300" },
  amazon: { label: "Amazon", class: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300" },
  flipkart: { label: "Flipkart", class: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300" },
};

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
  { label: "Orders", href: "/dashboard/orders", icon: "ShoppingCart" },
  { label: "Catalog", href: "/dashboard/catalog", icon: "Boxes" },
  { label: "Analytics", href: "/dashboard/analytics", icon: "BarChart3" },
  { label: "AI Copilot", href: "/dashboard/copilot", icon: "BrainCircuit" },
  { label: "Advertising", href: "/dashboard/advertising", icon: "Megaphone" },
  { label: "Finance", href: "/dashboard/finance", icon: "IndianRupee" },
  { label: "Returns", href: "/dashboard/return-analysis", icon: "RefreshCcw" },
  { label: "Settings", href: "/dashboard/settings", icon: "Settings2" },
];

