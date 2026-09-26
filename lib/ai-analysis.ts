export type AnalysisPlatform = "meesho" | "amazon" | "flipkart" | "all";
export type InsightType = "opportunity" | "warning" | "critical" | "info";
export type RecommendationStatus = "pending" | "in_progress" | "completed";

export type FileSummaryItem = {
  id: string;
  name: string;
  category: string;
  platform: AnalysisPlatform;
  rows: number;
  uploadDate: string;
  fileType: "xlsx" | "csv" | "pdf";
  status: "processed" | "queued";
};

export type ProfitDataPoint = {
  month: string;
  revenue: number;
  cogs: number;
  fees: number;
  ads: number;
  netProfit: number;
};

export type SalesDataPoint = {
  day: string;
  meesho: number;
  amazon: number;
  flipkart: number;
  total: number;
};

export type ReturnDataPoint = {
  month: string;
  meesho: number;
  amazon: number;
  flipkart: number;
};

export type ReturnReason = {
  reason: string;
  count: number;
  pct: number;
  color: string;
};

export type InventoryItem = {
  category: string;
  inStock: number;
  lowStock: number;
  outOfStock: number;
};

export type ProductPerformance = {
  id: string;
  name: string;
  platform: AnalysisPlatform;
  sku: string;
  sales: number;
  revenue: number;
  returns: number;
  returnRate: number;
  profit: number;
  trend: number[];
  status: "top" | "declining" | "risky" | "stable";
};

export type AiInsight = {
  id: string;
  type: InsightType;
  title: string;
  body: string;
  platform: AnalysisPlatform;
  impact: string;
  confidence: number;
  category: string;
};

export type Recommendation = {
  id: string;
  title: string;
  detail: string;
  status: RecommendationStatus;
  priority: "high" | "medium" | "low";
  dueDate: string;
  platform: AnalysisPlatform;
  category: string;
};

export const DUMMY_FILES: FileSummaryItem[] = [
  { id: "f1", name: "meesho_orders_july_2025.xlsx", category: "Orders Report", platform: "meesho", rows: 1284, uploadDate: "08 Jul 2025", fileType: "xlsx", status: "processed" },
  { id: "f2", name: "amazon_returns_june_2025.csv", category: "Returns Report", platform: "amazon", rows: 342, uploadDate: "07 Jul 2025", fileType: "csv", status: "processed" },
  { id: "f3", name: "inventory_all_platforms_jul.xlsx", category: "Inventory Report", platform: "all", rows: 2107, uploadDate: "05 Jul 2025", fileType: "xlsx", status: "processed" },
  { id: "f4", name: "meesho_profit_may_june.csv", category: "Profit Report", platform: "meesho", rows: 890, uploadDate: "03 Jul 2025", fileType: "csv", status: "processed" },
  { id: "f5", name: "flipkart_settlement_q2.pdf", category: "Settlement Report", platform: "flipkart", rows: 0, uploadDate: "06 Jul 2025", fileType: "pdf", status: "queued" },
];

export const PROFIT_DATA: ProfitDataPoint[] = [
  { month: "Feb", revenue: 280000, cogs: 140000, fees: 32000, ads: 18000, netProfit: 90000 },
  { month: "Mar", revenue: 310000, cogs: 152000, fees: 35000, ads: 21000, netProfit: 102000 },
  { month: "Apr", revenue: 295000, cogs: 145000, fees: 34000, ads: 24000, netProfit: 92000 },
  { month: "May", revenue: 370000, cogs: 178000, fees: 42000, ads: 27000, netProfit: 123000 },
  { month: "Jun", revenue: 412000, cogs: 195000, fees: 47000, ads: 30000, netProfit: 140000 },
  { month: "Jul", revenue: 482310, cogs: 225000, fees: 54000, ads: 35000, netProfit: 168310 },
];

