"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useForm, type FieldValues, type Path, type UseFormReturn, type DefaultValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ZodType } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type FieldConfig<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  type?: string;
  placeholder: string;
};

export function AuthForm<T extends FieldValues>({
  schema,
  defaultValues,
  fields,
  submitLabel,
  footerText,
  footerLinkLabel,
  footerHref,
  helperLinkLabel,
  helperHref,
  onSubmit,
}: {
  schema: ZodType<T>;
  defaultValues: DefaultValues<T>;
  fields: FieldConfig<T>[];
  submitLabel: string;
  footerText: string;
  footerLinkLabel: string;
  footerHref: string;
  helperLinkLabel?: string;
  helperHref?: string;
  onSubmit: (values: T, form: UseFormReturn<T>) => Promise<void>;
}) {
  const [showPasswords, setShowPasswords] = useState<Record<string, boolean>>({});
  const form = useForm<T>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: "onChange",
  });

  const isSubmitting = form.formState.isSubmitting;

  return (
    <Card className="border-border/60 shadow-xl shadow-brand-500/5">
      <CardContent className="p-6">
        <form onSubmit={form.handleSubmit((values) => onSubmit(values, form))} className="space-y-4">
          {fields.map((field) => {
            const error = form.formState.errors[field.name];
            const isPassword = field.type === "password";
            const currentType = isPassword && showPasswords[field.name] ? "text" : field.type || "text";

            return (
              <div key={String(field.name)} className="space-y-2">
                <Label htmlFor={String(field.name)}>{field.label}</Label>
                <div className="relative">
                  <Input
                    id={String(field.name)}
                    type={currentType}
                    placeholder={field.placeholder}
                    autoComplete={field.name.toLowerCase().includes("password") ? "current-password" : "on"}
                    className={cn(error && "border-destructive focus-visible:ring-destructive")}
                    {...form.register(field.name)}
                  />
                  {isPassword && (
                    <button
                      type="button"
                      onClick={() =>
                        setShowPasswords((prev) => ({
                          ...prev,
                          [field.name]: !prev[field.name],
                        }))
                      }
                      className="absolute inset-y-0 right-3 inline-flex items-center text-muted-foreground"
                      aria-label="Toggle password visibility"
                    >
                      {showPasswords[field.name] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  )}
                </div>
                {error && <p className="text-sm text-destructive">{String(error.message)}</p>}
              </div>
            );
          })}

          {helperHref && helperLinkLabel && (
            <div className="flex justify-end">
              <Link href={helperHref} className="text-sm font-medium text-primary hover:underline">
                {helperLinkLabel}
              </Link>
            </div>
          )}

          <Button type="submit" className="w-full" size="lg" variant="gradient" disabled={isSubmitting}>
            {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
            {submitLabel}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {footerText}{" "}
          <Link href={footerHref} className="font-semibold text-primary hover:underline">
            {footerLinkLabel}
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}

