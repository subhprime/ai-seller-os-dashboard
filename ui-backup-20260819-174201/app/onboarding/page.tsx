"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ChevronRight, LoaderCircle, StoreIcon } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

import { Logo } from "@/components/shared/logo";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

import {
  onboardingStep1Schema,
  onboardingStep2Schema,
  onboardingStep3Schema,
  type OnboardingStep1Values,
  type OnboardingStep2Values,
  type OnboardingStep3Values,
} from "@/lib/validations/onboarding";

const TOTAL_STEPS = 3;

const businessTypes = [
  { value: "individual", label: "Individual" },
  { value: "proprietorship", label: "Proprietorship" },
  { value: "partnership", label: "Partnership" },
  { value: "pvt_ltd", label: "Pvt Ltd / LLP" },
];

const marketplaces = [
  {
    id: "meesho" as const,
    label: "Meesho",
    bg: "bg-rose-50 dark:bg-rose-950/30",
    ring: "ring-rose-300 dark:ring-rose-700",
    icon: "M",
  },
  {
    id: "amazon" as const,
    label: "Amazon",
    bg: "bg-amber-50 dark:bg-amber-950/30",
    ring: "ring-amber-300 dark:ring-amber-700",
    icon: "A",
  },
  {
    id: "flipkart" as const,
    label: "Flipkart",
    bg: "bg-sky-50 dark:bg-sky-950/30",
    ring: "ring-sky-300 dark:ring-sky-700",
    icon: "F",
  },
];