export const SALES_DATA: SalesDataPoint[] = [
  { day: "01 Jul", meesho: 9200, amazon: 6800, flipkart: 3400, total: 19400 },
  { day: "02 Jul", meesho: 10500, amazon: 7200, flipkart: 4100, total: 21800 },
  { day: "03 Jul", meesho: 8800, amazon: 8100, flipkart: 3800, total: 20700 },
  { day: "04 Jul", meesho: 11200, amazon: 7600, flipkart: 4500, total: 23300 },
  { day: "05 Jul", meesho: 13400, amazon: 9200, flipkart: 5100, total: 27700 },
  { day: "06 Jul", meesho: 12100, amazon: 8700, flipkart: 4900, total: 25700 },
  { day: "07 Jul", meesho: 14800, amazon: 10100, flipkart: 5600, total: 30500 },
  { day: "08 Jul", meesho: 16200, amazon: 11400, flipkart: 6200, total: 33800 },
];

export const RETURN_DATA: ReturnDataPoint[] = [
  { month: "Feb", meesho: 9.2, amazon: 4.8, flipkart: 7.1 },
  { month: "Mar", meesho: 8.7, amazon: 4.2, flipkart: 6.8 },
  { month: "Apr", meesho: 10.1, amazon: 5.1, flipkart: 7.5 },
  { month: "May", meesho: 7.9, amazon: 3.9, flipkart: 6.4 },
  { month: "Jun", meesho: 7.3, amazon: 3.5, flipkart: 5.8 },
  { month: "Jul", meesho: 6.8, amazon: 3.1, flipkart: 5.2 },
];

export const RETURN_REASONS: ReturnReason[] = [
  { reason: "Size / Fit Issue", count: 312, pct: 38, color: "#f43f5e" },
  { reason: "Wrong Item Delivered", count: 189, pct: 23, color: "#f59e0b" },
  { reason: "Quality Not as Expected", count: 156, pct: 19, color: "#8b5cf6" },
  { reason: "Damaged in Transit", count: 98, pct: 12, color: "#3b82f6" },
  { reason: "Changed Mind", count: 66, pct: 8, color: "#10b981" },
];

export const INVENTORY_DATA: InventoryItem[] = [
  { category: "Ethnic Wear", inStock: 1240, lowStock: 185, outOfStock: 32 },
  { category: "Western Wear", inStock: 870, lowStock: 112, outOfStock: 18 },
  { category: "Kids Wear", inStock: 640, lowStock: 88, outOfStock: 24 },
  { category: "Accessories", inStock: 520, lowStock: 67, outOfStock: 11 },
  { category: "Home Decor", inStock: 380, lowStock: 54, outOfStock: 9 },
];

export const PRODUCT_PERFORMANCE: ProductPerformance[] = [
  { id: "p1", name: "Women Rayon Kurti Set", platform: "meesho", sku: "WRK-001", sales: 842, revenue: 421000, returns: 58, returnRate: 6.9, profit: 126300, trend: [62, 71, 68, 80, 92, 88, 105, 112], status: "top" },
  { id: "p2", name: "Cotton Printed Saree", platform: "meesho", sku: "CPS-014", sales: 617, revenue: 308500, returns: 72, returnRate: 11.7, profit: 80210, trend: [80, 75, 72, 69, 65, 61, 58, 55], status: "declining" },
  { id: "p3", name: "Floral Anarkali Kurta", platform: "amazon", sku: "FAK-022", sales: 534, revenue: 480600, returns: 21, returnRate: 3.9, profit: 168210, trend: [40, 48, 52, 55, 58, 62, 66, 70], status: "stable" },
  { id: "p4", name: "Palazzo Pants Combo", platform: "amazon", sku: "PPC-007", sales: 388, revenue: 175600, returns: 64, returnRate: 16.5, profit: 35120, trend: [55, 60, 52, 48, 44, 40, 36, 30], status: "risky" },
  { id: "p5", name: "Kids Frock Set", platform: "flipkart", sku: "KFS-033", sales: 721, revenue: 252350, returns: 38, returnRate: 5.3, profit: 88225, trend: [50, 58, 65, 70, 74, 80, 88, 95], status: "top" },
  { id: "p6", name: "Embroidered Dupatta", platform: "flipkart", sku: "EDU-041", sales: 290, revenue: 87000, returns: 18, returnRate: 6.2, profit: 26100, trend: [28, 30, 31, 33, 32, 34, 35, 36], status: "stable" },
];

