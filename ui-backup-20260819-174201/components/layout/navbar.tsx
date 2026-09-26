"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
  Bell,
  Search,
  ChevronDown,
  Store,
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
    color: "bg-green-500",
  },
  {
    id: 5,
    title: "Report Generated",
    desc: "July monthly report is available",
    time: "Yesterday",
    unread: false,
    color: "bg-purple-500",
  },
];

export function Navbar() {
  const router = useRouter();

  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const unreadCount = NOTIFICATIONS.filter(
    (n) => n.unread
  ).length;
    return (
    <header className="relative z-30 flex h-[60px] shrink-0 items-center gap-3 border-b border-border/60 bg-background/95 px-4 backdrop-blur-xl md:px-6">

      {/* Search */}

      <div className="relative flex-1 max-w-md">

        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

        <Input
          placeholder="Search products, orders, reports..."
          className="h-9 rounded-xl border-border/60 bg-muted/40 pl-9 text-sm"
        />

      </div>

      <div className="ml-auto flex items-center gap-2">

        {/* Notification */}

        <div className="relative">

          <Button
            variant="ghost"
            size="icon"
            className="relative h-9 w-9 rounded-xl"
            onClick={() => {
              setNotifOpen(!notifOpen);
              setProfileOpen(false);
            }}
          >

            <Bell className="h-4 w-4" />

            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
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

              <div className="absolute right-0 top-11 z-50 w-80 rounded-2xl border bg-popover shadow-2xl">

                <div className="flex items-center justify-between border-b px-4 py-3">

                  <p className="font-semibold">
                    Notifications
                  </p>

                  <span className="rounded-full bg-primary/10 px-2 py-1 text-xs text-primary">
                    {unreadCount} New
                  </span>

                </div>

                <div className="max-h-80 overflow-y-auto">

                  {NOTIFICATIONS.map((n) => (

                    <div
                      key={n.id}
                      className={cn(
                        "flex gap-3 px-4 py-3 hover:bg-muted cursor-pointer",
                        n.unread && "bg-primary/5"
                      )}
                    >

                      <div
                        className={cn(
                          "mt-1 h-2.5 w-2.5 rounded-full",
                          n.color
                        )}
                      />

                      <div className="flex-1">

                        <p className="text-sm font-semibold">
                          {n.title}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {n.desc}
                        </p>

                        <p className="text-[10px] text-muted-foreground">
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

        {/* Profile Button */}

        <div className="relative">

          <button
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2 rounded-xl border px-3 py-2"
          >

            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-xs font-bold text-white">
              S
            </div>

            <div className="hidden sm:block text-left">

              <p className="text-xs font-semibold">
                Seller Admin
              </p>

              <p className="text-[10px] text-muted-foreground">
                Pro Plan
              </p>

            </div>

            <ChevronDown className="h-4 w-4" />

          </button>
                    {profileOpen && (
            <>
              <div
                className="fixed inset-0 z-40"
                onClick={() => setProfileOpen(false)}
              />

              <div className="absolute right-0 top-11 z-50 w-64 rounded-2xl border border-border/60 bg-popover shadow-2xl">

                {/* Profile Header */}

                <div className="border-b border-border/60 px-4 py-3">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white font-bold">
                      S
                    </div>

                    <div>

                      <p className="font-semibold">
                        Seller Admin
                      </p>

                      <p className="text-xs text-muted-foreground">
                        seller@aiselleros.com
                      </p>

                    </div>

                  </div>

                  <div className="mt-3 rounded-lg bg-brand-500/10 px-3 py-2">

                    <div className="flex items-center gap-2">

                      <Store className="h-4 w-4 text-brand-600" />

                      <span className="text-xs font-medium">
                        Pro Plan - Active
                      </span>

                    </div>

                  </div>

                </div>

                {/* Menu */}

                <div className="p-2">

                  <Link
                    href="/dashboard/profile"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-lg px-3 py-2 hover:bg-muted"
                  >
                    Profile Settings
                  </Link>

                  <Link
                    href="/dashboard/billing"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-lg px-3 py-2 hover:bg-muted"
                  >
                    Billing and Plan
                  </Link>

                  <Link
                    href="/dashboard/team"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-lg px-3 py-2 hover:bg-muted"
                  >
                    Team Members
                  </Link>

                  <Link
                    href="/dashboard/api-keys"
                    onClick={() => setProfileOpen(false)}
                    className="block rounded-lg px-3 py-2 hover:bg-muted"
                  >
                    API Keys
                  </Link>

                </div>

                {/* Footer */}

                <div className="border-t border-border/60 p-2">

                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      router.push("/login");
                    }}
                    className="w-full rounded-lg px-3 py-2 text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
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