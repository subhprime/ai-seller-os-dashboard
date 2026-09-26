import Link from "next/link";
import Hero3D from "@/components/landing/Hero3D";
import Features3D from "@/components/Features3D";

import {
  ArrowRight,
  BarChart3,
  Boxes,
  BrainCircuit,
  Check,
  FileSpreadsheet,
  PackageSearch,
  RotateCcw,
  Search,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";

import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";

const tools = [
  {
    icon: BrainCircuit,
    title: "AI Listing",
    subtitle: "Listing Creator",
    description:
      "Create marketplace-ready product listings with AI.",
  },
  {
    icon: Search,
    title: "SEO Optimizer",
    subtitle: "Search Growth",
    description:
      "Improve titles, keywords and catalog visibility.",
  },
  {
    icon: Boxes,
    title: "Inventory AI",
    subtitle: "Stock Intelligence",
    description:
      "Predict stock requirements before you run out.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    subtitle: "Seller Intelligence",
    description:
      "Understand revenue, orders and seller performance.",
  },
  {
    icon: FileSpreadsheet,
    title: "Excel Generator",
    subtitle: "Data Automation",
    description:
      "Turn seller data into ready-to-use Excel files.",
  },
  {
    icon: RotateCcw,
    title: "Return Analysis",
    subtitle: "Loss Intelligence",
    description:
      "Find why customers return products and reduce losses.",
  },
];

const marketplace = [
  {
    name: "Amazon",
    description: "Manage catalog, sales and seller data.",
  },
  {
    name: "Flipkart",
    description: "Turn marketplace data into decisions.",
  },
  {
    name: "Meesho",
    description: "Track products, returns and growth.",
  },
];

const stats = [
  {
    value: "01",
    title: "AI Workspace",
    description:
      "Everything your seller business needs in one place.",
  },
  {
    value: "06+",
    title: "AI Workflows",
    description:
      "Listing, SEO, inventory, analytics, Excel and returns.",
  },
  {
    value: "03",
    title: "Marketplaces",
    description:
      "Built around modern ecommerce seller workflows.",
  },
];

export default function SplashPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">

      {/* =========================
          BACKGROUND
      ========================== */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div
          className="
            absolute inset-0 opacity-25
            [background-image:linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)]
            [background-size:72px_72px]
          "
        />

        <div className="absolute left-1/2 top-[8%] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[180px]" />

        <div className="absolute right-[-180px] top-[35%] h-[600px] w-[600px] rounded-full bg-emerald-500/[0.08] blur-[180px]" />

        <div className="absolute left-[-200px] top-[65%] h-[550px] w-[550px] rounded-full bg-cyan-500/[0.05] blur-[170px]" />
      </div>

      {/* =========================
          NAVBAR
      ========================== */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/[0.06] bg-black/75 backdrop-blur-2xl">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5">

          <Logo />

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.055] px-2 py-1.5 md:flex">

            <a
              href="#features"
              className="rounded-full px-5 py-2 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
            >
              Features
            </a>

            <a
              href="#intelligence"
              className="rounded-full px-5 py-2 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
            >
              AI Intelligence
            </a>

            <a
              href="#analytics"
              className="rounded-full px-5 py-2 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
            >
              Analytics
            </a>

            <a
              href="#pricing"
              className="rounded-full px-5 py-2 text-sm text-white/65 transition hover:bg-white/10 hover:text-white"
            >
              Pricing
            </a>

          </nav>

          <div className="flex items-center gap-3">

            <ThemeToggle />

            <Button
              asChild
              className="
                rounded-full
                border border-white/10
                bg-gradient-to-r
                from-cyan-500/80
                to-blue-500
                text-white
                shadow-[0_0_30px_rgba(34,211,238,0.12)]
                transition
                hover:scale-[1.02]
                hover:from-cyan-400
                hover:to-blue-400
              "
            >
              <Link href="/login">
                Login
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>

          </div>
        </div>
      </header>

      {/* =========================
          HERO
      ========================== */}
      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-12 pt-28 lg:min-h-[850px] lg:pt-32">

        <div className="grid items-center gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-0">

          {/* LEFT HERO CONTENT */}
          <div className="relative z-20 max-w-2xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-2 text-xs font-medium text-emerald-300 shadow-[0_0_25px_rgba(16,185,129,0.06)]">

              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />

              Built for modern ecommerce sellers

            </div>

            <h1 className="max-w-2xl text-[48px] font-bold leading-[0.96] tracking-[-0.045em] sm:text-6xl lg:text-[76px]">

              Your entire
              <br />

              seller business.
              <br />

              <span className="bg-gradient-to-r from-white via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
                One AI OS.
              </span>

            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-white/50 sm:text-lg">
              AI Seller OS brings listings, inventory, analytics, returns,
              profit and seller intelligence into one powerful workspace.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Button
                asChild
                size="xl"
                className="
                  h-12
                  rounded-full
                  bg-gradient-to-r
                  from-cyan-400
                  to-emerald-500
                  px-7
                  font-semibold
                  text-black
                  shadow-[0_0_45px_rgba(45,212,191,0.2)]
                  transition
                  hover:scale-[1.02]
                  hover:opacity-95
                "
              >
                <Link href="/signup">
                  Start Selling Smarter
                  <ArrowRight />
                </Link>
              </Button>

              <Button
                asChild
                size="xl"
                variant="outline"
                className="
                  h-12
                  rounded-full
                  border-white/15
                  bg-white/[0.035]
                  px-7
                  text-white
                  hover:bg-white/[0.08]
                "
              >
                <Link href="/dashboard">
                  Explore Dashboard
                </Link>
              </Button>

            </div>

            {/* CHECKS */}
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/40 sm:text-sm">

              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-cyan-400" />
                AI workflows
              </span>

              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                Seller analytics
              </span>

              <span className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5 text-purple-400" />
                Multi-marketplace
              </span>

            </div>

            {/* MARKETPLACE BADGES */}
            <div className="mt-9 flex flex-wrap items-center gap-3">

              <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/25">
                Built for
              </span>

              {marketplace.map((item) => (
                <div
                  key={item.name}
                  className="
                    rounded-full
                    border border-white/10
                    bg-white/[0.035]
                    px-4
                    py-2
                    text-xs
                    font-medium
                    text-white/55
                    backdrop-blur-sm
                  "
                >
                  {item.name}
                </div>
              ))}

            </div>

          </div>

          {/* =========================
              RIGHT 3D HERO
          ========================== */}
          <div className="relative -mx-5 mt-[-15px] min-h-[540px] lg:-ml-8 lg:mt-0 lg:min-h-[680px]">

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[430px] w-[430px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[0.05] blur-[100px]" />

            <Hero3D />

          </div>

        </div>

      </section>

      {/* =========================
          FEATURES 3D
          HERO KE BAHAR
      ========================== */}
      <section
        id="features"
        className="relative z-10"
      >
        <Features3D />
      </section>

      {/* =========================
          TRUST / STATS
      ========================== */}
      <section className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]">

        <div className="mx-auto grid max-w-7xl divide-y divide-white/[0.06] px-5 md:grid-cols-3 md:divide-x md:divide-y-0">

          {stats.map((stat) => (
            <div
              key={stat.title}
              className="flex items-center gap-5 px-2 py-8 md:px-8"
            >

              <div className="text-3xl font-bold text-cyan-300/90">
                {stat.value}
              </div>

              <div>

                <div className="text-sm font-semibold text-white">
                  {stat.title}
                </div>

                <p className="mt-1 text-xs leading-5 text-white/35">
                  {stat.description}
                </p>

              </div>

            </div>
          ))}

        </div>

      </section>

      {/* =========================
          AI INTELLIGENCE
      ========================== */}
      <section
        id="intelligence"
        className="relative z-10 border-t border-white/[0.06] py-28"
      >

        <div className="mx-auto max-w-7xl px-5">

          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-4 flex items-center justify-center gap-2 text-sm font-medium text-emerald-400">
              <Sparkles className="h-4 w-4" />
              AI SELLER INTELLIGENCE
            </div>

            <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">

              One AI Core.
              <br />

              <span className="text-white/40">
                Every seller workflow.
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/40">
              Connect every important part of your ecommerce business to one
              intelligent seller operating system.
            </p>

          </div>

          <div className="relative mx-auto mt-20 max-w-6xl">

            {/* CORE GLOW */}
            <div className="pointer-events-none absolute left-1/2 top-[120px] h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[110px]" />

            {/* CENTER CORE */}
            <div className="relative mx-auto flex h-52 w-52 items-center justify-center rounded-full border border-cyan-400/30 bg-[#021414] shadow-[0_0_100px_rgba(45,212,191,0.2)]">

              <div className="absolute inset-5 rounded-full border border-cyan-400/20" />

              <div className="absolute inset-10 rounded-full border border-emerald-400/20" />

              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 shadow-[0_0_60px_rgba(45,212,191,0.55)]">

                <BrainCircuit className="h-10 w-10 text-black" />

              </div>

            </div>

            {/* TOOL GRID */}
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

              {tools.map((tool) => {
                const Icon = tool.icon;

                return (
                  <div
                    key={tool.title}
                    className="
                      group
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/[0.035]
                      p-5
                      transition
                      duration-300
                      hover:-translate-y-1
                      hover:border-emerald-400/35
                      hover:bg-emerald-400/[0.04]
                    "
                  >

                    <div className="flex items-start gap-4">

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 transition group-hover:scale-105">

                        <Icon className="h-5 w-5 text-emerald-300" />

                      </div>

                      <div>

                        <h3 className="font-semibold text-white">
                          {tool.title}
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-white/40">
                          {tool.description}
                        </p>

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          BEFORE / AFTER
      ========================== */}
      <section className="relative z-10 border-t border-white/[0.06] py-28">

        <div className="mx-auto max-w-7xl px-5">

          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-4 text-sm font-medium text-cyan-400">
              WHY AI SELLER OS
            </div>

            <h2 className="text-4xl font-bold sm:text-5xl">

              Stop switching.
              <br />

              <span className="text-white/40">
                Start operating.
              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/40">
              Replace scattered seller workflows with one intelligent
              operating system.
            </p>

          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">

            {/* BEFORE */}
            <div className="rounded-3xl border border-red-400/15 bg-red-400/[0.025] p-7">

              <div className="mb-6 flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-red-400/20 bg-red-400/10 text-red-300">

                  <TrendingUp className="h-5 w-5 rotate-180" />

                </div>

                <div>

                  <p className="text-xs uppercase tracking-[0.15em] text-red-300/60">
                    Before
                  </p>

                  <h3 className="font-semibold">
                    Traditional seller workflow
                  </h3>

                </div>

              </div>

              <div className="space-y-4">

                {[
                  "Multiple dashboards",
                  "Manual Excel work",
                  "Manual product analysis",
                  "Hard-to-track returns",
                  "Slow business decisions",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/45"
                  >

                    <span className="flex h-5 w-5 items-center justify-center rounded-full border border-red-400/20 text-[10px] text-red-300">
                      ×
                    </span>

                    {item}

                  </div>
                ))}

              </div>

            </div>

            {/* AFTER */}
            <div className="rounded-3xl border border-emerald-400/20 bg-emerald-400/[0.035] p-7 shadow-[0_0_70px_rgba(16,185,129,0.05)]">

              <div className="mb-6 flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-400/25 bg-emerald-400/10 text-emerald-300">

                  <Zap className="h-5 w-5" />

                </div>

                <div>

                  <p className="text-xs uppercase tracking-[0.15em] text-emerald-300/60">
                    After
                  </p>

                  <h3 className="font-semibold">
                    AI Seller OS
                  </h3>

                </div>

              </div>

              <div className="space-y-4">

                {[
                  "One intelligent workspace",
                  "AI-powered automation",
                  "Seller intelligence",
                  "Return & inventory insights",
                  "Faster decisions",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 text-sm text-white/70"
                  >

                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">

                      <Check className="h-3 w-3" />

                    </span>

                    {item}

                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          ANALYTICS
      ========================== */}
      <section
        id="analytics"
        className="relative z-10 border-t border-white/[0.06] py-28"
      >

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2">

          <div>

            <div className="mb-4 flex items-center gap-2 text-sm font-medium text-cyan-400">
              <BarChart3 className="h-4 w-4" />
              SELLER ANALYTICS
            </div>

            <h2 className="text-4xl font-bold sm:text-5xl lg:text-6xl">

              Stop guessing.
              <br />

              <span className="text-white/40">
                Start knowing.
              </span>

            </h2>

            <p className="mt-6 max-w-lg leading-7 text-white/40">
              Turn your seller data into clear decisions with revenue,
              inventory, returns, catalog and profit intelligence.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "Revenue intelligence",
                "Inventory forecasting",
                "Return pattern detection",
                "Profit optimization",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-white/70"
                >

                  <Check className="h-4 w-4 text-emerald-400" />

                  {item}

                </div>
              ))}

            </div>

          </div>

          {/* DASHBOARD MOCKUP */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#071010] p-5 shadow-[0_0_100px_rgba(45,212,191,0.08)]">

            <div className="absolute right-[-80px] top-[-80px] h-56 w-56 rounded-full bg-cyan-400/10 blur-[80px]" />

            <div className="relative mb-5 flex items-center justify-between">

              <div>

                <p className="text-xs text-white/40">
                  TOTAL REVENUE
                </p>

                <p className="mt-1 text-3xl font-bold">
                  ₹2,41,383
                </p>

              </div>

              <div className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-400">
                +28.4%
              </div>

            </div>

            <div className="flex h-52 items-end gap-3">

              {[30, 45, 38, 62, 55, 78, 70, 92, 82, 100].map(
                (height, index) => (
                  <div
                    key={index}
                    className="flex-1 rounded-t-lg bg-gradient-to-t from-cyan-500/20 to-emerald-400"
                    style={{
                      height: `${height}%`,
                    }}
                  />
                )
              )}

            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

                <p className="text-[10px] text-white/35">
                  ORDERS
                </p>

                <p className="mt-1 font-semibold">
                  3,063
                </p>

              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

                <p className="text-[10px] text-white/35">
                  PROFIT
                </p>

                <p className="mt-1 font-semibold text-emerald-300">
                  +18.2%
                </p>

              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">

                <p className="text-[10px] text-white/35">
                  RETURNS
                </p>

                <p className="mt-1 font-semibold">
                  5.3%
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =========================
          HOW IT WORKS
      ========================== */}
      <section className="relative z-10 border-t border-white/[0.06] py-28">

        <div className="mx-auto max-w-7xl px-5">

          <div className="mx-auto max-w-3xl text-center">

            <div className="mb-4 text-sm font-medium text-emerald-400">
              HOW IT WORKS
            </div>

            <h2 className="text-4xl font-bold sm:text-5xl">

              Data in.
              <br />

              <span className="text-white/40">
                Decisions out.
              </span>

            </h2>

          </div>

          <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-4">

            {[
              {
                number: "01",
                title: "Upload",
                text: "Connect your seller data.",
              },
              {
                number: "02",
                title: "Analyze",
                text: "AI understands your business.",
              },
              {
                number: "03",
                title: "Decide",
                text: "Get clear seller insights.",
              },
              {
                number: "04",
                title: "Grow",
                text: "Take faster action.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
              >

                <div className="text-sm font-bold text-cyan-400">
                  {step.number}
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-white/40">
                  {step.text}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* =========================
          PRICING
      ========================== */}
      <section
        id="pricing"
        className="relative z-10 border-t border-white/[0.06] py-28"
      >

        <div className="mx-auto max-w-5xl px-5 text-center">

          <div className="mb-4 text-sm font-medium text-emerald-400">
            SIMPLE PRICING
          </div>

          <h2 className="text-4xl font-bold sm:text-5xl lg:text-6xl">

            Everything you need
            <br />

            <span className="text-white/40">
              to grow.
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-xl text-white/40">
            One workspace for your entire seller operation.
          </p>

          <div className="mx-auto mt-12 max-w-md rounded-3xl border border-emerald-400/30 bg-gradient-to-b from-emerald-400/[0.08] to-white/[0.02] p-7 text-left shadow-[0_0_80px_rgba(16,185,129,0.08)]">

            <div className="mb-6">

              <p className="text-sm text-white/50">
                AI SELLER OS
              </p>

              <div className="mt-2 flex items-end gap-2">

                <span className="text-5xl font-bold">
                  ₹999
                </span>

                <span className="pb-2 text-white/40">
                  /month
                </span>

              </div>

            </div>

            <div className="space-y-4">

              {[
                "AI Seller Copilot",
                "AI Listing & SEO",
                "Inventory Intelligence",
                "Return Analysis",
                "Profit Calculator",
                "Seller Analytics",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm text-white/70"
                >

                  <Check className="h-4 w-4 text-emerald-400" />

                  {item}

                </div>
              ))}

            </div>

            <Button
              asChild
              className="mt-8 h-12 w-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-500 font-semibold text-black hover:opacity-90"
            >
              <Link href="/signup">
                Get Started Now
                <ArrowRight />
              </Link>
            </Button>

          </div>

        </div>

      </section>

      {/* =========================
          FINAL CTA
      ========================== */}
      <section className="relative z-10 overflow-hidden border-t border-white/[0.06] py-32">

        <div className="absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/[0.08] blur-[140px]" />

        <div className="relative mx-auto max-w-4xl px-5 text-center">

          <Sparkles className="mx-auto mb-6 h-8 w-8 text-emerald-400" />

          <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">

            Your marketplace.
            <br />

            <span className="bg-gradient-to-r from-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              Your AI.
            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-xl text-white/40">
            One AI-powered operating system for the future of ecommerce.
          </p>

          <Button
            asChild
            size="xl"
            className="mt-9 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-500 px-8 font-semibold text-black shadow-[0_0_60px_rgba(16,185,129,0.2)] hover:opacity-90"
          >
            <Link href="/signup">
              Start Selling Smarter
              <ArrowRight />
            </Link>
          </Button>

        </div>

      </section>

      {/* =========================
          FOOTER
      ========================== */}
      <footer className="relative z-10 border-t border-white/10 py-10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-sm text-white/35 md:flex-row">

          <Logo />

          <p>
            © {new Date().getFullYear()} AI Seller OS
          </p>

          <p>
            Built for modern ecommerce sellers.
          </p>

        </div>

      </footer>

    </main>
  );
}