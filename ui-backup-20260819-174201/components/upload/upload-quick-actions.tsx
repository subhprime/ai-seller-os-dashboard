import { ArrowRight, BrainCircuit, FileBarChart2, DatabaseZap } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const actions = [
  {
    title: "Analyze with AI",
    description: "Run AI-based insights on uploaded business reports once the AI layer is enabled.",
    icon: BrainCircuit,
    color: "from-violet-500 to-fuchsia-600",
    buttonLabel: "Analyze",
  },
  {
    title: "Generate Report",
    description: "Convert uploaded raw files into structured operational and financial summaries.",
    icon: FileBarChart2,
    color: "from-emerald-500 to-teal-600",
    buttonLabel: "Generate",
  },
  {
    title: "View Uploaded Data",
    description: "Open processed file previews and inspect rows, columns, and document metadata.",
    icon: DatabaseZap,
    color: "from-blue-500 to-cyan-600",
    buttonLabel: "View Data",
  },
];

export function UploadQuickActions() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base">Quick Actions</CardTitle>
        <CardDescription>
          Common next steps after uploading reports and seller documents.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4 md:grid-cols-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <div
              key={action.title}
              className="group rounded-2xl border border-border/60 bg-background p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <div className={cn("flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg", action.color)}>
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">{action.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{action.description}</p>
              <Button variant="outline" size="sm" className="mt-4 rounded-lg">
                {action.buttonLabel}
                <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </Button>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

