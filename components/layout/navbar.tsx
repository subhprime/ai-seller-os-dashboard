"use client";

import { Bell, Search, ChevronDown, Store } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const NOTIFICATIONS = [
  { id: 1, title: "New order #ORD-9821", desc: "Meesho order for Blue Kurti (XL)", time: "2 min ago", unread: true, color: "bg-blue-500" },
  { id: 2, title: "Low stock alert", desc: "Cotton Saree - White has only 3 units left", time: "18 min ago", unread: true, color: "bg-amber-500" },
  { id: 3, title: "Return request #RET-441", desc: "Customer returned Red Kurta Set", time: "1 hr ago", unread: true, color: "bg-rose-500" },
  { id: 4, title: "AI Listing ready", desc: "5 new product descriptions generated", time: "3 hr ago", unread: false, color: "bg-green-500" },
  { id: 5, title: "Report generated", desc: "July monthly report is available", time: "Yesterday", unread: false, color: "bg-purple-500" },
];

export function Navbar() {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <header className="relative z-30 flex h-[60px] shrink-0 items-center gap-3 border-b border-border/60 bg-background/95 px-4 backdrop-blur-xl md:px-6">
      <div className="relative flex-1 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search products, orders, reports..."
          className="h-9 rounded-xl border-border/60 bg-muted/40 pl-9 text-sm placeholder:text-muted-foreground/70 focus-visible:bg-background"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9 rounded-xl"
            onClick={() => {
              setNotifOpen((o) => !o);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold leading-none text-white">
                {unreadCount}
              </span>
            )}
          </Button>

          {notifOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-11 z-50 w-80 rounded-2xl border border-border/60 bg-popover shadow-2xl shadow-black/10 dark:shadow-black/40">
                <div className="flex items-center justify-between border-b border-border/60 px-4 py-3">
                  <p className="text-sm font-semibold">Notifications</p>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    {unreadCount} new
                  </span>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {NOTIFICATIONS.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "cursor-pointer flex gap-3 px-4 py-3 transition-colors hover:bg-muted/50",
                        n.unread && "bg-primary/5",
                      )}
                    >
                      <div className={cn("mt-0.5 h-2.5 w-2.5 shrink-0 rounded-full", n.color)} />
                      <div className="min-w-0 flex-1">
                        <p className={cn("text-sm leading-tight", n.unread ? "font-semibold" : "font-medium")}>
                          {n.title}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">{n.desc}</p>
                        <p className="mt-1 text-[10px] text-muted-foreground/60">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border/60 px-4 py-2.5">
                  <button className="w-full text-center text-xs font-medium text-primary hover:underline">
                    View all notifications
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <ThemeToggle />

        <div className="relative">
          <button
            onClick={() => {
              setProfileOpen((o) => !o);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-xl border border-border/60 bg-muted/40 px-2.5 py-1.5 text-sm font-medium transition-all hover:bg-muted"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white shadow-sm">
              S
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-semibold leading-tight">Seller Admin</p>
              <p className="text-[10px] leading-tight text-muted-foreground">Pro Plan</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>

          {profileOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setProfileOpen(false)} />
              <div className="absolute right-0 top-11 z-50 w-56 rounded-2xl border border-border/60 bg-popover shadow-2xl shadow-black/10 dark:shadow-black/40">
                <div className="border-b border-border/60 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-sm font-bold text-white">
                      S
                    </div>
                    <div>
                      <p className="text-sm font-semibold">Seller Admin</p>
                      <p className="text-xs text-muted-foreground">seller@aiselleros.com</p>
                    </div>
                  </div>
                  <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-brand-500/10 px-2.5 py-1.5">
                    <Store className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
                    <span className="text-xs font-medium text-brand-700 dark:text-brand-300">Pro Plan - Active</span>
                  </div>
                </div>
                <div className="p-2">
                  {["Profile Settings", "Billing and Plan", "Team Members", "API Keys"].map((item) => (
                    <button
                      key={item}
                      className="flex w-full items-center rounded-xl px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      {item}
                    </button>
                  ))}
                </div>
                <div className="border-t border-border/60 p-2">
                  <button className="flex w-full items-center rounded-xl px-3 py-2 text-sm font-medium text-rose-500 transition-colors hover:bg-rose-50 dark:hover:bg-rose-950/30">
                    Sign Out
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
