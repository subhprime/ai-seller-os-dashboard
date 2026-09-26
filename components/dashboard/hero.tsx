"use client";

import Link from "next/link";
import { ArrowRight, Bot, Sparkles, ShieldCheck, Zap } from "lucide-react";

export default function DashboardHero() {
  return (
    <section className="relative overflow-hidden rounded-[28px] border border-slate-200/70 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.035]">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.08] via-transparent to-violet-500/[0.08]" />

      <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blue-500/15 blur-3xl" />
      <div className="absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

      <div className="relative z-10 grid gap-10 p-6 md:p-8 lg:grid-cols-[1fr_360px] lg:p-10">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400">
            <Sparkles className="h-3.5 w-3.5" />
            AI-POWERED SELLER INTELLIGENCE
          </div>

          <h1 className="text-4xl font-black tracking-[-0.04em] text-slate-950 dark:text-white md:text-5xl xl:text-6xl">
            Run your entire
            <br />
            marketplace with{" "}
            <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-600 bg-clip-text text-transparent">
              AI.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-400 md:text-lg">
            Manage listings, inventory, analytics, returns and seller
            workflows from one intelligent operating system.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/dashboard/ai-workspace"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-500/25"
            >
              <Bot className="h-4 w-4" />
              Open AI Workspace
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/dashboard/products"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md dark:border-white/10 dark:bg-white/5"
            >
              Manage Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Secure seller workspace
            </span>

            <span className="flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-blue-500" />
              Mesh AI routing
            </span>
          </div>
        </div>

        <div className="hidden items-center justify-center lg:flex">
          <div className="relative">
            <div className="absolute inset-0 rounded-[40px] bg-blue-500/20 blur-3xl" />

            <div className="relative flex h-64 w-64 items-center justify-center rounded-[40px] border border-white/60 bg-white/60 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-white/5">
              <div className="absolute inset-5 rounded-[32px] border border-blue-500/10" />

              <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 via-indigo-500 to-violet-600 text-white shadow-2xl shadow-blue-500/30">
                <Bot className="h-14 w-14" />
              </div>

              <div className="absolute right-7 top-7 rounded-xl border bg-white px-3 py-2 text-xs font-bold shadow-lg dark:border-white/10 dark:bg-[#111827]">
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-emerald-500" />
                AI Online
              </div>

              <div className="absolute bottom-7 left-7 rounded-xl border bg-white px-3 py-2 text-xs font-bold shadow-lg dark:border-white/10 dark:bg-[#111827]">
                24/7 Intelligence
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
