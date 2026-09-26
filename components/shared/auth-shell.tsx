import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Logo } from "@/components/shared/logo";

export function AuthShell({
  title,
  subtitle,
  children,
  sideTitle,
  sideDescription,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  sideTitle: string;
  sideDescription: string;
}) {
  return (
    <div className="min-h-screen bg-background">
      <div className="grid min-h-screen lg:grid-cols-[1.1fr_.9fr]">
        <section className="relative hidden overflow-hidden bg-slate-950 p-10 text-white lg:flex lg:flex-col">
          <div className="absolute inset-0 bg-grid bg-[size:36px_36px] opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-500/30 via-transparent to-cyan-500/20" />
          <div className="relative z-10 flex items-center justify-between">
            <Logo />
            <ThemeToggle />
          </div>
          <div className="relative z-10 my-auto max-w-xl space-y-6">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm backdrop-blur">
              Seller Growth Command Center
            </span>
            <h1 className="text-4xl font-bold leading-tight xl:text-5xl">{sideTitle}</h1>
            <p className="text-lg text-slate-300">{sideDescription}</p>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "Marketplaces", value: "3+" },
                { label: "AI Assistants", value: "24/7" },
                { label: "Team Efficiency", value: "10x" },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold">{item.value}</p>
                  <p className="text-sm text-slate-300">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-8 lg:p-10">
          <div className="w-full max-w-md space-y-6">
            <div className="flex items-center justify-between lg:hidden">
              <Logo />
              <ThemeToggle />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
              <p className="text-sm text-muted-foreground">{subtitle}</p>
            </div>
            {children}
          </div>
        </section>
      </div>
    </div>
  );
}

