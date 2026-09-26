import Link from "next/link";
import { ArrowRight, BarChart3, BrainCircuit, Boxes, Sparkles } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    title: "Unified Seller Intelligence",
    description: "Track orders, payouts, ad performance, and operations across Meesho, Amazon, and Flipkart from one place.",
    icon: Boxes,
  },
  {
    title: "AI Copilot via Mesh API",
    description: "Every AI workflow routes through Mesh API to generate insights, recommendations, and seller actions safely.",
    icon: BrainCircuit,
  },
  {
    title: "Growth-Focused Analytics",
    description: "Measure revenue trends, catalog health, and campaign opportunities with dashboard-first visual reporting.",
    icon: BarChart3,
  },
];

export default function SplashPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="absolute inset-0 bg-grid bg-[size:40px_40px] opacity-[0.04]" />
      <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-brand-500/20 via-brand-500/5 to-transparent" />

      <div className="container relative z-10 py-6">
        <header className="flex items-center justify-between rounded-3xl border bg-background/70 px-4 py-3 backdrop-blur-xl">
          <Logo />
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button asChild variant="outline">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild variant="gradient">
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </header>

        <section className="mx-auto flex min-h-[calc(100vh-110px)] max-w-6xl flex-col justify-center py-16">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border bg-background/80 px-4 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur">
              <Sparkles className="h-4 w-4 text-brand-500" /> Production-ready AI SaaS foundation
            </div>
            <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl xl:text-7xl">
              Run your complete seller business from one AI-powered operating system.
            </h1>
            <p className="mt-6 text-balance text-base text-muted-foreground sm:text-lg">
              AI Seller OS helps ecommerce sellers manage operations, catalog growth, analytics, and AI-assisted decisions for Meesho, Amazon, and Flipkart.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button asChild size="xl" variant="gradient">
                <Link href="/signup" className="group">
                  Start Free <ArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link href="/onboarding">View Onboarding</Link>
              </Button>
            </div>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="glass border-border/50 shadow-xl shadow-brand-500/5">
                  <CardContent className="p-6">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold">{feature.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}