const catalogSizes = ["1-50", "51-500", "500+"];
const orderRanges = ["<100", "100-1000", "1000-10000", "10000+"];
const primaryGoals = [
  { value: "grow_sales", label: "Grow Sales" },
  { value: "reduce_returns", label: "Reduce Returns" },
  { value: "improve_listing", label: "Improve Listings" },
  { value: "automate_ops", label: "Automate Operations" },
];

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="mb-8 space-y-3">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Step {current} of {total}</span>
        <span>{Math.round((current / total) * 100)}% complete</span>
      </div>
      <Progress value={(current / total) * 100} className="h-2.5" />
      <div className="flex items-center gap-4">
        {Array.from({ length: total }).map((_, i) => {
          const step = i + 1;
          const state = step < current ? "done" : step === current ? "active" : "pending";
          return (
            <div key={step} className="flex items-center gap-1">
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-full border-2 text-xs font-semibold transition-all",
                  state === "done" && "border-primary bg-primary text-primary-foreground",
                  state === "active" && "border-primary bg-primary/10 text-primary",
                  state === "pending" && "border-muted text-muted-foreground",
                )}
              >
                {state === "done" ? <CheckCircle2 className="h-4 w-4" /> : step}
              </div>
              {i < total - 1 && (
                <div className={cn("h-0.5 w-10 rounded-full", step < current ? "bg-primary" : "bg-muted")} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Step1({ onNext }: { onNext: (d: OnboardingStep1Values) => void }) {
  const form = useForm<OnboardingStep1Values>({
    resolver: zodResolver(onboardingStep1Schema),
    defaultValues: { businessName: "", businessType: "proprietorship", gst: "", phone: "" },
    mode: "onChange",
  });
  const { register, handleSubmit, setValue, watch, formState: { errors, isSubmitting } } = form;
  const selected = watch("businessType");

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="businessName">Business Name</Label>
        <Input id="businessName" placeholder="e.g. Trendy Fashions" {...register("businessName")} />
        {errors.businessName && <p className="text-sm text-destructive">{errors.businessName.message}</p>}
      </div>

      <div className="space-y-2">
        <Label>Business Type</Label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {businessTypes.map((bt) => (
            <button
              key={bt.value}
              type="button"
              onClick={() => setValue("businessType", bt.value as OnboardingStep1Values["businessType"], { shouldValidate: true })}
              className={cn(
                "rounded-xl border p-3 text-center text-sm font-medium transition-all hover:border-primary hover:bg-primary/5",
                selected === bt.value && "border-primary bg-primary/10 text-primary ring-1 ring-primary/40",
              )}
            >
              {bt.label}
            </button>
          ))}
        </div>
        {errors.businessType && <p className="text-sm text-destructive">{errors.businessType.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Mobile Number</Label>
        <div className="relative">
          <span className="absolute inset-y-0 left-3 flex items-center text-sm text-muted-foreground">+91</span>
          <Input id="phone" className="pl-10" placeholder="9876543210" maxLength={10} {...register("phone")} />
        </div>
        {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="gst">GST Number <span className="text-muted-foreground">(optional)</span></Label>
        <Input id="gst" placeholder="22AAAAA0000A1Z5" maxLength={15} {...register("gst")} />
        {errors.gst && <p className="text-sm text-destructive">{errors.gst.message}</p>}
      </div>

      <Button type="submit" size="lg" variant="gradient" className="w-full" disabled={isSubmitting}>
        Continue <ChevronRight className="h-4 w-4" />
      </Button>
    </form>
  );
}

function Step2({ onNext, onBack }: { onNext: (d: OnboardingStep2Values) => void; onBack: () => void }) {
  const form = useForm<OnboardingStep2Values>({
    resolver: zodResolver(onboardingStep2Schema),
    defaultValues: { meesho: false, amazon: false, flipkart: false },
    mode: "onChange",
  });
  const { handleSubmit, watch, setValue, formState: { errors } } = form;
  const watched = watch();

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-6">
      <p className="text-sm text-muted-foreground">
        Select the marketplaces you actively sell on. You can always update this later.
      </p>
      <div className="grid gap-4 sm:grid-cols-3">
        {marketplaces.map((mp) => {
          const isActive = watched[mp.id];
          return (
            <button
              key={mp.id}
              type="button"
              onClick={() => setValue(mp.id, !isActive, { shouldValidate: true })}
              className={cn(
                "relative flex flex-col items-center gap-3 rounded-2xl border p-5 text-center transition-all hover:border-primary",
                isActive && mp.ring,
                isActive && mp.bg,
                isActive ? "ring-2" : "border-border",
              )}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-xl font-bold text-white shadow-lg">
                {mp.icon}
              </span>
              <span className="text-sm font-semibold">{mp.label}</span>
              {isActive && <CheckCircle2 className="absolute right-3 top-3 h-4 w-4 text-primary" />}
            </button>
          );
        })}
      </div>
      {errors.meesho && <p className="text-sm text-destructive">{errors.meesho.message}</p>}

      <div className="flex gap-3">
        <Button type="button" variant="outline" size="lg" className="w-full" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" size="lg" variant="gradient" className="w-full">
          Continue <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </form>
  );
}

function Step3({ onNext, onBack }: { onNext: (d: OnboardingStep3Values) => void; onBack: () => void }) {
  const form = useForm<OnboardingStep3Values>({
    resolver: zodResolver(onboardingStep3Schema),
    defaultValues: {
      catalogSize: undefined,
      monthlyOrders: undefined,
      primaryGoal: undefined,
    },
    mode: "onChange",
  });
  const { handleSubmit, watch, setValue, formState: { errors, isSubmitting } } = form;
  const { catalogSize, monthlyOrders, primaryGoal } = watch();

  function RadioGroup<T extends string>({
    label,
    options,
    selected,
    onSelect,
    error,
  }: {
    label: string;
    options: string[] | { value: T; label: string }[];
    selected: T | undefined;
    onSelect: (v: T) => void;
    error?: string;
  }) {
    return (
      <div className="space-y-2">
        <Label>{label}</Label>
        <div className="flex flex-wrap gap-2">
          {options.map((opt) => {
            const value = typeof opt === "string" ? opt : opt.value;
            const display = typeof opt === "string" ? opt : opt.label;
            return (
              <button
                key={value}
                type="button"
                onClick={() => onSelect(value as T)}
                className={cn(
                  "rounded-lg border px-4 py-2 text-sm font-medium transition-all hover:border-primary",
                  selected === value ? "border-primary bg-primary/10 text-primary ring-1 ring-primary/30" : "border-border",
                )}
              >
                {display}
              </button>
            );
          })}
        </div>
        {error && <p className="text-sm text-destructive">{error}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onNext)} className="space-y-5">
      <RadioGroup
        label="Active Catalog Size"
        options={catalogSizes}
        selected={catalogSize}
        onSelect={(v) => setValue("catalogSize", v as OnboardingStep3Values["catalogSize"], { shouldValidate: true })}
        error={errors.catalogSize?.message}
      />
      <Separator />
      <RadioGroup
        label="Monthly Orders (all channels)"
        options={orderRanges}
        selected={monthlyOrders}
        onSelect={(v) => setValue("monthlyOrders", v as OnboardingStep3Values["monthlyOrders"], { shouldValidate: true })}
        error={errors.monthlyOrders?.message}
      />
      <Separator />
      <RadioGroup
        label="Primary Goal with AI Seller OS"
        options={primaryGoals}
        selected={primaryGoal}
        onSelect={(v) => setValue("primaryGoal", v as OnboardingStep3Values["primaryGoal"], { shouldValidate: true })}
        error={errors.primaryGoal?.message}
      />

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="outline" size="lg" className="w-full" onClick={onBack}>
          Back
        </Button>
        <Button type="submit" size="lg" variant="gradient" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}
          Finish Setup
        </Button>
      </div>
    </form>
  );
}

function CompletedScreen() {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center gap-6 py-6 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-brand-400 to-brand-600 text-white shadow-2xl shadow-brand-500/30">
        <StoreIcon className="h-12 w-12" />
      </div>
      <div>
        <h2 className="text-3xl font-bold">You are all set!</h2>
        <p className="mt-2 text-muted-foreground">
          Your AI Seller OS workspace is configured. Head to your dashboard to explore AI-powered seller tools.
        </p>
      </div>
      <Button asChild size="xl" variant="gradient">
        <Link href="/dashboard">Open Dashboard</Link>
      </Button>
    </motion.div>
  );
}

const stepMeta = [
  { title: "Business Profile", description: "Tell us about your business to personalise your experience." },
  { title: "Marketplaces", description: "Which platforms are you currently selling on?" },
  { title: "Goals and Scale", description: "Help us understand your catalog size and growth objectives." },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [collectedData, setCollectedData] = useState<Record<string, unknown>>({});

  const handleStep1 = (data: OnboardingStep1Values) => {
    setCollectedData((prev) => ({ ...prev, ...data }));
    setStep(2);
  };

  const handleStep2 = (data: OnboardingStep2Values) => {
    setCollectedData((prev) => ({ ...prev, ...data }));
    setStep(3);
  };

  const handleStep3 = async (data: OnboardingStep3Values) => {
    const fullData = { ...collectedData, ...data };
    console.log("Onboarding complete payload:", fullData);
    toast({
      title: "Workspace configured!",
      description: "Your AI Seller OS setup is saved. Redirecting you to the dashboard.",
      variant: "success",
    });
    setCompleted(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="absolute inset-0 bg-grid bg-[size:40px_40px] opacity-[0.03]" />
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-brand-500/10 to-transparent" />

      <div className="container relative z-10 mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <Logo />
          <ThemeToggle />
        </div>

        <Card className="overflow-hidden border-border/60 shadow-2xl shadow-brand-500/10">
          <div className="border-b bg-muted/30 px-6 py-5">
            {!completed ? (
              <>
                <StepIndicator current={step} total={TOTAL_STEPS} />
                <h1 className="text-xl font-semibold">{stepMeta[step - 1].title}</h1>
                <p className="mt-1 text-sm text-muted-foreground">{stepMeta[step - 1].description}</p>
              </>
            ) : (
              <h1 className="text-xl font-semibold">Setup Complete</h1>
            )}
          </div>

          <CardContent className="p-6">
            <AnimatePresence mode="wait">
              {completed ? (
                <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <CompletedScreen />
                </motion.div>
              ) : (
                <motion.div
                  key={`step-${step}`}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22 }}
                >
                  {step === 1 && <Step1 onNext={handleStep1} />}
                  {step === 2 && <Step2 onNext={handleStep2} onBack={() => setStep(1)} />}
                  {step === 3 && <Step3 onNext={handleStep3} onBack={() => setStep(2)} />}
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Already have an account? <Link href="/login" className="font-semibold text-primary hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
}

