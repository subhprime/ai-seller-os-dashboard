"use client";

import {
  MessageSquareHeart,
  Bot,
  Copy,
  Languages,
  Sparkles,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function CustomerReplyPage() {
  return (
    <div className="space-y-6 p-6">

      <div className="rounded-3xl border bg-card p-8 shadow-sm">
        <div className="flex items-center gap-4">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 dark:bg-violet-900/20">
            <MessageSquareHeart className="h-8 w-8 text-violet-600" />
          </div>

          <div>
            <h1 className="text-4xl font-bold">
              AI Customer Reply
            </h1>

            <p className="mt-2 text-muted-foreground">
              Generate professional customer replies using AI for Meesho,
              Amazon and Flipkart.
            </p>
          </div>

        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <div className="rounded-2xl border bg-card p-6">

          <h2 className="text-xl font-semibold">
            Customer Message
          </h2>

          <textarea
            rows={10}
            placeholder="Paste customer message..."
            className="mt-5 w-full rounded-xl border p-4"
          />

          <select className="mt-4 w-full rounded-xl border p-3">
            <option>English</option>
            <option>Hindi</option>
            <option>Hinglish</option>
          </select>

          <Button className="mt-5 w-full">
            <Sparkles className="mr-2 h-4 w-4" />
            Generate AI Reply
          </Button>

        </div>

        <div className="rounded-2xl border bg-card p-6">

          <h2 className="text-xl font-semibold">
            AI Generated Reply
          </h2>

          <div className="mt-5 rounded-xl bg-muted p-5 min-h-[250px]">

            <Bot className="mb-3 h-6 w-6 text-primary" />

            <p className="text-muted-foreground">
              AI generated customer reply will appear here...
            </p>

          </div>

          <div className="mt-5 flex gap-3">

            <Button className="flex-1">
              <Copy className="mr-2 h-4 w-4" />
              Copy
            </Button>

            <Button variant="outline" className="flex-1">
              <Languages className="mr-2 h-4 w-4" />
              Translate
            </Button>

          </div>

        </div>

      </div>

      <div className="rounded-2xl border bg-card p-6">

        <h2 className="text-xl font-semibold">
          AI Suggestions
        </h2>

        <div className="mt-5 grid gap-4 md:grid-cols-3">

          <div className="rounded-xl border p-5">
            <Send className="mb-3 h-6 w-6 text-blue-600" />

            <h3 className="font-semibold">
              Professional
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Formal customer support reply.
            </p>
          </div>

          <div className="rounded-xl border p-5">
            <Sparkles className="mb-3 h-6 w-6 text-emerald-600" />

            <h3 className="font-semibold">
              Friendly
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Warm and polite customer response.
            </p>
          </div>

          <div className="rounded-xl border p-5">
            <Bot className="mb-3 h-6 w-6 text-violet-600" />

            <h3 className="font-semibold">
              AI Smart Reply
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Context-aware marketplace reply.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}