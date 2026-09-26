import { Bot, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 via-brand-600 to-brand-800 text-white shadow-lg shadow-brand-500/25">
        <Bot className="h-5 w-5" />
      </div>
      <div>
        <div className="flex items-center gap-1 text-lg font-bold tracking-tight">
          <span>AI Seller OS</span>
          <Sparkles className="h-4 w-4 text-brand-500" />
        </div>
        <p className="text-xs text-muted-foreground">Amazon | Flipkart | Meesho</p>
      </div>
    </div>
  );
}

