"use client";

import Link from "next/link";
import { ArrowRight, Bot, Sparkles } from "lucide-react";

export default function DashboardHero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border bg-card p-6 shadow-md md:p-8">
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/10" />
      <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-green-500/10" />

      <div className="relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            AI Seller OS
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Grow your marketplace business with{" "}
            <span className="text-primary">AI</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground md:text-lg">
            Manage products, inventory, reports and seller workflows from one
            intelligent workspace powered by AI.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/dashboard/ai"
              className="inline-flex items-center gap-2 rounded-lg bg-[#16A34A] px-5 py-3 font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90"
            >
              <Bot className="h-5 w-5" />
              Open AI Workspace
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/dashboard/products"
              className="inline-flex items-center gap-2 rounded-lg border-2 border-primary px-5 py-3 font-semibold text-primary transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary/5"
            >
              Manage Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="relative hidden shrink-0 lg:block">
          <div className="flex h-40 w-40 items-center justify-center rounded-3xl bg-primary/10">
            <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-primary text-white shadow-lg">
              <Bot className="h-12 w-12" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
