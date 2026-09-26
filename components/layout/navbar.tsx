"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  Bell,
  Search,
  ChevronDown,
  Store,
  Command,
} from "lucide-react";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const NOTIFICATIONS = [
  {
    id: 1,
    title: "New order #ORD-9821",
    desc: "Meesho order for Blue Kurti (XL)",
    time: "2 min ago",
    unread: true,
    color: "bg-blue-500",
  },
  {
    id: 2,
    title: "Low stock alert",
    desc: "Cotton Saree - White has only 3 units left",
    time: "18 min ago",
    unread: true,
    color: "bg-amber-500",
  },
  {
    id: 3,
    title: "Return request #RET-441",
    desc: "Customer returned Red Kurta Set",
    time: "1 hr ago",
    unread: true,
    color: "bg-rose-500",
  },
  {
    id: 4,
    title: "AI Listing Ready",
    desc: "5 new product descriptions generated",
    time: "3 hr ago",
    unread: false,
    color: "bg-emerald-500",
  },
];

export function Navbar() {
  const router = useRouter();
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const unreadCount = NOTIFICATIONS.filter((n) => n.unread).length;

  return (
    <header className="relative z-30 flex h-[72px] shrink-0 items-center gap-3 border-b border-slate-200/70 bg-white/75 px-4 backdrop-blur-2xl dark:border-white/10 dark:bg-[#090d16]/75 md:px-6">
      {/* Search */}
      <div className="relative max-w-xl flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

        <Input
          placeholder="Search products, orders, reports..."
          className="h-10 rounded-xl border-slate-200 bg-slate-100/70 pl-10 pr-12 text-sm shadow-none transition-all focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-500/10 dark:border-white/10 dark:bg-white/5 dark:focus:bg-white/[0.07]"
        />

        <div className="pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 items-center gap-1 rounded-md border bg-white px-1.5 py-0.5 text-[10px] text-slate-400 shadow-sm dark:border-white/10 dark:bg-white/5 sm:flex">
          <Command className="h-3 w-3" />
          K
        </div>
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Notifications */}
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="relative h-10 w-10 rounded-xl hover:bg-slate-100 dark:hover:bg-white/5"
            onClick={() => {
              setNotifOpen(!notifOpen);
              setProfileOpen(false);
            }}
          >
            <Bell className="h-[18px] w-[18px]" />

            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-bold text-white ring-2 ring-white dark:ring-[#090d16]">
                {unreadCount}
              </span>
            )}
          </Button>

          {notifOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setNotifOpen(false)}
              />

              <div className="absolute right-0 top-12 z-50 w-[340px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-white/10 dark:bg-[#111827]">
                <div className="flex items-center justify-between border-b px-4 py-3 dark:border-white/10">
                  <div>
                    <p className="font-semibold">Notifications</p>
                    <p className="text-[11px] text-muted-foreground">
                      Latest seller activity
                    </p>
                  </div>

                  <span className="rounded-full bg-blue-500/10 px-2 py-1 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    {unreadCount} New
                  </span>
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {NOTIFICATIONS.map((n) => (
                    <div
                      key={n.id}
                      className={cn(
                        "flex gap-3 border-b px-4 py-3.5 transition hover:bg-slate-50 dark:border-white/5 dark:hover:bg-white/5",
                        n.unread && "bg-blue-500/[0.025]"
                      )}
                    >
                      <div
                        className={cn(
                          "mt-1 h-2.5 w-2.5 shrink-0 rounded-full",
                          n.color
                        )}
                      />

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold">{n.title}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {n.desc}
                        </p>
                        <p className="mt-1 text-[10px] text-muted-foreground">
                          {n.time}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <ThemeToggle />

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 shadow-sm transition hover:border-blue-200 hover:shadow-md dark:border-white/10 dark:bg-white/5"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-xs font-bold text-white shadow-md shadow-blue-500/20">
              S
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-xs font-bold">Seller Admin</p>
              <p className="text-[10px] text-muted-foreground">
                Pro Plan
              </p>
            </div>

            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>

          {profileOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setProfileOpen(false)}
              />

              <div className="absolute right-0 top-12 z-50 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-white/10 dark:bg-[#111827]">
                <div className="border-b bg-gradient-to-br from-blue-500/10 to-violet-500/10 p-4 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 font-bold text-white">
                      S
                    </div>

                    <div>
                      <p className="font-semibold">Seller Admin</p>
                      <p className="text-xs text-muted-foreground">
                        seller@aiselleros.com
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-blue-500/10 bg-blue-500/5 px-3 py-2.5">
                    <Store className="h-4 w-4 text-blue-500" />
                    <span className="text-xs font-semibold">
                      Pro Plan · Active
                    </span>
                  </div>
                </div>

                <div className="p-2">
                  {[
                    ["/dashboard/profile", "Profile Settings"],
                    ["/dashboard/billing", "Billing and Plan"],
                    ["/dashboard/team", "Team Members"],
                    ["/dashboard/api-keys", "API Keys"],
                  ].map(([href, label]) => (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setProfileOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-sm transition hover:bg-slate-100 dark:hover:bg-white/5"
                    >
                      {label}
                    </Link>
                  ))}
                </div>

                <div className="border-t p-2 dark:border-white/10">
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      router.push("/login");
                    }}
                    className="w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-600 transition hover:bg-red-50 dark:hover:bg-red-950/20"
                  >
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
