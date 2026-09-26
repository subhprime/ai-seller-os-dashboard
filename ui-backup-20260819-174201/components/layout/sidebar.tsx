  "use client";

  import Link from "next/link";
  import { usePathname } from "next/navigation";
  import {
    LayoutDashboard,
    UploadCloud,
    Package,
    Wand2,
    ImagePlay,
    SearchCheck,
    FileSpreadsheet,
    Warehouse,
    RotateCcw,
    Calculator,
    MessageSquareHeart,
    BarChart2,
    Settings2,
    ChevronLeft,
    ChevronRight,
    Bot,
    Sparkles,
  } from "lucide-react";
  import { useState } from "react";
  import { cn } from "@/lib/utils";
  import { Button } from "@/components/ui/button";

  const NAV_GROUPS = [
    {
      label: "Main",
      items: [
        { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
        { label: "Upload Data Center", href: "/dashboard/upload", icon: UploadCloud },
        { label: "Products", href: "/dashboard/products", icon: Package },
      ],
    },
    {
      label: "AI Tools",
      items: [
        { label: "AI Listing", href: "/dashboard/ai-listing", icon: Wand2 },
        { label: "AI Image Studio", href: "/dashboard/ai-image-studio", icon: ImagePlay },
        { label: "SEO Optimizer", href: "/dashboard/seo-optimizer", icon: SearchCheck },
        { label: "Excel Generator", href: "/dashboard/excel-generator", icon: FileSpreadsheet },
        { label: "Customer Reply AI", href: "/dashboard/customer-reply", icon: MessageSquareHeart },
      ],
    },
    {
      label: "Operations",
      items: [
        { label: "Inventory", href: "/dashboard/inventory", icon: Warehouse },
        { label: "Return Analysis", href: "/dashboard/return-analysis", icon: RotateCcw },
        { label: "Profit Calculator", href: "/dashboard/profit-calculator", icon: Calculator },
        { label: "Reports", href: "/dashboard/reports", icon: BarChart2 },
      ],
    },
    {
      label: "System",
      items: [{ label: "Settings", href: "/dashboard/settings", icon: Settings2 }],
    },
  ];

  const AI_BADGE_ITEMS = new Set([
    "/dashboard/ai-listing",
    "/dashboard/ai-image-studio",
    "/dashboard/seo-optimizer",
    "/dashboard/customer-reply",
  ]);

  export function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();

    return (
      <aside
        className={cn(
          "relative hidden h-screen flex-col border-r border-border/60 bg-background transition-all duration-300 ease-in-out md:flex",
          collapsed ? "w-[68px]" : "w-[240px]",
        )}
      >
        <div
          className={cn(
            "flex h-[60px] shrink-0 items-center border-b border-border/60 px-4",
            collapsed && "justify-center px-0",
          )}
        >
          {collapsed ? (
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-md shadow-brand-500/30">
              <Bot className="h-4 w-4" />
            </div>
          ) : (
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-md shadow-brand-500/30">
                <Bot className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className="flex items-center gap-1 text-sm font-bold leading-tight tracking-tight">
                  AI Seller OS <Sparkles className="h-3 w-3 shrink-0 text-brand-500" />
                </p>
                <p className="truncate text-[10px] text-muted-foreground">Amazon | Flipkart | Meesho</p>
              </div>
            </div>
          )}
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={() => setCollapsed((c) => !c)}
          className="absolute -right-3.5 top-[22px] z-20 h-7 w-7 rounded-full border bg-background shadow-sm"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="h-3 w-3" /> : <ChevronLeft className="h-3 w-3" />}
        </Button>

        <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto px-2 py-3">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mb-1">
              {!collapsed && (
                <p className="mb-1 mt-2 px-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
                  {group.label}
                </p>
              )}
              {collapsed && <div className="my-2 h-px bg-border/60" />}
              {group.items.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
                const hasAiBadge = AI_BADGE_ITEMS.has(item.href);
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                      isActive ? "bg-primary/10 text-primary shadow-sm" : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      collapsed && "justify-center px-2",
                    )}
                  >
                    {isActive && <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-primary" />}
                    <Icon
                      className={cn(
                        "h-[18px] w-[18px] shrink-0 transition-colors",
                        isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground",
                      )}
                    />
                    {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
                    {!collapsed && hasAiBadge && (
                      <span className="shrink-0 rounded-full bg-brand-500/15 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-brand-600 dark:text-brand-400">
                        AI
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="shrink-0 border-t border-border/60 p-3">
          <div
            className={cn(
              "flex items-center gap-2.5 rounded-xl bg-muted/50 px-3 py-2.5",
              collapsed && "justify-center px-2",
            )}
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
            </span>
            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold leading-tight">Mesh API</p>
                <p className="text-[10px] text-muted-foreground">Connected</p>
              </div>
            )}
          </div>
        </div>
      </aside>
    );
  }