export const AI_INSIGHTS: AiInsight[] = [
  { id: "ai1", type: "opportunity", title: "Profit margin on Women Rayon Kurti Set can be improved by 8-12%", body: "Your top-performing SKU has a 30% gross margin but ad spend is 18% of revenue. Optimising keyword bids and reducing broad match spend can directly add Rs 22,000 monthly profit.", platform: "meesho", impact: "+Rs 22,000/month", confidence: 91, category: "Profit Optimisation" },
  { id: "ai2", type: "critical", title: "Palazzo Pants Combo has a 16.5% return rate and needs immediate action", body: "Returns tripled over 3 weeks. Size inconsistency is the top reason from review analysis. Update sizing chart, add measurement visuals, and review supplier quality before the next restock.", platform: "amazon", impact: "Save Rs 18,000 in losses", confidence: 97, category: "Return Reduction" },
  { id: "ai3", type: "warning", title: "12 high-velocity SKUs may go out of stock within 7 days", body: "Based on current sales velocity, several fast-moving products across Meesho and Flipkart are close to stockout. Restock priority should focus on Ethnic Wear and Kids Wear.", platform: "all", impact: "Prevent lost sales", confidence: 88, category: "Inventory Risk" },
  { id: "ai4", type: "opportunity", title: "Amazon listings show stronger premium pricing potential", body: "Your Amazon top sellers are generating higher average order value than Meesho. Testing a price increase of 3-5% on stable SKUs may improve profit without major conversion impact.", platform: "amazon", impact: "+Rs 15,000/month", confidence: 84, category: "Pricing Strategy" },
  { id: "ai5", type: "info", title: "Flipkart kids category is gaining momentum", body: "Kids Frock Set shows steady weekly growth with controlled returns. This is a strong candidate for ad scaling and catalog expansion in the same sub-category.", platform: "flipkart", impact: "Scale top performer", confidence: 86, category: "Growth Opportunity" },
];

export const RECOMMENDATIONS: Recommendation[] = [
  { id: "r1", title: "Fix size-chart and content for Palazzo Pants Combo", detail: "Update size table, add measurements to images, and review sizing consistency with supplier before new stock arrives.", status: "pending", priority: "high", dueDate: "10 Jul 2025", platform: "amazon", category: "Returns" },
  { id: "r2", title: "Reallocate ad spend from broad to high-converting keywords", detail: "Shift budget from underperforming ad groups to profitable keywords for Women Rayon Kurti Set and similar SKUs.", status: "in_progress", priority: "high", dueDate: "11 Jul 2025", platform: "meesho", category: "Advertising" },
  { id: "r3", title: "Restock high-velocity Ethnic Wear inventory", detail: "Prioritise replenishment of fast-moving products to avoid stockouts during peak order windows.", status: "pending", priority: "medium", dueDate: "12 Jul 2025", platform: "all", category: "Inventory" },
  { id: "r4", title: "Test premium pricing on selected Amazon SKUs", detail: "Increase price by 3-5% for stable products with low return rates and strong ratings.", status: "pending", priority: "medium", dueDate: "14 Jul 2025", platform: "amazon", category: "Pricing" },
  { id: "r5", title: "Expand kidswear product variants on Flipkart", detail: "Use the momentum of top-performing kids products to add more color and size variants.", status: "completed", priority: "low", dueDate: "08 Jul 2025", platform: "flipkart", category: "Catalog Growth" },
];

export const PLATFORM_LABEL_MAP: Record<AnalysisPlatform, string> = {
  meesho: "Meesho",
  amazon: "Amazon",
  flipkart: "Flipkart",
  all: "All Platforms",
};

export const PLATFORM_STYLE_MAP: Record<AnalysisPlatform, string> = {
  meesho: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
  amazon: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
  flipkart: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
  all: "bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300",
};

export const FILE_TYPE_STYLE_MAP: Record<FileSummaryItem["fileType"], string> = {
  xlsx: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
  csv: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  pdf: "bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300",
};

export function fmtCompact(value: number): string {
  if (value >= 10000000) return `Rs ${(value / 10000000).toFixed(1)}Cr`;
  if (value >= 100000) return `Rs ${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `Rs ${(value / 1000).toFixed(1)}K`;
  return `Rs ${value}`;
}

export function fmtCurrency(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

